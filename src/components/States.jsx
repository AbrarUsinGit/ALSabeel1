import { AlertTriangle, PackageOpen, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Spinner({ className = 'h-8 w-8' }) {
  return (
    <span
      className={`inline-block animate-spin rounded-full border-2 border-gold/30 border-t-gold ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}

export function PageLoader({ label = 'Loading…' }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-charcoal-soft">
      <Spinner className="h-10 w-10" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

function StateShell({ icon: Icon, title, children, action }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald/5 text-gold-dark">
        <Icon className="h-8 w-8" strokeWidth={1.5} />
      </span>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{children}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <StateShell
      icon={AlertTriangle}
      title="We could not load this right now"
      action={
        onRetry && (
          <button type="button" onClick={onRetry} className="btn-primary">
            Try again
          </button>
        )
      }
    >
      {error?.message || 'Something went wrong. Please check your connection and try again.'}
    </StateShell>
  );
}

export function EmptyCatalogue() {
  return (
    <StateShell icon={PackageOpen} title="Our collection is being curated">
      New attars and perfumes will appear here very soon. Please check back shortly, or message us on WhatsApp to ask
      about our latest arrivals.
    </StateShell>
  );
}

export function NoResults({ onReset }) {
  return (
    <StateShell
      icon={SearchX}
      title="No fragrances match your search"
      action={
        onReset && (
          <button type="button" onClick={onReset} className="btn-outline">
            Clear filters
          </button>
        )
      }
    >
      Try a different keyword, or browse another category.
    </StateShell>
  );
}

export function NotFoundState() {
  return (
    <StateShell
      icon={SearchX}
      title="Page not found"
      action={
        <Link to="/shop" className="btn-primary">
          Browse the collection
        </Link>
      }
    >
      The page you are looking for does not exist or may have been moved.
    </StateShell>
  );
}
