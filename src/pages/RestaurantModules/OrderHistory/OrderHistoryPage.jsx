import React, { useCallback, useEffect, useState } from "react";
import { PageContainer } from "../../../components/componentRegistry";
import { getOrderHistory } from "../Quotations/services/quotationService";
import { formatINR, formatDisplayDate } from "../Quotations/utils/quotationHelpers";
import "./OrderHistoryPage.scss";

export default function OrderHistoryPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try { setRows(await getOrderHistory()); }
    catch (e) { setError(e.message || "Unable to load order history."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  const filtered = rows.filter((q) => [q.quotationId, q.customer?.name, q.customer?.mobile, q.event?.name].join(" ").toLowerCase().includes(search.toLowerCase()));
  return <PageContainer>
    <div className="order-history-page">
      <div className="order-history-heading"><div><h2>Order History</h2><p>Confirmed quotations are automatically added here.</p></div><button className="btn btn-outline-info" onClick={refresh}><i className="bi bi-arrow-clockwise me-1" />Refresh</button></div>
      {error && <div className="alert alert-danger">{error}</div>}
      <input className="form-control order-history-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order, customer or mobile…" />
      {loading ? <div className="text-center p-5 text-muted">Loading orders…</div> : <div className="table-responsive mt-3"><table className="table table-dark table-hover align-middle">
        <thead><tr><th>Order / Quotation</th><th>Customer</th><th>Event Date</th><th>Plates</th><th>Final Amount</th><th>Advance</th><th>Balance</th><th>Status</th></tr></thead>
        <tbody>{filtered.map((q) => <tr key={q.key}><td><strong>{q.quotationId}</strong></td><td>{q.customer?.name || "—"}<small className="d-block text-muted">{q.customer?.mobile || ""}</small></td><td>{formatDisplayDate(q.event?.date)}</td><td>{q.pricing?.totalPlates || 0}</td><td>{formatINR(q.pricing?.finalAmount)}</td><td>{formatINR(q.pricing?.advancePayment)}</td><td>{formatINR(q.pricing?.balance ?? (Number(q.pricing?.finalAmount || 0) - Number(q.pricing?.advancePayment || 0)))}</td><td><span className="badge text-bg-success">Confirmed</span></td></tr>)}
        {!filtered.length && <tr><td colSpan="8" className="text-center text-muted py-5">No confirmed orders found.</td></tr>}</tbody>
      </table></div>}
    </div>
  </PageContainer>;
}
