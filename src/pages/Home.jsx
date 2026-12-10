import { Link } from 'react-router-dom';
import { ArrowRight, Award, Flower2, Gem, HeartHandshake } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useSeo } from '../hooks/useSeo';
import BottleIllustration from '../components/BottleIllustration';
import ProductCard, { ProductCardSkeleton } from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';
import WhatsAppButton from '../components/WhatsAppButton';
import { ErrorState } from '../components/States';
import { GENERAL_MESSAGE } from '../lib/whatsapp';

const REASONS = [
  { icon: Award, title: 'Quality Fragrances', text: 'Every attar and perfume is chosen for the richness of its ingredients and how beautifully it lasts on the skin.' },
  { icon: Gem, title: 'Carefully Selected Collections', text: 'A thoughtful range rather than a crowded shelf, so every fragrance you find here earns its place.' },
  { icon: Flower2, title: 'Traditional & Modern Scents', text: 'From classic oud and musk to fresh, contemporary compositions, there is a signature scent for every taste.' },
  { icon: HeartHandshake, title: 'Personal Customer Assistance', text: 'Message us on WhatsApp and we will help you choose, check availability and arrange your order personally.' },
];

export default function Home() {
  useSeo({ path: '/' });
  const { data: products, loading, error, reload } = useProducts();

  const featured = products?.filter((p) => p.featured) ?? [];
  // Fall back to the newest products until something is marked as featured.
  const showcase = (featured.length ? featured : products ?? []).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald text-ivory">
        <div className="pattern-islamic absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-32 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up">
            <p className="eyebrow !text-gold">Premium Attars &amp; Perfumes</p>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.05] !text-ivory sm:text-6xl lg:text-7xl">
              Discover Your <span className="text-gold">Signature</span> Fragrance
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">
              Rich oud, soft musk, delicate florals and timeless woods. Explore our carefully selected attars and
              perfumes, crafted to be remembered.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-gold">
                Explore Collection <ArrowRight className="h-4 w-4" />
              </Link>
              <WhatsAppButton
                message={GENERAL_MESSAGE}
                className="btn border border-ivory/30 text-ivory hover:border-gold hover:text-gold"
                icon={false}
              >
                Talk to Us
              </WhatsAppButton>
            </div>
          </div>

          <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            <div className="absolute inset-0 rounded-full border border-gold/30" aria-hidden="true" />
            <div className="absolute inset-6 rounded-full border border-gold/20" aria-hidden="true" />
            <div className="absolute inset-12 rotate-45 border border-gold/30" aria-hidden="true" />
            <BottleIllustration className="animate-float relative h-52 w-auto drop-shadow-2xl sm:h-72" />
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="container-page pt-20 sm:pt-24">
        <SectionHeading eyebrow="The Collection" title={featured.length ? 'Featured Fragrances' : 'New Arrivals'}>
          Hand-picked favourites from our latest collection.
        </SectionHeading>

        <div className="mt-12">
          {error ? (
            <ErrorState error={error} onRetry={reload} />
          ) : loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }, (_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : showcase.length ? (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {showcase.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
              <div className="mt-10 text-center">
                <Link to="/shop" className="btn-outline">
                  View All Attars <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </>
          ) : (
            <p className="text-center text-charcoal-soft">Our collection is being curated. Please check back soon.</p>
          )}
        </div>
      </section>

      {/* Why choose */}
      <section className="container-page pt-24">
        <SectionHeading eyebrow="Why AL SABEEL" title="The Art of Fine Fragrance" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-7 text-center transition duration-500 hover:-translate-y-1 hover:shadow-soft">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald text-gold">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="container-page pt-24">
        <div className="pattern-islamic-dark relative overflow-hidden rounded-3xl bg-ivory-dark px-6 py-14 sm:px-14 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Fragrance with Heritage and Heart</h2>
            <p className="mt-6 leading-relaxed text-charcoal-soft">
              AL SABEEL was created for people who appreciate the quiet luxury of a well-made attar. We bring together
              traditional fragrances and refined modern perfumes, and we stand behind every bottle with honest advice
              and personal service.
            </p>
            <Link to="/about" className="btn-primary mt-8">
              Read Our Story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
