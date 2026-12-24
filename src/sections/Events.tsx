import { useState } from 'react';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import { DOMAIN_BY_ID } from '../data/domains';
import {
  EVENTS,
  formatEventDateRangeIST,
  partitionEvents,
  type EventRecord,
} from '../data/events';
import { ActionPill } from '../components/ActionPill';
import { SectionLabel } from '../components/SectionLabel';
import { useRevealRef } from '../hooks/useMotion';

export function Events() {
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);
  const { ref, revealed } = useRevealRef<HTMLElement>();

  const { upcoming, past } = partitionEvents(EVENTS);
  const nextEvent: EventRecord | undefined = upcoming[0];

  const toggleRow = (id: string) => {
    setExpandedEventId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="events"
      ref={ref}
      aria-labelledby="events-heading"
      className="relative border-t border-white/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div
          className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end reveal-item ${
            revealed ? 'reveal-visible' : 'reveal-pending'
          }`}
        >
          <div className="lg:col-span-3">
            <SectionLabel>Events</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <h2
              id="events-heading"
              className="display-heading text-[clamp(2.2rem,5.2vw,4.5rem)] text-white"
            >
              <span>WORKSHOPS &amp;</span>{' '}
              <span className="italic text-[#FF2020]">SESSIONS</span>
            </h2>
          </div>
        </div>

        {/* Lead with next confirmed event when available */}
        {nextEvent ? (
          <div className="mt-10 overflow-hidden rounded-[28px] border border-white/12 bg-[#141414] lg:mt-14">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {nextEvent.posterSrc && (
                <div className="relative aspect-[16/10] w-full bg-[#0a0a0a] lg:col-span-5 lg:aspect-auto lg:min-h-[340px]">
                  <img
                    src={nextEvent.posterSrc}
                    alt={nextEvent.posterAlt ?? `${nextEvent.title} poster`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141414]/40"
                    aria-hidden="true"
                  />
                </div>
              )}

              <div
                className={`flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10 ${
                  nextEvent.posterSrc ? 'lg:col-span-7' : 'lg:col-span-12'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#FF2020] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                      Next Event
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#050505] px-3 py-1 text-[11px] font-medium text-white">
                      {DOMAIN_BY_ID[nextEvent.domainId].shortName}
                    </span>
                    {import.meta.env.DEV && nextEvent.isSample && (
                      <span className="rounded-full border border-dashed border-[#FF2020]/70 px-3 py-1 text-[11px] font-mono text-[#FF2020]">
                        DEV SAMPLE ONLY
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl">
                    {nextEvent.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#BDBDBD] sm:text-[15px]">
                    {nextEvent.summary}
                  </p>

                  <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/90">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#FF2020]" aria-hidden="true" />
                      <dt className="sr-only">Date and time</dt>
                      <dd>{formatEventDateRangeIST(nextEvent)}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#FF2020]" aria-hidden="true" />
                      <dt className="sr-only">Venue</dt>
                      <dd>{nextEvent.venue}</dd>
                    </div>
                  </dl>
                </div>

                {nextEvent.registrationUrl && (
                  <div>
                    <ActionPill
                      href={nextEvent.registrationUrl}
                      variant="white"
                      icon="up-right"
                      external
                    >
                      Register Now
                    </ActionPill>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* When nothing is scheduled, show archive first cleanly */
          <div className="mt-10 rounded-[26px] border border-white/10 bg-[#141414] p-7 sm:p-9 lg:mt-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF2020]">
                  Event Archive &amp; Schedule
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-white">
                  No upcoming events published yet
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#BDBDBD]">
                  Confirmed workshops, hackathons, and domain lab sessions with Asia/Kolkata
                  timings and registration links will appear here once announced.
                </p>
              </div>
              <div className="shrink-0">
                <ActionPill href="#join" variant="outline" icon="right">
                  Get Updates
                </ActionPill>
              </div>
            </div>
          </div>
        )}

        {/* Past events chronological list, newest first */}
        {past.length > 0 && (
          <div className="mt-10 lg:mt-12">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#BDBDBD]">
                Previous Events
              </h3>
              <span className="font-mono text-[11px] text-[#BDBDBD]/75">Newest first · IST</span>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {past.map((event) => {
                const isOpen = expandedEventId === event.id;
                return (
                  <div key={event.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`event-recap-${event.id}`}
                      onClick={() => toggleRow(event.id)}
                      className="group flex w-full min-h-[72px] flex-col gap-2 py-5 px-2 text-left transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:gap-6 cursor-pointer"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                        <span className="font-mono text-xs text-[#BDBDBD] whitespace-nowrap">
                          {formatEventDateRangeIST(event)}
                        </span>
                        <span className="font-display text-lg font-medium text-white sm:text-xl">
                          {event.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 self-start sm:self-center">
                        <span className="rounded-full border border-white/15 bg-[#141414] px-3 py-1 text-[11px] font-medium text-[#BDBDBD]">
                          {DOMAIN_BY_ID[event.domainId].shortName}
                        </span>
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-200 ${
                            isOpen
                              ? 'rotate-180 border-[#FF2020] bg-[#FF2020]'
                              : 'group-hover:border-white'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        id={`event-recap-${event.id}`}
                        className="mb-5 grid grid-cols-1 gap-6 rounded-[20px] border border-white/10 bg-[#141414] p-5 sm:p-6 md:grid-cols-12"
                      >
                        <div className={event.photos?.length ? 'md:col-span-7' : 'md:col-span-12'}>
                          <div className="text-xs uppercase tracking-[0.12em] text-[#FF2020]">
                            Recap · {event.venue}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                            {event.recap ?? event.summary}
                          </p>
                        </div>

                        {event.photos && event.photos.length > 0 && (
                          <div className="grid grid-cols-2 gap-3 md:col-span-5">
                            {event.photos.map((photo, idx) => (
                              <div
                                key={idx}
                                className="overflow-hidden rounded-xl border border-white/10 aspect-[4/3] bg-[#0a0a0a]"
                              >
                                <img
                                  src={photo.src}
                                  alt={photo.alt}
                                  loading="lazy"
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
