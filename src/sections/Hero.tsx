import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TECH_STRIP_ITEMS } from '../data/domains';
import { ActionPill } from '../components/ActionPill';
import { SectionLabel } from '../components/SectionLabel';
import { usePrefersReducedMotion } from '../hooks/useMotion';

const HeroKeySwitch = lazy(() => import('../components/HeroKeySwitch'));

interface HeroProps {
  onSelectFeaturedDomain: () => void;
}

export function Hero({ onSelectFeaturedDomain }: HeroProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isKeyOpen, setIsKeyOpen] = useState(false);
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
    setPointer({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0, y: 0 });
    setIsKeyOpen(false);
  };

  const posterFallback = (
    <div className="flex h-full w-full items-center justify-center">
      <img
        src="/images/keycap-poster.jpg"
        alt="Red mechanical keyboard keycap and switch"
        width={1344}
        height={756}
        decoding="sync"
        className="h-full w-full object-contain opacity-95"
      />
    </div>
  );

  return (
    <section
      id="home"
      aria-label="RCCTechz Home"
      className="pt-[76px] pb-0 sm:pt-[80px] md:pt-[82px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Main rounded hero container using svh so mobile address bars never jump layout */}
        <div
          ref={heroRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative flex min-h-[min(82svh,640px)] flex-col justify-between overflow-hidden rounded-[22px] border border-[#F7F3F0]/10 bg-[#050505] sm:rounded-[28px] lg:min-h-[620px] lg:rounded-[32px] xl:min-h-[650px]"
        >
          {/* Eased crimson atmospheric glow backdrop behind the 3D red key switch */}
          <div className="scrim-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

          {/* Eased multi-stop left & vertical scrims — keeps headline contrast sharp */}
          <div className="scrim-hero-left pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="scrim-hero-vertical pointer-events-none absolute inset-0"
            aria-hidden="true"
          />

          {/* Foreground 12-column asymmetric hero grid: Headline | Interactive 3D Key | Featured Domain */}
          <div className="relative z-10 grid flex-1 grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-stretch lg:gap-4 lg:p-10 xl:p-12">
            {/* Left column: Label + Oversized Display Headline */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
              <div className="pt-2 lg:pt-6">
                <SectionLabel>RCCIIT Technical Club</SectionLabel>

                <h1 className="type-display mt-6 text-white lg:mt-8">
                  <span className="block">LEARN.</span>
                  <span className="block">BUILD.</span>
                  <span className="block italic text-[#FF2020] lg:text-white">
                    <span className="font-light">REPEAT.</span>
                  </span>
                </h1>

                <p className="type-body mt-5 max-w-[34ch] text-[#BDB8B5] lg:mt-6">
                  Seven engineering domains, hands-on workshops, and student-built systems at RCCIIT.
                </p>
              </div>

              {/* Mobile / Tablet 3D red mechanical key switch — stacks cleanly without overlap */}
              <div className="relative mt-4 flex flex-col items-center lg:hidden">
                <div className="h-[240px] w-full max-w-[320px] sm:h-[320px] sm:max-w-[400px]">
                  <Suspense fallback={posterFallback}>
                    <HeroKeySwitch
                      isOpen={isKeyOpen}
                      onToggleOpen={() => setIsKeyOpen((prev) => !prev)}
                      onHoverChange={setIsKeyOpen}
                      reducedMotion={reducedMotion}
                      pointer={pointer}
                    />
                  </Suspense>
                </div>
                <span className="type-label mt-1 inline-flex items-center gap-2 rounded-full border border-[#F7F3F0]/14 bg-[#0C0B0B]/80 px-3 py-1 font-medium text-[#BDB8B5] whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
                  <span>{isKeyOpen ? 'Exploded · Tap to close' : 'Tap key to open'}</span>
                </span>
              </div>

              {/* Bottom left: White "07 Domains" tile + Explore Domains CTA */}
              <div className="mt-8 flex flex-wrap items-stretch gap-3 sm:gap-4 lg:mt-10">
                <a
                  href="#domains"
                  className="group flex min-h-[96px] min-w-[152px] flex-col justify-between rounded-[20px] bg-white p-5 text-[#050505] shadow-[0_14px_34px_rgba(24,8,6,0.42)] transition-transform duration-200 hover:-translate-y-0.5 sm:min-w-[172px]"
                >
                  <span className="type-section num-code font-medium text-[#050505]">07</span>
                  <span className="type-label mt-2 flex items-center justify-between font-semibold uppercase tracking-[0.06em] text-[#050505]/75 whitespace-nowrap">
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

            {/* Center column (desktop): Unobstructed interactive 3D red mechanical key switch */}
            <div className="relative hidden min-w-0 flex-col items-center justify-center lg:col-span-4 lg:flex">
              <div className="relative h-[500px] w-full max-w-[460px] xl:h-[540px] xl:max-w-[500px]">
                <Suspense fallback={posterFallback}>
                  <HeroKeySwitch
                    isOpen={isKeyOpen}
                    onToggleOpen={() => setIsKeyOpen((prev) => !prev)}
                    onHoverChange={setIsKeyOpen}
                    reducedMotion={reducedMotion}
                    pointer={pointer}
                  />
                </Suspense>
              </div>
              <div className="type-label mt-1 inline-flex items-center gap-2 rounded-full border border-[#F7F3F0]/14 bg-[#0C0B0B]/75 px-3.5 py-1 font-medium text-[#ECE6E3]/80 whitespace-nowrap backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
                <span>{isKeyOpen ? 'Opened · Move cursor away to close' : 'Hover key to open'}</span>
              </div>
            </div>

            {/* Right column: Floating glass Featured Domain tile */}
            <div className="flex min-w-0 flex-col justify-end lg:col-span-3 lg:items-end lg:justify-between">
              <div className="hidden lg:block lg:h-6" aria-hidden="true" />

              <button
                type="button"
                onClick={onSelectFeaturedDomain}
                className="glass-feature group w-full max-w-[292px] self-start rounded-[24px] p-3.5 text-left transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[#F7F3F0]/36 cursor-pointer lg:self-end"
                aria-label="Open featured domain IoT and Robotics in the domain explorer"
              >
                <div className="type-label flex items-center gap-2 px-1 pb-2.5 font-semibold uppercase tracking-[0.12em] text-[#ECE6E3] whitespace-nowrap">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2020]" aria-hidden="true" />
                  <span>Featured Domain</span>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#0C0B0B]">
                  <img
                    src="/images/featured-circuit.jpg"
                    alt="Close-up of a matte-black circuit board illuminated by scarlet light"
                    width={1000}
                    height={750}
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    className="scrim-card-bottom pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-3.5 px-1">
                  <div className="type-heading font-medium text-white">IoT &amp; Robotics</div>
                  <p className="type-label mt-1 text-[#BDB8B5]">
                    Sensors, microcontrollers and automation
                  </p>
                </div>

                <div className="mt-3.5 flex min-h-[44px] w-full items-center justify-between rounded-full bg-[#FF2020] pl-4 pr-1.5 py-1.5 type-label font-semibold uppercase tracking-[0.06em] text-white whitespace-nowrap shadow-[0_10px_26px_rgba(110,6,6,0.48)] transition-colors duration-200 group-hover:bg-[#ff3636]">
                  <span>Open Domain</span>
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#050505] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </div>
              </button>

              <div className="type-label hidden items-center gap-2 uppercase tracking-[0.12em] text-[#ECE6E3]/70 whitespace-nowrap lg:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
                <span>Scroll to explore</span>
              </div>
            </div>
          </div>
        </div>

        {/* Slim monochrome technology strip below hero (tools used, no sponsorship implied) */}
        <div
          aria-label="Tools and technologies explored by members"
          className="mt-6 border-y border-[#F7F3F0]/10 py-4 sm:py-5"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-8">
            <p className="type-label shrink-0 text-[#BDB8B5] md:max-w-[210px]">
              Core tools explored across our seven student domains.
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-end lg:gap-x-8">
              {TECH_STRIP_ITEMS.map((tool) => (
                <li
                  key={tool}
                  className="type-body font-medium text-[#BDB8B5]/80 transition-colors hover:text-white whitespace-nowrap"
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
