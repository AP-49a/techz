import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { DOMAIN_BY_ID, DOMAINS, type DomainId } from '../data/domains';
import { EVENTS, isPastEvent } from '../data/events';
import { PROJECTS } from '../data/projects';
import { DomainPreview } from '../components/DomainPreview';
import { SectionLabel } from '../components/SectionLabel';
import { FlipCard } from '../components/ui/FlipCard';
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
    document.getElementById(`tab-${nextDomain.id}`)?.focus();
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
      className="relative border-t border-[#F7F3F0]/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className={`reveal-item ${revealed ? 'reveal-visible' : 'reveal-pending'}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <SectionLabel>Our Domains</SectionLabel>
            </div>
            <div className="min-w-0 lg:col-span-9">
              <h2 id="domains-heading" className="type-section text-white">
                <span className="text-[#FF2020]">EXPLORE</span>{' '}
                <span className="italic">OUR DOMAINS</span>
              </h2>
            </div>
          </div>

          {/* Desktop interactive split — highlights bleed past the text rail so alignment never shifts */}
          <div className="mt-10 hidden grid-cols-12 gap-8 lg:mt-14 lg:grid">
            <div
              role="tablist"
              aria-label="RCCTechz domains"
              aria-orientation="vertical"
              className="col-span-6 divide-y divide-[#F7F3F0]/10 border-y border-[#F7F3F0]/10"
            >
              {DOMAINS.map((domain, index) => {
                const isSelected = domain.id === selectedDomainId;
                const isHovered = domain.id === hoveredDomainId;
                return (
                  <div
                    key={domain.id}
                    id={domain.anchorId}
                    data-domain-anchor
                    className="relative scroll-mt-[108px]"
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
                      className={`group relative -mx-4 flex min-h-[78px] w-[calc(100%+2rem)] items-center justify-between gap-4 rounded-[18px] px-4 py-5 text-left transition-[background-color,color] duration-200 cursor-pointer ${
                        isSelected
                          ? 'on-scarlet bg-[#FF2020] text-white shadow-[0_14px_34px_rgba(120,6,6,0.42)]'
                          : isHovered
                            ? 'bg-[#1C1919] text-white'
                            : 'bg-transparent text-white hover:bg-[#141212]'
                      }`}
                    >
                      <div className="flex min-w-0 items-baseline gap-5">
                        <span
                          className={`font-mono num-code type-label shrink-0 tracking-[0.08em] ${
                            isSelected ? 'text-white/90' : 'text-[#FF2020]'
                          }`}
                        >
                          {domain.number}
                        </span>
                        <div className="min-w-0">
                          <div className="type-heading font-medium text-white">{domain.name}</div>
                          <div
                            className={`type-label mt-0.5 ${
                              isSelected ? 'text-white/90' : 'text-[#BDB8B5]'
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
                            : 'border border-[#F7F3F0]/22 text-white group-hover:border-white'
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
            <div className="col-span-6 flex min-w-0 flex-col gap-5">
              <div className="h-[320px] xl:h-[340px]">
                <DomainPreview domain={previewDomain} />
              </div>

              <div id={`panel-${activeDomain.id}`} role="tabpanel" aria-labelledby={`tab-${activeDomain.id}`}>
                <FlipCard
                  key={activeDomain.id}
                  width="100%"
                  height={286}
                  radius={24}
                  background="#141212"
                  color="#F7F3F0"
                  shadowColor="#280606"
                  shadowOpacity={0.4}
                  tiltMax={7}
                  glareOpacity={0.14}
                  ariaLabel={`Flip ${activeDomain.name} details card`}
                  front={
                    <div className="flex h-full w-full flex-col justify-between p-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="font-mono num-code type-label uppercase tracking-[0.1em] text-[#FF2020]">
                            Domain {activeDomain.number} · Selected
                          </span>
                          <span className="type-label font-mono num-code uppercase tracking-[0.08em] text-[#BDB8B5]">
                            {hoveredDomainId && hoveredDomainId !== selectedDomainId
                              ? `Previewing ${previewDomain.shortName}`
                              : 'Flip for tracks'}
                          </span>
                        </div>

                        <h3 className="type-heading mt-2 font-medium text-white">
                          {activeDomain.name}
                        </h3>

                        <p className="type-body mt-2.5 text-[#BDB8B5]">
                          {activeDomain.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {activeDomain.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="type-label rounded-full border border-[#F7F3F0]/14 bg-[#050505] px-3 py-1 text-[#ECE6E3] whitespace-nowrap"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {(() => {
                        const { projectCount, eventCount, upcomingCount } = getDomainCounts(
                          activeDomain.id,
                        );
                        return (
                          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#F7F3F0]/10 pt-3.5 type-label">
                            <a
                              href="#events"
                              className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-white whitespace-nowrap transition-colors hover:text-[#FF2020]"
                            >
                              <span className="num-code">
                                {eventCount > 0
                                  ? upcomingCount > 0
                                    ? `${upcomingCount} upcoming · ${eventCount} event${eventCount === 1 ? '' : 's'}`
                                    : `${eventCount} past event${eventCount === 1 ? '' : 's'}`
                                  : 'View Events'}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                            <span className="text-[#F7F3F0]/20" aria-hidden="true">
                              |
                            </span>
                            <a
                              href="#projects"
                              className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-white whitespace-nowrap transition-colors hover:text-[#FF2020]"
                            >
                              <span className="num-code">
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
                  }
                  back={
                    <div className="flex h-full w-full flex-col justify-between bg-[#1B0D0D] p-7">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono num-code type-label uppercase tracking-[0.1em] text-[#FF2020]">
                            Focus Tracks · {activeDomain.number}
                          </span>
                          <span className="font-mono num-code type-label text-[#BDB8B5]">
                            Back to overview
                          </span>
                        </div>

                        <h3 className="type-heading mt-2 font-medium text-white">
                          {activeDomain.name}
                        </h3>

                        <ul className="mt-4 space-y-2.5 type-body text-[#ECE6E3]">
                          {activeDomain.tracks.map((track, idx) => (
                            <li key={track} className="flex items-center gap-3">
                              <span className="font-mono num-code type-label text-[#FF2020]">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span>{track}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="type-label border-t border-[#F7F3F0]/12 pt-3.5 text-[#BDB8B5]">
                        Primary focus: {activeDomain.focus}
                      </p>
                    </div>
                  }
                />
              </div>
            </div>
          </div>

          {/* Mobile & Tablet accessible inline disclosure rows — flush with section rail */}
          <div className="mt-10 divide-y divide-[#F7F3F0]/10 border-y border-[#F7F3F0]/10 lg:hidden">
            {DOMAINS.map((domain) => {
              const isOpen = domain.id === selectedDomainId;
              const { projectCount, eventCount } = getDomainCounts(domain.id);
              return (
                <div
                  key={domain.id}
                  id={`mobile-${domain.anchorId}`}
                  data-domain-anchor
                  className="scroll-mt-[108px]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`disclosure-${domain.id}`}
                    onClick={() => onSelectDomain(domain.id)}
                    className={`flex min-h-[68px] w-full items-center justify-between gap-4 py-4 text-left transition-colors cursor-pointer ${
                      isOpen ? 'text-white' : 'text-[#ECE6E3]/88'
                    }`}
                  >
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span className="font-mono num-code type-label shrink-0 text-[#FF2020]">
                        {domain.number}
                      </span>
                      <div className="min-w-0">
                        <div className="type-heading font-medium text-white">{domain.name}</div>
                        <div className="type-label mt-0.5 text-[#BDB8B5]">{domain.focus}</div>
                      </div>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-200 ${
                        isOpen
                          ? 'rotate-180 border-[#FF2020] bg-[#FF2020] text-white'
                          : 'border-[#F7F3F0]/22 text-white'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`disclosure-${domain.id}`}
                      className="mb-5 space-y-5 rounded-[22px] border border-[#F7F3F0]/10 bg-[#141212] p-4 sm:p-5"
                    >
                      <div className="h-[220px] sm:h-[260px]">
                        <DomainPreview domain={domain} />
                      </div>

                      <p className="type-body text-[#BDB8B5]">{domain.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {domain.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="type-label rounded-full border border-[#F7F3F0]/14 bg-[#050505] px-3 py-1 text-[#ECE6E3] whitespace-nowrap"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 border-t border-[#F7F3F0]/10 pt-4 type-label">
                        <a
                          href="#events"
                          className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-white whitespace-nowrap hover:text-[#FF2020]"
                        >
                          <span className="num-code">
                            {eventCount > 0 ? `${eventCount} related events` : 'View Events'}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href="#projects"
                          className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-white whitespace-nowrap hover:text-[#FF2020]"
                        >
                          <span className="num-code">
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
      </div>
    </section>
  );
}
