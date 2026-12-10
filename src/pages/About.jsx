import { Link } from 'react-router-dom';
import { Droplet, Handshake, Leaf, ShieldCheck } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import SectionHeading from '../components/SectionHeading';
import BottleIllustration from '../components/BottleIllustration';
import WhatsAppButton from '../components/WhatsAppButton';
import { GENERAL_MESSAGE } from '../lib/whatsapp';

const VALUES = [
  { icon: ShieldCheck, title: 'Quality First', text: 'We choose fragrances for the depth of their ingredients and the way they linger.' },
  { icon: Leaf, title: 'Tradition & Craft', text: 'We honour the long heritage of attars while welcoming refined modern compositions.' },
  { icon: Handshake, title: 'Honest Advice', text: 'We take time to understand what you like and recommend only what suits you.' },
  { icon: Droplet, title: 'Personal Service', text: 'Every enquiry is answered by a real person who loves fragrance.' },
];

export default function About() {
  useSeo({
    title: 'About Us',
    description: 'The story of AL SABEEL: a boutique of premium attars and perfumes, built on quality, tradition and personal service.',
    path: '/about',
  });

  return (
    <>
      <section className="relative overflow-hidden bg-emerald py-16 text-center sm:py-24">
        <div className="pattern-islamic absolute inset-0" aria-hidden="true" />
        <div className="container-page relative">
          <p className="eyebrow !text-gold">About Us</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-5xl font-semibold !text-ivory sm:text-6xl">The Story of AL SABEEL</h1>
        </div>
      </section>

      <section className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-3xl bg-ivory-dark pattern-islamic-dark">
          <BottleIllustration className="h-3/4 w-auto" />
        </div>
        <div>
          <p className="eyebrow">Who We Are</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">A boutique for those who love fine fragrance</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-charcoal-soft">
            <p>
              AL SABEEL is a small, independent fragrance house dedicated to premium attars, traditional fragrances and
              perfumes. The name reflects our belief that the right scent is a path to something memorable: a feeling,
              a moment, a signature.
            </p>
            <p>
              We keep our collection intentionally focused. Each fragrance is selected with care for its character,
              its quality and how it wears from the first spray to the last hour of the day.
            </p>
            <p>
              We do not run a faceless checkout. Instead, we talk with you on WhatsApp, help you discover what suits
              you and arrange your order personally.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="btn-primary">Explore the Collection</Link>
            <WhatsAppButton message={GENERAL_MESSAGE} className="btn-outline" icon={false}>Message Us</WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="container-page pb-8">
        <SectionHeading eyebrow="Our Commitment" title="What We Stand For" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-7 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald text-gold">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
