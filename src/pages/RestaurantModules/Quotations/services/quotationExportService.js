import foodImage from "../../../../assets/images/food_Image.png";
import { getDownloadURL, ref as storageRef } from "firebase/storage";
import { storage } from "../../../../firebase/firebaseConfig";
import { formatINR, formatDisplayDate } from "../utils/quotationHelpers";

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

/*
 * The previous exporter converted the full-size food image to a data URI and
 * repeated that 4–8 MB string in every food card and onerror handler. This
 * exporter keeps Firebase/HTTP image URLs as URLs and embeds only one small,
 * compressed fallback image for the whole HTML document.
 */
let fallbackImagePromise;
function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load quotation image."));
    image.src = source;
  });
}

async function createCompactFallbackImage() {
  const image = await loadImage(foodImage);
  const maxDimension = 640;
  const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Image compression is not supported in this browser.");
  context.fillStyle = "#f2f4f6";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  // Keep the fallback small enough that the HTML stays compact when shared.
  let quality = 0.68;
  let result = canvas.toDataURL("image/jpeg", quality);
  while (result.length > 75 * 1024 && quality > 0.28) {
    quality -= 0.1;
    result = canvas.toDataURL("image/jpeg", quality);
  }
  return result;
}

function getFallbackImage() {
  if (!fallbackImagePromise) {
    fallbackImagePromise = createCompactFallbackImage().catch(() => "");
  }
  return fallbackImagePromise;
}

async function imageForExport(item) {
  let raw = item?.imageUrl || item?.image?.url || item?.image || item?.photoUrl || "";
  if (!raw && item?.imagePath && storage) {
    try { raw = await getDownloadURL(storageRef(storage, item.imagePath)); } catch { raw = ""; }
  }
  if (!raw) return "";
  if (typeof raw === "object") {
    const candidate = raw.downloadURL || raw.url || raw.src || "";
    if (!candidate) return "";
    return imageForExport({ imageUrl: candidate });
  }
  const source = String(raw);
  if (source.startsWith("data:image/")) {
    try {
      const image = await loadImage(source);
      const maxDimension = 900;
      const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) return source;
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/jpeg", 0.62);
    } catch { return ""; }
  }
  if (source.startsWith("gs://")) {
    try {
      if (!storage) return "";
      const bucketPath = source.replace(/^gs:\/\/[^/]+\//, "");
      return await getDownloadURL(storageRef(storage, bucketPath));
    } catch { return ""; }
  }
  if (/^https?:\/\//i.test(source)) {
    // Embed a compact copy when the browser permits CORS. If it does not, keep
    // the signed Firebase download URL; ordinary <img> requests can still load it.
    try {
      const response = await fetch(source, { mode: "cors", cache: "force-cache" });
      if (!response.ok) throw new Error("Image download failed");
      const blob = await response.blob();
      if (!blob.type.startsWith("image/")) throw new Error("Not an image");
      const objectUrl = URL.createObjectURL(blob);
      try {
        const image = await loadImage(objectUrl);
        const scale = Math.min(1, 900 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) return source;
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        let quality = 0.62;
        let data = canvas.toDataURL("image/jpeg", quality);
        while (data.length > 60 * 1024 && quality > 0.28) {
          quality -= 0.08;
          data = canvas.toDataURL("image/jpeg", quality);
        }
        return data;
      } finally { URL.revokeObjectURL(objectUrl); }
    } catch { return source; }
  }
  return "";
}

