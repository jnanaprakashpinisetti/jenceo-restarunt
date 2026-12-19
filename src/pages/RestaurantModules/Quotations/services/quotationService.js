import { get, push, ref, runTransaction, set, update } from "firebase/database";
import { database } from "../../../../firebase/firebaseConfig";
import { databasePath } from "../../../../config/databasePaths";

const COLLECTION_PATH = databasePath("Quotations");
const collectionRef = () => {
  if (!database) throw new Error("Firebase Realtime Database is not configured.");
  return ref(database, COLLECTION_PATH);
};
const actor = (user) => ({ uid: user?.uid || "", name: user?.displayName || user?.email || "Unknown user", role: user?.role || "" });

export async function getQuotations() {
  const snapshot = await get(collectionRef());
  if (!snapshot.exists()) return [];
  return Object.entries(snapshot.val() || {}).map(([key, value]) => ({ key, ...value })).filter((item) => !item.isDeleted).sort((a, b) => Number(b.audit?.createdAt || 0) - Number(a.audit?.createdAt || 0));
}

async function nextQuotationId(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  const sequencePath = databasePath("Quotations/Sequences", `${year}-${month}`);
  const transaction = await runTransaction(ref(database, sequencePath), (current) => (Number(current) || 0) + 1);
  if (!transaction.committed) throw new Error("Could not reserve a quotation number. Please try again.");
  const sequence = Number(transaction.snapshot.val());
  return `QT-${month}-${year}-${String(sequence).padStart(2, "0")}`;
}

export async function createQuotation(payload, user) {
  const now = Date.now();
  const quotationId = await nextQuotationId(new Date(now));
  const record = {
    ...payload, quotationId, isDeleted: false,
    audit: { createdAt: now, createdBy: actor(user), updatedAt: now, updatedBy: actor(user) },
    history: [{ action: "Created", at: now, by: actor(user), comments: payload.comments || "" }],
  };
  const child = push(collectionRef());
  await set(child, record);
  return { key: child.key, ...record };
}

export async function updateQuotation(key, payload, user, previous) {
  const now = Date.now();
  const history = [...(previous?.history || []), { action: "Updated", at: now, by: actor(user), comments: payload.comments || "" }];
  const patch = { ...payload, audit: { ...(previous?.audit || {}), updatedAt: now, updatedBy: actor(user) }, history };
  await update(ref(database, `${COLLECTION_PATH}/${key}`), patch);
  return { ...previous, ...patch, key };
}

export async function softDeleteQuotation(key, user) {
  const now = Date.now();
  await update(ref(database, `${COLLECTION_PATH}/${key}`), { isDeleted: true, deletedAt: now, deletedBy: actor(user) });
}
