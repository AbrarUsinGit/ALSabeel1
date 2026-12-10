// Cloudinary delivery helpers. They inject on-the-fly optimisation
// (automatic format + quality, width limit) into Cloudinary URLs.
// Non-Cloudinary URLs are returned untouched.

const MARKER = '/image/upload/';

export function optimizeImage(url, width = 800) {
  if (!url || typeof url !== 'string' || !url.includes('res.cloudinary.com') || !url.includes(MARKER)) {
    return url;
  }
  const [head, tail] = url.split(MARKER);
  // Skip if a transformation segment is already present (e.g. "f_auto,q_auto/...").
  if (/^[a-z]{1,3}_[^/]+\//.test(tail)) return url;
  return `${head}${MARKER}f_auto,q_auto,c_limit,w_${width}/${tail}`;
}

export function buildSrcSet(url, widths = [400, 800, 1200]) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes(MARKER)) return undefined;
  return widths.map((w) => `${optimizeImage(url, w)} ${w}w`).join(', ');
}
