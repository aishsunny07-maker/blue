import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
}

/**
 * Lazy-loaded image with a styled fallback container so broken or missing
 * placeholder image URLs never display an unstyled browser icon.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  objectPosition = 'object-center',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-powder-50 via-ivory to-powder-100 text-navy-muted p-4 text-center ${className}`}
      >
        <Sparkles className="h-6 w-6 text-gold mb-2" aria-hidden="true" />
        <span className="font-serif text-sm text-navy line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${objectPosition} ${className}`}
    />
  );
};
