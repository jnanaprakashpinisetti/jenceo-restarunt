import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  PageContainer,
  PageHeader,
} from "../../../components/componentRegistry";
import Modal from "../../../components/common/Modal/Modal";
import { useAuth } from "../../../hooks/useAuth";
import QuotationForm from "./components/QuotationForm";
import QuotationTable from "./components/QuotationTable";
import QuotationDetails from "./components/QuotationDetails";
import {
  createQuotation,
  getQuotations,
  subscribeQuotations,
  moveQuotationToOld,
  updateQuotation,
} from "./services/quotationService";
import {
  downloadQuotationHtml,
  downloadQuotationPdf,
  shareQuotationHtml,
  shareQuotationPdf,
} from "./services/quotationExportService";
import { localDate } from "./utils/quotationHelpers";
import "./QuotationsPage.scss";

export default function QuotationsPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState("");
  const [active, setActive] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleteReason, setDeleteReason] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [dateFilter, setDateFilter] = useState("All Dates");
  const [sort, setSort] = useState("newest");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setRows(await getQuotations());
    } catch (e) {
      setError(e.message || "Unable to load quotations.");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    let active = true;
    refresh();
    const unsubscribe = subscribeQuotations((nextRows) => {
      if (active) { setRows(nextRows); setLoading(false); }
    }, (e) => { if (active) setError(e.message || "Live quotation updates are unavailable."); });
    return () => { active = false; unsubscribe?.(); };
  }, [refresh]);
  const dateCounts = useMemo(() => {
    const today = localDate();
    const tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    const tomorrow = localDate(tomorrowDate);
    const activeRows = rows.filter(
      (q) => !["Confirm", "Fail"].includes(q.status)
    );
    return {
      overdue: activeRows.filter((q) => q.event?.date && q.event.date < today)
        .length,
      today: rows.filter((q) => q.event?.date === today).length,
      tomorrow: rows.filter((q) => q.event?.date === tomorrow).length,
      upcoming: rows.filter((q) => q.event?.date > tomorrow).length,
    };
  }, [rows]);
  const filtered = useMemo(() => {
    const today = localDate();
    const tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    const tomorrow = localDate(tomorrowDate);
    let result = rows.filter((q) => {
      const haystack = [
        q.quotationId,
        q.customer?.name,
        q.customer?.mobile,
        q.event?.name,
      ]
        .join(" ")
        .toLowerCase();
      const matchesSearch = haystack.includes(search.toLowerCase());
      const matchesStatus = status === "All Status" || q.status === status;
      const date = q.event?.date || "";
      const reminderDate = q.reminder?.date || "";
      const matchesDate =
        dateFilter === "All Dates" ||
        (dateFilter === "Reminder Today" && reminderDate === today) ||
        (dateFilter === "Reminder Upcoming" && reminderDate > today) ||
        (dateFilter === "No Reminder" && !reminderDate) ||
        (dateFilter === "Overdue" &&
          date < today &&
          !["Confirm", "Fail"].includes(q.status)) ||
        (dateFilter === "Today" && date === today) ||
        (dateFilter === "Tomorrow" && date === tomorrow) ||
        (dateFilter === "Upcoming" && date > tomorrow);
      return matchesSearch && matchesStatus && matchesDate;
    });
    result = [...result].sort((a, b) =>
      sort === "amount"
        ? Number(b.pricing?.finalAmount || 0) -
          Number(a.pricing?.finalAmount || 0)
        : sort === "event"
        ? String(b.event?.date || "").localeCompare(String(a.event?.date || ""))
        : Number(b.audit?.createdAt || 0) - Number(a.audit?.createdAt || 0)
    );
    return result;
  }, [rows, search, status, dateFilter, sort]);
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const openNew = () => {
    setActive(null);
    setModal("form");
  };
  const openEdit = (quotation) => {
    setActive(quotation);
    setModal("form");
  };
  const save = async (payload) => {
    setSaving(true);
    setError("");
    try {
      if (active?.key) await updateQuotation(active.key, payload, user, active);
      else await createQuotation(payload, user);
      setNotice(active?.key ? "Quotation updated successfully." : "Quotation created successfully.");
      setModal("message");
      await refresh();
    } catch (e) {
      setError(
        e.message ||
          "Quotation could not be saved. Your form values are still available; please retry."
      );
    } finally {
      setSaving(false);
    }
  };
  const remove = (quotation) => {
    setPendingDelete(quotation);
    setDeleteReason("");
    setModal("delete");
  };
  const confirmDelete = async () => {
    if (!pendingDelete) return;
    if (!deleteReason.trim()) {
      setError("Please enter a reason for moving this quotation to Old Quotations.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await moveQuotationToOld(pendingDelete.key, user, deleteReason, pendingDelete);
      setModal("");
      setPendingDelete(null);
      setDeleteReason("");
      setNotice("Quotation moved to Old Quotations.");
      await refresh();
    } catch (e) {
      setError(e.message || "Could not move quotation to Old Quotations.");
    } finally {
      setSaving(false);
    }
  };
  const showDetails = (quotation) => {
    setActive(quotation);
    setModal("details");
  };
  const exportHtml = async () => {
    setError("");
    try { await downloadQuotationHtml(active); }
    catch (e) {
      setError(e.message || "Could not download quotation HTML.");
      setModal("");
    }
  };
  const exportPdf = async () => {
    setError("");
    try { await downloadQuotationPdf(active); }
    catch (e) {
      setError(e.message || "Could not download quotation PDF.");
      setModal("");
    }
  };
  const doShareHtml = async () => {
    try {
      const result = await shareQuotationHtml(active);
      if (result?.downloaded) { setNotice("The HTML file was downloaded. If the share sheet did not open, attach the downloaded file in WhatsApp."); setModal("message"); }
    } catch (e) {
      if (e?.name !== "AbortError") {
        setError(e.message || "Could not share quotation HTML.");
        setModal("");
      }
    }
  };
  const doSharePdf = async () => {
    try {
      const result = await shareQuotationPdf(active);
      if (result?.downloaded) { setNotice("The PDF file was downloaded. If the share sheet did not open, attach the downloaded file in WhatsApp."); setModal("message"); }
    } catch (e) {
      if (e?.name !== "AbortError") {
        setError(e.message || "Could not share quotation PDF.");
        setModal("");
      }
    }
  };
  return (
    <PageContainer>
      
      <div className="quotation-page">
        <div className="quote-toolbar justify-content-center">
          
          <button className="btn btn-warning btn-lg rounded-5" onClick={openNew}>
            ＋ New Quotation
          </button>
        </div>
        {error && <div className="quote-inline-message quote-inline-message--error" role="alert">{error}<button type="button" aria-label="Dismiss" onClick={() => setError("")}>×</button></div>}
        <div className="quote-date-stats">
          {[
            { key: "Overdue", count: dateCounts.overdue, style: "overdue" },
            { key: "Today", count: dateCounts.today, style: "today" },
            { key: "Tomorrow", count: dateCounts.tomorrow, style: "tomorrow" },
            { key: "Upcoming", count: dateCounts.upcoming, style: "upcoming" },
          ].map((item) => (
            <button
              key={item.key}
              className={`quote-stat quote-stat--${item.style} ${
                dateFilter === item.key ? "active" : ""
              }`}
              onClick={() => {
                setDateFilter(dateFilter === item.key ? "All Dates" : item.key);
                setPage(1);
              }}
            >
              {item.key}: <strong>{item.count}</strong>
            </button>
          ))}
        </div>
        <div className="quote-filters">
          <input
            className="form-control"
            placeholder="Search quotation, customer, mobile, event…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <select
            className="form-select"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option>All Status</option>
            <option>Enquiry</option>
            <option>Pending</option>
            <option>Confirm</option>
            <option>Fail</option>
          </select>
          <select
            className="form-select"
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setPage(1);
            }}
          >
            <option>All Dates</option>
            <option>Overdue</option>
            <option>Today</option>
            <option>Tomorrow</option>
            <option>Upcoming</option>
            <option>Reminder Today</option>
            <option>Reminder Upcoming</option>
            <option>No Reminder</option>
          </select>
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="event">Event date</option>
            <option value="amount">Amount high to low</option>
          </select>
          <button
            className="btn btn-outline-secondary"
            onClick={() => {
              setSearch("");
              setStatus("All Status");
              setDateFilter("All Dates");
              setSort("newest");
              setPage(1);
            }}
          >
            Reset
          </button>
        </div>
        <div className="quote-table-meta">
          <span>
            {loading
              ? "Loading quotations…"
              : `${filtered.length} quotation(s)`}
          </span>
          <label>
            Rows{" "}
            <select
              className="form-select form-select-sm"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
            >
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </label>
        </div>
        {loading ? (
          <div className="quote-loading">Loading quotation records…</div>
        ) : (
          <QuotationTable
            rows={visible}
            onView={showDetails}
            onEdit={openEdit}
            onDelete={remove}
          />
        )}
        <div className="quote-pagination">
          <button
            className="btn btn-sm btn-outline-secondary"
            disabled={page <= 1}
            onClick={() => setPage((v) => v - 1)}
          >
            Previous
          </button>
          <span>
            Page {page} of {Math.max(1, Math.ceil(filtered.length / pageSize))}
          </span>
          <button
            className="btn btn-sm btn-outline-secondary"
            disabled={page >= Math.ceil(filtered.length / pageSize)}
            onClick={() => setPage((v) => v + 1)}
          >
            Next
          </button>
        </div>
      </div>
      <Modal
        open={modal === "form"}
        onClose={() => !saving && setModal("")}
        title={
          active?.key ? `Edit ${active.quotationId}` : "Create New Quotation"
        }
        size="md"
        closeOnBackdrop={false} closeOnEscape={false}
      >
        <QuotationForm
          key={active?.key || "new-quotation"}
          initialValue={active}
          onSave={save}
          onCancel={() => setModal("")}
          saving={saving}
        />
      </Modal>
      <Modal
        open={modal === "details"}
        onClose={() => setModal("")}
        title={`Quotation details · ${active?.quotationId || ""}`}
        size="lg"
      >
        <QuotationDetails
          quotation={active}
          onClose={() => setModal("")}
          onEdit={() => openEdit(active)}
          onShareHtml={doShareHtml}
          onSharePdf={doSharePdf}
          onDownloadHtml={exportHtml}
          onDownloadPdf={exportPdf}
        />
      </Modal>
      <Modal open={modal === "message"} onClose={() => { setModal(""); setNotice(""); }} title="Completed" size="sm" confirmBeforeClose={false}>
        <div className="text-center py-3"><div className="text-success fs-1 mb-2"><i className="bi bi-check-circle-fill" /></div><p className="mb-3">{notice}</p><button className="btn btn-warning" onClick={() => { setModal(""); setNotice(""); }}>Done</button></div>
      </Modal>
      <Modal
        open={modal === "delete"}
        onClose={() => !saving && setModal("")}
        title={`Move ${pendingDelete?.quotationId || "quotation"} to Old Quotations`}
        size="md"
        closeOnBackdrop={false}
        closeOnEscape={false}
      >
        <div className="quotation-form">
          <p className="text-muted">This quotation will be moved out of the active list and retained in Old Quotations with the reason and user details.</p>
          <label className="form-label quote-field">Reason for deletion / archive <span className="text-danger">*</span>
            <textarea className="form-control" rows="4" value={deleteReason} onChange={(event) => setDeleteReason(event.target.value)} placeholder="Enter the reason…" />
          </label>
          <div className="d-flex justify-content-end gap-2 mt-3">
            <button type="button" data-modal-close className="btn btn-outline-secondary" disabled={saving} onClick={() => setModal("")}>Cancel</button>
            <button type="button" className="btn btn-danger" disabled={saving || !deleteReason.trim()} onClick={confirmDelete}>{saving ? "Moving…" : "Confirm & Move"}</button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
}
