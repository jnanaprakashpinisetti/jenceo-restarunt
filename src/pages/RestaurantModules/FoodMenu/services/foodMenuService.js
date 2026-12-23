import { get, onValue, ref, set } from "firebase/database";
import { getDownloadURL, ref as storageRef, uploadBytes } from "firebase/storage";
import { database, storage } from "../../../../firebase/firebaseConfig";
import { databasePath } from "../../../../config/databasePaths";


async function compressFoodMenuImage(file, maxBytes = 150 * 1024) {
  if (!file || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Choose a JPG, PNG or WEBP image.");
  }
  if (file.size <= maxBytes) return file;
  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await new Promise((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Could not open this image file."));
      element.src = objectUrl;
    });
    let scale = Math.min(1, 1400 / image.width, 1400 / image.height);
    const outputType = file.type; // Keep PNG transparency and the original image format.
    let best = null;
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Image compression is not supported in this browser.");
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, outputType, outputType === "image/png" ? undefined : 0.84 - attempt * 0.07));
      if (!blob) throw new Error("Could not compress this image.");
      best = blob;
      if (blob.size <= maxBytes) break;
      scale *= 0.78;
    }
    if (!best || best.size > maxBytes) {
      throw new Error("This image cannot be reduced below 150 KB while keeping its original format. Please choose a smaller image.");
    }
    const extension = outputType === "image/png" ? "png" : outputType === "image/webp" ? "webp" : "jpg";
    const base = file.name.replace(/\.[^.]+$/, "") || "food-item";
    return new File([best], `${base}.${extension}`, { type: outputType, lastModified: Date.now() });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export const FOOD_MENU_CATEGORIES = ["Veg", "Nonveg", "Breakfast", "Sweets", "Drinks", "Snacks", "Beverage", "Live"];
const FOOD_MENU_PATH = databasePath("Food Menu");

export function createFoodItemKey(name) {
  const key = String(name || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!key) throw new Error("Enter a valid English item name.");
  return key;
}

export async function getFoodMenu() {
  if (!database) throw new Error("Firebase Realtime Database is not configured.");
  const snapshot = await get(ref(database, FOOD_MENU_PATH));
  return normalizeFoodMenu(snapshot.val());
}

export function subscribeFoodMenu(onChange, onError) {
  if (!database) {
    onError?.(new Error("Firebase Realtime Database is not configured."));
    return () => {};
  }
  return onValue(ref(database, FOOD_MENU_PATH), (snapshot) => onChange(normalizeFoodMenu(snapshot.val())), onError);
}

export function normalizeFoodMenu(value) {
  return Object.entries(value || {}).flatMap(([category, items]) =>
    Object.entries(items || {}).map(([key, item]) => ({
      key,
      category,
      ...item,
      name: item?.name || { en: key, te: "" },
      subCategory: item?.subCategory || { en: "", te: "" },
    }))
  ).sort((a, b) => a.category.localeCompare(b.category) || a.name.en.localeCompare(b.name.en));
}

export async function saveFoodMenuItem({ category, description = "", subCategory, name, imageFile, existingItem = null }) {
  if (!database || !storage) throw new Error("Firebase Database or Storage is not configured.");
  if (!FOOD_MENU_CATEGORIES.includes(category)) throw new Error("Select a valid food category.");
  const key = createFoodItemKey(name.en);
  if (!name.en?.trim()) throw new Error("English item name is required.");
  if (!imageFile && !existingItem?.imageUrl) throw new Error("Food image is required.");

  let imageUrl = existingItem?.imageUrl || "";
  let imagePath = existingItem?.imagePath || "";
  let imageSize = existingItem?.imageSize || null;
  if (imageFile) {
    const compressed = await compressFoodMenuImage(imageFile, 150 * 1024);
    const extension = compressed.type === "image/png" ? "png" : compressed.type === "image/webp" ? "webp" : "jpg";
    imagePath = `Restaurant-Admin/Food-Images/${category}/${key}.${extension}`;
    const uploaded = await uploadBytes(storageRef(storage, imagePath), compressed, {
      contentType: compressed.type,
      cacheControl: "public,max-age=31536000",
      customMetadata: { category, itemKey: key, originalName: imageFile.name },
    });
    imageUrl = await getDownloadURL(uploaded.ref);
    imageSize = compressed.size;
  }

  const now = Date.now();
  const record = {
    category,
    description: String(description || "").trim(),
    subCategory: { en: String(subCategory.en || "").trim(), te: String(subCategory.te || "").trim() },
    name: { en: String(name.en).trim(), te: String(name.te || "").trim() },
    imageUrl,
    imagePath,
    imageSize,
    createdAt: existingItem?.createdAt || now,
    updatedAt: now,
  };
  // Deterministic English item-name key; saving the same name updates the same item.
  await set(ref(database, `${FOOD_MENU_PATH}/${category}/${key}`), record);
  return { key, ...record };
}

export function foodMenuDatabasePath() { return FOOD_MENU_PATH; }
