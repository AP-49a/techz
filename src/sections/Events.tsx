import { useState } from 'react';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import { DOMAIN_BY_ID } from '../data/domains';
import {
  EVENTS,
  formatEventDateRangeIST,
  isPastEvent,
  partitionEvents,
  type EventRecord,
} from '../data/events';
import { ActionPill } from '../components/ActionPill';
import { SectionLabel } from '../components/SectionLabel';
import { FlipCard } from '../components/ui/FlipCard';
import { useRevealRef } from '../hooks/useMotion';

/** Communicate urgency and timing explicitly in words — never rely on red color alone */
function getEventStatusText(event: EventRecord): { label: string; tone: 'open' | 'warn' | 'past' } {
  const now = Date.now();
  const start = Date.parse(event.startTime);
  const end = Date.parse(event.endTime);

  if (isPastEvent(event)) {
    return { label: 'Past event · Ended', tone: 'past' };
  }
  if (!Number.isNaN(start) && !Number.isNaN(end) && now >= start && now <= end) {
    return { label: 'Happening now · Live', tone: 'open' };
  }
  const hoursUntil = (start - now) / (1000 * 60 * 60);
  if (!Number.isNaN(hoursUntil) && hoursUntil <= 72) {
    return { label: 'Upcoming · Starting soon', tone: 'warn' };
  }
  return { label: 'Upcoming · Scheduled', tone: 'open' };
}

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
      className="relative border-t border-[#F7F3F0]/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className={`reveal-item ${revealed ? 'reveal-visible' : 'reveal-pending'}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <SectionLabel>Events</SectionLabel>
            </div>
            <div className="min-w-0 lg:col-span-9">
              <h2 id="events-heading" className="type-section text-white">
                <span>WORKSHOPS &amp;</span>{' '}
                <span className="italic text-[#FF2020]">SESSIONS</span>
              </h2>
            </div>
          </div>

          {/* Lead with next confirmed event when available */}
          {nextEvent ? (
            (() => {
              const status = getEventStatusText(nextEvent);
              return (
                <div className="mt-10 lg:mt-14">
                  <FlipCard
                    width="100%"
                    height={360}
                    radius={28}
                    background="#141212"
                    color="#F7F3F0"
                    shadowColor="#280606"
                    shadowOpacity={0.44}
                    tiltMax={5}
                    glareOpacity={0.14}
                    ariaLabel={`Flip ${nextEvent.title} event card`}
                    front={
                      <div className="grid h-full w-full grid-cols-1 lg:grid-cols-12">
                        {nextEvent.posterSrc && (
                          <div className="relative hidden bg-[#0C0B0B] lg:col-span-5 lg:block">
                            <img
                              src={nextEvent.posterSrc}
                              alt={nextEvent.posterAlt ?? `${nextEvent.title} poster`}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                            <div
                              className="scrim-card-bottom pointer-events-none absolute inset-0"
                              aria-hidden="true"
                            />
                          </div>
                        )}

                        <div
                          className={`flex min-w-0 flex-col justify-between gap-4 p-6 sm:p-8 lg:p-10 ${
                            nextEvent.posterSrc ? 'lg:col-span-7' : 'lg:col-span-12'
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2.5">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span
                                  className={`type-label rounded-full px-3 py-1 font-semibold uppercase tracking-[0.08em] whitespace-nowrap ${
                                    status.tone === 'warn'
                                      ? 'bg-[#FF6247] text-[#050505]'
                                      : 'bg-[#FF2020] text-white'
                                  }`}
                                >
                                  {status.label}
                                </span>
                                <span className="type-label rounded-full border border-[#F7F3F0]/16 bg-[#050505] px-3 py-1 font-medium text-[#ECE6E3] whitespace-nowrap">
                                  {DOMAIN_BY_ID[nextEvent.domainId].shortName}
                                </span>
                                {import.meta.env.DEV && nextEvent.isSample && (
                                  <span className="font-mono num-code type-label rounded-full border border-dashed border-[#FF6247] px-3 py-1 text-[#FF6247] whitespace-nowrap">
                                    DEV SAMPLE ONLY
                                  </span>
                                )}
                              </div>
                              <span className="font-mono num-code type-label text-[#BDB8B5]">
                                Flip for details
                              </span>
                            </div>

                            <h3 className="type-heading mt-4 font-medium text-white">
                              {nextEvent.title}
                            </h3>

                            <p className="type-body mt-3 max-w-2xl text-[#BDB8B5]">
                              {nextEvent.summary}
                            </p>

                            <dl className="type-body mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[#ECE6E3]">
                              <div className="flex items-center gap-2">
                                <Calendar
                                  className="h-4 w-4 shrink-0 text-[#FF2020]"
                                  aria-hidden="true"
                                />
                                <dt className="sr-only">Date and time</dt>
                                <dd className="num-code">{formatEventDateRangeIST(nextEvent)}</dd>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin
                                  className="h-4 w-4 shrink-0 text-[#FF2020]"
                                  aria-hidden="true"
                                />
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
                    }
                    back={
                      <div className="flex h-full w-full flex-col justify-between bg-[#1B0D0D] p-7 sm:p-10">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                              Session Details · IST
                            </span>
                            <span className="font-mono num-code type-label text-[#BDB8B5]">
                              Flip back
                            </span>
                          </div>
                          <h3 className="type-heading mt-3 font-medium text-white">
                            {nextEvent.title}
                          </h3>
                          <p className="type-body mt-3 max-w-2xl text-[#ECE6E3]">
                            {nextEvent.summary}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-6 type-label text-[#BDB8B5]">
                            <span className="num-code">
                              When: {formatEventDateRangeIST(nextEvent)}
                            </span>
                            <span>Where: {nextEvent.venue}</span>
                            <span>Domain: {DOMAIN_BY_ID[nextEvent.domainId].name}</span>
                          </div>
                        </div>

                        {nextEvent.registrationUrl ? (
                          <ActionPill
                            href={nextEvent.registrationUrl}
                            variant="scarlet"
                            icon="up-right"
                            external
                          >
                            Register Now
                          </ActionPill>
                        ) : (
                          <span className="type-label text-[#BDB8B5]">
                            Registration link will appear here when open.
                          </span>
                        )}
                      </div>
                    }
                  />
                </div>
              );
            })()
          ) : (
            <div className="mt-10 lg:mt-14">
              <FlipCard
                width="100%"
                height={224}
                radius={26}
                background="#141212"
                color="#F7F3F0"
                shadowColor="#280606"
                shadowOpacity={0.38}
                tiltMax={5}
                glareOpacity={0.14}
                ariaLabel="Flip Events archive status card"
                front={
                  <div className="flex h-full w-full flex-col justify-between p-6 sm:flex-row sm:items-center sm:p-9">
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                          Status · Archive Only
                        </span>
                        <span className="font-mono num-code type-label text-[#9A9390]">
                          Flip
                        </span>
                      </div>
                      <h3 className="type-heading mt-2 font-medium text-white">
                        No upcoming events published yet
                      </h3>
                      <p className="type-body mt-2 max-w-xl text-[#BDB8B5]">
                        Confirmed workshops, hackathons, and domain lab sessions with Asia/Kolkata
                        timings and registration links will appear here once announced.
                      </p>
                    </div>
                    <div className="mt-4 shrink-0 sm:mt-0">
                      <ActionPill href="#join" variant="outline" icon="right">
                        Get Updates
                      </ActionPill>
                    </div>
                  </div>
                }
                back={
                  <div className="flex h-full w-full flex-col justify-between bg-[#1B0D0D] p-6 sm:p-9">
                    <div>
                      <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                        What Gets Listed
                      </span>
                      <p className="type-body mt-2 max-w-2xl text-[#ECE6E3]">
                        Every confirmed RCCTechz event displays its poster, venue, domain tag,
                        explicit Asia/Kolkata start and end time, and external registration link.
                        Past sessions archive automatically below with expandable recaps.
                      </p>
                    </div>
                    <ActionPill href="#join" variant="scarlet" icon="right" className="w-fit">
                      Join Community
                    </ActionPill>
                  </div>
                }
              />
            </div>
          )}

          {/* Past events chronological list, newest first */}
          {past.length > 0 && (
            <div className="mt-10 lg:mt-12">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="type-label font-semibold uppercase tracking-[0.12em] text-[#BDB8B5]">
                  Previous Events · Ended
                </h3>
                <span className="font-mono num-code type-label text-[#9A9390]">
                  Newest first · IST
                </span>
              </div>

              <div className="divide-y divide-[#F7F3F0]/10 border-y border-[#F7F3F0]/10">
                {past.map((event) => {
                  const isOpen = expandedEventId === event.id;
                  return (
                    <div key={event.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`event-recap-${event.id}`}
                        onClick={() => toggleRow(event.id)}
                        className="group flex min-h-[72px] w-full flex-col gap-2 py-5 text-left transition-colors hover:bg-[#141212] sm:flex-row sm:items-center sm:justify-between sm:gap-6 cursor-pointer"
                      >
                        <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                          <span className="font-mono num-code type-label shrink-0 text-[#BDB8B5] whitespace-nowrap">
                            {formatEventDateRangeIST(event)}
                          </span>
                          <span className="type-heading font-medium text-white">{event.title}</span>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 self-start sm:self-center">
                          <span className="type-label rounded-full border border-[#F7F3F0]/14 bg-[#141212] px-3 py-1 font-medium text-[#BDB8B5] whitespace-nowrap">
                            Ended · {DOMAIN_BY_ID[event.domainId].shortName}
                          </span>
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7F3F0]/22 text-white transition-[background-color,border-color,transform] duration-200 ${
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
                          className="mb-5 grid grid-cols-1 gap-6 rounded-[20px] border border-[#F7F3F0]/10 bg-[#141212] p-5 sm:p-6 md:grid-cols-12"
                        >
                          <div
                            className={event.photos?.length ? 'md:col-span-7' : 'md:col-span-12'}
                          >
                            <div className="type-label font-semibold uppercase tracking-[0.1em] text-[#FF2020]">
                              Past Event Recap · {event.venue}
                            </div>
                            <p className="type-body mt-2 text-[#BDB8B5]">
                              {event.recap ?? event.summary}
                            </p>
                          </div>

                          {event.photos && event.photos.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 md:col-span-5">
                              {event.photos.map((photo, idx) => (
                                <div
                                  key={idx}
                                  className="aspect-[4/3] overflow-hidden rounded-xl border border-[#F7F3F0]/10 bg-[#0C0B0B]"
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
      </div>
    </section>
  );
}
