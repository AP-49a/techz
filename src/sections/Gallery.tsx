import { useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { Lightbox } from '../components/Lightbox';
import { SectionLabel } from '../components/SectionLabel';
import { useRevealRef } from '../hooks/useMotion';

const INITIAL_COUNT = 6;

export function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { ref, revealed } = useRevealRef<HTMLElement>();

  const visibleItems = showAll ? GALLERY_ITEMS : GALLERY_ITEMS.slice(0, INITIAL_COUNT);
  const hasMore = GALLERY_ITEMS.length > INITIAL_COUNT;

  const closeLightbox = () => {
    const returnIdx = lightboxIndex;
    setLightboxIndex(null);
    if (returnIdx !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[returnIdx]?.focus();
      });
    }
  };

  return (
    <section
      id="gallery"
      ref={ref}
      aria-labelledby="gallery-heading"
      className="relative border-t border-white/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div
          className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end reveal-item ${
            revealed ? 'reveal-visible' : 'reveal-pending'
          }`}
        >
          <div className="lg:col-span-3">
            <SectionLabel>Gallery</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <h2
              id="gallery-heading"
              className="display-heading text-[clamp(2.2rem,5.2vw,4.5rem)] text-white"
            >
              <span>MOMENTS</span>{' '}
              <span className="italic text-[#FF2020]">IN MOTION</span>
            </h2>
          </div>
        </div>

        {GALLERY_ITEMS.length === 0 ? (
          <div className="mt-10 rounded-[26px] border border-white/10 bg-[#141414] p-7 sm:p-9 lg:mt-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF2020]">
              Activity Archive
            </span>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-white">
              Approved event photography coming soon
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#BDBDBD]">
              Verified photographs from workshops, hardware builds, talks, and hackathons with event
              captions will appear in this gallery once approved.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
              {visibleItems.map((item, idx) => (
                <figure key={item.id} className="group">
                  <button
                    ref={(el) => {
                      triggerRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open photo: ${item.caption}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#141414] text-left transition-colors hover:border-[#FF2020]/70 cursor-pointer"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                  <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-1">
                    <span className="text-xs leading-snug text-[#BDBDBD]">{item.caption}</span>
                    {item.eventLabel && (
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-white/55">
                        {item.eventLabel}
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>

            {hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  aria-expanded={showAll}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-white/25 bg-[#141414] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505] cursor-pointer"
                >
                  <span>
                    {showAll
                      ? 'Show Fewer Photos'
                      : `Load More (${GALLERY_ITEMS.length - INITIAL_COUNT} more)`}
                  </span>
                  {showAll ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={visibleItems}
          activeIndex={lightboxIndex}
          onClose={closeLightbox}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </section>
  );
}
