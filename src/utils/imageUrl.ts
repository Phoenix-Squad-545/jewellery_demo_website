const THUMB_FOLDERS = new Set([
  "necklace",
  "chutti",
  "headset",
  "longharam",
  "bangals",
  "jimmiki",
  "mattal",
  "rakodi",
  "earrings",
]);

/**
 * Returns the lightweight 900px WebP thumbnail URL for category/gallery grids
 * while keeping the original full-resolution /images/* files untouched.
 */
export function getThumbUrl(src: string): string {
  if (!src || !src.startsWith("/images/")) return src;
  const parts = src.slice("/images/".length).split("/");
  if (parts.length === 2 && THUMB_FOLDERS.has(parts[0])) {
    return `/thumbs/${parts[0]}/${parts[1]}`;
  }
  return src;
}
