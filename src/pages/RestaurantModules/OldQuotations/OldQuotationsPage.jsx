import React, { useCallback, useEffect, useMemo, useState } from "react";
import { PageContainer } from "../../../components/componentRegistry";
import Modal from "../../../components/common/Modal/Modal";
import { getDownloadURL, ref as storageRef } from "firebase/storage";
import { storage } from "../../../firebase/firebaseConfig";
import { getOldQuotations, subscribeOldQuotations } from "../Quotations/services/quotationService";
import {
  formatINR,
  formatDisplayDate,
} from "../Quotations/utils/quotationHelpers";
import "./OldQuotationsPage.scss";

function OldQuotationFoodImage({ item }) {
  const fallback = new URL("../../../assets/images/food_Image.png", import.meta.url).href;
  const [source, setSource] = useState(item.imageUrl || item.image?.url || item.photoUrl || "");
  const [resolvedStorage, setResolvedStorage] = useState(false);
  const storagePath = item.imagePath || item.storagePath || item.image?.path;
  useEffect(() => {
    let active = true;
    if (!source && storagePath && storage && !resolvedStorage) {
      setResolvedStorage(true);
      getDownloadURL(storageRef(storage, storagePath)).then((url) => { if (active) setSource(url); }).catch(() => {});
    }
    return () => { active = false; };
  }, [source, storagePath, resolvedStorage]);
  const handleError = () => {
    if (storagePath && storage && !resolvedStorage) {
      setResolvedStorage(true);
      getDownloadURL(storageRef(storage, storagePath)).then(setSource).catch(() => setSource(fallback));
      return;
    }
    setSource(fallback);
  };
  return <img src={source || fallback} alt={item.name?.en || "Food item"} loading="lazy" onError={handleError} />;
}

