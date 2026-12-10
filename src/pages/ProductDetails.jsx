import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Droplets, Ruler, Users, Wind } from 'lucide-react';
import { useProduct, useProducts } from '../hooks/useProducts';
import { useSeo } from '../hooks/useSeo';
import { formatPrice, truncate } from '../lib/format';
import { SITE } from '../config/site';
import { enquiryMessage, orderMessage } from '../lib/whatsapp';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import WhatsAppButton from '../components/WhatsAppButton';
import { ErrorState, NotFoundState, PageLoader } from '../components/States';
import { optimizeImage } from '../lib/images';

const NOTE_GROUPS = [
  { key: 'top', title: 'Top Notes', hint: 'First impression' },
  { key: 'heart', title: 'Heart Notes', hint: 'Main character' },
  { key: 'base', title: 'Base Notes', hint: 'Lasting depth' },
];

function Spec({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 rounded-xl bg-ivory p-4">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.5} />
      <div>
        <dt className="text-xs uppercase tracking-wider text-charcoal-soft">{label}</dt>
        <dd className="mt-0.5 text-sm font-medium text-emerald">{value}</dd>
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { slug } = useParams();
  const { data: product, loading, error, reload } = useProduct(slug);
  const { data: all } = useProducts();
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [slug]);

  useSeo(
    product
      ? {
          title: product.name,
          description: truncate(product.description || `${product.name} by AL SABEEL`, 155),
          image: optimizeImage(product.images[0], 1200),
          path: `/product/${product.slug}`,
          type: 'product',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.description,
            image: product.images,
            brand: { '@type': 'Brand', name: SITE.name },
            offers: {
              '@type': 'Offer',
              price: product.price,
              priceCurrency: SITE.currency,
              availability: product.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
              url: `${SITE.url}/product/${product.slug}`,
            },
          },
        }
      : { title: loading ? 'Loading…' : 'Product not found', noindex: !loading },
  );

  const related = useMemo(() => {
    if (!product || !all) return [];
    return all.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3);
  }, [product, all]);

  if (loading) return <PageLoader label="Loading fragrance…" />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!product) return <NotFoundState />;

  const hasNotes = NOTE_GROUPS.some((g) => product.notes[g.key].length);
  const images = product.images.length ? product.images : [''];

  return (
    <div className="container-page py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm">
        <Link to="/shop" className="inline-flex items-center gap-1.5 text-charcoal-soft hover:text-emerald">
          <ArrowLeft className="h-4 w-4" /> Back to collection
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="card overflow-hidden">
            <ProductImage
              key={images[active]}
              src={images[active]}
              alt={`${product.name} – image ${active + 1}`}
              width={1000}
              sizes="(min-width:1024px) 50vw, 100vw"
              priority
              className="aspect-square w-full"
            />
          </div>
          {images.length > 1 && (
            <ul className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {images.map((src, i) => (
                <li key={src + i} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-current={i === active}
                    className={`block overflow-hidden rounded-xl border-2 transition ${
                      i === active ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ProductImage src={src} alt="" width={160} sizes="80px" className="h-20 w-20" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Info */}
        <div>
          {product.category && <p className="eyebrow">{product.category}</p>}
          <h1 className="mt-2 text-4xl font-semibold leading-tight sm:text-5xl">{product.name}</h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-3xl font-medium text-gold-dark">{formatPrice(product.price)}</p>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                product.available ? 'bg-emerald/10 text-emerald' : 'bg-charcoal/10 text-charcoal-soft'
              }`}
            >
              {product.available ? 'Available' : 'Currently unavailable'}
            </span>
          </div>

          {product.description && (
            <p className="mt-6 whitespace-pre-line leading-relaxed text-charcoal-soft">{product.description}</p>
          )}

          {product.sizes.length > 0 && (
            <div className="mt-6">
              <p className="label">Available sizes</p>
              <ul className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <li key={s} className="rounded-full border border-emerald/25 bg-white px-4 py-1.5 text-sm text-emerald">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton message={enquiryMessage(product)} className="btn-whatsapp flex-1 !py-4 text-base">
              Enquire About This Fragrance
            </WhatsAppButton>
            {product.available && (
              <WhatsAppButton message={orderMessage(product)} className="btn-outline flex-1 !py-4" icon={false}>
                Check Availability &amp; Order
              </WhatsAppButton>
            )}
          </div>
          <p className="mt-3 text-xs text-charcoal-soft">Orders are confirmed personally on WhatsApp. No online payment is required.</p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            <Spec icon={Droplets} label="Fragrance family" value={product.fragranceFamily} />
            <Spec icon={Clock} label="Longevity" value={product.longevity} />
            <Spec icon={Wind} label="Sillage" value={product.sillage} />
            <Spec icon={Users} label="Gender preference" value={product.gender} />
            <Spec icon={Ruler} label="Sizes" value={product.sizes.join(', ')} />
          </dl>
        </div>
      </div>

      {/* Fragrance notes */}
      {hasNotes && (
        <section className="mt-16" aria-labelledby="notes-heading">
          <h2 id="notes-heading" className="text-center text-3xl font-semibold sm:text-4xl">Fragrance Notes</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {NOTE_GROUPS.map(({ key, title, hint }) => (
              <div key={key} className="card p-6 text-center">
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p className="eyebrow mt-1 !text-[10px]">{hint}</p>
                {product.notes[key].length ? (
                  <ul className="mt-5 flex flex-wrap justify-center gap-2">
                    {product.notes[key].map((n) => (
                      <li key={n} className="rounded-full bg-ivory px-3 py-1 text-sm text-charcoal">
                        {n}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm text-charcoal-soft">–</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-center text-3xl font-semibold sm:text-4xl">You May Also Like</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
