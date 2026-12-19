import React, { useMemo, useState } from "react";
import QuotationItemsAccordion from "./QuotationItemsAccordion";
import {
  calculatePricing,
  formatINR,
  validateQuotation,
} from "../utils/quotationHelpers";

const emptyForm = () => ({
  customer: { name: "", mobile: "", location: "" },
  event: { name: "", date: "" },
  items: [],
  pricing: { totalPlates: "", pricePerPlate: "", discount: 0 },
  status: "Enquiry",
  comments: "",
  reminder: { date: "", time: "", notes: "", completed: false },
});
export default function QuotationForm({
  initialValue,
  onSave,
  onCancel,
  saving = false,
}) {
  const [form, setForm] = useState(() =>
    initialValue
      ? {
          ...emptyForm(),
          ...initialValue,
          customer: { ...emptyForm().customer, ...initialValue.customer },
          event: { ...emptyForm().event, ...initialValue.event },
          pricing: { ...emptyForm().pricing, ...initialValue.pricing },
          reminder: { ...emptyForm().reminder, ...initialValue.reminder },
        }
      : emptyForm()
  );
  const [errors, setErrors] = useState({});
  const pricing = useMemo(() => calculatePricing(form.pricing), [form.pricing]);
  const setSection = (section, key, value) =>
    setForm((current) => ({
      ...current,
      [section]: { ...current[section], [key]: value },
    }));
  const submit = (event) => {
    event.preventDefault();
    const next = { ...form, pricing: { ...form.pricing, ...pricing } };
    const validation = validateQuotation(next);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    onSave(next);
  };
  const field = (
    label,
    value,
    onChange,
    { required = false, error = "", inputProps = {} } = {}
  ) => (
    <label className="form-label quote-field">
      {label}
      {required && <span className="text-danger"> *</span>}
      <input
        className={`form-control ${error ? "is-invalid" : ""}`}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        {...inputProps}
      />
      {error && <small className="text-danger">{error}</small>}
    </label>
  );
  return (
    <form onSubmit={submit} className="quotation-form">
      <div className="quote-form-section">
        <h3>Customer & event information</h3>
        <div className="row g-3">
          <div className="col-md-6">
            {field(
              "Customer name",
              form.customer.name,
              (v) => setSection("customer", "name", v),
              { required: true, error: errors.name }
            )}
          </div>
          <div className="col-md-6">
            {field(
              "Mobile number",
              form.customer.mobile,
              (v) => setSection("customer", "mobile", v),
              {
                required: true,
                error: errors.mobile,
                inputProps: {
                  type: "tel",
                  maxLength: 10,
                  placeholder: "10-digit mobile number",
                },
              }
            )}
          </div>
          <div className="col-md-6">
            {field(
              "Location",
              form.customer.location,
              (v) => setSection("customer", "location", v),
              { required: true, error: errors.location }
            )}
          </div>
          <div className="col-md-6">
            {field("Event name", form.event.name, (v) =>
              setSection("event", "name", v)
            )}
          </div>
          <div className="col-md-6">
            {field(
              "Event date",
              form.event.date,
              (v) => setSection("event", "date", v),
              {
                required: true,
                error: errors.eventDate,
                inputProps: { type: "date" },
              }
            )}
          </div>
        </div>
      </div>
      <div className="quote-form-section">
        <QuotationItemsAccordion
          selectedItems={form.items}
          onChange={(items) => setForm((current) => ({ ...current, items }))}
        />
        {errors.items && <small className="text-danger">{errors.items}</small>}
      </div>
      {form.items.length > 0 && (
        <div className="quote-selected-list">
          <strong>Selected items ({form.items.length})</strong>
          <div className="d-flex flex-wrap gap-2 mt-2">
            {form.items.map((item) => (
              <span
                className="badge rounded-pill text-bg-primary"
                key={item.itemId}
              >
                {item.name.en} {item.name.te}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="quote-form-section">
        <h3>Pricing & quotation status</h3>
        <div className="row g-3">
          <div className="col-sm-6 ">
            {field(
              "Total plates",
              form.pricing.totalPlates,
              (v) => setSection("pricing", "totalPlates", v),
              {
                required: true,
                error: errors.totalPlates,
                inputProps: { type: "number", min: 1 },
              }
            )}
          </div>
          <div className="col-sm-6 ">
            {field(
              "Price per plate (₹)",
              form.pricing.pricePerPlate,
              (v) => setSection("pricing", "pricePerPlate", v),
              {
                required: true,
                error: errors.pricePerPlate,
                inputProps: { type: "number", min: 0, step: "0.01" },
              }
            )}
          </div>
          <div className="col-sm-6 ">
            <label className="form-label quote-field">
              Total amount
              <input
                className="form-control"
                readOnly
                value={formatINR(pricing.totalAmount)}
              />
            </label>
          </div>
          <div className="col-sm-6 ">
            {field(
              "Discount (₹)",
              form.pricing.discount,
              (v) => setSection("pricing", "discount", v),
              {
                error: errors.discount,
                inputProps: { type: "number", min: 0, step: "0.01" },
              }
            )}
          </div>
          <div className="col-sm-6 ">
            <label className="form-label quote-field">
              Final amount
              <input
                className="form-control quote-final-amount"
                readOnly
                value={formatINR(pricing.finalAmount)}
              />
            </label>
          </div>
          <div className="col-sm-6 ">
            <label className="form-label quote-field">
              Status
              <select
                className="form-select"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option>Enquiry</option>
                <option>Pending</option>
                <option>Confirm</option>
                <option>Fail</option>
              </select>
              {errors.status && (
                <small className="text-danger">{errors.status}</small>
              )}
            </label>
          </div>
          <div className="col-12">
            <label className="form-label quote-field">
              Comments <span className="text-danger">*</span>
              <textarea
                className={`form-control ${
                  errors.comments ? "is-invalid" : ""
                }`}
                rows="3"
                value={form.comments}
                onChange={(e) => setForm({ ...form, comments: e.target.value })}
              />
              {errors.comments && (
                <small className="text-danger">{errors.comments}</small>
              )}
            </label>
          </div>
        </div>
      </div>
      <div className="quote-form-section">
        <h3>Reminder (optional)</h3>
        <div className="row g-3">
          <div className="col-md-6">
            {field(
              "Reminder date",
              form.reminder.date,
              (v) => setSection("reminder", "date", v),
              { inputProps: { type: "date" } }
            )}
          </div>
          <div className="col-md-6">
            {field(
              "Reminder time",
              form.reminder.time,
              (v) => setSection("reminder", "time", v),
              { inputProps: { type: "time" } }
            )}
          </div>
          <div className="col-md-12">
            <label className="form-label quote-field">
              Reminder notes
              <textarea
                className="form-control"
                rows="2"
                value={form.reminder.notes}
                onChange={(e) =>
                  setSection("reminder", "notes", e.target.value)
                }
              />
            </label>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-end gap-2 pt-3">
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button className="btn btn-warning" disabled={saving}>
          {saving
            ? "Saving…"
            : initialValue?.key
            ? "Update quotation"
            : "Save quotation"}
        </button>
      </div>
    </form>
  );
}
