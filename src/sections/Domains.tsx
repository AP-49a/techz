import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { DOMAIN_BY_ID, DOMAINS, type DomainId } from '../data/domains';
import { EVENTS, isPastEvent } from '../data/events';
import { PROJECTS } from '../data/projects';
import { DomainPreview } from '../components/DomainPreview';
import { SectionLabel } from '../components/SectionLabel';
import { useRevealRef } from '../hooks/useMotion';

interface DomainsProps {
  selectedDomainId: DomainId;
  onSelectDomain: (domainId: DomainId) => void;
}

export function Domains({ selectedDomainId, onSelectDomain }: DomainsProps) {
  const [hoveredDomainId, setHoveredDomainId] = useState<DomainId | null>(null);
  const { ref, revealed } = useRevealRef<HTMLElement>();

  // Hover previews visually on desktop without mutating the committed selection
  const previewDomainId = hoveredDomainId ?? selectedDomainId;
  const activeDomain = DOMAIN_BY_ID[selectedDomainId];
  const previewDomain = DOMAIN_BY_ID[previewDomainId];

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % DOMAINS.length;
    else if (event.key === 'ArrowUp') nextIndex = (index - 1 + DOMAINS.length) % DOMAINS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = DOMAINS.length - 1;
    if (nextIndex === -1) return;

    event.preventDefault();
    const nextDomain = DOMAINS[nextIndex];
    onSelectDomain(nextDomain.id);
    const nextBtn = document.getElementById(`tab-${nextDomain.id}`);
    nextBtn?.focus();
  };

  const getDomainCounts = (id: DomainId) => {
    const projectCount = PROJECTS.filter((p) => p.domainId === id).length;
    const eventCount = EVENTS.filter((e) => e.domainId === id).length;
    const upcomingCount = EVENTS.filter((e) => e.domainId === id && !isPastEvent(e)).length;
    return { projectCount, eventCount, upcomingCount };
  };

  return (
    <section
      id="domains"
      ref={ref}
      aria-labelledby="domains-heading"
      className="relative border-t border-white/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Heading row */}
        <div
          className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end reveal-item ${
            revealed ? 'reveal-visible' : 'reveal-pending'
          }`}
        >
          <div className="lg:col-span-3">
            <SectionLabel>Our Domains</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <h2
              id="domains-heading"
              className="display-heading text-[clamp(2.2rem,5.2vw,4.5rem)] text-white"
            >
              <span className="text-[#FF2020]">EXPLORE</span>{' '}
              <span className="italic">OUR DOMAINS</span>
            </h2>
          </div>
        </div>

        {/* Desktop interactive split: numbered list left + shared preview right */}
        <div className="mt-10 hidden grid-cols-12 gap-8 lg:mt-14 lg:grid">
          <div
            role="tablist"
            aria-label="RCCTechz domains"
            aria-orientation="vertical"
            className="col-span-6 divide-y divide-white/10 border-y border-white/10"
          >
            {DOMAINS.map((domain, index) => {
              const isSelected = domain.id === selectedDomainId;
              const isHovered = domain.id === hoveredDomainId;
              return (
                <div
                  key={domain.id}
                  id={domain.anchorId}
                  data-domain-anchor
                  className="scroll-mt-[108px]"
                >
                  <button
                    id={`tab-${domain.id}`}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls={`panel-${domain.id}`}
                    onClick={() => onSelectDomain(domain.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    onMouseEnter={() => setHoveredDomainId(domain.id)}
                    onMouseLeave={() => setHoveredDomainId(null)}
                    onFocus={() => setHoveredDomainId(domain.id)}
                    onBlur={() => setHoveredDomainId(null)}
                    className={`group flex w-full min-h-[76px] items-center justify-between gap-4 px-4 py-5 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF2020] text-white'
                        : isHovered
                          ? 'bg-white/[0.05] text-white'
                          : 'bg-transparent text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs tracking-[0.1em] ${
                          isSelected ? 'text-white/85' : 'text-[#FF2020]'
                        }`}
                      >
                        {domain.number}
                      </span>
                      <div>
                        <div className="font-display text-2xl font-medium tracking-[-0.025em]">
                          {domain.name}
                        </div>
                        <div
                          className={`mt-0.5 text-xs ${
                            isSelected ? 'text-white/85' : 'text-[#BDBDBD]'
                          }`}
                        >
                          {domain.focus}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${
                        isSelected
                          ? 'bg-white text-[#050505]'
                          : 'border border-white/20 text-white group-hover:border-white'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right: Shared visual preview + committed domain details */}
          <div className="col-span-6 flex flex-col gap-5">
            <div className="h-[320px] xl:h-[340px]">
              <DomainPreview domain={previewDomain} />
            </div>

            <div
              id={`panel-${activeDomain.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeDomain.id}`}
              className="rounded-[24px] border border-white/10 bg-[#141414] p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#FF2020]">
                  Domain {activeDomain.number} · Active Selection
                </span>
                {hoveredDomainId && hoveredDomainId !== selectedDomainId && (
                  <span className="text-[11px] uppercase tracking-[0.1em] text-[#BDBDBD]">
                    Previewing {previewDomain.shortName}
                  </span>
                )}
              </div>

              <h3 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-white">
                {activeDomain.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#BDBDBD]">
                {activeDomain.description}
              </p>

              {/* Technologies */}
              <div className="mt-5 flex flex-wrap gap-2">
                {activeDomain.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-[#050505] px-3 py-1 text-xs text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Relevant event / project links derived from data */}
              {(() => {
                const { projectCount, eventCount, upcomingCount } = getDomainCounts(activeDomain.id);
                return (
                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 text-xs">
                    <a
                      href="#events"
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-white hover:text-[#FF2020] transition-colors"
                    >
                      <span>
                        {eventCount > 0
                          ? upcomingCount > 0
                            ? `${upcomingCount} upcoming · ${eventCount} event${eventCount === 1 ? '' : 's'}`
                            : `${eventCount} past event${eventCount === 1 ? '' : 's'}`
                          : 'View Events'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <span className="text-white/20" aria-hidden="true">
                      |
                    </span>
                    <a
                      href="#projects"
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-white hover:text-[#FF2020] transition-colors"
                    >
                      <span>
                        {projectCount > 0
                          ? `${projectCount} student project${projectCount === 1 ? '' : 's'}`
                          : 'View Projects'}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet accessible inline disclosure rows */}
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10 lg:hidden">
          {DOMAINS.map((domain) => {
            const isOpen = domain.id === selectedDomainId;
            const { projectCount, eventCount } = getDomainCounts(domain.id);
            return (
              <div
                key={domain.id}
                id={`mobile-${domain.anchorId}`}
                data-domain-anchor
                className="scroll-mt-[96px]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`disclosure-${domain.id}`}
                  onClick={() => onSelectDomain(domain.id)}
                  className={`flex w-full min-h-[68px] items-center justify-between gap-4 py-4 px-2 text-left transition-colors cursor-pointer ${
                    isOpen ? 'text-white' : 'text-white/85'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#FF2020]">{domain.number}</span>
                    <div>
                      <div className="font-display text-xl font-medium tracking-[-0.02em]">
                        {domain.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#BDBDBD]">{domain.focus}</div>
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? 'border-[#FF2020] bg-[#FF2020] text-white rotate-180'
                        : 'border-white/20 text-white'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`disclosure-${domain.id}`}
                    className="mb-5 space-y-5 rounded-[22px] border border-white/10 bg-[#141414] p-4 sm:p-5"
                  >
                    <div className="h-[220px] sm:h-[260px]">
                      <DomainPreview domain={domain} />
                    </div>

                    <p className="text-sm leading-relaxed text-[#BDBDBD]">{domain.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {domain.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/15 bg-[#050505] px-3 py-1 text-xs text-white/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 text-xs">
                      <a
                        href="#events"
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-white hover:text-[#FF2020]"
                      >
                        <span>{eventCount > 0 ? `${eventCount} related events` : 'View Events'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href="#projects"
                        className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-white hover:text-[#FF2020]"
                      >
                        <span>
                          {projectCount > 0 ? `${projectCount} related projects` : 'View Projects'}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
