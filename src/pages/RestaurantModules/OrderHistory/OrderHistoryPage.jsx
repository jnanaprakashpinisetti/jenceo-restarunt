import React, { useCallback, useEffect, useMemo, useState } from "react";
import { PageContainer } from "../../../components/componentRegistry";
import Modal from "../../../components/common/Modal/Modal";
import { useAuth } from "../../../hooks/useAuth";
import { getOrderHistory, recordOrderPayment, subscribeOrderHistory, updateOrderFeedback } from "../Quotations/services/quotationService";
import { formatINR, formatDisplayDate } from "../Quotations/utils/quotationHelpers";
import "./OrderHistoryPage.scss";

const getBalance = (order) => Math.max(0, Number(order?.balance ?? order?.pricing?.balance ?? 0));
const getTotal = (order) => Math.max(0, Number(order?.pricing?.finalAmount || 0));
const getPaid = (order) => Math.max(0, Number(order?.totalPaid ?? order?.pricing?.advancePayment ?? 0));
const monthKey = (date) => String(date || "").slice(0, 7);

function RatingStars({ value = 0, onChange, readOnly = false }) {
  return <div className={`order-rating ${readOnly ? "is-readonly" : ""}`} aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => <button key={star} type="button" disabled={readOnly} className={star <= Number(value) ? "is-active" : ""} onClick={() => onChange?.(star)} aria-label={`Rate ${star} stars`}><i className={`bi ${star <= Number(value) ? "bi-star-fill" : "bi-star"}`} /></button>)}
  </div>;
}

