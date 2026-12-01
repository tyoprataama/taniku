// Kompres & validasi gambar di browser memakai Canvas (tanpa library tambahan).
// Hanya mengizinkan format gambar raster aman (menolak SVG yang dapat memuat skrip).

export const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export function isAllowedImageFile(file: File): boolean {
  return ALLOWED_IMAGE_TYPES.has(file.type);
}

export async function compressImage(
  file: File,
  opts: { maxDimension?: number; quality?: number; maxBytes?: number } = {},
): Promise<File> {
  if (!isAllowedImageFile(file)) {
    throw new Error("Format file harus JPG, PNG, atau WebP.");
  }

  const { maxDimension = 1280, quality = 0.8, maxBytes = 1_000_000 } = opts;

  const objectUrl = URL.createObjectURL(file);
  let img: HTMLImageElement;
  try {
    img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("File gambar tidak valid."));
      i.src = objectUrl;
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }

  let { width, height } = img;
  if (width >= height && width > maxDimension) {
    height = Math.round((height * maxDimension) / width);
    width = maxDimension;
  } else if (height > width && height > maxDimension) {
    width = Math.round((width * maxDimension) / height);
    height = maxDimension;
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, width);
  canvas.height = Math.max(1, height);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas tidak didukung browser ini.");
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  let q = quality;
  let blob = await canvasToBlob(canvas, q);
  while (blob && blob.size > maxBytes && q > 0.4) {
    q -= 0.1;
    blob = await canvasToBlob(canvas, q);
  }
  if (!blob) throw new Error("Gagal mengompresi gambar.");

  const safeBase =
    file.name
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .slice(0, 60) || "image";
  return new File([blob], `${safeBase}.jpg`, { type: "image/jpeg" });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  quality: number,
): Promise<Blob | null> {
  return new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/jpeg", quality),
  );
}

export function fileToDataUrl(file: File): Promise<string> {
  if (!isAllowedImageFile(file)) {
    return Promise.reject(new Error("Format file gambar tidak diizinkan."));
  }
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

const SAFE_DATA_IMAGE_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
const DRIVE_ID_RE = /^[A-Za-z0-9_-]{10,120}$/;

/**
 * Validasi & normalisasi URL gambar:
 * - Mengizinkan hanya skema `https:` (atau `http:` untuk localhost dev) serta
 *   `data:image/(jpeg|png|webp);base64,...` (menolak `javascript:`, `data:text/html`, SVG, dll).
 * - Mengonversi link share Google Drive menjadi thumbnail URL yang aman.
 */
export function normalizeImageUrl(url: string): string {
  const u = url.trim();
  if (!u) return "";
  if (SAFE_DATA_IMAGE_RE.test(u)) return u;

  let parsed: URL;
  try {
    parsed = new URL(u);
  } catch {
    return "";
  }

  const isAllowedHttp =
    parsed.protocol === "https:" ||
    (import.meta.env.DEV && parsed.protocol === "http:");
  if (!isAllowedHttp) return "";

  if (
    parsed.hostname === "drive.google.com" ||
    parsed.hostname === "www.drive.google.com"
  ) {
    const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
    const rawId = fileMatch?.[1] ?? parsed.searchParams.get("id") ?? "";
    if (DRIVE_ID_RE.test(rawId)) {
      return `https://drive.google.com/thumbnail?id=${encodeURIComponent(rawId)}&sz=w1000`;
    }
  }

  return parsed.toString();
}
