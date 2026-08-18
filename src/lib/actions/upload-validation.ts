const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8MB

export function assertValidImageFile(file: File) {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Images must be JPEG, PNG, WEBP or GIF.");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Images must be 8MB or smaller.");
  }
}
