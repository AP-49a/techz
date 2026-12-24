import { ArrowRight } from 'lucide-react';
import { ActionPill } from '../components/ActionPill';
import { SectionLabel } from '../components/SectionLabel';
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
        {/* Group-level reveal wrapper so overlapping elements fade together */}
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

          {/* Main asymmetric split aligned strictly to the 12-column rail */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-8">
            {/* Left: Red-lit electronics workbench image */}
            <div className="min-w-0 lg:col-span-5">
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-[#F7F3F0]/10 bg-[#141212]">
                <img
                  src="/images/about-workbench.jpg"
                  alt="Matte-black electronics workbench with microcontrollers, cables, and precision calipers under red lighting"
                  width={864}
                  height={1152}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="scrim-card-bottom pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="type-label rounded-full border border-[#F7F3F0]/16 bg-[#050505]/80 px-3.5 py-1.5 font-medium uppercase tracking-[0.1em] text-white whitespace-nowrap backdrop-blur-sm">
                    Code · Hardware · Community
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Hanging quote intro, Meet the Team CTA, and two linked tiles */}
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

              {/* Two side-by-side navigation tiles (white + crimson image) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href="#projects"
                  className="group flex min-h-[210px] min-w-0 flex-col justify-between rounded-[24px] bg-white p-6 text-[#050505] shadow-[0_14px_34px_rgba(24,12,10,0.22)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
                >
                  <div>
                    <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#050505]/60">
                      Student Work
                    </span>
                    <h3 className="type-heading mt-2 font-semibold text-[#050505]">Projects</h3>
                    <p className="type-body mt-2 text-[#050505]/72">
                      Explore builds, prototypes, and repositories across domains.
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="type-label font-semibold uppercase tracking-[0.08em] text-[#050505] whitespace-nowrap">
                      View Work
                    </span>
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF2020] text-white shadow-[0_8px_20px_rgba(120,6,6,0.36)] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4 stroke-[2.25]" />
                    </span>
                  </div>
                </a>

                <a
                  href="#events"
                  className="group relative flex min-h-[210px] min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-[#F7F3F0]/10 bg-[#141212] p-6 text-white shadow-[0_16px_38px_rgba(36,6,6,0.36)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
                >
                  <img
                    src="/images/events-tile.jpg"
                    alt=""
                    width={1000}
                    height={562}
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.04]"
                    aria-hidden="true"
                  />
                  <div
                    className="scrim-events-tile pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#ECE6E3]/80">
                      Schedule &amp; Archive
                    </span>
                    <h3 className="type-heading mt-2 font-semibold text-white">Events</h3>
                    <p className="type-body mt-2 text-[#BDB8B5]">
                      Upcoming workshops, lab nights, and past session recaps.
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between gap-3">
                    <span className="type-label font-semibold uppercase tracking-[0.08em] text-white whitespace-nowrap">
                      See Events
                    </span>
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#050505] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4 stroke-[2.25]" />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
