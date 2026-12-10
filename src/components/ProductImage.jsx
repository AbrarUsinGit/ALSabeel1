import { useState } from 'react';
import { buildSrcSet, optimizeImage } from '../lib/images';
import BottleIllustration from './BottleIllustration';

/**
 * Lazy-loaded, Cloudinary-optimised product image with a graceful placeholder.
 * `priority` disables lazy-loading for above-the-fold images.
 */
export default function ProductImage({
  src,
  alt,
  width = 800,
  sizes = '(min-width:1024px) 25vw, (min-width:640px) 45vw, 90vw',
  priority = false,
  className = '',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-ivory-dark to-ivory ${className}`}>
        <BottleIllustration tone="light" className="h-3/5 w-auto opacity-70" />
      </div>
    );
  }

  return (
    <img
      src={optimizeImage(src, width)}
      srcSet={buildSrcSet(src)}
      sizes={buildSrcSet(src) ? sizes : undefined}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
