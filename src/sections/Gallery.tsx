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
      className="relative border-t border-[#F7F3F0]/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className={`reveal-item ${revealed ? 'reveal-visible' : 'reveal-pending'}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <SectionLabel>Gallery</SectionLabel>
            </div>
            <div className="min-w-0 lg:col-span-9">
              <h2 id="gallery-heading" className="type-section text-white">
                <span>MOMENTS</span>{' '}
                <span className="italic text-[#FF2020]">IN MOTION</span>
              </h2>
            </div>
          </div>

          {GALLERY_ITEMS.length === 0 ? (
            <div className="mt-10 rounded-[26px] border border-[#F7F3F0]/10 bg-[#141212] p-7 sm:p-9 lg:mt-14">
              <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                Status · Archive Pending
              </span>
              <h3 className="type-heading mt-2 font-medium text-white">
                Approved event photography coming soon
              </h3>
              <p className="type-body mt-2 max-w-xl text-[#BDB8B5]">
                Verified photographs from workshops, hardware builds, talks, and hackathons with
                event captions will appear in this gallery once approved.
              </p>
            </div>
          ) : (
            <>
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
                {visibleItems.map((item, idx) => (
                  <figure key={item.id} className="group min-w-0">
                    <button
                      ref={(el) => {
                        triggerRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Open photo: ${item.caption}`}
                      className="relative block aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#F7F3F0]/10 bg-[#141212] text-left transition-colors hover:border-[#FF2020]/70 cursor-pointer"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        className="scrim-card-bottom pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </button>
                    <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-1">
                      <span className="type-label text-[#BDB8B5]">{item.caption}</span>
                      {item.eventLabel && (
                        <span className="font-mono num-code type-label shrink-0 uppercase tracking-[0.06em] text-[#9A9390] whitespace-nowrap">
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
                    className="type-label inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#F7F3F0]/24 bg-[#141212] px-6 font-semibold uppercase tracking-[0.08em] text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-[#050505] cursor-pointer"
                  >
                    <span className="num-code">
                      {showAll
                        ? 'Show Fewer Photos'
                        : `Load More (${GALLERY_ITEMS.length - INITIAL_COUNT} more)`}
                    </span>
                    {showAll ? (
                      <ChevronUp className="h-4 w-4 shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0" />
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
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
