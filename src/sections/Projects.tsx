import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { DOMAIN_BY_ID } from '../data/domains';
import { PROJECTS } from '../data/projects';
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
      className="relative border-t border-white/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div
          className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end reveal-item ${
            revealed ? 'reveal-visible' : 'reveal-pending'
          }`}
        >
          <div className="lg:col-span-3">
            <SectionLabel>Projects</SectionLabel>
          </div>
          <div className="lg:col-span-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="projects-heading"
              className="display-heading text-[clamp(2.2rem,5.2vw,4.5rem)] text-white"
            >
              <span>SELECTED</span>{' '}
              <span className="italic text-[#FF2020]">STUDENT WORK</span>
            </h2>
          </div>
        </div>

        {PROJECTS.length === 0 ? (
          <div className="mt-10 rounded-[26px] border border-white/10 bg-[#141414] p-7 sm:p-9 lg:mt-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF2020]">
              Student Showcase
            </span>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-white">
              Verified project entries are being curated
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#BDBDBD]">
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
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#141414] transition-colors duration-200 hover:border-white/25"
                >
                  {project.screenshotSrc && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a]">
                      <img
                        src={project.screenshotSrc}
                        alt={project.screenshotAlt ?? `${project.title} screenshot`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/65 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#050505]/75 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                        {String(index + 1).padStart(2, '0')} ·{' '}
                        {DOMAIN_BY_ID[project.domainId].shortName}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {import.meta.env.DEV && project.isSample && (
                        <span className="mb-2 inline-block rounded-full border border-dashed border-[#FF2020]/70 px-2.5 py-0.5 font-mono text-[10px] text-[#FF2020]">
                          DEV SAMPLE ONLY
                        </span>
                      )}

                      <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#BDBDBD]">
                        {project.description}
                      </p>

                      {project.contributors.length > 0 && (
                        <p className="mt-4 text-xs text-white/80">
                          <span className="text-[#BDBDBD]">By </span>
                          {project.contributors.join(', ')}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/12 bg-[#050505] px-2.5 py-1 text-[11px] text-white/85"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {(project.repoUrl || project.demoUrl) && (
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 px-4 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                          >
                            <span>Repository</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#FF2020] px-4 text-xs font-medium text-white transition-colors hover:bg-[#ff3636]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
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
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-white/25 bg-[#141414] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505] cursor-pointer"
                >
                  <span>
                    {showAll
                      ? 'Show Fewer Projects'
                      : `Show More (${PROJECTS.length - INITIAL_COUNT} more)`}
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
    </section>
  );
}
