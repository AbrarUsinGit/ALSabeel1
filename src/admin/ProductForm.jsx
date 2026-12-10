import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { DEFAULT_CATEGORIES, GENDER_OPTIONS, SILLAGE_OPTIONS } from '../config/site';
import { SLUG_PATTERN, slugify, splitList } from '../lib/format';
import { createProduct, updateProduct } from '../services/products';
import ImageUploader from './ImageUploader';

function initialValues(product) {
  return {
    name: product?.name ?? '',
    slug: product?.slug ?? '',
    price: product ? String(product.price) : '',
    description: product?.description ?? '',
    category: product?.category ?? '',
    images: product?.images ?? [],
    top: (product?.notes.top ?? []).join(', '),
    heart: (product?.notes.heart ?? []).join(', '),
    base: (product?.notes.base ?? []).join(', '),
    fragranceFamily: product?.fragranceFamily ?? '',
    sizes: (product?.sizes ?? []).join(', '),
    longevity: product?.longevity ?? '',
    sillage: product?.sillage ?? 'Moderate',
    gender: product?.gender ?? 'Unisex',
    available: product?.available ?? true,
    featured: product?.featured ?? false,
    published: product?.published ?? true,
  };
}

function validate(v, isEdit) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Name is required.';
  if (!v.slug) errors.slug = 'URL slug is required.';
  else if (!isEdit && !SLUG_PATTERN.test(v.slug)) errors.slug = 'Use lowercase letters, numbers and single hyphens only (e.g. royal-oud).';
  if (v.price === '' || !Number.isFinite(Number(v.price)) || Number(v.price) < 0) errors.price = 'Enter a valid price (0 or more).';
  if (!v.category.trim()) errors.category = 'Category is required.';
  if (!v.description.trim()) errors.description = 'Description is required.';
  return errors;
}

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {hint && !error && <p className="hint">{hint}</p>}
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="card p-6 sm:p-8">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function Switch({ id, checked, onChange, label, hint }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-emerald/15 bg-white p-4 transition hover:border-gold">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4 accent-emerald" />
      <span>
        <span className="block text-sm font-medium text-emerald">{label}</span>
        <span className="block text-xs text-charcoal-soft">{hint}</span>
      </span>
    </label>
  );
}

