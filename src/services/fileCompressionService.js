/**
 * Shared browser-side file compression and validation.
 * Images are recompressed with Canvas. PDFs are preserved byte-for-byte because
 * rasterizing/rebuilding PDFs requires a dedicated PDF engine; oversized PDFs fail
 * with an actionable message rather than being silently corrupted.
 */
export const DEFAULT_MAX_FILE_SIZE = 100 * 1024;

const readAsDataURL = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new Error("Could not read the selected file."));
  reader.readAsDataURL(blob);
});
const loadImage = (file) => new Promise((resolve, reject) => {
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => { URL.revokeObjectURL(url); resolve(image); };
  image.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Could not open this image file.")); };
  image.src = url;
});
const canvasBlob = (canvas, type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

export async function compressImageFile(file, {
  maxBytes = DEFAULT_MAX_FILE_SIZE,
  maxWidth = 1600,
  maxHeight = 1600,
  minQuality = 0.35,
} = {}) {
  if (!file || !file.type?.startsWith("image/")) throw new Error("Please select an image.");
  if (file.size <= maxBytes) return file;
  const image = await loadImage(file);
  const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Image compression is not supported in this browser.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const outputType = file.type === "image/png" ? "image/jpeg" : file.type;
  let best = null;
  for (let quality = 0.86; quality >= minQuality; quality -= 0.08) {
    const blob = await canvasBlob(canvas, outputType, quality);
    if (!blob) continue;
    best = blob;
    if (blob.size <= maxBytes) break;
  }
  if (!best || best.size > maxBytes) throw new Error("This image could not be compressed below 100 KB. Please choose a smaller image.");
  const extension = outputType === "image/png" ? "png" : outputType === "image/webp" ? "webp" : "jpg";
  const base = file.name.replace(/\.[^.]+$/, "") || "receipt";
  return new File([best], `${base}.${extension}`, { type: outputType, lastModified: Date.now() });
}

export async function prepareUploadFile(file, { maxBytes = DEFAULT_MAX_FILE_SIZE, allowedTypes = ["image/jpeg", "image/png", "image/webp", "application/pdf"] } = {}) {
  if (!file) throw new Error("Please select a file.");
  if (!allowedTypes.includes(file.type)) throw new Error("Only JPG, PNG, WEBP or PDF files are supported.");
  if (file.type === "application/pdf") {
    if (file.size > maxBytes) throw new Error("This PDF is larger than 100 KB. Please compress the PDF externally and select it again. Image files are compressed automatically.");
    return file;
  }
  return compressImageFile(file, { maxBytes });
}

export async function fileToDataUrl(file) {
  return readAsDataURL(file);
}

export async function resolveImageForHtml(source, fallback = "") {
  if (!source) return fallback;
  if (source.startsWith("data:")) return source;
  try {
    const response = await fetch(source, { mode: "cors" });
    if (!response.ok) throw new Error("Image fetch failed");
    const blob = await response.blob();
    if (!blob.type.startsWith("image/")) throw new Error("Invalid image content");
    return await readAsDataURL(blob);
  } catch {
    // A cross-origin image may block fetch while still allowing a normal <img>
    // request. Preserve the original URL so the generated HTML can load it.
    return source || fallback;
  }
}

// Public generic entry point for any file-upload workflow in the application.
export async function compressFile(file, options = {}) {
  return prepareUploadFile(file, options);
}
