import { useState } from 'react';
import { DOMAIN_BY_ID } from '../data/domains';
import { PROJECTS } from '../data/projects';
import { MiddleTruncate } from '../components/MiddleTruncate';
import { SectionLabel } from '../components/SectionLabel';
import { FlipCard } from '../components/ui/FlipCard';
import { FlowButton } from '../components/ui/flow-button';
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
            <div className="mt-10 lg:mt-14">
              <FlipCard
                width="100%"
                height={208}
                radius={26}
                background="#141212"
                color="#F7F3F0"
                shadowColor="#280606"
                shadowOpacity={0.38}
                tiltMax={5}
                glareOpacity={0.14}
                ariaLabel="Flip Projects curation status card"
                front={
                  <div className="flex h-full w-full flex-col justify-between p-6 sm:p-9">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                          Status · Curation in Progress
                        </span>
                        <span className="font-mono num-code type-label text-[#9A9390]">Flip</span>
                      </div>
                      <h3 className="type-heading mt-2 font-medium text-white">
                        Verified project entries are being curated
                      </h3>
                      <p className="type-body mt-2 max-w-xl text-[#BDB8B5]">
                        Student-built hardware prototypes, web applications, mobile apps, and
                        research repositories with contributor credits and live links will be
                        published here.
                      </p>
                    </div>
                  </div>
                }
                back={
                  <div className="flex h-full w-full flex-col justify-between bg-[#1B0D0D] p-6 sm:p-9">
                    <div>
                      <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                        Featured Format
                      </span>
                      <p className="type-body mt-2 max-w-2xl text-[#ECE6E3]">
                        Up to three projects appear initially, with additional entries expanding
                        inline. Each card includes screenshots, contributors, stack tags, and
                        repository or demo links.
                      </p>
                    </div>
                    <FlowButton
                      href="#domains"
                      variant="outline"
                      icon="right"
                      compact
                      text="Explore Domains"
                      className="w-fit"
                    />
                  </div>
                }
              />
            </div>
          ) : (
            <>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
                {visibleProjects.map((project, index) => (
                  <FlipCard
                    key={project.id}
                    width="100%"
                    height={440}
                    radius={24}
                    background="#141212"
                    color="#F7F3F0"
                    shadowColor="#280606"
                    shadowOpacity={0.44}
                    tiltMax={8}
                    glareOpacity={0.18}
                    ariaLabel={`Flip ${project.title} project card`}
                    front={
                      <article className="flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[24px] bg-[#141212]">
                        {project.screenshotSrc && (
                          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0C0B0B]">
                            <img
                              src={project.screenshotSrc}
                              alt={project.screenshotAlt ?? `${project.title} screenshot`}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                            <div
                              className="scrim-card-bottom pointer-events-none absolute inset-0"
                              aria-hidden="true"
                            />
                            <span className="font-mono num-code type-label absolute left-4 top-4 rounded-full border border-[#F7F3F0]/16 bg-[#050505]/80 px-3 py-1 text-white whitespace-nowrap backdrop-blur-sm">
                              {String(index + 1).padStart(2, '0')} ·{' '}
                              {DOMAIN_BY_ID[project.domainId].shortName}
                            </span>
                            <span className="font-mono num-code type-label absolute right-4 top-4 rounded-full bg-[#050505]/75 px-2.5 py-1 text-[#BDB8B5]">
                              Flip
                            </span>
                          </div>
                        )}

                        <div className="flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-6">
                          <div className="min-w-0">
                            {import.meta.env.DEV && project.isSample && (
                              <span className="font-mono num-code type-label mb-2 inline-block rounded-full border border-dashed border-[#FF6247] px-2.5 py-0.5 text-[#FF6247] whitespace-nowrap">
                                DEV SAMPLE ONLY
                              </span>
                            )}
                            <h3 className="type-heading font-medium text-white">{project.title}</h3>
                            <p className="type-body mt-2 line-clamp-3 text-[#BDB8B5]">
                              {project.description}
                            </p>
                          </div>

                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 4).map((item) => (
                              <span
                                key={item}
                                className="type-label rounded-full border border-[#F7F3F0]/12 bg-[#050505] px-2.5 py-1 text-[#ECE6E3] whitespace-nowrap"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    }
                    back={
                      <div className="flex h-full w-full flex-col justify-between bg-[#1B0D0D] p-6">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono num-code type-label uppercase tracking-[0.1em] text-[#FF2020]">
                              {DOMAIN_BY_ID[project.domainId].name}
                            </span>
                            <span className="font-mono num-code type-label text-[#BDB8B5]">
                              Front
                            </span>
                          </div>

                          <h3 className="type-heading mt-3 font-medium text-white">
                            {project.title}
                          </h3>
                          <p className="type-body mt-2.5 text-[#ECE6E3]">{project.description}</p>

                          {project.contributors.length > 0 && (
                            <p className="type-label mt-4 text-[#ECE6E3]">
                              <span className="text-[#9A9390]">Contributors: </span>
                              {project.contributors.join(', ')}
                            </p>
                          )}

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.stack.map((item) => (
                              <span
                                key={item}
                                className="type-label rounded-full border border-[#F7F3F0]/16 bg-[#050505] px-2.5 py-1 text-[#ECE6E3]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        {(project.repoUrl || project.demoUrl) ? (
                          <div className="flex min-w-0 flex-wrap items-center gap-2.5 border-t border-[#F7F3F0]/12 pt-4">
                            {project.repoUrl && (
                              <FlowButton
                                href={project.repoUrl}
                                variant="outline"
                                icon="up-right"
                                external
                                compact
                                className="max-w-full"
                              >
                                <MiddleTruncate
                                  text={project.repoUrl.replace(/^https?:\/\//, '')}
                                  tailLength={12}
                                />
                              </FlowButton>
                            )}
                            {project.demoUrl && (
                              <FlowButton
                                href={project.demoUrl}
                                variant="scarlet"
                                icon="up-right"
                                external
                                compact
                                text="Live Demo"
                              />
                            )}
                          </div>
                        ) : (
                          <span className="type-label border-t border-[#F7F3F0]/12 pt-3 text-[#BDB8B5]">
                            Public repository links coming soon.
                          </span>
                        )}
                      </div>
                    }
                  />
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
                        ? 'Show Fewer Projects'
                        : `Show More (${PROJECTS.length - INITIAL_COUNT} more)`
                    }
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
