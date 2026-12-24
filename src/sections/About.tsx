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
        {/* Asymmetric heading row matching reference */}
        <div
          className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start reveal-item ${
            revealed ? 'reveal-visible' : 'reveal-pending'
          }`}
        >
          <div className="lg:col-span-3">
            <SectionLabel>About Us</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <h2
              id="about-heading"
              className="display-heading text-[clamp(2.2rem,5.2vw,4.5rem)] text-white"
            >
              <span className="block">SEVEN DOMAINS.</span>
              <span className="block italic text-[#FF2020]">ONE CLUB.</span>
            </h2>
          </div>
        </div>

        {/* Main asymmetric split: workbench photo left, intro + two linked tiles right */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left: Red-lit electronics workbench image */}
          <div className="lg:col-span-5">
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-white/10 bg-[#141414]">
              <img
                src="/images/about-workbench.jpg"
                alt="Matte-black electronics workbench with microcontrollers, cables, and precision calipers under red lighting"
                width={864}
                height={1152}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-[#050505]/75 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md">
                  Code · Hardware · Community
                </span>
              </div>
            </div>
          </div>

          {/* Right: Intro copy, Meet the Team CTA, and two image/light tiles */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="max-w-2xl">
              <p className="text-xl leading-snug font-normal text-white sm:text-2xl lg:text-[28px] lg:leading-[1.32]">
                RCCTechz brings students at RCCIIT together to write code, build hardware and learn
                from each other.
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#BDBDBD] sm:text-[15px]">
                Across software, embedded systems, security, cloud infrastructure, machine learning,
                mobile apps, and the web, members collaborate on real builds and peer-led sessions.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <ActionPill href="#team" variant="outline" icon="right">
                  Meet the Team
                </ActionPill>
              </div>

              {CLUB_LINKS.achievements.length > 0 && (
                <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                  {CLUB_LINKS.achievements.map((item) => (
                    <li key={item.id} className="text-sm text-white">
                      <span className="font-medium">{item.title}</span>
                      {item.context && (
                        <span className="block text-xs text-[#BDBDBD]">{item.context}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Two side-by-side navigation tiles (white + crimson image) mirroring reference */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="#projects"
                className="group flex min-h-[210px] flex-col justify-between rounded-[24px] bg-white p-6 text-[#050505] transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050505]/55">
                    Student Work
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em]">
                    Projects
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#050505]/70">
                    Explore builds, prototypes, and repositories across domains.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#050505]">
                    View Work
                  </span>
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF2020] text-white transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </div>
              </a>

              <a
                href="#events"
                className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#141414] p-6 text-white transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
              >
                <img
                  src="/images/events-tile.jpg"
                  alt=""
                  width={1000}
                  height={562}
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/45 to-[#050505]/30"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                    Schedule &amp; Archive
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em]">
                    Events
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                    Upcoming workshops, lab nights, and past session recaps.
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white">
                    See Events
                  </span>
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#050505] transition-transform duration-200 group-hover:translate-x-1"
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
    </section>
  );
}
