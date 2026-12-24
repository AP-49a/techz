import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { DOMAIN_BY_ID } from '../data/domains';
import { PROJECTS } from '../data/projects';
import { MiddleTruncate } from '../components/MiddleTruncate';
import { SectionLabel } from '../components/SectionLabel';
import { useRevealRef } from '../hooks/useMotion';

const INITIAL_COUNT = 3;

export function Projects() {
  const [showAll, setShowAll] = useState(false);
  const { ref, revealed } = useRevealRef<HTMLElement>();

  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, INITIAL_COUNT);
  const hasMore = PROJECTS.length > INITIAL_COUNT;

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-heading"
      className="relative border-t border-[#F7F3F0]/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className={`reveal-item ${revealed ? 'reveal-visible' : 'reveal-pending'}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <SectionLabel>Projects</SectionLabel>
            </div>
            <div className="min-w-0 lg:col-span-9">
              <h2 id="projects-heading" className="type-section text-white">
                <span>SELECTED</span>{' '}
                <span className="italic text-[#FF2020]">STUDENT WORK</span>
              </h2>
            </div>
          </div>

          {PROJECTS.length === 0 ? (
            <div className="mt-10 rounded-[26px] border border-[#F7F3F0]/10 bg-[#141212] p-7 sm:p-9 lg:mt-14">
              <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                Status · Curation in Progress
              </span>
              <h3 className="type-heading mt-2 font-medium text-white">
                Verified project entries are being curated
              </h3>
              <p className="type-body mt-2 max-w-xl text-[#BDB8B5]">
                Student-built hardware prototypes, web applications, mobile apps, and research
                repositories with contributor credits and live links will be published here.
              </p>
            </div>
          ) : (
            <>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
                {visibleProjects.map((project, index) => (
                  <article
                    key={project.id}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#F7F3F0]/10 bg-[#141212] transition-colors duration-200 hover:border-[#F7F3F0]/26"
                  >
                    {project.screenshotSrc && (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C0B0B]">
                        <img
                          src={project.screenshotSrc}
                          alt={project.screenshotAlt ?? `${project.title} screenshot`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div
                          className="scrim-card-bottom pointer-events-none absolute inset-0"
                          aria-hidden="true"
                        />
                        <span className="font-mono num-code type-label absolute left-4 top-4 rounded-full border border-[#F7F3F0]/16 bg-[#050505]/80 px-3 py-1 text-white whitespace-nowrap backdrop-blur-sm">
                          {String(index + 1).padStart(2, '0')} ·{' '}
                          {DOMAIN_BY_ID[project.domainId].shortName}
                        </span>
                      </div>
                    )}

                    <div className="flex min-w-0 flex-1 flex-col justify-between p-6">
                      <div className="min-w-0">
                        {import.meta.env.DEV && project.isSample && (
                          <span className="font-mono num-code type-label mb-2 inline-block rounded-full border border-dashed border-[#FF6247] px-2.5 py-0.5 text-[#FF6247] whitespace-nowrap">
                            DEV SAMPLE ONLY
                          </span>
                        )}

                        <h3 className="type-heading font-medium text-white">{project.title}</h3>

                        <p className="type-body mt-2.5 text-[#BDB8B5]">{project.description}</p>

                        {project.contributors.length > 0 && (
                          <p className="type-label mt-4 text-[#ECE6E3]">
                            <span className="text-[#9A9390]">By </span>
                            {project.contributors.join(', ')}
                          </p>
                        )}

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.map((item) => (
                            <span
                              key={item}
                              className="type-label rounded-full border border-[#F7F3F0]/12 bg-[#050505] px-2.5 py-1 text-[#ECE6E3] whitespace-nowrap"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      {(project.repoUrl || project.demoUrl) && (
                        <div className="mt-6 flex min-w-0 flex-wrap items-center gap-3 border-t border-[#F7F3F0]/10 pt-4">
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="type-label inline-flex min-h-[44px] max-w-full items-center gap-1.5 rounded-full border border-[#F7F3F0]/22 px-4 font-medium text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                            >
                              <MiddleTruncate
                                text={project.repoUrl.replace(/^https?:\/\//, '')}
                                tailLength={12}
                              />
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                            </a>
                          )}
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="on-scarlet type-label inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#FF2020] px-4 font-semibold text-white whitespace-nowrap shadow-[0_8px_22px_rgba(120,6,6,0.42)] transition-colors hover:bg-[#ff3636]"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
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
                        ? 'Show Fewer Projects'
                        : `Show More (${PROJECTS.length - INITIAL_COUNT} more)`}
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
    </section>
  );
}
