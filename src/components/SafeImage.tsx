import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
}

export function SafeImage({
  src,
  alt,
  width,
  height,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#1B1F26] text-[#99A3AE] p-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 shrink-0" aria-hidden="true" />
        <span className="text-xs font-medium max-w-[20ch]">
          {fallbackLabel ?? 'SilverHope project photograph'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
