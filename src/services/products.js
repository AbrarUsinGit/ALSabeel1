import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore/lite';
import { db } from '../lib/firebase';

const COLLECTION = 'products';

function requireDb() {
  if (!db) {
    throw new Error('Firebase is not configured. Copy .env.example to .env and fill in your Firebase keys.');
  }
  return db;
}

function toMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (typeof ts.seconds === 'number') return ts.seconds * 1000;
  return 0;
}

// Fill defaults so the UI never has to guard against missing fields.
export function normalizeProduct(id, data) {
  return {
    id,
    name: data.name || 'Untitled',
    slug: data.slug || id,
    price: Number(data.price) || 0,
    description: data.description || '',
    category: data.category || '',
    images: Array.isArray(data.images) ? data.images : [],
    notes: {
      top: data.notes?.top || [],
      heart: data.notes?.heart || [],
      base: data.notes?.base || [],
    },
    fragranceFamily: data.fragranceFamily || '',
    sizes: Array.isArray(data.sizes) ? data.sizes : [],
    longevity: data.longevity || '',
    sillage: data.sillage || '',
    gender: data.gender || '',
    available: data.available !== false,
    featured: data.featured === true,
    published: data.published !== false,
    createdAt: toMillis(data.createdAt),
    updatedAt: toMillis(data.updatedAt),
  };
}

// ---------- Public reads ----------

let publicCache = null; // simple in-memory cache: one read per page load keeps us far below Spark limits

export function invalidateProductsCache() {
  publicCache = null;
}

/** All published products, newest first. */
export async function fetchPublishedProducts({ force = false } = {}) {
  if (publicCache && !force) return publicCache;
  const database = requireDb();
  // Single equality filter => no composite index required. Sorting happens client-side.
  const snap = await getDocs(query(collection(database, COLLECTION), where('published', '==', true)));
  const items = snap.docs
    .map((d) => normalizeProduct(d.id, d.data()))
    .sort((a, b) => b.createdAt - a.createdAt);
  publicCache = items;
  return items;
}

/** One published product by slug (the Firestore document ID equals the slug). */
export async function fetchProductBySlug(slug) {
  if (publicCache) {
    const hit = publicCache.find((p) => p.slug === slug);
    if (hit) return hit;
  }
  const database = requireDb();
  try {
    const snap = await getDoc(doc(database, COLLECTION, slug));
    if (!snap.exists()) return null;
    const product = normalizeProduct(snap.id, snap.data());
    return product.published ? product : null;
  } catch (err) {
    // Rules deny reads of unpublished products to the public: treat that as "not found".
    if (err?.code === 'permission-denied') return null;
    throw err;
  }
}

// ---------- Admin (rules enforce that only admins can do these) ----------

export async function fetchAllProducts() {
  const database = requireDb();
  const snap = await getDocs(collection(database, COLLECTION));
  return snap.docs.map((d) => normalizeProduct(d.id, d.data())).sort((a, b) => b.createdAt - a.createdAt);
}

export async function fetchProductForAdmin(slug) {
  const database = requireDb();
  const snap = await getDoc(doc(database, COLLECTION, slug));
  return snap.exists() ? normalizeProduct(snap.id, snap.data()) : null;
}

function toPayload(values) {
  return {
    name: values.name.trim(),
    slug: values.slug,
    price: Number(values.price),
    description: values.description.trim(),
    category: values.category.trim(),
    images: values.images,
    notes: {
      top: values.notes.top,
      heart: values.notes.heart,
      base: values.notes.base,
    },
    fragranceFamily: values.fragranceFamily.trim(),
    sizes: values.sizes,
    longevity: values.longevity.trim(),
    sillage: values.sillage.trim(),
    gender: values.gender.trim(),
    available: Boolean(values.available),
    featured: Boolean(values.featured),
    published: Boolean(values.published),
  };
}

export async function createProduct(values) {
  const database = requireDb();
  const ref = doc(database, COLLECTION, values.slug);
  // The slug is the document ID, so this also guarantees unique URLs.
  const existing = await getDoc(ref);
  if (existing.exists()) {
    throw new Error(`A product with the URL "${values.slug}" already exists. Choose a different slug.`);
  }
  await setDoc(ref, { ...toPayload(values), createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  invalidateProductsCache();
  return values.slug;
}

export async function updateProduct(slug, values) {
  const database = requireDb();
  // Slug (document ID) is immutable after creation, so public URLs never break.
  const { slug: _ignored, ...rest } = toPayload({ ...values, slug });
  await updateDoc(doc(database, COLLECTION, slug), { ...rest, updatedAt: serverTimestamp() });
  invalidateProductsCache();
}

/** Partial update used by the quick toggles in the dashboard table. */
export async function patchProduct(slug, fields) {
  const database = requireDb();
  await updateDoc(doc(database, COLLECTION, slug), { ...fields, updatedAt: serverTimestamp() });
  invalidateProductsCache();
}

export async function deleteProduct(slug) {
  const database = requireDb();
  await deleteDoc(doc(database, COLLECTION, slug));
  invalidateProductsCache();
}
