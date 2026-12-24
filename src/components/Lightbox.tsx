import { useEffect, useRef } from 'react';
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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505]/94 p-4 backdrop-blur-xl sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="absolute right-4 top-4 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/20 bg-[#141414] text-white transition-colors hover:border-[#FF2020] hover:bg-[#FF2020] cursor-pointer sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/20 bg-[#141414]/90 text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505] cursor-pointer sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-white/20 bg-[#141414]/90 text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505] cursor-pointer sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <figure className="mx-auto flex max-h-[86vh] w-full max-w-5xl flex-col items-center gap-4">
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#141414]">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[72vh] w-auto max-w-full object-contain"
          />
        </div>
        <figcaption className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-2 px-1 text-sm text-[#BDBDBD]">
          <span>{current.caption}</span>
          <span className="font-mono text-xs text-white/70">
            {activeIndex + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
