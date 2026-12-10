import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAsync } from '../hooks/useAsync';
import { fetchProductForAdmin } from '../services/products';
import { ErrorState, NotFoundState, PageLoader } from '../components/States';
import ProductForm from './ProductForm';

export default function ProductEditor() {
  const { slug } = useParams();
  const isEdit = Boolean(slug);
  const { data, loading, error, reload } = useAsync(
    () => (isEdit ? fetchProductForAdmin(slug) : Promise.resolve(null)),
    [slug],
  );

  if (loading) return <PageLoader label="Loading product…" />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (isEdit && !data) return <NotFoundState />;

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/admin" className="inline-flex items-center gap-1.5 text-sm text-charcoal-soft hover:text-emerald">
        <ArrowLeft className="h-4 w-4" /> Back to dashboard
      </Link>
      <h1 className="mb-6 mt-3 text-4xl font-semibold">{isEdit ? `Edit ${data.name}` : 'Add New Product'}</h1>
      {/* key forces a fresh form when navigating between products */}
      <ProductForm key={slug || 'new'} product={data} />
    </div>
  );
}
