import { SITE } from '../config/site';
import { formatPrice } from './format';

/**
 * Build a wa.me link. The message is URL-encoded.
 * Returns '' when no WhatsApp number is configured so the UI can hide/disable buttons.
 */
export function buildWhatsAppUrl(message, number = SITE.whatsappNumber) {
  const digits = String(number || '').replace(/\D/g, '');
  if (!digits) return '';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Used on the product details page.
export function enquiryMessage(product) {
  return `Hello AL SABEEL, I am interested in ${product.name}. Please share more details.`;
}

// Used by "Get in Touch" on product cards and the secondary details-page button.
export function orderMessage(product) {
  const price = formatPrice(product.price);
  const pricePart = price ? `, priced at ${price}` : '';
  return `Hello AL SABEEL, I would like to enquire about ${product.name}${pricePart}. Please share availability and ordering details.`;
}

export const GENERAL_MESSAGE = 'Hello AL SABEEL, I would like to know more about your attars and perfumes.';
