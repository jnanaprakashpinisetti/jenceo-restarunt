import React, { useCallback, useEffect, useMemo, useState } from "react";
import { PageContainer } from "../../../components/componentRegistry";
import Modal from "../../../components/common/Modal/Modal";
import { useAuth } from "../../../hooks/useAuth";
import { getOrderHistory, recordOrderPayment } from "../Quotations/services/quotationService";
import { formatINR, formatDisplayDate } from "../Quotations/utils/quotationHelpers";
import "./OrderHistoryPage.scss";

export default function OrderHistoryPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [selected, setSelected] = useState(null);
  const [amountPaid, setAmountPaid] = useState("");
  const [paymentThrough, setPaymentThrough] = useState("");
  const [reason, setReason] = useState("");
  const [receiptFile, setReceiptFile] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try { setRows(await getOrderHistory()); }
    catch (e) { setError(e.message || "Unable to load order history."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  const filtered = useMemo(() => rows.filter((q) =>
    [q.quotationId, q.customer?.name, q.customer?.mobile, q.event?.name]
      .join(" ").toLowerCase().includes(search.toLowerCase())
  ), [rows, search]);

  const openOrder = (order) => {
    setSelected(order);
    setAmountPaid("");
    setPaymentThrough("");
    setReason("");
    setReceiptFile(null);
    setError("");
  };
  const balance = Number(selected?.balance ?? selected?.pricing?.balance ?? 0);
  const amountDiffers = amountPaid !== "" && Math.abs(Number(amountPaid) - balance) > 0.009;

  const submitPayment = async (event) => {
    event.preventDefault();
    if (!selected) return;
    if (!amountPaid || Number(amountPaid) <= 0) return setError("Enter a valid amount paid.");
    if (!paymentThrough) return setError("Select Cash or UPI.");
    if (amountDiffers && !reason.trim()) return setError("Reason for Different is required when paid amount differs from balance.");
    if (!receiptFile) return setError("Please upload the payment receipt.");
    setSaving(true); setError("");
    try {
      const updated = await recordOrderPayment(selected.key, {
        amountPaid, paymentThrough, reasonForDifference: reason, receiptFile,
      }, user, selected);
      setSelected(updated);
      setNotice("Payment details saved successfully.");
      setAmountPaid(""); setPaymentThrough(""); setReason(""); setReceiptFile(null);
      await refresh();
    } catch (e) {
      setError(e.message || "Could not save payment.");
    } finally { setSaving(false); }
  };

  return <PageContainer>
    <div className="order-history-page">
      <div className="order-history-heading">
        <div><h2>Order History</h2><p>Confirmed quotations are moved here automatically.</p></div>
        <button className="btn btn-outline-info" onClick={refresh}><i className="bi bi-arrow-clockwise me-1" />Refresh</button>
      </div>
      {error && !selected && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success">{notice}<button className="btn-close float-end" aria-label="Dismiss" onClick={() => setNotice("")} /></div>}
      <input className="form-control order-history-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order, customer or mobile…" />
      {loading ? <div className="text-center p-5 text-muted">Loading orders…</div> : <div className="table-responsive mt-3">
        <table className="table table-dark table-hover align-middle">
          <thead><tr><th>Order / Quotation</th><th>Customer</th><th>Event Date</th><th>Plates</th><th>Final Amount</th><th>Total Paid</th><th>Balance</th><th>Status</th></tr></thead>
          <tbody>{filtered.map((q) => <tr key={q.key} className="order-history-row" tabIndex={0} role="button" onClick={() => openOrder(q)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") openOrder(q); }}>
            <td><strong>{q.quotationId}</strong></td>
            <td>{q.customer?.name || "—"}<small className="d-block text-muted">{q.customer?.mobile || ""}</small></td>
            <td>{formatDisplayDate(q.event?.date)}</td><td>{q.pricing?.totalPlates || 0}</td>
            <td>{formatINR(q.pricing?.finalAmount)}</td><td>{formatINR(q.totalPaid ?? q.pricing?.advancePayment)}</td>
            <td>{formatINR(q.balance ?? q.pricing?.balance)}</td><td><span className="badge text-bg-success">Confirmed</span></td>
          </tr>)}
          {!filtered.length && <tr><td colSpan="8" className="text-center text-muted py-5">No confirmed orders found.</td></tr>}</tbody>
        </table>
      </div>}
    </div>

    <Modal open={Boolean(selected)} title={`Order details · ${selected?.quotationId || ""}`} onClose={() => setSelected(null)} size="lg">
      {selected && <div className="order-detail-modal">
        <div className="table-responsive mb-4">
          <table className="table table-sm table-bordered order-detail-table">
            <tbody>
              <tr><th>Quotation ID</th><td>{selected.quotationId}</td><th>Customer</th><td>{selected.customer?.name || "—"}</td></tr>
              <tr><th>Mobile</th><td>{selected.customer?.mobile || "—"}</td><th>Event</th><td>{selected.event?.name || "—"}</td></tr>
              <tr><th>Event date</th><td>{formatDisplayDate(selected.event?.date)}</td><th>Plates</th><td>{selected.pricing?.totalPlates || 0}</td></tr>
              <tr><th>Total amount</th><td>{formatINR(selected.pricing?.totalAmount)}</td><th>Discount</th><td>{Number(selected.pricing?.discount || 0) > 0 ? formatINR(selected.pricing.discount) : "—"}</td></tr>
              <tr><th>Transport</th><td>{formatINR(selected.pricing?.transportCharges)}</td><th>Other charges</th><td>{formatINR(selected.pricing?.otherCharges)}</td></tr>
              <tr><th>Final amount</th><td>{formatINR(selected.pricing?.finalAmount)}</td><th>Total paid</th><td>{formatINR(selected.totalPaid ?? selected.pricing?.advancePayment)}</td></tr>
              <tr><th>Balance</th><td>{formatINR(selected.balance ?? selected.pricing?.balance)}</td><th>Status</th><td><span className="badge text-bg-success">Confirmed</span></td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="h6 mb-2">Payment history</h3>
        <div className="table-responsive mb-4">
          <table className="table table-sm table-dark align-middle">
            <thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>Through</th><th>Added by</th><th>Receipt</th><th>Reason</th></tr></thead>
            <tbody>{(selected.paymentRecords || []).map((payment) => <tr key={payment.id}>
              <td>{payment.paidAt ? new Date(payment.paidAt).toLocaleString("en-IN") : "—"}</td>
              <td>{payment.type || "Payment"}</td><td>{formatINR(payment.amount)}</td><td>{payment.paymentThrough || "—"}</td><td>{payment.paidBy?.name || "—"}</td>
              <td>{payment.receipt?.url ? <a href={payment.receipt.url} target="_blank" rel="noreferrer">View receipt</a> : "—"}</td><td>{payment.reasonForDifference || "—"}</td>
            </tr>)}
            {!selected.paymentRecords?.length && <tr><td colSpan="7" className="text-center text-muted">No payment records.</td></tr>}</tbody>
          </table>
        </div>

        <form onSubmit={submitPayment} className="order-payment-form">
          <h3 className="h6">Add payment</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label">Balance Amount<input className="form-control" value={formatINR(balance)} disabled readOnly /></label></div>
            <div className="col-md-6"><label className="form-label">Amount Paid <span className="text-danger">*</span><input className="form-control" value={amountPaid} inputMode="numeric" maxLength={6} onChange={(event) => setAmountPaid(event.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Maximum 6 digits" /></label></div>
            <div className="col-md-6"><label className="form-label">Amount Paid Through <span className="text-danger">*</span><select className="form-select" value={paymentThrough} onChange={(event) => setPaymentThrough(event.target.value)}><option value="">Select method</option><option value="Cash">Cash</option><option value="UPI">UPI</option></select></label></div>
            <div className="col-md-6"><label className="form-label">Upload Receipt <span className="text-danger">*</span><input className="form-control" type="file" accept=".jpg,.jpeg,.pdf,image/jpeg,application/pdf" onChange={(event) => setReceiptFile(event.target.files?.[0] || null)} /><small className="text-muted">JPG / PDF, maximum 100 KB. JPG images are compressed automatically.</small>{receiptFile && <small className="d-block text-info">{receiptFile.name} · {(receiptFile.size / 1024).toFixed(1)} KB</small>}</label></div>
            {amountDiffers && <div className="col-12"><label className="form-label">Reason for Different <span className="text-danger">*</span><textarea className="form-control" rows="2" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Explain why the paid amount differs from the balance…" /></label></div>}
          </div>
          <div className="d-flex justify-content-end gap-2 mt-3">
            <button type="button" data-modal-close className="btn btn-outline-secondary" onClick={() => setSelected(null)} disabled={saving}>Close</button>
            <button type="submit" className="btn btn-warning" disabled={saving || balance <= 0}>{saving ? "Saving…" : "Save Payment"}</button>
          </div>
        </form>
      </div>}
    </Modal>
  </PageContainer>;
}
