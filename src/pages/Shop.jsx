import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useSeo } from '../hooks/useSeo';
import { DEFAULT_CATEGORIES } from '../config/site';
import ProductCard, { ProductCardSkeleton } from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import { EmptyCatalogue, ErrorState, NoResults } from '../components/States';

const SORTS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

function matches(product, q) {
  if (!q) return true;
  const haystack = [
    product.name,
    product.description,
    product.category,
    product.fragranceFamily,
    ...product.notes.top,
    ...product.notes.heart,
    ...product.notes.base,
  ]
    .join(' ')
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export default function Shop() {
  useSeo({
    title: 'Shop Attars & Perfumes',
    description: 'Browse AL SABEEL attars and perfumes by category: oud, musk, floral, woody, fresh and more. Enquire on WhatsApp.',
    path: '/shop',
  });

  const { data: products, loading, error, reload } = useProducts();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const category = params.get('category') || 'All';
  const sort = params.get('sort') || 'newest';

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  // Default categories first, then any custom ones that exist on products.
  const categories = useMemo(() => {
    const used = new Set((products ?? []).map((p) => p.category).filter(Boolean));
    const ordered = DEFAULT_CATEGORIES.filter((c) => used.has(c));
    const extra = [...used].filter((c) => !DEFAULT_CATEGORIES.includes(c)).sort();
    return ['All', ...ordered, ...extra];
  }, [products]);

  const filtered = useMemo(() => {
    let list = (products ?? []).filter((p) => (category === 'All' || p.category === category) && matches(p, q));
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, category, q, sort]);

  const filtersActive = q || category !== 'All' || sort !== 'newest';
  const featured = (products ?? []).filter((p) => p.featured);
  const reset = () => setParams({}, { replace: true });

  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading eyebrow="The Collection" title="Shop Attars & Perfumes">
        Find your signature scent. Message us on WhatsApp to check availability and place an order.
      </SectionHeading>

      {error ? (
        <ErrorState error={error} onRetry={reload} />
      ) : (
        <>
          {/* Featured strip (hidden while the visitor is searching or filtering) */}
          {!loading && featured.length > 0 && !filtersActive && (
            <section className="mt-14" aria-labelledby="featured-heading">
              <h2 id="featured-heading" className="mb-5 text-3xl font-semibold">Featured</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featured.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
            </section>
          )}

          {/* Controls */}
          <div className="mt-14 space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => update('q', e.target.value, '')}
                  placeholder="Search by name, note or family (e.g. rose, oud)"
                  aria-label="Search fragrances"
                  className="input !pl-11"
                />
              </div>
              <select
                value={sort}
                onChange={(e) => update('sort', e.target.value, 'newest')}
                aria-label="Sort products"
                className="input sm:w-56"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => update('category', c, 'All')}
                  aria-pressed={category === c}
                  className={`rounded-full border px-4 py-1.5 text-sm transition ${
                    category === c
                      ? 'border-emerald bg-emerald text-ivory'
                      : 'border-emerald/20 bg-white text-charcoal/80 hover:border-gold hover:text-emerald'
                  }`}
                >
                  {c}
                </button>
              ))}
              {filtersActive && (
                <button type="button" onClick={reset} className="ml-1 inline-flex items-center gap-1 text-sm text-gold-dark hover:underline">
                  <X className="h-3.5 w-3.5" /> Clear
                </button>
              )}
            </div>
          </div>

          {/* Grid */}
          <div className="mt-8">
            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }, (_, i) => <ProductCardSkeleton key={i} />)}
              </div>
            ) : (products ?? []).length === 0 ? (
              <EmptyCatalogue />
            ) : filtered.length === 0 ? (
              <NoResults onReset={reset} />
            ) : (
              <>
                <p className="mb-4 text-sm text-charcoal-soft" aria-live="polite">
                  Showing {filtered.length} {filtered.length === 1 ? 'fragrance' : 'fragrances'}
                </p>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
