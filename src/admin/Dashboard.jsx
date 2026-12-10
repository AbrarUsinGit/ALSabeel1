import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Boxes, CheckCircle2, Eye, EyeOff, Pencil, Plus, Search, Star, Trash2, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { deleteProduct, fetchAllProducts, patchProduct } from '../services/products';
import { formatPrice } from '../lib/format';
import ProductImage from '../components/ProductImage';
import { ErrorState, PageLoader } from '../components/States';
import ConfirmDialog from './ConfirmDialog';

function Stat({ icon: Icon, label, value, tone }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className={`flex h-12 w-12 items-center justify-center rounded-full ${tone}`}>
        <Icon className="h-6 w-6" strokeWidth={1.6} />
      </span>
      <div>
        <p className="text-3xl font-semibold leading-none text-emerald">{value}</p>
        <p className="mt-1 text-xs uppercase tracking-wider text-charcoal-soft">{label}</p>
      </div>
    </div>
  );
}

function Toggle({ on, onClick, labelOn, labelOff, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      title={on ? labelOn : labelOff}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition ${
        on ? 'bg-emerald/10 text-emerald hover:bg-emerald/20' : 'bg-charcoal/10 text-charcoal-soft hover:bg-charcoal/20'
      }`}
    >
      {children}
    </button>
  );
}

export default function Dashboard() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(() => {
    setError(null);
    setItems(null);
    fetchAllProducts().then(setItems).catch(setError);
  }, []);

  useEffect(load, [load]);

  const stats = useMemo(() => {
    const list = items ?? [];
    return {
      total: list.length,
      available: list.filter((p) => p.available).length,
      unavailable: list.filter((p) => !p.available).length,
      featured: list.filter((p) => p.featured).length,
    };
  }, [items]);

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return (items ?? []).filter((p) => !q || `${p.name} ${p.category} ${p.slug}`.toLowerCase().includes(q));
  }, [items, filter]);

  // Optimistic quick-toggle with rollback if Firestore rejects the write.
  const toggle = async (product, field) => {
    const next = !product[field];
    setItems((list) => list.map((p) => (p.id === product.id ? { ...p, [field]: next } : p)));
    try {
      await patchProduct(product.slug, { [field]: next });
      toast.success('Saved');
    } catch (err) {
      setItems((list) => list.map((p) => (p.id === product.id ? { ...p, [field]: !next } : p)));
      toast.error(err.code === 'permission-denied' ? 'Permission denied by Firestore rules.' : err.message);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteProduct(toDelete.slug);
      setItems((list) => list.filter((p) => p.id !== toDelete.id));
      toast.success(`Deleted "${toDelete.name}"`);
      setToDelete(null);
    } catch (err) {
      toast.error(err.code === 'permission-denied' ? 'Permission denied by Firestore rules.' : err.message);
    } finally {
      setDeleting(false);
    }
  };

  if (error) return <ErrorState error={error} onRetry={load} />;
  if (!items) return <PageLoader label="Loading catalogue…" />;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold">Dashboard</h1>
          <p className="mt-1 text-sm text-charcoal-soft">Manage your attar and perfume catalogue.</p>
        </div>
        <Link to="/admin/products/new" className="btn-primary">
          <Plus className="h-4 w-4" /> Add Product
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={Boxes} label="Total products" value={stats.total} tone="bg-emerald text-gold" />
        <Stat icon={CheckCircle2} label="Available" value={stats.available} tone="bg-emerald/10 text-emerald" />
        <Stat icon={XCircle} label="Unavailable" value={stats.unavailable} tone="bg-charcoal/10 text-charcoal-soft" />
        <Stat icon={Star} label="Featured" value={stats.featured} tone="bg-gold/20 text-gold-dark" />
      </div>

      <div className="card mt-8 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-emerald/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-semibold">Products</h2>
          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft" />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter products…"
              aria-label="Filter products"
              className="input !py-2 !pl-10"
            />
          </div>
        </div>

        {items.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-charcoal-soft">No products yet. Add your first attar to publish it on the website.</p>
            <Link to="/admin/products/new" className="btn-primary mt-5">
              <Plus className="h-4 w-4" /> Add your first product
            </Link>
          </div>
        ) : visible.length === 0 ? (
          <p className="p-10 text-center text-charcoal-soft">No products match “{filter}”.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-ivory text-xs uppercase tracking-wider text-charcoal-soft">
                <tr>
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald/10">
                {visible.map((p) => (
                  <tr key={p.id} className="hover:bg-ivory/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <ProductImage src={p.images[0]} alt="" width={120} sizes="48px" className="h-12 w-12 shrink-0 rounded-lg" />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-emerald">{p.name}</p>
                          <p className="truncate text-xs text-charcoal-soft">/product/{p.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{p.category || '–'}</td>
                    <td className="px-4 py-3 font-medium">{formatPrice(p.price)}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        <Toggle on={p.available} onClick={() => toggle(p, 'available')} labelOn="Click to mark unavailable" labelOff="Click to mark available">
                          {p.available ? 'Available' : 'Unavailable'}
                        </Toggle>
                        <Toggle on={p.featured} onClick={() => toggle(p, 'featured')} labelOn="Click to remove from featured" labelOff="Click to feature">
                          <Star className="h-3 w-3" fill={p.featured ? 'currentColor' : 'none'} /> {p.featured ? 'Featured' : 'Not featured'}
                        </Toggle>
                        <Toggle on={p.published} onClick={() => toggle(p, 'published')} labelOn="Click to hide from website" labelOff="Click to publish">
                          {p.published ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />} {p.published ? 'Published' : 'Hidden'}
                        </Toggle>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Link to={`/admin/products/${p.slug}/edit`} className="btn-outline btn-sm" aria-label={`Edit ${p.name}`}>
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </Link>
                        <button type="button" onClick={() => setToDelete(p)} className="btn btn-sm border border-red-200 text-red-700 hover:bg-red-700 hover:text-white" aria-label={`Delete ${p.name}`}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {toDelete && (
        <ConfirmDialog
          title="Delete this product?"
          message={`“${toDelete.name}” will be permanently removed from the website. This cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}
