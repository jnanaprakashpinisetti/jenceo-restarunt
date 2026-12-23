import { get, onValue, push, ref, runTransaction, update } from "firebase/database";
import { getDownloadURL, ref as storageRef, uploadBytes } from "firebase/storage";
import { database, storage } from "../../../../firebase/firebaseConfig";
import { databasePath } from "../../../../config/databasePaths";
import { prepareUploadFile } from "../../../../services/fileCompressionService";

const COLLECTION_PATH = databasePath("Quotations");
const ORDER_HISTORY_PATH = databasePath("OrderHistory");
const OLD_QUOTATIONS_PATH = databasePath("OldQuotations");

const requireDatabase = () => {
  if (!database) throw new Error("Firebase Realtime Database is not configured.");
};
const actor = (user) => ({
  uid: user?.uid || "",
  name: user?.displayName || user?.name || user?.email || "System",
  role: user?.role || "",
});
const nowEntry = (action, user, comments = "") => ({
  action, at: Date.now(), by: actor(user), comments: String(comments || ""),
});
const asNumber = (value) => Math.max(0, Number(value) || 0);

async function nextQuotationId(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  const sequencePath = databasePath("Quotations/Sequences", `${year}-${month}`);
  const transaction = await runTransaction(ref(database, sequencePath), (current) => (Number(current) || 0) + 1);
  if (!transaction.committed) throw new Error("Could not reserve a quotation number. Please try again.");
  return `QT-${year}-${month}-${String(Number(transaction.snapshot.val())).padStart(2, "0")}`;
}

async function uploadOrderReceipt(file, quotationId, sequence = 1) {
  if (!file) throw new Error("Receipt upload is required.");
  if (!storage) throw new Error("Firebase Storage is not configured. Please check VITE_FIREBASE_STORAGE_BUCKET.");
  const safeFile = await prepareUploadFile(file, {
    maxBytes: 100 * 1024,
    allowedTypes: ["image/jpeg", "application/pdf"],
  });
  const extension = safeFile.type === "application/pdf" ? "pdf" : safeFile.type === "image/png" ? "png" : safeFile.type === "image/webp" ? "webp" : "jpg";
  const safeId = String(quotationId).replace(/[^a-zA-Z0-9_-]/g, "_");
  const fileName = `${safeId}_${String(sequence).padStart(2, "0")}.${extension}`;
  const path = `Restaurant-Admin/Orders/${fileName}`;
  const target = storageRef(storage, path);
  const snapshot = await uploadBytes(target, safeFile, { contentType: safeFile.type });
  const url = await getDownloadURL(snapshot.ref);
  return { fileName, path, url, contentType: safeFile.type, size: safeFile.size, uploadedAt: Date.now() };
}

async function confirmOrderRecord(key, record, user, receiptFile, existingOrder = null) {
  const now = Date.now();
  const receipt = await uploadOrderReceipt(receiptFile, record.quotationId, (existingOrder?.receipts?.length || 0) + 1);
  const advance = asNumber(record.pricing?.advancePayment);
  const finalAmount = asNumber(record.pricing?.finalAmount);
  const balance = Math.max(0, finalAmount - advance);
  const initialPayment = {
    id: `ADV-${now}`,
    amount: advance,
    paymentThrough: record.paymentThrough,
    receipt,
    reasonForDifference: "",
    paidAt: now,
    paidBy: actor(user),
    type: "Advance",
  };
  const order = {
    ...record,
    status: "Confirm",
    orderStatus: "Confirmed",
    pricing: { ...record.pricing, advancePayment: advance, balance },
    receipts: [...(existingOrder?.receipts || []), receipt],
    paymentRecords: [...(existingOrder?.paymentRecords || []), initialPayment],
    totalPaid: asNumber(existingOrder?.totalPaid) + advance,
    balance,
    movedToOrderHistoryAt: existingOrder?.movedToOrderHistoryAt || now,
    audit: { ...(record.audit || {}), updatedAt: now, updatedBy: actor(user) },
  };
  return order;
}

