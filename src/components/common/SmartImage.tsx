import { useState, type ImgHTMLAttributes, type ReactNode } from 'react';
import { assetUrl } from '../../utils/assetUrl';

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> {
  src?: string;
  alt: string;
  fallback?: ReactNode;
}

/**
 * Image with a graceful illustrated fallback. If a photo has not been added
 * yet (or fails to load), the layout stays beautiful and no broken image icon
 * ever appears.
 */
export function SmartImage({ src, alt, fallback, className, loading = 'lazy', ...rest }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    if (fallback) return <>{fallback}</>;
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-sand/60 text-center font-hand text-forest/60 ${className ?? ''}`}
      >
        <span className="px-4 text-sm">Imagen por agregar</span>
      </div>
    );
  }

  return (
    <img
      src={assetUrl(src)}
      alt={alt}
      loading={loading}
      decoding="async"
      draggable={false}
      className={className}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