export async function buildQuotationHtml(q) {
  const fallbackImage = await getFallbackImage();
  const items = await Promise.all((q.items || []).map(async (item) => {
    const image = await imageForExport(item);
    return `
    <article class="food-card">
      <img src="${esc(image || fallbackImage)}" data-fallback="quotation-fallback" alt="${esc(item.name?.en || "Food item")}" loading="lazy">
      <div class="food-name">${esc(item.name?.en || "—")}</div>
      <div class="food-telugu">${esc(item.name?.te || "")}</div>
    </article>`;
  }));
  const discount = Number(q.pricing?.discount || 0);
  const transport = Number(q.pricing?.transportCharges || 0);
  const other = Number(q.pricing?.otherCharges || 0);
  const through = q.through?.through || (typeof q.through === "string" ? q.through : "—");
  const createdAt = q.audit?.createdAt ? new Date(q.audit.createdAt).toLocaleDateString("en-IN") : "—";
  const customerName = `${q.customer?.name || "Customer"} Garu`;

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(q.quotationId)} - Quotation</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&family=Ramabhadra&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;background:#eef2f5;color:#24313d;font-family:"Roboto",Arial,sans-serif;line-height:1.5}
.mobile{display:none}
.sheet{max-width:940px;margin:26px auto;background:#fff;padding:38px;border:1px solid #dce4eb;box-shadow:0 8px 30px rgba(22,42,60,.08)}
.header{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;margin-top:-38px;margin-left:-38px;margin-right:-38px;}
.brand{font-size:26px;font-weight:700;color:#f15606}.address{color:#71808c;font-size:13px}.quote-heading{text-align:center}.quote-heading h1{color:#173b58;font-size:25px;letter-spacing:1.5px}.quote-id{font-weight:700;color:#1685b7;font-size:14px}.muted{color:#74818d;font-size:12px}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:22px}.panel{padding:15px 18px;background:#f5f8fa;border:1px solid #e3eaf0;border-radius:10px}.panel h2{margin:0 0 9px;color:#1685b7;font-size:13px;text-transform:uppercase;letter-spacing:.6px}.panel p{margin:3px 0;font-size:14px}
.section{margin-top:25px}.section-title{font-size:16px;color:#173b58;margin:0 0 12px;padding-bottom:8px;border-bottom:1px solid #e1e8ed}
.food-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.food-card{overflow:hidden;border:1px solid #dfe6eb;border-radius:9px;text-align:center;background:#fff;padding:7px;break-inside:avoid;page-break-inside:avoid}.food-card img{display:block;width:100%;height:118px;object-fit:cover;border-radius:6px;background:#f2f4f6}.food-name{font-size:13px;font-weight:600;margin-top:8px;color:#24313d}.food-telugu{font-family:"Ramabhadra","Noto Sans Telugu",sans-serif;font-size:13px;color:#f2a92e}
.bottom-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch;margin-top:24px}.specialties,.amounts{border:1px solid #dfe6eb;border-radius:10px;padding:15px 18px;break-inside:avoid;page-break-inside:avoid}.specialties{background:#f7faf8}.specialties h2{font-size:16px;color:#176d4c;margin:0 0 10px}.specialty{display:flex;gap:8px;align-items:flex-start;margin:7px 0;font-size:12px}.specialty .icon{font-size:15px;line-height:1.3}.te{font-family:"Ramabhadra","Noto Sans Telugu",sans-serif;color:#526879}
.amounts{background:#f5f8fa}.amounts h2{font-size:16px;color:#173b58;margin:0 0 8px}.amount-row{display:flex;justify-content:space-between;gap:16px;padding:5px 0;font-size:13px}.amount-row.total{border-top:1px solid #d7e1e8;margin-top:7px;padding-top:12px;font-size:18px;font-weight:700;color:#05ad78}
.terms{margin-top:25px;padding-top:15px;border-top:1px solid #dce4eb;font-size:12px;color:#65737e}.terms strong{color:#24313d}
.footer{margin-top:26px;margin-left:-38px;margin-right:-38px;margin-bottom:-38px;padding:23px 38px;background:#343a40;color:#f4f6f7;display:flex;justify-content:space-between;gap:20px;align-items:center;font-size:12px}.footer-address{max-width:440px}.footer a{color:#b9e6fa;text-decoration:none;margin-right:13px}.footer .site{display:block;margin-top:8px;font-weight:700}
@media(max-width:700px){.sheet{margin:0;padding:15px}.header{flex-direction:column; margin-left:-18px;margin-right:-18px;margin-top:-18px;}.meta,.bottom-grid{grid-template-columns:1fr}.food-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.food-card img{height:105px}.footer{margin-left:-18px;margin-right:-18px;margin-bottom:-18px;padding:20px 18px;align-items:flex-start;flex-direction:column}.desktop{display:none}.mobile{display:block}}
@media print{body{background:#fff}.sheet{max-width:none;margin:0;border:0;box-shadow:none}.food-card img{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
</style></head><body>
<main class="sheet">
<header class="header"><div>
<a class="desktop" href="https://www.palletururuchulu.com" target="_blank" rel="noreferrer">
    <img src="https://firebasestorage.googleapis.com/v0/b/jenceo-admin.firebasestorage.app/o/Restaurant-Admin%2FGlobal-Images%2FQuotation_Header_D.jpg?alt=media&token=5de56acd-bd85-4e21-95cf-6e58cc10c4d5" alt="Palleturi Ruchulu" style="width: 100%;">
</a>

<a class="mobile" href="https://www.palletururuchulu.com" target="_blank" rel="noreferrer">
    <img src="https://firebasestorage.googleapis.com/v0/b/jenceo-admin.firebasestorage.app/o/Restaurant-Admin%2FGlobal-Images%2FQuotation_Header_M.jpg?alt=media&token=82d77cb2-f50f-481a-aaed-9f9f8d9c341f" alt="Palleturi Ruchulu" style="width: 100%;">
</a>
</div></header>
<div class="quote-heading"><h1>QUOTATION</h1></div>
<section class="meta">
<div class="panel"><h2>Customer details</h2><p><strong>${esc(customerName)}</strong></p><p>${esc(q.customer?.mobile || "—")}</p><p>${esc(q.customer?.location || "—")}</p><p>Through: ${esc(through)}</p></div>
<div class="panel"><h2>Event details</h2><p><strong>${esc(q.event?.name || "—")}</strong></p><p>Event Date: <strong> ${esc(formatDisplayDate(q.event?.date))}</strong></p><p>Status: ${esc(q.status || "—")}</p><div> <p>Quotation No: <span class="quote-id">${esc(q.quotationId)}</p>  </div><div class="muted">Created: ${esc(createdAt)}</div></div>
</section>
<section class="section"><h2 class="section-title">Selected food items</h2><div class="food-grid">${items.join("") || '<p>No food items selected.</p>'}</div></section>
<section class="bottom-grid">
<div class="specialties"><h2>✨ Our Specialties: మా ప్రత్యేకతలు:</h2>
<div class="specialty"><span class="icon">🌿</span><span>Made with 100% natural &amp; organic ingredients<br><span class="te">100% నేచురల్ &amp; ఆర్గానిక్ పదార్థాలతో</span></span></div>
<div class="specialty"><span class="icon">🚫</span><span>No artificial colors &amp; preservatives<br><span class="te">కృత్రిమ రంగులు &amp; ప్రిజర్వేటివ్స్ లేకుండా</span></span></div>
<div class="specialty"><span class="icon">🍗</span><span>With fresh chicken and pure spices<br><span class="te">ఫ్రెష్ చికెన్ మరియు స్వచ్ఛమైన మసాలాతో</span></span></div>
<div class="specialty"><span class="icon">💚</span><span>Your health is our priority<br><span class="te">మీ ఆరోగ్యమే మా ప్రాధాన్యతగా</span></span></div>
<div class="specialty"><span class="icon">🧼</span><span>With cleanliness and hygiene maintained<br><span class="te">శుచి, శుభ్రతలను పాటిస్తూ</span></span></div>
<div class="specialty"><span class="icon">🍃</span><span>Packed in banana leaf<br><span class="te">అరటి ఆకులో ప్యాకింగ్</span></span></div>
</div>
<div class="amounts"><h2>Quotation Summary</h2>
<div class="amount-row"><span>Total plates</span><strong>${esc(q.pricing?.totalPlates || 0)}</strong></div>
<div class="amount-row"><span>Price per plate</span><strong>${formatINR(q.pricing?.pricePerPlate)}</strong></div>
<div class="amount-row"><span>Total amount</span><strong>${formatINR(q.pricing?.totalAmount)}</strong></div>
${discount > 0 ? `<div class="amount-row"><span>Discount</span><strong>− ${formatINR(discount)}</strong></div>` : ""}
${transport > 0 ? `<div class="amount-row"><span>Transport charges</span><strong>${formatINR(transport)}</strong></div>` : ""}
${other > 0 ? `<div class="amount-row"><span>Other charges</span><strong>${formatINR(other)}</strong></div>` : ""}
<div class="amount-row total"><span>Final amount</span><strong>${formatINR(q.pricing?.finalAmount)}</strong></div>
</div></section>
<section class="terms"><strong>Thank you for choosing Palleturu Ruchulu!</strong><p>We look forward to serving you. Menu and service details are subject to mutual confirmation.</p></section>
<footer class="footer"><div class="footer-address"><strong>Visit / Contact Us</strong><div>Jay Lakshmi Nagar, Near Monday Market, BeeramGuda, Hyderabad, Telangana, Pin: 502032</div><a class="site" href="https://www.palletururuchulu.com" target="_blank" rel="noreferrer">www.palletururuchulu.com</a></div>
<div><strong>Connect with us</strong><div style="margin-top:8px"><a href="https://www.facebook.com/" target="_blank" rel="noreferrer">ⓕ Facebook</a><a href="https://www.youtube.com/" target="_blank" rel="noreferrer">▶ YouTube</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">◎ Instagram</a><a href="https://www.google.com/maps/search/?api=1&amp;query=Jay+Lakshmi+Nagar+Near+Monday+Market+BeeramGuda+Hyderabad+Telangana+502032" target="_blank" rel="noreferrer">⌖ Location</a></div></div></footer>
</main>
<script>
(function(){
  var fallback = ${JSON.stringify(fallbackImage)};
  document.querySelectorAll('img[data-fallback]').forEach(function(img){
    img.addEventListener('error', function(){
      if (fallback && img.src !== fallback) img.src = fallback;
    }, { once: true });
  });
})();
</script>
</body></html>`;
}

function safeFilePart(value, fallback) {
  return String(value || fallback).trim().replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "") || fallback;
}

export function quotationFileName(q, extension = "pdf") {
  return `${safeFilePart(q.customer?.name, "Customer")}_${safeFilePart(q.quotationId, "Quotation")}.${extension}`;
}

export async function downloadQuotationHtml(q) {
  const blob = await createQuotationHtmlBlob(q);
  downloadBlob(blob, quotationFileName(q, "html"));
}

export async function createQuotationHtmlBlob(q) {
  const html = await buildQuotationHtml(q);
  return new Blob([html], { type: "text/html;charset=utf-8" });
}

export async function shareQuotationHtml(q) {
  const blob = await createQuotationHtmlBlob(q);
  const file = new File([blob], quotationFileName(q, "html"), { type: "text/html" });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ title: `${q.quotationId} - Quotation`, text: `Quotation for ${q.customer?.name || "Customer"}`, files: [file] });
    return { shared: true, type: "html" };
  }
  downloadBlob(blob, quotationFileName(q, "html"));
  return { shared: false, downloaded: true, type: "html" };
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

async function createQuotationPdfBlob(q) {
  // html2pdf.js is already used by this application's document/PDF workflows.
  // Lazy-load it so the quotation module does not increase the initial bundle.
  const imported = await import("html2pdf.js");
  const html2pdf = imported.default || imported;
  const html = await buildQuotationHtml(q);
  const wrapper = document.createElement("div");
  wrapper.style.position = "fixed";
  wrapper.style.left = "-100000px";
  wrapper.style.top = "0";
  wrapper.style.width = "940px";
  wrapper.style.background = "#ffffff";
  wrapper.innerHTML = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] || html;
  document.body.appendChild(wrapper);

  try {
    if (document.fonts?.ready) await document.fonts.ready;
    const images = Array.from(wrapper.querySelectorAll("img"));
    await Promise.all(images.map((image) => {
      if (image.complete) return Promise.resolve();
      return new Promise((resolve) => {
        image.onload = resolve;
        image.onerror = resolve;
      });
    }));

    const options = {
      margin: [8, 8, 10, 8],
      image: { type: "jpeg", quality: 0.76 },
      html2canvas: {
        scale: 1.35,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        logging: false,
        imageTimeout: 12000,
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait", compress: true },
      pagebreak: { mode: ["css", "legacy"], avoid: [".food-card", ".specialties", ".amounts"] },
    };
    const pdf = await html2pdf().set(options).from(wrapper).toPdf().get("pdf");
    return pdf.output("blob");
  } finally {
    wrapper.remove();
  }
}

export async function downloadQuotationPdf(q) {
  const blob = await createQuotationPdfBlob(q);
  downloadBlob(blob, quotationFileName(q, "pdf"));
}

export async function shareQuotationPdf(q) {
  const blob = await createQuotationPdfBlob(q);
  const file = new File([blob], quotationFileName(q, "pdf"), { type: "application/pdf" });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({
      title: `${q.customer?.name || "Customer"} - ${q.quotationId}`,
      files: [file],
    });
    return;
  }
  downloadBlob(blob, file.name);
  return { shared: false, downloaded: true, type: "pdf" };
}

// Backward-compatible name: Share now shares/downloads a compact PDF, not HTML.
export const shareQuotation = shareQuotationPdf;
