import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TECH_STRIP_ITEMS } from '../data/domains';
import { ActionPill } from '../components/ActionPill';
import { SectionLabel } from '../components/SectionLabel';
import { usePrefersReducedMotion } from '../hooks/useMotion';

interface HeroProps {
  onSelectFeaturedDomain: () => void;
}

export function Hero({ onSelectFeaturedDomain }: HeroProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !inView || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 16, y: ny * 12 });
  };

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      aria-label="RCCTechz Home"
      className="pt-[76px] pb-0 sm:pt-[80px] md:pt-[82px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Main rounded hero container matching reference composition */}
        <div
          ref={heroRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#050505] sm:rounded-[28px] lg:rounded-[32px] min-h-[580px] lg:min-h-[600px] xl:min-h-[630px] flex flex-col justify-between"
        >
          {/* Saturated crimson/scarlet atmospheric glow backdrop */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 92% at 64% 48%, rgba(255,32,32,0.52) 0%, rgba(139,0,0,0.42) 38%, rgba(16,4,4,0.88) 72%, #050505 100%)',
            }}
            aria-hidden="true"
          />

          {/* Black metallic twisted fin sculpture (NO people, faces, or silhouettes) */}
          <div
            className="pointer-events-none absolute inset-0 hidden md:block transition-transform duration-500 ease-out"
            style={{
              transform: reducedMotion
                ? undefined
                : `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.03)`,
            }}
            aria-hidden="true"
          >
            <img
              src="/images/hero-sculpture.jpg"
              alt=""
              width={1344}
              height={756}
              className="h-full w-full object-cover object-[72%_center] opacity-95 mix-blend-lighten"
              fetchPriority="high"
            />
          </div>

          {/* Left readability vignette so headline contrast stays razor-sharp */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.68) 38%, rgba(5,5,5,0.12) 66%, rgba(5,5,5,0.28) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Subtle top/bottom vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,5,5,0.55) 0%, rgba(5,5,5,0) 24%, rgba(5,5,5,0) 74%, rgba(5,5,5,0.62) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Foreground 12-column asymmetric hero grid */}
          <div className="relative z-10 grid flex-1 grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-6 lg:p-12 xl:p-14">
            {/* Left column: Label + Oversized Display Headline */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="pt-2 lg:pt-6">
                <SectionLabel>RCCIIT Technical Club</SectionLabel>

                <h1 className="display-heading mt-6 text-[clamp(3.35rem,13vw,6.8rem)] text-white lg:mt-8 xl:text-[clamp(5.2rem,7.8vw,7.4rem)]">
                  <span className="block">LEARN.</span>
                  <span className="block">BUILD.</span>
                  <span className="block italic text-[#FF2020] lg:text-white">
                    <span className="font-light">REPEAT.</span>
                  </span>
                </h1>

                <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-[#BDBDBD] sm:text-[15px] lg:mt-6">
                  Seven engineering domains, hands-on workshops, and student-built systems at RCCIIT.
                </p>
              </div>

              {/* Mobile-only sculpture card — stacks cleanly without overlapping text */}
              <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050505] md:hidden">
                <img
                  src="/images/hero-sculpture.jpg"
                  alt="Black metallic twisted fin ring sculpture illuminated with scarlet red reflections"
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover object-[76%_center]"
                  fetchPriority="high"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/50 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Bottom left: White "07 Domains" tile + Explore Domains CTA */}
              <div className="mt-8 flex flex-wrap items-stretch gap-3 sm:gap-4 lg:mt-12">
                <a
                  href="#domains"
                  className="group flex min-h-[96px] min-w-[150px] flex-col justify-between rounded-[20px] bg-white p-5 text-[#050505] shadow-[0_14px_34px_rgba(0,0,0,0.4)] transition-transform duration-200 hover:-translate-y-0.5 sm:min-w-[172px]"
                >
                  <span className="font-display text-[38px] font-medium leading-none tracking-[-0.04em]">
                    07
                  </span>
                  <span className="mt-2 flex items-center justify-between text-xs font-medium uppercase tracking-[0.06em] text-[#050505]/75">
                    <span>Domains</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </a>

                <div className="flex flex-col justify-end">
                  <ActionPill href="#domains" variant="outline" icon="right">
                    Explore Domains
                  </ActionPill>
                </div>
              </div>
            </div>

            {/* Right column: Floating glass Featured Domain tile */}
            <div className="flex flex-col justify-end lg:col-span-5 lg:items-end lg:justify-between">
              <div className="hidden lg:block lg:h-6" aria-hidden="true" />

              <button
                type="button"
                onClick={onSelectFeaturedDomain}
                className="glass-feature group w-full max-w-[290px] rounded-[24px] p-3.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/35 cursor-pointer self-start lg:self-end"
                aria-label="Open featured domain IoT and Robotics in the domain explorer"
              >
                <div className="flex items-center gap-2 px-1 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
                  <span>Featured Domain</span>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#0a0a0a]">
                  <img
                    src="/images/featured-circuit.jpg"
                    alt="Close-up of a matte-black circuit board illuminated by scarlet light"
                    width={1000}
                    height={750}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-3.5 px-1">
                  <div className="font-display text-lg font-medium tracking-[-0.02em] text-white">
                    IoT &amp; Robotics
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#BDBDBD]">
                    Sensors, microcontrollers and automation
                  </p>
                </div>

                <div className="mt-3.5 flex min-h-[44px] w-full items-center justify-between rounded-full bg-[#FF2020] pl-4 pr-1.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 group-hover:bg-[#ff3636]">
                  <span>Open Domain</span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#050505] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </div>
              </button>

              <div className="hidden lg:flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-white/65">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
                <span>Scroll to explore</span>
              </div>
            </div>
          </div>
        </div>

        {/* Slim monochrome technology strip below hero (tools used, no sponsorship implied) */}
        <div
          aria-label="Tools and technologies explored by members"
          className="mt-6 border-y border-white/10 py-4 sm:py-5"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-8">
            <p className="shrink-0 text-[11px] leading-snug text-[#BDBDBD] md:max-w-[190px]">
              Core tools explored across our seven student domains.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 md:justify-end lg:gap-x-8">
              {TECH_STRIP_ITEMS.map((tool) => (
                <li
                  key={tool}
                  className="font-display text-sm font-medium tracking-[-0.01em] text-white/55 transition-colors hover:text-white/90 sm:text-[15px]"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
