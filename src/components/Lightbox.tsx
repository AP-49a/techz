import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const current = items[activeIndex];
  const [loadedSrc, setLoadedSrc] = useState<string>(current?.src ?? '');

  useEffect(() => {
    // Preload adjacent images so stepping next/prev never flashes blank
    const prev = items[(activeIndex - 1 + items.length) % items.length];
    const next = items[(activeIndex + 1) % items.length];
    [prev, next].forEach((item) => {
      if (item?.src) {
        const pre = new Image();
        pre.src = item.src;
      }
    });
  }, [activeIndex, items]);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${current.caption}`}
      className="fixed inset-0 z-[100] flex min-h-svh items-center justify-center bg-[#050505]/95 p-4 backdrop-blur-lg sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="on-scarlet absolute right-4 top-4 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#F7F3F0]/22 bg-[#141212] text-white transition-colors hover:border-[#FF2020] hover:bg-[#FF2020] cursor-pointer sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#F7F3F0]/22 bg-[#141212]/90 text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505] cursor-pointer sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#F7F3F0]/22 bg-[#141212]/90 text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505] cursor-pointer sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <figure className="mx-auto flex max-h-[86svh] w-full max-w-5xl flex-col items-center gap-4">
        <div className="relative flex min-h-[240px] w-full items-center justify-center overflow-hidden rounded-3xl border border-[#F7F3F0]/14 bg-[#141212]">
          <img
            src={current.src}
            alt={current.alt}
            decoding="sync"
            onLoad={() => setLoadedSrc(current.src)}
            className={`max-h-[72svh] w-auto max-w-full object-contain transition-opacity duration-200 ${
              loadedSrc === current.src ? 'opacity-100' : 'opacity-90'
            }`}
          />
        </div>
        <figcaption className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-2 px-1 type-body text-[#BDB8B5]">
          <span>{current.caption}</span>
          <span className="font-mono num-code type-label text-[#ECE6E3]/80">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