export default function ProductForm({ product }) {
  const isEdit = Boolean(product);
  const navigate = useNavigate();
  const [values, setValues] = useState(() => initialValues(product));
  const [errors, setErrors] = useState({});
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));
  const setFlag = (key) => (checked) => setValues((v) => ({ ...v, [key]: checked }));
  const setImages = (updater) =>
    setValues((v) => ({ ...v, images: typeof updater === 'function' ? updater(v.images) : updater }));

  const onName = (e) => {
    const name = e.target.value;
    setValues((v) => ({ ...v, name, slug: slugTouched ? v.slug : slugify(name) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values, isEdit);
    setErrors(found);
    if (Object.keys(found).length) {
      toast.error('Please fix the highlighted fields.');
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    const payload = {
      ...values,
      notes: { top: splitList(values.top), heart: splitList(values.heart), base: splitList(values.base) },
      sizes: splitList(values.sizes),
    };

    setSaving(true);
    try {
      if (isEdit) await updateProduct(product.slug, payload);
      else await createProduct(payload);
      toast.success(isEdit ? 'Product updated' : 'Product added');
      navigate('/admin');
    } catch (err) {
      toast.error(err.code === 'permission-denied' ? 'Permission denied by Firestore rules. Is this account listed in the admins collection?' : err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <Section title="Basic details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Product name *" error={errors.name}>
            <input id="name" value={values.name} onChange={onName} maxLength={120} className="input" placeholder="Royal Oud" />
          </Field>
          <Field
            id="slug"
            label="URL slug *"
            error={errors.slug}
            hint={isEdit ? 'The slug cannot be changed after creation so existing links keep working.' : `Page address: /product/${values.slug || 'your-slug'}`}
          >
            <input
              id="slug"
              value={values.slug}
              disabled={isEdit}
              onChange={(e) => { setSlugTouched(true); setValues((v) => ({ ...v, slug: slugify(e.target.value) })); }}
              className="input"
              placeholder="royal-oud"
            />
          </Field>
          <Field id="price" label="Price *" error={errors.price}>
            <input id="price" type="number" inputMode="decimal" min="0" step="any" value={values.price} onChange={set('price')} className="input" placeholder="799" />
          </Field>
          <Field id="category" label="Category *" error={errors.category} hint="Pick a suggestion or type a new category.">
            <input id="category" list="category-list" value={values.category} onChange={set('category')} maxLength={40} className="input" placeholder="Oud" />
            <datalist id="category-list">
              {DEFAULT_CATEGORIES.map((c) => <option key={c} value={c} />)}
            </datalist>
          </Field>
        </div>
        <Field id="description" label="Description *" error={errors.description}>
          <textarea id="description" rows={5} value={values.description} onChange={set('description')} maxLength={2000} className="input resize-y" placeholder="A rich and sophisticated oud fragrance…" />
        </Field>
      </Section>

      <Section title="Images">
        <ImageUploader images={values.images} onChange={setImages} onBusyChange={setUploading} />
      </Section>

      <Section title="Fragrance profile">
        <div className="grid gap-5 md:grid-cols-3">
          <Field id="top" label="Top notes" hint="Separate with commas.">
            <textarea id="top" rows={3} value={values.top} onChange={set('top')} className="input resize-y" placeholder="Bergamot, Saffron" />
          </Field>
          <Field id="heart" label="Heart notes" hint="Separate with commas.">
            <textarea id="heart" rows={3} value={values.heart} onChange={set('heart')} className="input resize-y" placeholder="Rose, Oud" />
          </Field>
          <Field id="base" label="Base notes" hint="Separate with commas.">
            <textarea id="base" rows={3} value={values.base} onChange={set('base')} className="input resize-y" placeholder="Amber, Musk, Sandalwood" />
          </Field>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="fragranceFamily" label="Fragrance family">
            <input id="fragranceFamily" value={values.fragranceFamily} onChange={set('fragranceFamily')} maxLength={60} className="input" placeholder="Woody Oriental" />
          </Field>
          <Field id="sizes" label="Bottle sizes" hint="Separate with commas.">
            <input id="sizes" value={values.sizes} onChange={set('sizes')} className="input" placeholder="3ml, 6ml, 12ml" />
          </Field>
          <Field id="longevity" label="Longevity">
            <input id="longevity" value={values.longevity} onChange={set('longevity')} maxLength={40} className="input" placeholder="8-10 hours" />
          </Field>
          <Field id="sillage" label="Sillage">
            <input id="sillage" list="sillage-list" value={values.sillage} onChange={set('sillage')} maxLength={40} className="input" />
            <datalist id="sillage-list">
              {SILLAGE_OPTIONS.map((s) => <option key={s} value={s} />)}
            </datalist>
          </Field>
          <Field id="gender" label="Gender preference">
            <select id="gender" value={values.gender} onChange={set('gender')} className="input">
              {[...new Set([...GENDER_OPTIONS, values.gender].filter(Boolean))].map((g) => <option key={g}>{g}</option>)}
            </select>
          </Field>
        </div>
      </Section>

      <Section title="Visibility">
        <div className="grid gap-3 md:grid-cols-3">
          <Switch id="available" checked={values.available} onChange={setFlag('available')} label="Available" hint="Untick to show “Currently unavailable”." />
          <Switch id="featured" checked={values.featured} onChange={setFlag('featured')} label="Featured" hint="Shown on the homepage and top of the shop." />
          <Switch id="published" checked={values.published} onChange={setFlag('published')} label="Published" hint="Untick to hide it from the website (draft)." />
        </div>
      </Section>

      <div className="sticky bottom-0 -mx-4 flex items-center justify-end gap-3 border-t border-emerald/10 bg-ivory/95 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-6">
        {uploading && <span className="mr-auto text-sm text-charcoal-soft">Uploading images…</span>}
        <Link to="/admin" className="btn-outline">Cancel</Link>
        <button type="submit" disabled={saving || uploading} className="btn-primary">
          <Save className="h-4 w-4" /> {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Product'}
        </button>
      </div>
    </form>
  );
}
