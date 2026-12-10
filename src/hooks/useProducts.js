import { fetchPublishedProducts, fetchProductBySlug } from '../services/products';
import { useAsync } from './useAsync';

export function useProducts() {
  return useAsync(() => fetchPublishedProducts(), []);
}

export function useProduct(slug) {
  return useAsync(() => fetchProductBySlug(slug), [slug]);
}