export async function getQuotations() {
  requireDatabase();
  const snapshot = await get(ref(database, COLLECTION_PATH));
  if (!snapshot.exists()) return [];
  const all = Object.entries(snapshot.val() || {})
    .filter(([, value]) => value && typeof value === "object" && value.quotationId)
    .map(([key, value]) => ({ key, ...value }));
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const expiredFailed = all.filter((item) => item.status === "Fail" && item.event?.date && item.event.date < todayKey);
  const legacyConfirmed = all.filter((item) => item.status === "Confirm");
  if (expiredFailed.length || legacyConfirmed.length) {
    const updates = {};
    for (const item of expiredFailed) {
      const now = Date.now();
      const reason = "Due to End of event System automatically deleted from the Quotation";
      updates[`${OLD_QUOTATIONS_PATH}/${item.key}`] = {
        ...item, isDeleted: true,
        deletion: { reason, at: now, by: actor({ name: "System" }) },
        deletedAt: now, deletedBy: actor({ name: "System" }),
        history: [...(item.history || []), nowEntry("Automatically moved to Old Quotations after event date", { name: "System" }, reason)],
      };
      updates[`${COLLECTION_PATH}/${item.key}`] = null;
    }
    for (const item of legacyConfirmed) {
      const now = Date.now();
      const advance = asNumber(item.pricing?.advancePayment);
      const finalAmount = asNumber(item.pricing?.finalAmount);
      updates[`${ORDER_HISTORY_PATH}/${item.key}`] = {
        ...item, status: "Confirm", orderStatus: "Confirmed",
        pricing: { ...item.pricing, balance: Math.max(0, finalAmount - advance) },
        totalPaid: advance, balance: Math.max(0, finalAmount - advance),
        paymentRecords: item.paymentRecords || [],
        receipts: item.receipts || [],
        movedToOrderHistoryAt: item.movedToOrderHistoryAt || now,
      };
      updates[`${COLLECTION_PATH}/${item.key}`] = null;
    }
    await update(ref(database), updates);
  }
  return all
    .filter((item) => item.status !== "Confirm" && !expiredFailed.some((expired) => expired.key === item.key))
    .sort((a, b) => Number(b.audit?.createdAt || 0) - Number(a.audit?.createdAt || 0));
}

export async function getOldQuotations() {
  requireDatabase();
  const snapshot = await get(ref(database, OLD_QUOTATIONS_PATH));
  if (!snapshot.exists()) return [];
  return Object.entries(snapshot.val() || {})
    .map(([key, value]) => ({ key, ...value }))
    .sort((a, b) => Number(b.deletedAt || b.audit?.updatedAt || 0) - Number(a.deletedAt || a.audit?.updatedAt || 0));
}

export async function getOrderHistory() {
  requireDatabase();
  const snapshot = await get(ref(database, ORDER_HISTORY_PATH));
  if (!snapshot.exists()) return [];
  return Object.entries(snapshot.val() || {})
    .map(([key, value]) => ({ key, ...value }))
    .sort((a, b) => Number(b.movedToOrderHistoryAt || b.audit?.updatedAt || 0) - Number(a.movedToOrderHistoryAt || a.audit?.updatedAt || 0));
}

function mapSnapshot(snapshot, sortField) {
  if (!snapshot.exists()) return [];
  return Object.entries(snapshot.val() || {})
    .map(([key, value]) => ({ key, ...value }))
    .sort((a, b) => Number(b[sortField] || b.audit?.updatedAt || b.audit?.createdAt || 0) - Number(a[sortField] || a.audit?.updatedAt || a.audit?.createdAt || 0));
}

// Realtime Database subscriptions keep multiple signed-in users in sync.
export function subscribeQuotations(callback, onError = () => {}) {
  requireDatabase();
  return onValue(ref(database, COLLECTION_PATH), (snapshot) => {
    const rows = mapSnapshot(snapshot, "audit.createdAt").filter((item) => item.quotationId && item.status !== "Confirm");
    callback(rows);
  }, onError);
}

export function subscribeOldQuotations(callback, onError = () => {}) {
  requireDatabase();
  return onValue(ref(database, OLD_QUOTATIONS_PATH), (snapshot) => callback(mapSnapshot(snapshot, "deletedAt")), onError);
}

export function subscribeOrderHistory(callback, onError = () => {}) {
  requireDatabase();
  return onValue(ref(database, ORDER_HISTORY_PATH), (snapshot) => callback(mapSnapshot(snapshot, "movedToOrderHistoryAt")), onError);
}

export async function updateOrderFeedback(key, rating, comments, user, order) {
  requireDatabase();
  if (!key) throw new Error("Order key is missing.");
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
  const feedback = { rating: safeRating, comments: String(comments || "").trim(), updatedAt: Date.now(), updatedBy: actor(user) };
  const updated = { ...order, feedback, rating: safeRating, feedbackComments: feedback.comments, audit: { ...(order.audit || {}), updatedAt: feedback.updatedAt, updatedBy: actor(user) } };
  await update(ref(database), { [`${ORDER_HISTORY_PATH}/${key}`]: updated });
  return updated;
}

