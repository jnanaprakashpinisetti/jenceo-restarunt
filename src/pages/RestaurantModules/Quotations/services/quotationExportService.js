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
  const maxDimension = 420;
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
  while (result.length > 30 * 1024 && quality > 0.28) {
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

// Exported quotations are standalone files. Every selected image is embedded
// as a data URI so WhatsApp's local HTML viewer does not need Firebase access.
const QUOTATION_HEADER_DESKTOP_PATH = "Restaurant-Admin/Global-Images/Quotation_Header_D.jpg";
const QUOTATION_HEADER_MOBILE_PATH = "Restaurant-Admin/Global-Images/Quotation_Header_M.jpg";

async function resolveStorageUrl(path) {
  if (!storage) throw new Error("Firebase Storage is not configured.");
  return getDownloadURL(storageRef(storage, String(path).replace(/^\/+/, "")));
}

async function compactImageDataUrl(source, maxDimension = 1200, quality = 0.78, maxBytes = 180 * 1024) {
  if (!source) return "";
  if (String(source).startsWith("data:image/")) {
    const image = await loadImage(source);
    source = image;
  }

  let image;
  let objectUrl = "";
  if (typeof source === "string") {
    const response = await fetch(source, {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`Image request failed (HTTP ${response.status}).`);
    const blob = await response.blob();
    if (!blob.type.startsWith("image/")) throw new Error("Storage did not return an image.");
    objectUrl = URL.createObjectURL(blob);
    image = await loadImage(objectUrl);
  } else {
    image = source;
  }

  try {
    const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth || image.width, image.naturalHeight || image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round((image.naturalWidth || image.width) * scale));
    canvas.height = Math.max(1, Math.round((image.naturalHeight || image.height) * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image compression is not supported in this browser.");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    let result = canvas.toDataURL("image/jpeg", quality);
    while (result.length > maxBytes && quality > 0.30) {
      quality -= 0.08;
      result = canvas.toDataURL("image/jpeg", quality);
    }
    return result;
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }
}

function createBrandHeaderFallback() {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 180;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const gradient = ctx.createLinearGradient(0, 0, 1200, 0);
  gradient.addColorStop(0, "#7d1016");
  gradient.addColorStop(1, "#a51d22");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 180);
  ctx.fillStyle = "#f3c44e";
  ctx.fillRect(0, 168, 1200, 12);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 58px Arial, sans-serif";
  ctx.fillText("PALLETURU RUCHULU", 52, 90);
  ctx.font = "28px Arial, sans-serif";
  ctx.fillText("Traditional Taste • Freshly Prepared", 56, 136);
  return canvas.toDataURL("image/jpeg", 0.78);
}

async function imageForExport(item, fallbackImage) {
  const candidates = [];
  const raw = item?.imageUrl || item?.image?.url || item?.image || item?.photoUrl || "";
  if (typeof raw === "string" && raw) candidates.push(raw);
  else if (raw && typeof raw === "object") {
    const candidate = raw.downloadURL || raw.url || raw.src || "";
    if (candidate) candidates.push(candidate);
  }
  if (item?.imagePath) {
    try { candidates.push(await resolveStorageUrl(item.imagePath)); } catch (error) {
      console.warn("Could not resolve food image path", item.imagePath, error);
    }
  }

  for (const candidate of candidates) {
    try {
      let url = candidate;
      if (url.startsWith("gs://")) {
        const bucketPath = url.replace(/^gs:\/\/[^/]+\//, "");
        url = await resolveStorageUrl(bucketPath);
      }
      if (url.startsWith("data:image/")) return await compactImageDataUrl(url, 900, 0.62, 55 * 1024);
      if (/^https?:\/\//i.test(url)) return await compactImageDataUrl(url, 900, 0.62, 55 * 1024);
    } catch (error) {
      console.warn(`Food image could not be embedded: ${item?.name?.en || item?.name || "menu item"}`, error);
    }
  }
  // A self-contained fallback is better than a broken remote image in WhatsApp.
  return fallbackImage || "";
}

export async function buildQuotationHtml(q) {
  if (!q) throw new Error("Please open a quotation before exporting.");
  const fallbackImage = await getFallbackImage();
  const brandFallback = createBrandHeaderFallback();
  let desktopHeaderImage = brandFallback;
  let mobileHeaderImage = brandFallback;

  // Header fetch failures must not block HTML/PDF downloads. The fallback is
  // embedded locally; after bucket CORS is enabled, the real banners are used.
  const headerResults = await Promise.allSettled([
    resolveStorageUrl(QUOTATION_HEADER_DESKTOP_PATH).then((url) => compactImageDataUrl(url, 1600, 0.82, 180 * 1024)),
    resolveStorageUrl(QUOTATION_HEADER_MOBILE_PATH).then((url) => compactImageDataUrl(url, 1600, 0.82, 180 * 1024)),
  ]);
  if (headerResults[0].status === "fulfilled") desktopHeaderImage = headerResults[0].value;
  else console.warn("Desktop quotation header could not be embedded; using local branded fallback.", headerResults[0].reason);
  if (headerResults[1].status === "fulfilled") mobileHeaderImage = headerResults[1].value;
  else console.warn("Mobile quotation header could not be embedded; using local branded fallback.", headerResults[1].reason);

  const items = await Promise.all((q.items || []).map(async (item) => {
    const image = await imageForExport(item, fallbackImage);
    return `
    <article class="food-card">
      <img src="${esc(image || fallbackImage)}" data-fallback="quotation-fallback" alt="${esc(item.name?.en || "Food item")}" loading="eager">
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
.header-banner .header-image.mobile{display:none}
.sheet{max-width:940px;margin:26px auto;background:#fff;padding:38px;border:1px solid #dce4eb;box-shadow:0 8px 30px rgba(22,42,60,.08); border-radius:14px;overflow:hidden}
.header{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;margin-top:-38px;margin-left:-38px;margin-right:-38px}.header-banner{width:100%}.header-banner .header-image{display:block;width:100%;height:auto;max-height:190px;object-fit:contain;border:0;text-decoration:none}
.brand{font-size:26px;font-weight:700;color:#f15606}.address{color:#71808c;font-size:13px}.quote-heading{text-align:center}.quote-heading h1{color:#173b58;font-size:25px;letter-spacing:1.5px}.quote-id{font-weight:700;color:#1685b7;font-size:14px}.muted{color:#74818d;font-size:12px}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:22px}.panel{padding:15px 18px;background:#f5f8fa;border:1px solid #e3eaf0;border-radius:10px}.panel h2{margin:0 0 9px;color:#1685b7;font-size:13px;text-transform:uppercase;letter-spacing:.6px}.panel p{margin:3px 0;font-size:14px}
.section{margin-top:25px}.section-title{font-size:16px;color:#173b58;margin:0 0 12px;padding-bottom:8px;border-bottom:1px solid #e1e8ed}
.food-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.food-card{overflow:hidden;border:1px solid #dfe6eb;border-radius:9px;text-align:center;background:#fff;padding:7px;break-inside:avoid;page-break-inside:avoid}.food-card img{display:block;width:100%;height:118px;object-fit:cover;border-radius:6px;background:#f2f4f6}.food-name{font-size:13px;font-weight:600;margin-top:8px;color:#24313d}.food-telugu{font-family:"Ramabhadra","Noto Sans Telugu",sans-serif;font-size:13px;color:#f2a92e}
.bottom-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch;margin-top:24px}.specialties,.amounts{border:1px solid var(--brand-line);border-radius:10px;padding:15px 18px;break-inside:avoid;page-break-inside:avoid}.specialties{background:#f2f7ef}.specialties h2{font-size:16px;color:var(--brand-forest);margin:0 0 10px}.specialty{display:flex;gap:8px;align-items:flex-start;margin:7px 0;font-size:12px}.specialty .icon{font-size:15px;line-height:1.3}.te{font-family:"Ramabhadra","Noto Sans Telugu",sans-serif;color:#687a68}.amounts{background:#fbf5e9}.amounts h2{font-size:16px;color:var(--brand-forest);margin:0 0 8px}.amount-row{display:flex;justify-content:space-between;gap:16px;padding:5px 0;font-size:13px;border-bottom:1px solid rgba(199,177,139,.22)}.amount-row.total{border-top:2px solid #d9c39d;border-bottom:0;margin-top:7px;padding-top:12px;font-size:18px;font-weight:700;color:var(--brand-leaf)}
.amounts{background:#f5f8fa}.amounts h2{font-size:16px;color:#173b58;margin:0 0 8px}.amount-row{display:flex;justify-content:space-between;gap:16px;padding:5px 0;font-size:13px}.amount-row.total{border-top:1px solid #d7e1e8;margin-top:7px;padding-top:12px;font-size:18px;font-weight:700;color:#05ad78}
.terms{margin-top:25px;padding-top:15px;border-top:1px solid #dce4eb;font-size:12px;color:#65737e}.terms strong{color:#24313d}
.footer{margin-top:26px;margin-left:-38px;margin-right:-38px;margin-bottom:-38px;padding:23px 38px;background:#343a40;color:#f4f6f7;display:flex;justify-content:space-between;gap:20px;align-items:center;font-size:12px}.footer-address{max-width:440px}.footer a{color:#b9e6fa;text-decoration:none;margin-right:13px}.footer .site{display:block;margin-top:8px;font-weight:700}
@media(max-width:991px){.sheet{margin:0;padding:15px}.header{flex-direction:column; margin-left:-18px;margin-right:-18px;margin-top:-18px;}.meta,.bottom-grid{grid-template-columns:1fr}.food-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.food-card img{height:105px}.footer{margin-left:-18px;margin-right:-18px;margin-bottom:-18px;padding:20px 18px;align-items:flex-start;flex-direction:column}.header-banner .header-image.desktop{display:none}.header-banner .header-image.mobile{display:block}}
@media print{body{background:#fff}.sheet{max-width:none;margin:0;border:0;box-shadow:none}.food-card img{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
</style></head><body>
<main class="sheet">
<header class="header"><div class="header-banner">
<img
  class="desktop header-image"
  src="${desktopHeaderImage}"
  alt="Palleturu Ruchulu desktop quotation header"
  loading="eager"
  decoding="sync"
>
<img
  class="mobile header-image"
  src="${mobileHeaderImage}"
  alt="Palleturu Ruchulu mobile quotation header"
  loading="eager"
  decoding="sync"
>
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
  return { downloaded: true, type: "html", size: blob.size };
}

export async function createQuotationHtmlBlob(q) {
  const html = await buildQuotationHtml(q);
  return new Blob([html], { type: "text/html;charset=utf-8" });
}

export async function shareQuotationHtml(q) {
  // Reserve a browser tab synchronously from the click gesture. It is only
  // navigated to WhatsApp when native file sharing is unavailable.
  const shareTab = typeof window !== "undefined" ? window.open("about:blank", "_blank") : null;
  try {
    const blob = await createQuotationHtmlBlob(q);
    const file = new File([blob], quotationFileName(q, "html"), { type: "text/html" });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ title: `${q.quotationId} - Quotation`, text: `Quotation for ${q.customer?.name || "Customer"}`, files: [file] });
        shareTab?.close();
        return { shared: true, type: "html" };
      } catch (error) {
        if (error?.name === "AbortError") throw error;
      }
    }
    downloadBlob(blob, quotationFileName(q, "html"));
    const message = `${q.quotationId} - Quotation for ${q.customer?.name || "Customer"}. Please find the quotation file attached.`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    if (shareTab && !shareTab.closed) shareTab.location.href = whatsappUrl;
    else if (navigator.share) {
      try { await navigator.share({ title: `${q.quotationId} - Quotation`, text: message }); } catch (error) { if (error?.name === "AbortError") throw error; }
    }
    return { shared: Boolean(shareTab), downloaded: true, type: "html", attachmentRequiresManualSelection: true };
  } catch (error) {
    shareTab?.close();
    throw error;
  }
}

function downloadBlob(blob, filename) {
  if (!(blob instanceof Blob) || !blob.size) throw new Error("The export file is empty. Please try again.");
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Keep the object URL alive long enough for mobile browsers to start saving.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

async function createQuotationPdfBlob(q) {
  const imported = await import("html2pdf.js");
  const html2pdf = imported.default || imported;
  if (typeof html2pdf !== "function") throw new Error("PDF generator could not be loaded. Run npm install and restart the app.");

  const html = await buildQuotationHtml(q);
  const parsedHtml = new DOMParser().parseFromString(html, "text/html");
  const wrapper = document.createElement("div");
  // html2canvas cannot reliably rasterize an element behind the document
  // (negative z-index produced blank PDFs in Chrome/Safari). Keep the render
  // tree in the visible document layer until the PDF blob has been created.
  wrapper.style.position = "fixed";
  wrapper.style.left = "0";
  wrapper.style.top = "0";
  wrapper.style.width = "940px";
  wrapper.style.maxWidth = "940px";
  wrapper.style.minHeight = "100vh";
  wrapper.style.background = "#ffffff";
  wrapper.style.zIndex = "2147483000";
  wrapper.style.pointerEvents = "none";

  const embeddedStyles = Array.from(parsedHtml.querySelectorAll("style"))
    .map((styleElement) => styleElement.textContent || "")
    .join("\n");
  const pdfStyles = document.createElement("style");
  pdfStyles.textContent = `${embeddedStyles}
    .sheet{width:940px!important;max-width:940px!important;margin:0!important;box-shadow:none!important}
    .desktop{display:block!important}.mobile{display:none!important}
    img{max-width:100%;}
  `;
  wrapper.appendChild(pdfStyles);
  const content = document.createElement("div");
  content.innerHTML = parsedHtml.body?.innerHTML || "";
  wrapper.appendChild(content);
  document.body.appendChild(wrapper);

  try {
    if (document.fonts?.ready) await document.fonts.ready;
    const images = Array.from(wrapper.querySelectorAll("img"));
    await Promise.all(images.map(async (image) => {
      if (!image.complete) {
        await new Promise((resolve) => {
          image.onload = resolve;
          image.onerror = resolve;
        });
      }
      if (typeof image.decode === "function") {
        try { await image.decode(); } catch { /* the embedded fallback is already in the HTML */ }
      }
    }));

    // Allow the browser one paint cycle after image/font decoding so the
    // canvas sees the fully populated quotation rather than an empty frame.
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    const options = {
      margin: [8, 8, 10, 8],
      filename: quotationFileName(q, "pdf"),
      image: { type: "jpeg", quality: 0.78 },
      html2canvas: {
        scale: 1.5,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        logging: false,
        imageTimeout: 15000,
        windowWidth: 1000,
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait", compress: true },
      pagebreak: { mode: ["css", "legacy"], avoid: [".food-card", ".specialties", ".amounts"] },
    };
    const pdf = await html2pdf().set(options).from(wrapper).toPdf().get("pdf");
    const blob = pdf.output("blob");
    if (!blob?.size) throw new Error("PDF generation returned an empty file.");
    return blob;
  } finally {
    wrapper.remove();
  }
}

export async function downloadQuotationPdf(q) {
  const blob = await createQuotationPdfBlob(q);
  downloadBlob(blob, quotationFileName(q, "pdf"));
  return { downloaded: true, type: "pdf", size: blob.size };
}

export async function shareQuotationPdf(q) {
  const shareTab = typeof window !== "undefined" ? window.open("about:blank", "_blank") : null;
  try {
    const blob = await createQuotationPdfBlob(q);
    const file = new File([blob], quotationFileName(q, "pdf"), { type: "application/pdf" });
    if (navigator.share && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ title: `${q.customer?.name || "Customer"} - ${q.quotationId}`, files: [file] });
        shareTab?.close();
        return { shared: true, type: "pdf" };
      } catch (error) {
        if (error?.name === "AbortError") throw error;
      }
    }
    downloadBlob(blob, file.name);
    const message = `${q.quotationId} - Quotation for ${q.customer?.name || "Customer"}. Please find the quotation PDF attached.`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    if (shareTab && !shareTab.closed) shareTab.location.href = whatsappUrl;
    else if (navigator.share) {
      try { await navigator.share({ title: `${q.quotationId} - Quotation`, text: message }); } catch (error) { if (error?.name === "AbortError") throw error; }
    }
    return { shared: Boolean(shareTab), downloaded: true, type: "pdf", attachmentRequiresManualSelection: true };
  } catch (error) {
    shareTab?.close();
    throw error;
  }
}

// Backward-compatible name: Share now shares/downloads a compact PDF, not HTML.
export const shareQuotation = shareQuotationPdf;