export default function OldQuotationsPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setRows(await getOldQuotations());
    } catch (e) {
      setError(e.message || "Unable to load old quotations.");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    let active = true;
    refresh();
    const unsubscribe = subscribeOldQuotations((nextRows) => {
      if (active) { setRows(nextRows); setLoading(false); }
    }, (e) => { if (active) setError(e.message || "Live archived quotation updates are unavailable."); });
    return () => { active = false; unsubscribe?.(); };
  }, [refresh]);
  const filtered = useMemo(
    () =>
      rows.filter((q) =>
        [
          q.quotationId,
          q.customer?.name,
          q.customer?.mobile,
          q.deletion?.reason,
        ]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [rows, search]
  );

  return (
    <PageContainer>
      <div className="old-quotations-page">
        <div className="old-quotations-header">
          <div>
            <h2>Old Quotations</h2>
            <p>Archived quotations and deletion reasons.</p>
          </div>
          <span className="old-quotations-count">
            {filtered.length} archived
          </span>
        </div>
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="old-quotations-toolbar">
          <input
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search quotation, customer, mobile or reason…"
          />
          <button className="btn btn-outline-info" onClick={refresh}>
            <i className="bi bi-arrow-clockwise me-1" />
            Refresh
          </button>
        </div>
        {loading ? (
          <div className="text-center p-5 text-muted">
            Loading archived quotations…
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle old-quotations-table">
              <thead>
                <tr>
                  <th>Quotation ID</th>
                  <th>Customer</th>
                  <th>Event Date</th>
                  <th>Amount</th>
                  <th>Deleted By</th>
                  <th>Deleted At</th>
                  <th>Reason</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((q) => (
                  <tr key={q.key}>
                    <td>
                      <strong>{q.quotationId}</strong>
                    </td>
                    <td>
                      {q.customer?.name || "—"}
                      <small className="d-block text-muted">
                        {q.customer?.mobile || ""}
                      </small>
                    </td>
                    <td>{formatDisplayDate(q.event?.date)}</td>
                    <td>{formatINR(q.pricing?.finalAmount)}</td>
                    <td>{q.deletion?.by?.name || q.deletedBy?.name || "—"}</td>
                    <td className="old-quotations-deleted-at">
                      {q.deletion?.at ? (
                        <>
                          <span>{new Date(q.deletion.at).toLocaleDateString("en-IN")}</span>
                          <small>{new Date(q.deletion.at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</small>
                        </>
                      ) : "—"}
                    </td>
                    <td className="old-quotations-reason">
                      {q.deletion?.reason || "—"}
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-info"
                        title="View archived quotation"
                        aria-label="View archived quotation"
                        onClick={() => setSelected(q)}
                      >
                        <i className="bi bi-eye" />
                      </button>
                    </td>
                  </tr>
                ))}
                {!filtered.length && (
                  <tr>
                    <td colSpan="8" className="text-center text-muted py-5">
                      No archived quotations found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Modal
        open={Boolean(selected)}
        title={`Archived quotation · ${selected?.quotationId || ""}`}
        onClose={() => setSelected(null)}
        size="lg"
        closeOnBackdrop={false}
        closeOnEscape={false}
      >
        {selected && (
          <div className="old-quotation-detail">
            <div className="old-quotation-summary-grid">
              <section>
                <span>Customer</span>
                <strong>{selected.customer?.name || "—"}</strong>
                <small>{selected.customer?.mobile || "—"}</small>
                <small>{selected.customer?.location || "—"}</small>
              </section>
              <section>
                <span>Event</span>
                <strong>{selected.event?.name || "—"}</strong>
                <small>{formatDisplayDate(selected.event?.date)}</small>
              </section>
              <section>
                <span>Quotation</span>
                <strong>{selected.quotationId || "—"}</strong>
                <small>{selected.status || "—"}</small>
                <small>
                  Through:{" "}
                  {selected.through?.through || selected.through || "—"}
                </small>
              </section>
              <section>
                <span>Archived</span>
                <strong>
                  {selected.deletion?.by?.name ||
                    selected.deletedBy?.name ||
                    "—"}
                </strong>
                <small>
                  {selected.deletion?.at
                    ? new Date(selected.deletion.at).toLocaleString("en-IN")
                    : "—"}
                </small>
              </section>
            </div>
            <h3 className="old-quotation-section-title">Food items</h3>
            <div className="table-responsive">
              <table className="table table-dark table-bordered align-middle old-quotation-items-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Image</th>
                    <th>Item</th>
                    <th>Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {(selected.items || []).map((item, index) => (
                    <tr key={item.itemId || `${item.name?.en}-${index}`}>
                      <td>{index + 1}</td>
                      <td>
                      <OldQuotationFoodImage item={item} />
                      </td>
                      <td>{item.name?.en || "—"}
                        <p className="old-quotation-telugu m-0">
                        {item.name?.te || "—"}
                        </p>
                      </td>
                      
                      <td>{item.quantity || item.qty || "—"}</td>
                    </tr>
                  ))}
                  {!selected.items?.length && (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No food items saved.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <h3 className="old-quotation-section-title">Pricing breakdown</h3>
            <div className="table-responsive">
              <table className="table table-dark table-sm table-bordered old-quotation-pricing-table">
                <tbody>
                  <tr>
                    <th>Total Plates</th>
                    <td>{selected.pricing?.totalPlates || "—"}</td>
                    <th>Price per Plate</th>
                    <td>{formatINR(selected.pricing?.pricePerPlate)}</td>
                  </tr>
                  <tr>
                    <th>Total Amount</th>
                    <td>{formatINR(selected.pricing?.totalAmount)}</td>
                    <th>Discount</th>
                    <td>{formatINR(selected.pricing?.discount)}</td>
                  </tr>
                  <tr>
                    <th>Transport Charges</th>
                    <td>{formatINR(selected.pricing?.transportCharges)}</td>
                    <th>Other Charges</th>
                    <td>{formatINR(selected.pricing?.otherCharges)}</td>
                  </tr>
                  <tr>
                    <th>Final Amount</th>
                    <td colSpan="3">
                      <strong className="old-quotation-final-amount">
                        {formatINR(selected.pricing?.finalAmount)}
                      </strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="old-quotation-reason-panel">
              <strong>Archive reason</strong>
              <p>{selected.deletion?.reason || "—"}</p>
              {selected.comments && (
                <>
                  <strong>Original comments</strong>
                  <p>{selected.comments}</p>
                </>
              )}
            </div>
            <div className="d-flex justify-content-end">
              <button data-modal-close className="btn btn-outline-secondary">
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  );
}
