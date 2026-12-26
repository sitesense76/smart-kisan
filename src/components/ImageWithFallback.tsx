import { useEffect, useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  fallbackBgClass?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackIcon = 'eco',
  fallbackLabel,
  fallbackBgClass = 'bg-light-surface-container text-light-primary',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-xs ${fallbackBgClass} ${className}`}
      >
        <span className="material-symbols-outlined filled text-headline-lg" aria-hidden="true">
          {fallbackIcon}
        </span>
        {fallbackLabel ? (
          <span className="font-label text-label-sm opacity-90">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
