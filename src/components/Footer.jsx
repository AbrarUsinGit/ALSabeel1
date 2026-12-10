import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { InstagramIcon, WhatsAppIcon } from './icons';
import { SITE } from '../config/site';
import { GENERAL_MESSAGE, buildWhatsAppUrl } from '../lib/whatsapp';

export default function Footer() {
  const waUrl = buildWhatsAppUrl(GENERAL_MESSAGE);

  return (
    <footer className="relative mt-24 bg-emerald text-ivory/80">
      <div className="pattern-islamic absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-page relative grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Premium attars and traditional fragrances, carefully selected to help you find your signature scent.
          </p>
          <div className="mt-5 flex gap-3">
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-emerald-dark"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            )}
            {SITE.instagramUrl && (
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-emerald-dark"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="!font-sans text-xs font-semibold uppercase tracking-[0.25em] !text-gold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ['/', 'Home'],
              ['/shop', 'Shop Attars'],
              ['/about', 'About Us'],
              ['/contact', 'Contact'],
              ['/privacy-policy', 'Privacy Policy'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="transition hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="!font-sans text-xs font-semibold uppercase tracking-[0.25em] !text-gold">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {SITE.phone && (
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="hover:text-gold">{SITE.phone}</a>
              </li>
            )}
            {SITE.email && (
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-gold">{SITE.email}</a>
              </li>
            )}
            {SITE.address && (
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SITE.address}</span>
              </li>
            )}
            {waUrl && (
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                  Chat on WhatsApp
                </a>
              </li>
            )}
            {!SITE.phone && !SITE.email && !SITE.address && !waUrl && (
              <li className="text-ivory/60">Contact details coming soon.</li>
            )}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-gold/20 py-5 text-center text-xs text-ivory/60">
        © {new Date().getFullYear()} AL SABEEL. All rights reserved.
      </div>
    </footer>
  );
}
