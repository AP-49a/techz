import { useRef, useState } from 'react';
import { GALLERY_ITEMS } from '../data/gallery';
import { Lightbox } from '../components/Lightbox';
import { SectionLabel } from '../components/SectionLabel';
import { FlipCard } from '../components/ui/FlipCard';
import { FlowButton } from '../components/ui/flow-button';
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
            <div className="mt-10 lg:mt-14">
              <FlipCard
                width="100%"
                height={196}
                radius={26}
                background="#141212"
                color="#F7F3F0"
                shadowColor="#280606"
                shadowOpacity={0.38}
                tiltMax={5}
                glareOpacity={0.14}
                ariaLabel="Flip Gallery archive status card"
                front={
                  <div className="flex h-full w-full flex-col justify-between p-6 sm:p-9">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                          Status · Archive Pending
                        </span>
                        <span className="font-mono num-code type-label text-[#9A9390]">Flip</span>
                      </div>
                      <h3 className="type-heading mt-2 font-medium text-white">
                        Approved event photography coming soon
                      </h3>
                      <p className="type-body mt-2 max-w-xl text-[#BDB8B5]">
                        Verified photographs from workshops, hardware builds, talks, and hackathons
                        with event captions will appear in this gallery once approved.
                      </p>
                    </div>
                  </div>
                }
                back={
                  <div className="flex h-full w-full flex-col justify-between bg-[#1B0D0D] p-6 sm:p-9">
                    <div>
                      <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                        Interactive Viewer
                      </span>
                      <p className="type-body mt-2 max-w-2xl text-[#ECE6E3]">
                        Each photograph flips for its event context and opens in an accessible
                        full-screen lightbox supporting Escape, arrow-key navigation, and focus
                        return.
                      </p>
                    </div>
                    <span className="type-label text-[#BDB8B5]">
                      Approved club imagery only.
                    </span>
                  </div>
                }
              />
            </div>
          ) : (
            <>
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
                {visibleItems.map((item, idx) => (
                  <figure key={item.id} className="min-w-0">
                    <FlipCard
                      width="100%"
                      height={240}
                      radius={20}
                      background="#141212"
                      color="#F7F3F0"
                      shadowColor="#280606"
                      shadowOpacity={0.38}
                      tiltMax={9}
                      glareOpacity={0.18}
                      ariaLabel={`Flip photo card: ${item.caption}`}
                      front={
                        <div className="relative h-full w-full overflow-hidden rounded-[20px]">
                          <img
                            src={item.src}
                            alt={item.alt}
                            width={item.width}
                            height={item.height}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <div
                            className="scrim-card-bottom pointer-events-none absolute inset-0"
                            aria-hidden="true"
                          />
                          <span className="font-mono num-code type-label absolute right-3 top-3 rounded-full bg-[#050505]/75 px-2.5 py-0.5 text-[#BDB8B5]">
                            Flip
                          </span>
                        </div>
                      }
                      back={
                        <div className="flex h-full w-full flex-col justify-between bg-[#1B0D0D] p-5">
                          <div>
                            <span className="font-mono num-code type-label uppercase tracking-[0.08em] text-[#FF2020]">
                              {item.eventLabel ?? 'RCCTechz Archive'}
                            </span>
                            <p className="type-body mt-2 text-[#ECE6E3]">{item.caption}</p>
                          </div>
                          <button
                            ref={(el) => {
                              triggerRefs.current[idx] = el;
                            }}
                            type="button"
                            onClick={() => setLightboxIndex(idx)}
                            className="type-label inline-flex min-h-[44px] w-fit items-center rounded-full border border-[#F7F3F0]/28 bg-[#050505] px-4 font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:border-[#FF2020] hover:bg-[#FF2020] cursor-pointer"
                          >
                            View Full Photo
                          </button>
                        </div>
                      }
                    />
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
                  <FlowButton
                    onClick={() => setShowAll((prev) => !prev)}
                    ariaExpanded={showAll}
                    variant="outline"
                    icon={showAll ? 'chevron-up' : 'down'}
                    text={
                      showAll
                        ? 'Show Fewer Photos'
                        : `Load More (${GALLERY_ITEMS.length - INITIAL_COUNT} more)`
                    }
                  />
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
