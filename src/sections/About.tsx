import { ActionPill } from '../components/ActionPill';
import { SectionLabel } from '../components/SectionLabel';
import { FlipCard } from '../components/ui/FlipCard';
import { FlowButton } from '../components/ui/flow-button';
import { CLUB_LINKS } from '../data/links';
import { useRevealRef } from '../hooks/useMotion';

export function About() {
  const { ref, revealed } = useRevealRef<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="relative py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className={`reveal-item ${revealed ? 'reveal-visible' : 'reveal-pending'}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3">
              <SectionLabel>About Us</SectionLabel>
            </div>
            <div className="min-w-0 lg:col-span-9">
              <h2 id="about-heading" className="type-section text-white">
                <span className="block">SEVEN DOMAINS.</span>
                <span className="block italic text-[#FF2020]">ONE CLUB.</span>
              </h2>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-8">
            {/* Left: Red-lit electronics workbench FlipCard */}
            <div className="min-w-0 lg:col-span-5">
              <FlipCard
                width="100%"
                height={520}
                radius={26}
                background="#141212"
                color="#F7F3F0"
                shadowColor="#280606"
                shadowOpacity={0.44}
                tiltMax={8}
                glareOpacity={0.18}
                ariaLabel="Flip RCCTechz workbench card"
                front={
                  <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-[#141212]">
                    <img
                      src="/images/about-workbench.jpg"
                      alt="Matte-black electronics workbench with microcontrollers, cables, and precision calipers under red lighting"
                      width={864}
                      height={1152}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="scrim-card-bottom pointer-events-none absolute inset-0"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2">
                      <span className="type-label rounded-full border border-[#F7F3F0]/16 bg-[#050505]/80 px-3.5 py-1.5 font-medium uppercase tracking-[0.1em] text-white whitespace-nowrap backdrop-blur-sm">
                        Code · Hardware · Community
                      </span>
                      <span className="type-label font-mono num-code rounded-full bg-[#050505]/70 px-2.5 py-1 text-[#BDB8B5]">
                        Flip
                      </span>
                    </div>
                  </div>
                }
                back={
                  <div className="flex h-full w-full flex-col justify-between bg-[#141212] p-7 sm:p-9">
                    <div>
                      <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                        How We Learn
                      </span>
                      <h3 className="type-heading mt-3 font-medium text-white">
                        Peer-led craft from idea to working prototype.
                      </h3>
                      <p className="type-body mt-4 text-[#BDB8B5]">
                        Whether writing competitive algorithms, wiring ESP32 sensors, hardening
                        networks, shipping containers, or polishing interfaces, students learn best
                        by building side by side.
                      </p>
                      <ul className="mt-6 space-y-2.5 border-t border-[#F7F3F0]/10 pt-5 type-label text-[#ECE6E3]">
                        <li>• Seven specialized student-led domains</li>
                        <li>• Hands-on lab sessions &amp; workshops</li>
                        <li>• Open collaboration across software &amp; hardware</li>
                      </ul>
                    </div>

                    <FlowButton
                      href="#domains"
                      variant="scarlet"
                      icon="right"
                      text="Explore Domains"
                      className="w-fit"
                    />
                  </div>
                }
              />
            </div>

            {/* Right: Hanging quote intro, Meet the Team CTA, and two FlipCard tiles */}
            <div className="flex min-w-0 flex-col justify-between gap-8 lg:col-span-7">
              <div className="max-w-2xl pl-3 sm:pl-4">
                <blockquote className="hanging-quote type-heading font-normal text-white">
                  RCCTechz brings students at RCCIIT together to write code, build hardware and
                  learn from each other.
                </blockquote>

                <p className="type-body mt-5 text-[#BDB8B5]">
                  Across software, embedded systems, security, cloud infrastructure, machine
                  learning, mobile apps, and the web, members collaborate on real builds and
                  peer-led sessions.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <ActionPill href="#team" variant="outline" icon="right">
                    Meet the Team
                  </ActionPill>
                </div>

                {CLUB_LINKS.achievements.length > 0 && (
                  <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-[#F7F3F0]/10 pt-6 sm:grid-cols-2">
                    {CLUB_LINKS.achievements.map((item) => (
                      <li key={item.id} className="type-body text-white">
                        <span className="font-medium">{item.title}</span>
                        {item.context && (
                          <span className="type-label block text-[#BDB8B5]">{item.context}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FlipCard
                  width="100%"
                  height={230}
                  radius={24}
                  surface="light"
                  background="#FFFFFF"
                  color="#050505"
                  shadowColor="#180A08"
                  shadowOpacity={0.28}
                  tiltMax={9}
                  glareOpacity={0.2}
                  ariaLabel="Flip Projects summary card"
                  front={
                    <div className="flex h-full w-full flex-col justify-between p-6 text-[#050505] sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#050505]/60">
                            Student Work
                          </span>
                          <span className="font-mono num-code type-label text-[#050505]/45">
                            Flip
                          </span>
                        </div>
                        <h3 className="type-heading mt-2 font-semibold text-[#050505]">Projects</h3>
                        <p className="type-body mt-2 text-[#050505]/72">
                          Explore builds, prototypes, and repositories across domains.
                        </p>
                      </div>

                      <FlowButton
                        href="#projects"
                        variant="scarlet"
                        icon="right"
                        compact
                        text="View Work"
                        className="w-fit"
                      />
                    </div>
                  }
                  back={
                    <div className="flex h-full w-full flex-col justify-between bg-[#0C0B0B] p-6 text-white sm:p-7">
                      <div>
                        <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                          Showcase Scope
                        </span>
                        <p className="type-body mt-2.5 text-[#ECE6E3]">
                          Includes screenshots, contributor credits, domain tags, stack lists, and
                          verified repository or demo links.
                        </p>
                      </div>

                      <FlowButton
                        href="#projects"
                        variant="white"
                        icon="right"
                        compact
                        text="Go to Projects"
                        className="w-fit"
                      />
                    </div>
                  }
                />

                <FlipCard
                  width="100%"
                  height={230}
                  radius={24}
                  background="#141212"
                  color="#F7F3F0"
                  shadowColor="#280606"
                  shadowOpacity={0.44}
                  tiltMax={9}
                  glareOpacity={0.2}
                  ariaLabel="Flip Events summary card"
                  front={
                    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] p-6 text-white sm:p-7">
                      <img
                        src="/images/events-tile.jpg"
                        alt=""
                        width={1000}
                        height={562}
                        loading="lazy"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
                        aria-hidden="true"
                      />
                      <div
                        className="scrim-events-tile pointer-events-none absolute inset-0"
                        aria-hidden="true"
                      />

                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2">
                          <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#ECE6E3]/80">
                            Schedule &amp; Archive
                          </span>
                          <span className="font-mono num-code type-label text-[#BDB8B5]">
                            Flip
                          </span>
                        </div>
                        <h3 className="type-heading mt-2 font-semibold text-white">Events</h3>
                        <p className="type-body mt-2 text-[#BDB8B5]">
                          Upcoming workshops, lab nights, and past session recaps.
                        </p>
                      </div>

                      <div className="relative z-10">
                        <FlowButton
                          href="#events"
                          variant="white"
                          icon="right"
                          compact
                          text="See Events"
                          className="w-fit"
                        />
                      </div>
                    </div>
                  }
                  back={
                    <div className="flex h-full w-full flex-col justify-between bg-[#8B0000] p-6 text-white sm:p-7">
                      <div>
                        <span className="type-label font-semibold uppercase tracking-[0.12em] text-white/80">
                          Asia / Kolkata Timing
                        </span>
                        <p className="type-body mt-2.5 text-white">
                          Confirmed sessions lead with poster, venue, domain, and open registration
                          links. Past events expand inline for recaps.
                        </p>
                      </div>

                      <FlowButton
                        href="#events"
                        variant="outline"
                        icon="right"
                        compact
                        text="Go to Events"
                        className="w-fit"
                      />
                    </div>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
