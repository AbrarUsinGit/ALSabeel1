import { Link } from 'react-router-dom';

export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
        <rect x="18" y="18" width="28" height="28" />
        <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" />
      </g>
      <circle cx="32" cy="32" r="4" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ light = false, to = '/' }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2.5" aria-label="AL SABEEL home">
      <LogoMark className={`h-9 w-9 transition-transform duration-500 group-hover:rotate-45 ${light ? 'text-gold' : 'text-gold-dark'}`} />
      <span className={`font-display text-2xl font-bold tracking-[0.22em] ${light ? 'text-ivory' : 'text-emerald'}`}>
        AL SABEEL
      </span>
    </Link>
  );
}