export default function OrderHistoryPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState("All Months");
  const [paymentStatus, setPaymentStatus] = useState("All Payments");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [selected, setSelected] = useState(null);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [amountPaid, setAmountPaid] = useState("");
  const [paymentThrough, setPaymentThrough] = useState("");
  const [reason, setReason] = useState("");
  const [receiptFile, setReceiptFile] = useState(null);
  const [rating, setRating] = useState(0);
  const [feedbackComments, setFeedbackComments] = useState("");
  const [feedbackSaving, setFeedbackSaving] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try { setRows(await getOrderHistory()); }
    catch (e) { setError(e.message || "Unable to load order history."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => {
    let active = true;
    refresh();
    const unsubscribe = subscribeOrderHistory((nextRows) => {
      if (!active) return;
      setRows(nextRows); setLoading(false);
      setSelected((current) => current ? (nextRows.find((row) => row.key === current.key) || current) : current);
    }, (e) => { if (active) setError(e.message || "Live order updates are unavailable."); });
    return () => { active = false; unsubscribe?.(); };
  }, [refresh]);

  const months = useMemo(() => [...new Set(rows.map((row) => monthKey(row.event?.date)).filter(Boolean))].sort().reverse(), [rows]);
  const filtered = useMemo(() => rows.filter((q) => {
    const query = [q.quotationId, q.customer?.name, q.customer?.mobile, q.event?.name].join(" ").toLowerCase();
    const balance = getBalance(q);
    return query.includes(search.toLowerCase()) && (month === "All Months" || monthKey(q.event?.date) === month) &&
      (paymentStatus === "All Payments" || (paymentStatus === "Paid" && balance === 0) || (paymentStatus === "Balance Due" && balance > 0));
  }), [rows, search, month, paymentStatus]);

  const reports = useMemo(() => ({
    total: filtered.reduce((sum, row) => sum + getTotal(row), 0),
    paid: filtered.reduce((sum, row) => sum + getPaid(row), 0),
    balance: filtered.reduce((sum, row) => sum + getBalance(row), 0),
    count: filtered.length,
  }), [filtered]);

  const openOrder = (order) => {
    setSelected(order); setAmountPaid(""); setPaymentThrough(""); setReason(""); setReceiptFile(null); setError("");
    setRating(Number(order.feedback?.rating ?? order.rating ?? 0));
    setFeedbackComments(order.feedback?.comments ?? order.feedbackComments ?? "");
  };
  const balance = getBalance(selected);
  const amountDiffers = amountPaid !== "" && Math.abs(Number(amountPaid) - balance) > 0.009;

  const submitPayment = async (event) => {
    event.preventDefault();
    if (!selected) return;
    if (!amountPaid || Number(amountPaid) <= 0) return setError("Enter a valid amount paid.");
    if (Number(amountPaid) > balance) return setError("Amount paid cannot exceed the outstanding balance.");
    if (!paymentThrough) return setError("Select Cash or UPI.");
    if (amountDiffers && !reason.trim()) return setError("Reason for Different is required when paid amount differs from balance.");
    if (!receiptFile) return setError("Please upload the payment receipt.");
    setSaving(true); setError("");
    try {
      const updated = await recordOrderPayment(selected.key, { amountPaid, paymentThrough, reasonForDifference: reason, receiptFile }, user, selected);
      setSelected(updated); setNotice("Payment details saved successfully.");
      setAmountPaid(""); setPaymentThrough(""); setReason(""); setReceiptFile(null);
      await refresh();
    } catch (e) { setError(e.message || "Could not save payment."); }
    finally { setSaving(false); }
  };

  const saveFeedback = async () => {
    if (!selected) return;
    setFeedbackSaving(true); setError("");
    try {
      const updated = await updateOrderFeedback(selected.key, rating, feedbackComments, user, selected);
      setSelected(updated); setNotice("Rating and comments saved successfully.");
    } catch (e) { setError(e.message || "Could not save feedback."); }
    finally { setFeedbackSaving(false); }
  };

  const openReceipt = (receipt) => setSelectedReceipt(receipt);
  const receiptUrl = selectedReceipt?.url || selectedReceipt?.downloadURL || "";
  const isPdf = selectedReceipt?.contentType === "application/pdf" || /\.pdf(?:\?|$)/i.test(receiptUrl) || /\.pdf$/i.test(selectedReceipt?.fileName || "");

  return <PageContainer>
    <div className="order-history-page">
      <div className="order-history-heading">
        <div><h2>Order History</h2><p>Confirmed quotations and payment collection.</p></div>
        <button className="btn btn-outline-info" onClick={refresh}><i className="bi bi-arrow-clockwise me-1" />Refresh</button>
      </div>
      {error && !selected && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success">{notice}<button className="btn-close float-end" aria-label="Dismiss" onClick={() => setNotice("")} /></div>}
      <div className="order-history-filters">
        <input className="form-control order-history-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order, customer or mobile…" />
        <select className="form-select" value={month} onChange={(e) => setMonth(e.target.value)}><option>All Months</option>{months.map((value) => <option key={value} value={value}>{new Date(`${value}-01T00:00:00`).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</option>)}</select>
        <select className="form-select" value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}><option>All Payments</option><option>Balance Due</option><option>Paid</option></select>
        <button className="btn btn-outline-secondary" onClick={() => { setSearch(""); setMonth("All Months"); setPaymentStatus("All Payments"); }}>Reset</button>
      </div>
      <div className="order-history-reports">
        <div className="order-history-report"><span>Total Orders</span><strong>{reports.count}</strong></div>
        <div className="order-history-report"><span>Total Amount</span><strong>{formatINR(reports.total)}</strong></div>
        <div className="order-history-report"><span>Total Received</span><strong>{formatINR(reports.paid)}</strong></div>
        <div className="order-history-report"><span>Total Balance</span><strong>{formatINR(reports.balance)}</strong></div>
      </div>
      {loading ? <div className="text-center p-5 text-muted">Loading orders…</div> : <div className="table-responsive mt-3">
        <table className="table table-dark table-hover align-middle order-history-table">
          <thead><tr><th>Order / Quotation</th><th>Customer</th><th>Event Date</th><th>Plates</th><th>Final Amount</th><th>Total Paid</th><th>Balance</th><th>Status</th></tr></thead>
          <tbody>{filtered.map((q) => <tr key={q.key} className="order-history-row" tabIndex={0} role="button" onClick={() => openOrder(q)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") openOrder(q); }}>
            <td><strong>{q.quotationId}</strong><small className="d-block" title={q.feedback?.comments ?? q.feedbackComments ?? "No customer comments"}><span className="order-rating-display">{"★".repeat(Number(q.feedback?.rating ?? q.rating ?? 0))}{"☆".repeat(5 - Number(q.feedback?.rating ?? q.rating ?? 0))}</span></small>{(q.feedback?.comments ?? q.feedbackComments) && <small className="d-block text-muted">{String(q.feedback?.comments ?? q.feedbackComments).slice(0, 42)}{String(q.feedback?.comments ?? q.feedbackComments).length > 42 ? "…" : ""}</small>}</td>
            <td>{q.customer?.name || "—"}<small className="d-block text-muted">{q.customer?.mobile || ""}</small></td>
            <td>{formatDisplayDate(q.event?.date)}</td><td>{q.pricing?.totalPlates || 0}</td><td>{formatINR(q.pricing?.finalAmount)}</td><td>{formatINR(q.totalPaid ?? q.pricing?.advancePayment)}</td>
            <td>{getBalance(q) > 0 ? <span className="badge order-balance-badge">{formatINR(getBalance(q))}</span> : "—"}</td><td><span className="badge text-bg-success">Confirmed</span></td>
          </tr>)}
          {!filtered.length && <tr><td colSpan="8" className="text-center text-muted py-5">No confirmed orders found.</td></tr>}</tbody>
        </table>
      </div>}
    </div>

    <Modal open={Boolean(selected)} title={`Order details · ${selected?.quotationId || ""}`} onClose={() => setSelected(null)} size="lg">
      {selected && <div className="order-detail-modal">
        <div className="table-responsive mb-4"><table className="table table-sm table-bordered order-detail-table"><tbody>
          <tr><th>Quotation ID</th><td>{selected.quotationId}</td><th>Customer</th><td>{selected.customer?.name || "—"}</td></tr>
          <tr><th>Mobile</th><td>{selected.customer?.mobile || "—"}</td><th>Event</th><td>{selected.event?.name || "—"}</td></tr>
          <tr><th>Event date</th><td>{formatDisplayDate(selected.event?.date)}</td><th>Plates</th><td>{selected.pricing?.totalPlates || 0}</td></tr>
          <tr><th>Total amount</th><td>{formatINR(selected.pricing?.totalAmount)}</td><th>Discount</th><td>{formatINR(selected.pricing?.discount)}</td></tr>
          <tr><th>Transport</th><td>{formatINR(selected.pricing?.transportCharges)}</td><th>Other charges</th><td>{formatINR(selected.pricing?.otherCharges)}</td></tr>
          <tr><th>Final amount</th><td>{formatINR(selected.pricing?.finalAmount)}</td><th>Total paid</th><td>{formatINR(selected.totalPaid ?? selected.pricing?.advancePayment)}</td></tr>
          <tr><th>Balance</th><td>{balance > 0 ? <span className="badge order-balance-badge">{formatINR(balance)}</span> : formatINR(0)}</td><th>Status</th><td><span className="badge text-bg-success">Confirmed</span></td></tr>
        </tbody></table></div>

        <h3 className="h6 mb-2">Payment history</h3>
        <div className="table-responsive mb-4"><table className="table table-sm table-dark align-middle"><thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>Through</th><th>Added by</th><th>Receipt</th><th>Reason</th></tr></thead><tbody>
          {(selected.paymentRecords || []).map((payment) => <tr key={payment.id}><td>{payment.paidAt ? new Date(payment.paidAt).toLocaleString("en-IN") : "—"}</td><td>{payment.type || "Payment"}</td><td>{formatINR(payment.amount)}</td><td>{payment.paymentThrough || "—"}</td><td>{payment.paidBy?.name || "—"}</td><td>{payment.receipt?.url ? <button type="button" className="btn btn-sm btn-outline-info" onClick={() => openReceipt(payment.receipt)}>View receipt</button> : "—"}</td><td>{payment.reasonForDifference || "—"}</td></tr>)}
          {!selected.paymentRecords?.length && <tr><td colSpan="7" className="text-center text-muted">No payment records.</td></tr>}
        </tbody></table></div>

        <section className="mb-4"><h3 className="h6 mb-2">Customer rating & comments</h3><RatingStars value={rating} onChange={setRating} /><textarea className="form-control mt-2" rows="2" value={feedbackComments} onChange={(event) => setFeedbackComments(event.target.value)} placeholder="Add customer feedback or comments…" /><div className="d-flex justify-content-end mt-2"><button type="button" className="btn btn-outline-info btn-sm" disabled={feedbackSaving} onClick={saveFeedback}>{feedbackSaving ? "Saving…" : "Save Rating & Comments"}</button></div></section>

        {balance > 0 && <form onSubmit={submitPayment} className="order-payment-form"><h3 className="h6">Add payment</h3>{error && <div className="alert alert-danger">{error}</div>}<div className="row g-3">
          <div className="col-md-4"><label className="form-label">Balance Amount<input className="form-control" value={formatINR(balance)} disabled readOnly /></label></div>
          <div className="col-md-4"><label className="form-label">Amount Paid <span className="text-danger">*</span><input className="form-control" value={amountPaid} inputMode="numeric" maxLength={8} onChange={(event) => setAmountPaid(event.target.value.replace(/[^\d.]/g, "").slice(0, 10))} placeholder="Enter amount" /></label></div>
          <div className="col-md-4"><label className="form-label">Amount Paid Through <span className="text-danger">*</span><select className="form-select" value={paymentThrough} onChange={(event) => setPaymentThrough(event.target.value)}><option value="">Select method</option><option value="Cash">Cash</option><option value="UPI">UPI</option></select></label></div>
          <div className="col-md-4"><label className="form-label">Upload Receipt <span className="text-danger">*</span><input className="form-control" type="file" accept=".jpg,.jpeg,.pdf,image/jpeg,application/pdf" onChange={(event) => setReceiptFile(event.target.files?.[0] || null)} /><small className="text-muted">JPG / PDF, maximum 100 KB.</small>{receiptFile && <small className="d-block text-info">{receiptFile.name} · {(receiptFile.size / 1024).toFixed(1)} KB</small>}</label></div>
          {amountDiffers && <div className="col-12"><label className="form-label w-100">Reason for Different <span className="text-danger">*</span><textarea className="form-control" rows="2" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Explain why the paid amount differs from the balance…" /></label></div>}
        </div><div className="d-flex justify-content-end gap-2 mt-3"><button type="button" className="btn btn-outline-secondary" onClick={() => setSelected(null)} disabled={saving}>Close</button><button type="submit" className="btn btn-warning" disabled={saving}>{saving ? "Saving…" : "Save Payment"}</button></div></form>}
        {balance <= 0 && <p className="text-success mb-0"><i className="bi bi-check-circle-fill me-2" />This order is fully paid. No further payment is required.</p>}
        {error && <div className="alert alert-danger mt-3">{error}</div>}
      </div>}
    </Modal>

    <Modal open={Boolean(selectedReceipt)} title={`Payment receipt · ${selectedReceipt?.fileName || ""}`} onClose={() => setSelectedReceipt(null)} size="xl">
      {selectedReceipt && (isPdf ? <iframe className="order-receipt-preview" title="Payment receipt PDF" src={receiptUrl} /> : <img className="order-receipt-image" src={receiptUrl} alt="Payment receipt" />)}
      {receiptUrl && <div className="d-flex justify-content-end mt-3"><a className="btn btn-outline-info" href={receiptUrl} target="_blank" rel="noreferrer">Open in new tab</a></div>}
    </Modal>
  </PageContainer>;
}
