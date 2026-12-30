import { useState } from 'react';
import { Layers } from 'lucide-react';

interface AmbientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
}

/**
 * Komponen gambar tangguh dengan latar twilight indigo-plum yang hangat
 * dan mode `contain` agar tangkapan layar potret tampil utuh tanpa terpotong.
 */
export function AmbientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
  priority = false,
  fit = 'cover',
}: AmbientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2B2152] via-[#1E183B] to-[#162336] p-7 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle at 82% 20%, rgba(245, 183, 0, 0.24), transparent 52%), radial-gradient(circle at 18% 82%, rgba(167, 139, 250, 0.22), transparent 52%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.09]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.45) 1px, transparent 1px)',
            backgroundSize: '34px 34px',
          }}
        />
        <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#F5B700]">
          <Layers className="h-5 w-5" />
        </div>
        <div className="relative z-10 max-w-sm">
          <p className="font-display text-2xl font-extrabold tracking-tight text-[#F7F4EE]">
            {fallbackTitle}
          </p>
          {fallbackSubtitle ? (
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#CFC6F0]">
              {fallbackSubtitle}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  if (fit === 'contain') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#251D47] via-[#1C1637] to-[#152035] p-4 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 28%, rgba(167, 139, 250, 0.28), transparent 62%), radial-gradient(circle at 75% 85%, rgba(245, 183, 0, 0.14), transparent 55%)',
          }}
        />
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`relative z-10 max-h-full w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/20 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1F1A3B] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
