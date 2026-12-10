import { useId } from 'react';

/** Original attar-bottle illustration. Used in the hero and as the image placeholder. */
export default function BottleIllustration({ className = '', tone = 'dark' }) {
  const id = useId().replace(/:/g, '');
  const body = tone === 'dark' ? ['#1B5446', '#0B2720'] : ['#E9E0CB', '#D8CBA8'];
  const stroke = tone === 'dark' ? '#C6A15B' : '#9C7C3E';

  return (
    <svg viewBox="0 0 120 170" className={className} role="img" aria-label="Attar bottle">
      <defs>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={body[0]} />
          <stop offset="1" stopColor={body[1]} />
        </linearGradient>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3CC9B" />
          <stop offset="1" stopColor="#9C7C3E" />
        </linearGradient>
      </defs>
      {/* cap */}
      <path d="M52 8 Q60 -2 68 8 L66 22 L54 22 Z" fill={`url(#g${id})`} />
      {/* neck */}
      <rect x="53" y="22" width="14" height="16" rx="2" fill={`url(#g${id})`} />
      {/* body */}
      <path
        d="M32 66 Q32 42 52 39 L68 39 Q88 42 88 66 L88 140 Q88 160 68 160 L52 160 Q32 160 32 140 Z"
        fill={`url(#b${id})`}
        stroke={stroke}
        strokeWidth="1.5"
      />
      {/* label */}
      <rect x="44" y="82" width="32" height="40" rx="3" fill="none" stroke={stroke} strokeWidth="1" opacity="0.8" />
      <g fill="none" stroke={stroke} strokeWidth="1" opacity="0.9">
        <rect x="53" y="94" width="14" height="14" />
        <rect x="53" y="94" width="14" height="14" transform="rotate(45 60 101)" />
      </g>
      {/* highlight */}
      <path d="M39 70 Q39 52 52 48" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
