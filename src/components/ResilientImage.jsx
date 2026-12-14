import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function ResilientImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackLabel = 'ARTOC',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E7DDD0] via-[#F7F5F0] to-[#C2CFC3] text-[#606D5E] p-6 text-center ${containerClassName || className}`}
        role="img"
        aria-label={alt || fallbackLabel}
      >
        <Sparkles className="w-6 h-6 mb-2 opacity-60" />
        <span className="font-serif-brand text-lg tracking-wide text-[#242424]">{fallbackLabel}</span>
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
