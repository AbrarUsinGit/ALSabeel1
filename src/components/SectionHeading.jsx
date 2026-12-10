export default function SectionHeading({ eyebrow, title, children, align = 'center', light = false }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`mt-3 text-4xl font-semibold sm:text-5xl ${light ? '!text-ivory' : ''}`}>{title}</h2>
      {align === 'center' && (
        <div className="divider-ornament mt-5" aria-hidden="true">
          <span className="block h-2 w-2 rotate-45 bg-gold" />
        </div>
      )}
      {children && (
        <p className={`mt-5 text-base leading-relaxed ${light ? 'text-ivory/75' : 'text-charcoal-soft'}`}>{children}</p>
      )}
    </div>
  );
}
