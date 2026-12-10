import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { WhatsAppIcon } from './icons';
import { GENERAL_MESSAGE, buildWhatsAppUrl } from '../lib/whatsapp';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop Attars' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

const linkClass = ({ isActive }) =>
  `relative py-1 text-sm font-medium tracking-wide transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${
    isActive ? 'text-emerald after:w-full' : 'text-charcoal/80 after:w-0 hover:text-emerald hover:after:w-full'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition duration-300 ${
        scrolled ? 'border-gold/30 bg-ivory/95 shadow-card backdrop-blur' : 'border-transparent bg-ivory'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between sm:h-20">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          {buildWhatsAppUrl(GENERAL_MESSAGE) && (
            <WhatsAppButton
              message={GENERAL_MESSAGE}
              icon={false}
              aria-label="Chat on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-110"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </WhatsAppButton>
          )}
        </nav>

        <button
          type="button"
          className="-mr-2 rounded-full p-2 text-emerald md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-gold/20 bg-ivory md:hidden" aria-label="Mobile">
          <div className="container-page flex flex-col gap-1 py-4">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium ${isActive ? 'bg-emerald/5 text-emerald' : 'text-charcoal/80'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <WhatsAppButton message={GENERAL_MESSAGE} className="btn-whatsapp mt-3">
              Chat on WhatsApp
            </WhatsAppButton>
          </div>
        </nav>
      )}
    </header>
  );
}
