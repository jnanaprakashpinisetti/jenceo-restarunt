import { formatINR, formatDisplayDate } from "../utils/quotationHelpers";

const foodImage = "https://firebasestorage.googleapis.com/v0/b/jenceo-admin.firebasestorage.app/o/Restaurant-Admin%2FFood-Images%2FSample_Food_Image.png?alt=media&token=1e2e2681-92e6-4ea9-9859-4eb460b1ebd7"

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

export function buildQuotationHtml(q) {
  const items = (q.items || []).map((item) => `
    <article class="food-card">
      <img src="${esc(item.imageUrl || foodImage)}" alt="${esc(item.name?.en || "Food item")}">
      <div class="food-name">${esc(item.name?.en || "—")}</div>
      <div class="food-telugu">${esc(item.name?.te || "")}</div>
    </article>`).join("");
  const discount = Number(q.pricing?.discount || 0);
  const transport = Number(q.pricing?.transportCharges || 0);
  const other = Number(q.pricing?.otherCharges || 0);
  const isConfirmed = q.status === "Confirm";
  const through = q.through?.through || (typeof q.through === "string" ? q.through : "—");
  const createdAt = q.audit?.createdAt ? new Date(q.audit.createdAt).toLocaleDateString("en-IN") : "—";

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(q.quotationId)} - Quotation</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+Telugu:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;background:#eef2f5;color:#24313d;font-family:"DM Sans",Arial,sans-serif;font-weight:400;line-height:1.5}
.sheet{max-width:900px;margin:28px auto;background:#fff;padding:42px;border:1px solid #dce4eb;box-shadow:0 8px 30px rgba(22,42,60,.08)}
.header{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding-bottom:22px;border-bottom:3px solid #173b58}
.brand{font-size:25px;font-weight:700;color:#17415f;letter-spacing:.2px}.address{color:#71808c;font-size:13px}
.quote-heading{text-align:right}.quote-heading h1{margin:0;color:#173b58;font-size:25px;letter-spacing:1.5px}.quote-id{font-weight:700;color:#1685b7;font-size:16px}.muted{color:#74818d;font-size:12px}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:24px}.panel{padding:16px 18px;background:#f5f8fa;border:1px solid #e3eaf0;border-radius:10px}.panel h2{margin:0 0 10px;color:#1685b7;font-size:13px;text-transform:uppercase;letter-spacing:.6px}.panel p{margin:3px 0;font-size:14px}
.section{margin-top:27px}.section-title{font-size:16px;color:#173b58;margin:0 0 12px;padding-bottom:8px;border-bottom:1px solid #e1e8ed}
.food-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.food-card{overflow:hidden;border:1px solid #dfe6eb;border-radius:9px;text-align:center;background:#fff;padding:7px}.food-card img{width:100%;height:118px;object-fit:cover;border-radius:6px;background:#f2f4f6}.food-name{font-size:13px;font-weight:600;margin-top:8px;color:#24313d}.food-telugu{font-family:"Noto Sans Telugu",sans-serif;font-size:12px;color:#647582;margin-top:2px}
.amounts{width:min(100%,370px);margin:24px 0 0 auto;border:1px solid #e1e8ed;border-radius:10px;padding:15px 18px}.amount-row{display:flex;justify-content:space-between;gap:16px;padding:5px 0;font-size:13px}.amount-row.total{border-top:1px solid #d7e1e8;margin-top:7px;padding-top:12px;font-size:18px;font-weight:700;color:#087d58}
.terms{margin-top:30px;padding-top:18px;border-top:1px solid #dce4eb;font-size:12px;color:#65737e}.terms strong{color:#24313d}.signature{margin-top:24px;text-align:right;color:#65737e;font-size:12px}
.actions{max-width:900px;margin:0 auto 24px;text-align:right}.actions button{border:0;border-radius:6px;padding:10px 18px;background:#176da1;color:#fff;font-weight:600;cursor:pointer}
@media print{body{background:#fff}.sheet{margin:0 auto;border:0;box-shadow:none;padding:20px}.actions{display:none}.food-card{break-inside:avoid}}
@media(max-width:650px){.sheet{margin:0;padding:18px}.header{flex-direction:column}.quote-heading{text-align:left}.meta{grid-template-columns:1fr}.food-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.food-card img{height:100px}}
</style></head><body>
<main class="sheet">
<header class="header"><div><div class="brand">Pallituri Ruchulu</div><div class="address">Beeram Guda, Hyderabad</div></div><div class="quote-heading"><h1>QUOTATION</h1><div class="quote-id">${esc(q.quotationId)}</div><div class="muted">Created: ${esc(createdAt)}</div></div></header>
<section class="meta">
<div class="panel"><h2>Customer details</h2><p><strong>${esc(q.customer?.name || "—")}</strong></p><p>${esc(q.customer?.mobile || "—")}</p><p>${esc(q.customer?.location || "—")}</p><p>Through: ${esc(through)}</p></div>
<div class="panel"><h2>Event details</h2><p><strong>${esc(q.event?.name || "—")}</strong></p><p>Event date: ${esc(formatDisplayDate(q.event?.date))}</p><p>Status: ${esc(q.status || "—")}</p></div>
</section>
<section class="section"><h2 class="section-title">Selected food items</h2><div class="food-grid">${items || '<p>No food items selected.</p>'}</div></section>
<section class="amounts">
<div class="amount-row"><span>Total plates</span><strong>${esc(q.pricing?.totalPlates || 0)}</strong></div>
<div class="amount-row"><span>Price per plate</span><strong>${formatINR(q.pricing?.pricePerPlate)}</strong></div>
<div class="amount-row"><span>Total amount</span><strong>${formatINR(q.pricing?.totalAmount)}</strong></div>
${discount > 0 ? `<div class="amount-row"><span>Discount</span><strong>− ${formatINR(discount)}</strong></div>` : ""}
${transport > 0 ? `<div class="amount-row"><span>Transport charges</span><strong>${formatINR(transport)}</strong></div>` : ""}
${other > 0 ? `<div class="amount-row"><span>Other charges</span><strong>${formatINR(other)}</strong></div>` : ""}
<div class="amount-row total"><span>Final amount</span><strong>${formatINR(q.pricing?.finalAmount)}</strong></div>
${isConfirmed ? `<div class="amount-row"><span>Advance payment</span><strong>${formatINR(q.pricing?.advancePayment)}</strong></div><div class="amount-row"><span>Balance</span><strong>${formatINR(q.pricing?.balance ?? (Number(q.pricing?.finalAmount || 0) - Number(q.pricing?.advancePayment || 0)))}</strong></div>` : ""}
</section>
<footer class="terms"><strong>Terms &amp; Conditions</strong><p>Final menu, service details and payment terms are subject to mutual confirmation. Thank you for considering our catering services.</p><div class="signature">Authorized Signature: __________________________</div></footer>
</main><div class="actions"><button onclick="window.print()">Print / Save as PDF</button></div>
</body></html>`;
}
export function downloadQuotationHtml(q) {
  const blob = new Blob([buildQuotationHtml(q)], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = `${q.quotationId || "quotation"}.html`;
  anchor.click(); URL.revokeObjectURL(url);
}
export function printQuotation(q) {
  const popup = window.open("", "_blank", "width=900,height=700");
  if (!popup) throw new Error("Please allow pop-ups to print the quotation.");
  popup.opener = null; popup.document.open(); popup.document.write(buildQuotationHtml(q)); popup.document.close(); popup.focus();
  popup.document.fonts?.ready?.then(() => popup.print()).catch(() => popup.print());
}
