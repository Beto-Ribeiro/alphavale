import { useState, type ImgHTMLAttributes } from 'react';
import { Building2 } from 'lucide-react';
import { buildResponsiveImage } from '../../lib/formatters';

interface ResponsiveImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  baseUrl: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  aspectClassName?: string;
}

export function ResponsiveImage({
  baseUrl,
  alt,
  sizes = '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw',
  priority = false,
  className = '',
  aspectClassName = '',
  width = 800,
  height = 600,
  ...rest
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !baseUrl) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[var(--bg-surface-subtle)] text-[var(--text-muted)] ${aspectClassName} ${className}`}
      >
        <Building2 className="h-6 w-6 opacity-60" aria-hidden="true" />
        <span className="px-3 text-center text-[11px] leading-tight">
          Imagem indisponível
        </span>
      </div>
    );
  }

  const isExternalUnsplash = baseUrl.includes('images.unsplash.com');
  const { src, srcSet } = isExternalUnsplash
    ? buildResponsiveImage(baseUrl)
    : { src: baseUrl, srcSet: undefined };

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`block object-cover ${aspectClassName} ${className}`}
      {...rest}
    />
  );
}
