import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { formatPrice, truncate } from '../lib/format';
import { orderMessage } from '../lib/whatsapp';
import ProductImage from './ProductImage';
import WhatsAppButton from './WhatsAppButton';

export default function ProductCard({ product }) {
  const { name, slug, price, description, category, images, available, featured } = product;

  return (
    <article className="group card flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/product/${slug}`} className="relative block aspect-[4/5] overflow-hidden bg-ivory-dark" tabIndex={-1} aria-hidden="true">
        <ProductImage
          src={images[0]}
          alt=""
          width={600}
          className="h-full w-full transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-dark">
              <Star className="h-3 w-3" fill="currentColor" /> Featured
            </span>
          )}
          {!available && (
            <span className="rounded-full bg-charcoal/85 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-ivory">
              Currently unavailable
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {category && <p className="eyebrow !text-[10px] !tracking-[0.25em]">{category}</p>}
        <h3 className="mt-1 text-2xl font-semibold leading-tight">
          <Link to={`/product/${slug}`} className="hover:text-emerald-light">
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-lg font-medium text-gold-dark">{formatPrice(price)}</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-soft line-clamp-2">{truncate(description, 110)}</p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link to={`/product/${slug}`} className="btn-primary btn-sm">
            View Details
          </Link>
          <WhatsAppButton message={orderMessage(product)} className="btn-outline btn-sm" icon={false}>
            Get in Touch
          </WhatsAppButton>
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <div className="skeleton aspect-[4/5]" />
      <div className="space-y-3 p-5">
        <div className="skeleton h-3 w-16 rounded" />
        <div className="skeleton h-6 w-3/4 rounded" />
        <div className="skeleton h-5 w-20 rounded" />
        <div className="skeleton h-10 w-full rounded" />
      </div>
    </div>
  );
}
