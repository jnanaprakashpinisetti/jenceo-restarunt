import React, { useMemo, useState } from "react";
import QuotationItemsAccordion from "./QuotationItemsAccordion";
import { calculatePricing, formatINR, validateQuotation, getEventDateBounds } from "../utils/quotationHelpers";

const emptyForm = () => ({
  customer: { name: "", mobile: "", location: "" },
  event: { name: "", date: "" },
  through: { through: "" },
  items: [],
  pricing: { totalPlates: "", pricePerPlate: "", discount: "", transportCharges: "", otherCharges: "", advancePayment: 0 },
  status: "Enquiry",
  newComment: "",
  reminder: { date: "", time: "", notes: "", completed: false },
});

export default function QuotationForm({ initialValue, onSave, onCancel, saving = false }) {
  const [form, setForm] = useState(() => {
    const empty = emptyForm();
    if (!initialValue) return empty;
    return {
      ...empty, ...initialValue,
      customer: { ...empty.customer, ...initialValue.customer },
      event: { ...empty.event, ...initialValue.event },
      through: typeof initialValue.through === "string" ? { through: initialValue.through } : { ...empty.through, ...initialValue.through },
      pricing: { ...empty.pricing, ...initialValue.pricing },
      reminder: { ...empty.reminder, ...initialValue.reminder },
      newComment: "",
    };
  });
  const [errors, setErrors] = useState({});
  const [receiptFile, setReceiptFile] = useState(null);
  const dateBounds = getEventDateBounds();
  const pricing = useMemo(() => calculatePricing(form.pricing), [form.pricing]);
  const setSection = (section, key, value) => setForm((current) => ({
    ...current, [section]: { ...current[section], [key]: value },
  }));
  const numeric4 = (section, key) => (value) => {
    const digits = String(value).replace(/\D/g, "").slice(0, 4);
    setSection(section, key, digits);
  };
  const submit = (event) => {
    event.preventDefault();
    const next = { ...form, pricing: { ...form.pricing, ...pricing } };
    const validation = validateQuotation(next);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    if (next.status === "Confirm") {
      if (!String(next.pricing.advancePayment ?? "").trim()) validation.advancePayment = "Advance amount is required.";
      if (!next.paymentThrough) validation.paymentThrough = "Select Cash or UPI.";
      if (!receiptFile) validation.receiptFile = "Receipt upload is required.";
      setErrors(validation);
      if (Object.keys(validation).length) return;
    }
    onSave({ ...next, receiptFile });
  };
  const field = (label, value, onChange, { required = false, error = "", inputProps = {} } = {}) => (
    <label className="form-label quote-field">
      {label}{required && <span className="text-danger"> *</span>}
      <input className={`form-control ${error ? "is-invalid" : ""}`} value={value ?? ""} onChange={(event) => onChange(event.target.value)} {...inputProps} />
      {error && <small className="text-danger">{error}</small>}
    </label>
  );
  const oldComments = initialValue?.commentHistory?.length
    ? initialValue.commentHistory
    : (initialValue?.comments ? [{ text: initialValue.comments, at: initialValue.audit?.createdAt, by: initialValue.audit?.createdBy }] : []);

  return (
    <form onSubmit={submit} className="quotation-form">
      <div className="quote-form-section">
        <h3>Customer & Event Information</h3>
        <div className="row g-3">
          <div className="col-md-6">{field("Customer Name", form.customer.name, (v) => setSection("customer", "name", v), { required: true, error: errors.name })}</div>
          <div className="col-md-6">{field("Mobile Number", form.customer.mobile, (v) => setSection("customer", "mobile", v), { required: true, error: errors.mobile, inputProps: { type: "tel", maxLength: 10, placeholder: "10-digit mobile number" } })}</div>
          <div className="col-md-6">{field("Location", form.customer.location, (v) => setSection("customer", "location", v), { required: true, error: errors.location })}</div>
          <div className="col-md-6">{field("Event Name", form.event.name, (v) => setSection("event", "name", v))}</div>
          <div className="col-md-6">{field("Event Date", form.event.date, (v) => setSection("event", "date", v), { required: true, error: errors.eventDate, inputProps: { type: "date", min: dateBounds.min, max: dateBounds.max } })}</div>
          <div className="col-md-6">{field("Through", form.through.through, (v) => setSection("through", "through", v))}</div>
        </div>
      </div>

      <div className="quote-form-section">
        <QuotationItemsAccordion selectedItems={form.items} onChange={(items) => setForm((current) => ({ ...current, items }))} />
        {errors.items && <small className="text-danger">{errors.items}</small>}
      </div>
      {form.items.length > 0 && <div className="quote-selected-list">
        <strong>Selected items ({form.items.length})</strong>
        <div className="d-flex flex-wrap gap-2 mt-2">{form.items.map((item) => <span className="badge rounded-pill text-bg-primary" key={item.itemId}>{item.name.en} {item.name.te}</span>)}</div>
      </div>}

      <div className="quote-form-section">
        <h3>Pricing & Quotation status</h3>
        <div className="row g-3">
          <div className="col-sm-6">{field("Total Plates", form.pricing.totalPlates, numeric4("pricing", "totalPlates"), { required: true, error: errors.totalPlates, inputProps: { type: "text", inputMode: "numeric", maxLength: 4, placeholder: "Maximum 4 digits" } })}</div>
          <div className="col-sm-6">{field("Price per plate (₹)", form.pricing.pricePerPlate, numeric4("pricing", "pricePerPlate"), { required: true, error: errors.pricePerPlate, inputProps: { type: "text", inputMode: "numeric", maxLength: 4, placeholder: "Maximum 4 digits" } })}</div>
          <div className="col-sm-6"><label className="form-label quote-field">Total Amount<input className="form-control" readOnly value={formatINR(pricing.totalAmount)} disabled/></label></div>
          <div className="col-sm-6">{field("Discount (₹)", form.pricing.discount, numeric4("pricing", "discount"), { error: errors.discount, inputProps: { type: "text", inputMode: "numeric", maxLength: 4, placeholder: "Maximum 4 digits" } })}</div>
          <div className="col-sm-6">{field("Transport Charges (₹)", form.pricing.transportCharges, numeric4("pricing", "transportCharges"), { inputProps: { type: "text", inputMode: "numeric", maxLength: 4, placeholder: "Maximum 4 digits" } })}</div>
          <div className="col-sm-6">{field("Other Charges (₹)", form.pricing.otherCharges, numeric4("pricing", "otherCharges"), { inputProps: { type: "text", inputMode: "numeric", maxLength: 4, placeholder: "Maximum 4 digits" } })}</div>
          <div className="col-sm-6"><label className="form-label quote-field">Final Amount<input className="form-control quote-final-amount" readOnly value={formatINR(pricing.finalAmount)} disabled/></label></div>
          <div className="col-sm-6"><label className="form-label quote-field">Status<select className="form-select mt-1" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Enquiry</option><option>Pending</option><option>Confirm</option><option>Fail</option></select>{errors.status && <small className="text-danger">{errors.status}</small>}</label></div>
          {form.status === "Confirm" && <>
            <div className="col-sm-6">{field("Advance (₹)", form.pricing.advancePayment, (value) => setSection("pricing", "advancePayment", String(value).replace(/\D/g, "").slice(0, 6)), { required: true, error: errors.advancePayment, inputProps: { type: "text", inputMode: "numeric", maxLength: 6, placeholder: "Maximum 6 digits" } })}</div>
            <div className="col-sm-6"><label className="form-label quote-field">Balance Amount<input className="form-control quote-final-amount" readOnly value={formatINR(pricing.balance)} /></label></div>
            <div className="col-sm-6"><label className="form-label quote-field">Through (Payment Method) <span className="text-danger">*</span>
              <select className={`form-select mt-1 ${errors.paymentThrough ? "is-invalid" : ""}`} value={form.paymentThrough || ""} onChange={(event) => setForm({ ...form, paymentThrough: event.target.value })}>
                <option value="">Select payment method</option><option value="Cash">Cash</option><option value="UPI">UPI</option>
              </select>{errors.paymentThrough && <small className="text-danger">{errors.paymentThrough}</small>}
            </label></div>
            <div className="col-sm-6"><label className="form-label quote-field">Upload Receipt <span className="text-danger">*</span>
              <input className={`form-control ${errors.receiptFile ? "is-invalid" : ""}`} type="file" accept=".jpg,.jpeg,.pdf,image/jpeg,application/pdf" onChange={(event) => setReceiptFile(event.target.files?.[0] || null)} />
              <small className="text-muted">JPG / PDF, maximum 100 KB. JPG images are compressed automatically.</small>
              {receiptFile && <small className="d-block text-info">{receiptFile.name} · {(receiptFile.size / 1024).toFixed(1)} KB</small>}
              {errors.receiptFile && <small className="text-danger">{errors.receiptFile}</small>}
            </label></div>
          </>}
        </div>
      </div>

      <div className="quote-form-section">
        <h3>{initialValue ? "Previous comments & update" : "Comments"}</h3>
        {initialValue && <div className="quote-previous-comments mb-3">
          <label className="form-label quote-field">Previous comments (read-only)</label>
          {oldComments.length ? oldComments.map((entry, index) => <div className="quote-comment-entry" key={`${entry.at || index}-${index}`}>
            <textarea className="form-control mb-2" rows="2" value={entry.text || ""} disabled readOnly />
            <small className="text-muted">Added by {entry.by?.name || "User"} · {entry.at ? new Date(entry.at).toLocaleString("en-IN") : "Timestamp unavailable"}</small>
          </div>) : <p className="text-muted mb-0">No previous comments.</p>}
        </div>}
        <label className="form-label quote-field">{initialValue ? "Add new comment" : "Comment"}
          <textarea className="form-control" rows="3" value={form.newComment} onChange={(e) => setForm({ ...form, newComment: e.target.value })} placeholder="Enter a comment or update…" />
        </label>
      </div>

      <div className="quote-form-section">
        <h3>Reminder (optional)</h3>
        <div className="row g-3">
          <div className="col-md-6">{field("Reminder date", form.reminder.date, (v) => setSection("reminder", "date", v), { inputProps: { type: "date" } })}</div>
          <div className="col-md-6">{field("Reminder time", form.reminder.time, (v) => setSection("reminder", "time", v), { inputProps: { type: "time" } })}</div>
          <div className="col-12"><label className="form-label quote-field">Reminder notes<textarea className="form-control" rows="2" value={form.reminder.notes} onChange={(e) => setSection("reminder", "notes", e.target.value)} /></label></div>
        </div>
      </div>
      <div className="d-flex justify-content-end gap-2 pt-3">
        <button type="button" data-modal-close className="btn btn-outline-secondary">Cancel</button>
        <button className="btn btn-warning" disabled={saving}>{saving ? "Saving…" : initialValue?.key ? "Update Quotation" : "Save Quotation"}</button>
      </div>
    </form>
  );
}
