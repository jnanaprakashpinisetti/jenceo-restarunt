import { get, push, ref, runTransaction, update } from "firebase/database";
import { database } from "../../../../firebase/firebaseConfig";
import { databasePath } from "../../../../config/databasePaths";

const COLLECTION_PATH = databasePath("Quotations");
const ORDER_HISTORY_PATH = databasePath("OrderHistory");
const OLD_QUOTATIONS_PATH = databasePath("OldQuotations");
const collectionRef = () => {
  if (!database) throw new Error("Firebase Realtime Database is not configured.");
  return ref(database, COLLECTION_PATH);
};
const actor = (user) => ({
  uid: user?.uid || "",
  name: user?.displayName || user?.name || user?.email || "Unknown user",
  role: user?.role || "",
});
const nowEntry = (action, user, comments = "") => ({
  action, at: Date.now(), by: actor(user), comments: String(comments || ""),
});

export async function getQuotations() {
  const snapshot = await get(collectionRef());
  if (!snapshot.exists()) return [];
  return Object.entries(snapshot.val() || {})
    .map(([key, value]) => ({ key, ...value }))
    .filter((item) => !item.isDeleted)
    .sort((a, b) => Number(b.audit?.createdAt || 0) - Number(a.audit?.createdAt || 0));
}
export async function getOldQuotations() {
  const snapshot = await get(ref(database, OLD_QUOTATIONS_PATH));
  if (!snapshot.exists()) return [];
  return Object.entries(snapshot.val() || {})
    .map(([key, value]) => ({ key, ...value }))
    .sort((a, b) => Number(b.deletedAt || b.audit?.updatedAt || 0) - Number(a.deletedAt || a.audit?.updatedAt || 0));
}
export async function getOrderHistory() {
  const snapshot = await get(ref(database, ORDER_HISTORY_PATH));
  if (!snapshot.exists()) return [];
  return Object.entries(snapshot.val() || {}).map(([key, value]) => ({ key, ...value }));
}
async function nextQuotationId(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  const sequencePath = databasePath("Quotations/Sequences", `${year}-${month}`);
  const transaction = await runTransaction(ref(database, sequencePath), (current) => (Number(current) || 0) + 1);
  if (!transaction.committed) throw new Error("Could not reserve a quotation number. Please try again.");
  return `QT-${month}-${year}-${String(Number(transaction.snapshot.val())).padStart(2, "0")}`;
}
export async function createQuotation(payload, user) {
  const now = Date.now();
  const quotationId = await nextQuotationId(new Date(now));
  const by = actor(user);
  const comment = String(payload.newComment ?? payload.comments ?? "").trim();
  const { newComment, ...cleanPayload } = payload;
  const record = {
    ...cleanPayload, comments: comment, commentHistory: comment ? [{ text: comment, at: now, by }] : [],
    quotationId, isDeleted: false,
    audit: { createdAt: now, createdBy: by, updatedAt: now, updatedBy: by },
    history: [nowEntry("Created", user, comment)],
  };
  const child = push(collectionRef());
  const updates = { [`${COLLECTION_PATH}/${child.key}`]: record };
  if (record.status === "Confirm") updates[`${ORDER_HISTORY_PATH}/${child.key}`] = { ...record, orderStatus: "Confirmed", movedToOrderHistoryAt: now };
  await update(ref(database), updates);
  return { key: child.key, ...record };
}
export async function updateQuotation(key, payload, user, previous) {
  if (!key) throw new Error("Quotation key is missing; update was cancelled.");
  const now = Date.now();
  const by = actor(user);
  const newComment = String(payload.newComment || "").trim();
  const { newComment: ignored, key: ignoredKey, ...cleanPayload } = payload;
  const commentHistory = [...(previous?.commentHistory || [])];
  if (!commentHistory.length && previous?.comments) {
    commentHistory.push({
      text: previous.comments,
      at: previous.audit?.createdAt || now,
      by: previous.audit?.createdBy || actor(user),
    });
  }
  if (newComment) commentHistory.push({ text: newComment, at: now, by });
  const history = [...(previous?.history || []), nowEntry("Updated", user, newComment)];
  const patch = {
    ...cleanPayload,
    comments: previous?.comments || "",
    latestComment: newComment || previous?.latestComment || "",
    commentHistory,
    audit: { ...(previous?.audit || {}), updatedAt: now, updatedBy: by },
    history,
  };
  const updates = { [`${COLLECTION_PATH}/${key}`]: patch };
  const merged = { ...(previous || {}), ...patch, key };
  if (merged.status === "Confirm") {
    updates[`${ORDER_HISTORY_PATH}/${key}`] = { ...merged, orderStatus: "Confirmed", movedToOrderHistoryAt: now };
  }
  await update(ref(database), updates);
  return merged;
}
export async function moveQuotationToOld(key, user, reason, quotation) {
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
