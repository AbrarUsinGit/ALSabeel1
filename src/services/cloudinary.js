// Browser-side upload to Cloudinary using an UNSIGNED upload preset.
// No API secret is ever shipped to the browser.

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const MAX_IMAGE_MB = 8;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

export const isCloudinaryConfigured = Boolean(CLOUD_NAME && UPLOAD_PRESET);

export async function uploadImage(file) {
  if (!isCloudinaryConfigured) {
    throw new Error('Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.');
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error(`${file.name}: only JPG, PNG, WebP or AVIF images are allowed.`);
  }
  if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
    throw new Error(`${file.name}: image is larger than ${MAX_IMAGE_MB} MB.`);
  }

  const body = new FormData();
  body.append('file', file);
  body.append('upload_preset', UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.secure_url) {
    throw new Error(data?.error?.message || 'Image upload failed. Please try again.');
  }
  return data.secure_url;
}
