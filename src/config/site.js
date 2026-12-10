// Central place for business details. Values come from environment variables
// (see .env.example) so the owner can change them without touching code.

const env = import.meta.env;

export const SITE = {
  name: 'AL SABEEL',
  tagline: 'Premium Attars & Perfumes',
  description:
    'AL SABEEL offers premium attars, traditional fragrances and perfumes. Explore oud, musk, floral and woody scents and enquire on WhatsApp.',
  url: (env.VITE_SITE_URL || (typeof window !== 'undefined' ? window.location.origin : '')).replace(/\/$/, ''),
  // Digits only, with country code, e.g. 919876543210
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  instagramUrl: env.VITE_INSTAGRAM_URL || '',
  email: env.VITE_CONTACT_EMAIL || '',
  phone: env.VITE_CONTACT_PHONE || '',
  address: env.VITE_CONTACT_ADDRESS || '',
  currency: env.VITE_CURRENCY || 'INR',
};

// Suggested categories. Admin can also type a new one in the product form;
// the shop filter always includes every category that exists on a product.
export const DEFAULT_CATEGORIES = [
  'Woody',
  'Oud',
  'Floral',
  'Fresh',
  'Musk',
  'Oriental',
  'Sweet',
  'Unisex',
];

export const GENDER_OPTIONS = ['Unisex', 'Men', 'Women'];
export const SILLAGE_OPTIONS = ['Soft', 'Moderate', 'Strong', 'Enormous'];
