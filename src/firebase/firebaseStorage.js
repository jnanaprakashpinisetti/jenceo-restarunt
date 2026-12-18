import { storage } from "./firebaseConfig";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

export const RESTAURANT_STORAGE_ROOT = "Restaurant-Admin";

function normalizeStoragePath(path) {
  const clean = String(path || "")
    .replace(/^\/+|\/+$/g, "")
    .replace(/\/+/g, "/");
  if (!clean) throw new Error("A storage file path is required.");
  if (clean === RESTAURANT_STORAGE_ROOT || clean.startsWith(`${RESTAURANT_STORAGE_ROOT}/`)) {
    return clean;
  }
  return `${RESTAURANT_STORAGE_ROOT}/${clean}`;
}

function storageRef(path) {
  if (!storage) throw new Error("Firebase Storage is not configured.");
  return ref(storage, normalizeStoragePath(path));
}

export async function uploadFile(path, file, metadata) {
  if (!(file instanceof File)) throw new TypeError("uploadFile expects a File.");
  const result = await uploadBytes(storageRef(path), file, metadata);
  return {
    fullPath: result.ref.fullPath,
    downloadURL: await getDownloadURL(result.ref),
  };
}

export async function getFileURL(path) {
  return getDownloadURL(storageRef(path));
}

export async function deleteFile(path) {
  return deleteObject(storageRef(path));
}
