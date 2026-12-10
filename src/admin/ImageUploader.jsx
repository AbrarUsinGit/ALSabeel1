import { useRef, useState } from 'react';
import { ArrowLeft, ImagePlus, Star, Trash2, UploadCloud } from 'lucide-react';
import toast from 'react-hot-toast';
import { isCloudinaryConfigured, MAX_IMAGE_MB, uploadImage } from '../services/cloudinary';
import { optimizeImage } from '../lib/images';
import { Spinner } from '../components/States';

/**
 * `images` is an array of URLs. `onChange` receives an updater function so that
 * concurrent uploads never overwrite each other.
 */
export default function ImageUploader({ images, onChange, onBusyChange }) {
  const inputRef = useRef(null);
  const pendingRef = useRef(0);
  const [pending, setPending] = useState(0);
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    pendingRef.current += files.length;
    setPending(pendingRef.current);
    onBusyChange?.(true);

    const results = await Promise.allSettled(files.map((f) => uploadImage(f)));
    const urls = [];
    results.forEach((r) => {
      if (r.status === 'fulfilled') urls.push(r.value);
      else toast.error(r.reason?.message || 'Upload failed');
    });
    if (urls.length) {
      onChange((prev) => [...prev, ...urls]);
      toast.success(`${urls.length} image${urls.length > 1 ? 's' : ''} uploaded`);
    }
    pendingRef.current -= files.length;
    setPending(pendingRef.current);
    if (pendingRef.current === 0) onBusyChange?.(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  const remove = (index) => onChange((prev) => prev.filter((_, i) => i !== index));
  const makeMain = (index) =>
    onChange((prev) => {
      const next = [...prev];
      const [picked] = next.splice(index, 1);
      return [picked, ...next];
    });

  return (
    <div>
      {!isCloudinaryConfigured && (
        <p role="alert" className="mb-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          Image uploads are disabled: set <code>VITE_CLOUDINARY_CLOUD_NAME</code> and{' '}
          <code>VITE_CLOUDINARY_UPLOAD_PRESET</code> in your environment.
        </p>
      )}

      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        className={`rounded-xl border-2 border-dashed p-6 text-center transition ${
          dragging ? 'border-gold bg-gold/10' : 'border-emerald/25 bg-ivory'
        }`}
      >
        <UploadCloud className="mx-auto h-8 w-8 text-gold-dark" strokeWidth={1.5} />
        <p className="mt-2 text-sm text-charcoal-soft">Drag and drop images here, or</p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={!isCloudinaryConfigured}
          className="btn-outline btn-sm mt-3"
        >
          <ImagePlus className="h-4 w-4" /> Choose images
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="sr-only"
          aria-label="Upload product images"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <p className="hint">JPG, PNG, WebP or AVIF, up to {MAX_IMAGE_MB} MB each. The first image is the main photo.</p>
      </div>

      {(images.length > 0 || pending > 0) && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {images.map((url, i) => (
            <li key={url} className="group relative overflow-hidden rounded-xl border border-emerald/15 bg-white">
              <img src={optimizeImage(url, 300)} alt={`Product image ${i + 1}`} loading="lazy" className="aspect-square w-full object-cover" />
              {i === 0 && (
                <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-dark">
                  <Star className="h-3 w-3" fill="currentColor" /> Main
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                {i > 0 ? (
                  <button type="button" onClick={() => makeMain(i)} className="inline-flex items-center gap-1 rounded bg-white/90 px-2 py-1 text-[11px] font-medium text-emerald">
                    <ArrowLeft className="h-3 w-3" /> Make main
                  </button>
                ) : <span />}
                <button type="button" onClick={() => remove(i)} aria-label={`Remove image ${i + 1}`} className="rounded bg-white/90 p-1.5 text-red-700">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
          {Array.from({ length: pending }, (_, i) => (
            <li key={`p${i}`} className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-gold/50 bg-ivory">
              <Spinner />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
