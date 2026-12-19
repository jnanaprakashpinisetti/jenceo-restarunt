import React from "react";
import { formatINR, getReminderStatus } from "../utils/quotationHelpers";
export default function QuotationDetails({ quotation, onClose, onEdit, onPrint }) {
  if (!quotation) return null;
  const q = quotation;
  const grouped = q.items || [];
  return <div className="quotation-details">
    <div className="d-flex justify-content-between align-items-start gap-3 mb-3"><div><div className="text-info small">{q.quotationId}</div><h3 className="h5 mb-1">{q.customer?.name}</h3><span className={`badge quote-status quote-status--${String(q.status).toLowerCase()}`}>{q.status}</span></div><div className="text-end small text-muted">Created {q.audit?.createdAt ? new Date(q.audit.createdAt).toLocaleString("en-IN") : "—"}<br/>By {q.audit?.createdBy?.name || "—"}</div></div>
    <div className="row g-3"><div className="col-md-6"><section className="quote-detail-card"><h4>Customer & event</h4><dl><dt>Mobile</dt><dd>{q.customer?.mobile || "—"}</dd><dt>Location</dt><dd>{q.customer?.location || "—"}</dd><dt>Event</dt><dd>{q.event?.name || "—"}</dd><dt>Event date</dt><dd>{q.event?.date || "—"}</dd></dl></section></div>
      <div className="col-md-6"><section className="quote-detail-card"><h4>Pricing</h4><dl><dt>Total plates</dt><dd>{q.pricing?.totalPlates || 0}</dd><dt>Price per plate</dt><dd>{formatINR(q.pricing?.pricePerPlate)}</dd><dt>Total amount</dt><dd>{formatINR(q.pricing?.totalAmount)}</dd><dt>Discount</dt><dd>{formatINR(q.pricing?.discount)}</dd><dt>Final amount</dt><dd className="quote-detail-total">{formatINR(q.pricing?.finalAmount)}</dd></dl></section></div>
      <div className="col-12"><section className="quote-detail-card"><h4>Selected food items ({grouped.length})</h4><div className="row g-2">{grouped.map((item) => <div className="col-md-6" key={item.itemId}><div className="quote-detail-item"><strong>{item.name?.en}</strong>{item.name?.te && <span>{item.name.te}</span>}<small>{item.categoryName?.en || item.categoryId} · {item.subcategoryName?.en || item.subcategoryId}</small></div></div>)}</div></section></div>
      <div className="col-md-6"><section className="quote-detail-card"><h4>Reminder</h4><p className="mb-1">{q.reminder?.date || "No reminder date"} {q.reminder?.time || ""}</p><small>{getReminderStatus(q.reminder)}</small><p className="mt-2 mb-0">{q.reminder?.notes || "—"}</p></section></div>
      <div className="col-md-6"><section className="quote-detail-card"><h4>Comments & history</h4><p>{q.comments || "—"}</p><ul className="quote-history">{(q.history || []).slice().reverse().map((entry, index) => <li key={`${entry.at}-${index}`}><strong>{entry.action}</strong> · {entry.by?.name || "User"}<small>{new Date(entry.at).toLocaleString("en-IN")}</small></li>)}</ul></section></div>
    </div>
    <div className="d-flex justify-content-end flex-wrap gap-2 mt-3"><button className="btn btn-outline-secondary" onClick={onClose}>Close</button><button className="btn btn-outline-info" onClick={() => { const text = `Quotation ${q.quotationId}\n${q.customer?.name}\n${formatINR(q.pricing?.finalAmount)}`; if (navigator.share) navigator.share({ title: q.quotationId, text }).catch(() => {}); else navigator.clipboard?.writeText(text); }}>Share</button><button className="btn btn-outline-light" onClick={onPrint}>Print / Save PDF</button><button className="btn btn-warning" onClick={onEdit}>Edit</button></div>
  </div>;
}