export async function createQuotation(payload, user) {
  requireDatabase();
  const now = Date.now();
  const quotationId = await nextQuotationId(new Date(now));
  const by = actor(user);
  const comment = String(payload.newComment ?? payload.comments ?? "").trim();
  const { newComment, receiptFile, ...cleanPayload } = payload;
  const record = {
    ...cleanPayload,
    comments: comment,
    commentHistory: comment ? [{ text: comment, at: now, by }] : [],
    quotationId,
    isDeleted: false,
    audit: { createdAt: now, createdBy: by, updatedAt: now, updatedBy: by },
    history: [nowEntry("Created", user, comment)],
  };
  const child = push(ref(database, COLLECTION_PATH));
  if (record.status === "Confirm") {
    const order = await confirmOrderRecord(child.key, record, user, receiptFile);
    await update(ref(database), {
      [`${ORDER_HISTORY_PATH}/${child.key}`]: order,
      [`${COLLECTION_PATH}/${child.key}`]: null,
    });
    return { key: child.key, ...order };
  }
  await update(ref(database), { [`${COLLECTION_PATH}/${child.key}`]: record });
  return { key: child.key, ...record };
}

export async function updateQuotation(key, payload, user, previous) {
  requireDatabase();
  if (!key) throw new Error("Quotation key is missing; update was cancelled.");
  const now = Date.now();
  const by = actor(user);
  const newComment = String(payload.newComment || "").trim();
  const { newComment: ignored, key: ignoredKey, receiptFile, ...cleanPayload } = payload;
  const commentHistory = [...(previous?.commentHistory || [])];
  if (!commentHistory.length && previous?.comments) {
    commentHistory.push({ text: previous.comments, at: previous.audit?.createdAt || now, by: previous.audit?.createdBy || actor(user) });
  }
  if (newComment) commentHistory.push({ text: newComment, at: now, by });
  const patch = {
    ...cleanPayload,
    comments: previous?.comments || "",
    latestComment: newComment || previous?.latestComment || "",
    commentHistory,
    audit: { ...(previous?.audit || {}), updatedAt: now, updatedBy: by },
    history: [...(previous?.history || []), nowEntry("Updated", user, newComment)],
  };
  const merged = { ...(previous || {}), ...patch, key };
  if (merged.status === "Confirm") {
    const order = await confirmOrderRecord(key, merged, user, receiptFile);
    await update(ref(database), {
      [`${ORDER_HISTORY_PATH}/${key}`]: order,
      [`${COLLECTION_PATH}/${key}`]: null,
    });
    return order;
  }
  await update(ref(database), { [`${COLLECTION_PATH}/${key}`]: patch });
  return merged;
}

export async function recordOrderPayment(key, payload, user, order) {
  requireDatabase();
  if (!key) throw new Error("Order key is missing.");
  const balance = asNumber(order?.balance ?? order?.pricing?.balance);
  const amount = asNumber(payload.amountPaid);
  if (amount <= 0) throw new Error("Amount paid must be greater than zero.");
  if (!payload.paymentThrough) throw new Error("Please select the payment method.");
  if (Math.abs(amount - balance) > 0.009 && !String(payload.reasonForDifference || "").trim()) {
    throw new Error("Please enter a reason when the amount paid differs from the balance.");
  }
  const receipt = await uploadOrderReceipt(payload.receiptFile, order.quotationId, (order.receipts?.length || 0) + 1);
  const now = Date.now();
  const payment = {
    id: `PAY-${now}`,
    amount,
    paymentThrough: payload.paymentThrough,
    reasonForDifference: String(payload.reasonForDifference || "").trim(),
    receipt,
    paidAt: now,
    paidBy: actor(user),
    type: "Balance / Additional payment",
  };
  const totalPaid = asNumber(order.totalPaid ?? order.pricing?.advancePayment) + amount;
  const nextBalance = Math.max(0, asNumber(order.pricing?.finalAmount) - totalPaid);
  const updated = {
    ...order,
    totalPaid,
    balance: nextBalance,
    pricing: { ...order.pricing, balance: nextBalance },
    receipts: [...(order.receipts || []), receipt],
    paymentRecords: [...(order.paymentRecords || []), payment],
    audit: { ...(order.audit || {}), updatedAt: now, updatedBy: actor(user) },
  };
  await update(ref(database), { [`${ORDER_HISTORY_PATH}/${key}`]: updated });
  return updated;
}

export async function moveQuotationToOld(key, user, reason, quotation) {
  requireDatabase();
  if (!key) throw new Error("Quotation key is missing.");
  if (!String(reason || "").trim()) throw new Error("Please enter a deletion reason.");
  const now = Date.now();
  const archived = {
    ...quotation,
    isDeleted: true,
    deletion: { reason: String(reason).trim(), at: now, by: actor(user) },
    deletedAt: now,
    deletedBy: actor(user),
    history: [...(quotation?.history || []), nowEntry("Moved to Old Quotations", user, reason)],
  };
  await update(ref(database), {
    [`${COLLECTION_PATH}/${key}`]: null,
    [`${OLD_QUOTATIONS_PATH}/${key}`]: archived,
  });
  return archived;
}
export async function softDeleteQuotation(key, user, reason, quotation) {
  return moveQuotationToOld(key, user, reason, quotation);
}
