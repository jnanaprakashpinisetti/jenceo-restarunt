import React from "react";
import { formatINR, formatDisplayDate, getReminderStatus } from "../utils/quotationHelpers";

export default function QuotationTable({ rows, onView, onEdit, onDelete }) {
  return <div className="table-responsive">
    <table className="table table-dark table-hover align-middle quote-table">
      <thead><tr>
        <th>Quot ID</th><th>Customer</th><th>Event Name</th><th>Contact</th><th>Items</th><th>Amount</th><th>Status</th><th>Through</th><th>Reminder</th><th>Actions</th>
      </tr></thead>
      <tbody>
        {rows.map((q) => <tr key={q.key} className="admin-table__clickable" onClick={() => onView(q)}>
          <td><strong>{q.quotationId}</strong><span className="small d-block opacity-50">{q.audit?.createdAt ? new Date(q.audit.createdAt).toLocaleDateString("en-IN") : "—"}</span></td>
          <td>{q.customer?.name || "—"}</td>
          <td>{q.event?.name || "—"}<small className="d-block text-muted">{formatDisplayDate(q.event?.date)}</small></td>
          <td>
            {q.customer?.mobile ? (
              <div className="d-flex align-items-center gap-2">
                <a className="btn btn-sm btn-outline-info" href={`tel:${q.customer.mobile}`} title={`Call ${q.customer.mobile}`} aria-label="Call customer" onClick={(e) => e.stopPropagation()}><i className="bi bi-telephone-fill" /></a>
                <a className="btn btn-sm btn-outline-success" target="_blank" rel="noreferrer" href={`https://wa.me/91${String(q.customer.mobile).replace(/\D/g, "")}`} title="WhatsApp customer" aria-label="WhatsApp customer" onClick={(e) => e.stopPropagation()}><i className="bi bi-whatsapp" /></a>
              </div>
            ) : "—"}
          </td>
          <td>{q.items?.length || 0}</td>
          <td>{formatINR(q.pricing?.finalAmount)}</td>
          <td><span className={`badge quote-status quote-status--${String(q.status || "").toLowerCase()}`}>{q.status || "—"}</span></td>
          <td>{q.through?.through || (typeof q.through === "string" ? q.through : "—")}</td>
          <td>{getReminderStatus(q.reminder)}<small className="d-block text-muted">{formatDisplayDate(q.reminder?.date)}</small></td>
          <td><div className="d-flex gap-1">
            <button type="button" className="btn btn-sm quote-action-btn quote-action-btn--view" title="View quotation" aria-label="View quotation" onClick={(e) => { e.stopPropagation(); onView(q); }}><i className="bi bi-eye" aria-hidden="true" /></button>
            <button type="button" className="btn btn-sm quote-action-btn quote-action-btn--edit" title="Edit quotation" aria-label="Edit quotation" onClick={(e) => { e.stopPropagation(); onEdit(q); }}><i className="bi bi-pencil-square" aria-hidden="true" /></button>
            <button type="button" className="btn btn-sm quote-action-btn quote-action-btn--delete" title="Move to Old Quotations" aria-label="Move to Old Quotations" onClick={(e) => { e.stopPropagation(); onDelete(q); }}><i className="bi bi-trash3" aria-hidden="true" /></button>
          </div></td>
        </tr>)}
        {!rows.length && <tr><td colSpan="10" className="text-center py-5 text-muted">No quotations found. Create your first quotation.</td></tr>}
      </tbody>
    </table>
  </div>;
}
