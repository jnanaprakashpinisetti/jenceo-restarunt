import React from "react";
import { formatINR, formatDisplayDate, getReminderStatus } from "../utils/quotationHelpers";
const foodImage = "https://firebasestorage.googleapis.com/v0/b/jenceo-admin.firebasestorage.app/o/Restaurant-Admin%2FFood-Images%2FSample_Food_Image.png?alt=media&token=1e2e2681-92e6-4ea9-9859-4eb460b1ebd7"
export default function QuotationDetails({
  quotation,
  onClose,
  onEdit,
  onPrint,
}) {
  if (!quotation) return null;
  const q = quotation;
  const grouped = q.items || [];
  return (
    <div className="quotation-details">
      <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
        <div>
          <div className="text-info small">{q.quotationId}</div>
          <h3 className="h5 mb-1">{q.customer?.name}</h3>
          <span
            className={`badge quote-status quote-status--${String(
              q.status
            ).toLowerCase()}`}
          >
            {q.status}
          </span>
        </div>
        <div className="text-end small text-muted">
          Created{" "}
          {q.audit?.createdAt
            ? new Date(q.audit.createdAt).toLocaleString("en-IN")
            : "—"}
          <br />
          By {q.audit?.createdBy?.name || "—"}
        </div>
      </div>
      <div className="row g-3">
        <div className="col-md-6">
          <section className="quote-detail-card">
            <h4>Customer & event</h4>
            <dl>
              <dt>Mobile</dt>
              <dd>{q.customer?.mobile || "—"}</dd>
              <dt>Location</dt>
              <dd>{q.customer?.location || "—"}</dd>
              <dt>Event</dt>
              <dd>{q.event?.name || "—"}</dd>
              <dt>Event date</dt>
              <dd>{formatDisplayDate(q.event?.date)}</dd>
              <dt>Through</dt>
              <dd>{q.through?.through || (typeof q.through === "string" ? q.through : "—")}</dd>
            </dl>
          </section>
        </div>
        <div className="col-md-6">
          <section className="quote-detail-card">
            <h4>Pricing</h4>
            <dl>
              <dt>Total plates</dt>
              <dd>{q.pricing?.totalPlates || 0}</dd>
              <dt>Price per plate</dt>
              <dd>{formatINR(q.pricing?.pricePerPlate)}</dd>
              <dt>Total amount</dt>
              <dd>{formatINR(q.pricing?.totalAmount)}</dd>
              {Number(q.pricing?.discount || 0) > 0 && <><dt>Discount</dt><dd>{formatINR(q.pricing?.discount)}</dd></>}
              {Number(q.pricing?.transportCharges || 0) > 0 && <><dt>Transport</dt><dd>{formatINR(q.pricing.transportCharges)}</dd></>}
              {Number(q.pricing?.otherCharges || 0) > 0 && <><dt>Other charges</dt><dd>{formatINR(q.pricing.otherCharges)}</dd></>}
              <dt>Final amount</dt>
              <dd className="quote-detail-total">
                {formatINR(q.pricing?.finalAmount)}
              </dd>
              {q.status === "Confirm" && <>
                <dt>Advance paid</dt><dd>{formatINR(q.pricing?.advancePayment)}</dd>
                <dt>Balance</dt><dd className="quote-detail-total">{formatINR(q.pricing?.balance ?? (Number(q.pricing?.finalAmount || 0) - Number(q.pricing?.advancePayment || 0)))}</dd>
              </>}
            </dl>
          </section>
        </div>
        <div className="col-12">
          <section className="quote-detail-card">
            <h4>Selected food items ({grouped.length})</h4>
            <div className="row g-2">
              {grouped.map((item) => (
                <div className="col-md-6" key={item.itemId}>
                  <div className="quote-detail-item">
                    <strong>{item.name?.en}</strong>
                    {item.name?.te && <span>{item.name.te}</span>}

                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
        <div className="col-md-6">
          <section className="quote-detail-card">
            <h4>Reminder</h4>
            <p className="mb-1">
              {q.reminder?.date ? formatDisplayDate(q.reminder.date) : "No reminder date"} {q.reminder?.time || ""}
            </p>
            <small>{getReminderStatus(q.reminder)}</small>
            <p className="mt-2 mb-0">{q.reminder?.notes || "—"}</p>
          </section>
        </div>
        <div className="col-md-6">
          <section className="quote-detail-card">
            <h4>Comments & history</h4>
            <p>{q.comments || "—"}</p>
            {q.latestComment && <p className="mb-2"><strong>Latest update:</strong> {q.latestComment}</p>}
            <div className="small text-muted mb-2">Last updated by {q.audit?.updatedBy?.name || "—"} · {q.audit?.updatedAt ? new Date(q.audit.updatedAt).toLocaleString("en-IN") : "—"}</div>
            <ul className="quote-history">
              {(q.history || [])
                .slice()
                .reverse()
                .map((entry, index) => (
                  <li key={`${entry.at}-${index}`}>
                    <strong>{entry.action}</strong> · {entry.by?.name || "User"}
                    <small>{new Date(entry.at).toLocaleString("en-IN")}</small>
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </div>
      <div className="d-flex justify-content-end flex-wrap gap-2 mt-3">
        <button className="btn btn-outline-secondary" onClick={onClose}>
          Close
        </button>
        <button
          className="btn btn-outline-info"
          onClick={() => {
            const text = `Quotation ${q.quotationId}\n${
              q.customer?.name
            }\n${formatINR(q.pricing?.finalAmount)}`;
            if (navigator.share)
              navigator.share({ title: q.quotationId, text }).catch(() => {});
            else navigator.clipboard?.writeText(text);
          }}
        >
          Share
        </button>
        <button className="btn btn-outline-light" onClick={onPrint}>
          Print / Save PDF
        </button>
        <button className="btn btn-warning" onClick={onEdit}>
          Edit
        </button>
      </div>
    </div>
  );
}
