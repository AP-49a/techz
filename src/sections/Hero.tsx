import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DOMAINS, TECH_STRIP_ITEMS } from '../data/domains';
import { ActionPill } from '../components/ActionPill';
import { HeroKeySwitch } from '../components/HeroKeySwitch';
import { SectionLabel } from '../components/SectionLabel';
import { FlipCard } from '../components/ui/FlipCard';
import { FlowButton } from '../components/ui/flow-button';
import { usePrefersReducedMotion } from '../hooks/useMotion';

interface HeroProps {
  onSelectFeaturedDomain: () => void;
}

export function Hero({ onSelectFeaturedDomain }: HeroProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isKeyOpen, setIsKeyOpen] = useState(false);
  const [inView, setInView] = useState(true);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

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

              {/* Mobile / Tablet 3D mechanical key switch — stacks cleanly without overlap */}
              <div className="relative mt-4 flex flex-col items-center lg:hidden">
                <div className="h-[240px] w-full max-w-[320px] sm:h-[320px] sm:max-w-[400px]">
                  {!isDesktop && (
                    <HeroKeySwitch
                      isOpen={isKeyOpen}
                      onToggleOpen={() => setIsKeyOpen((prev) => !prev)}
                      onHoverChange={setIsKeyOpen}
                      reducedMotion={reducedMotion}
                      pointer={pointer}
                    />
                  )}
                </div>
                <span className="type-label mt-1 inline-flex items-center gap-2 rounded-full border border-[#F7F3F0]/14 bg-[#0C0B0B]/80 px-3 py-1 font-medium text-[#BDB8B5] whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
                  <span>{isKeyOpen ? 'Exploded · Tap to close' : 'Tap key to open'}</span>
                </span>
              </div>

              {/* Bottom left: White "07 Domains" FlipCard + Explore Domains CTA */}
              <div className="mt-8 flex flex-wrap items-stretch gap-3 sm:gap-4 lg:mt-10">
                <FlipCard
                  width={186}
                  height={116}
                  radius={20}
                  surface="light"
                  background="#FFFFFF"
                  color="#050505"
                  shadowColor="#180806"
                  shadowOpacity={0.38}
                  tiltMax={10}
                  glareOpacity={0.22}
                  ariaLabel="Flip 07 Domains summary card"
                  front={
                    <div className="flex h-full w-full flex-col justify-between p-5 text-[#050505]">
                      <span className="type-section num-code font-medium text-[#050505]">07</span>
                      <span className="type-label mt-1 flex items-center justify-between font-semibold uppercase tracking-[0.06em] text-[#050505]/75 whitespace-nowrap">
                        <span>Domains</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  }
                  back={
                    <a
                      href="#domains"
                      className="flex h-full w-full flex-col justify-between bg-[#FF2020] p-4 text-white"
                    >
                      <span className="type-label font-semibold uppercase tracking-[0.08em] text-white/90">
                        All 07 Tracks
                      </span>
                      <span className="type-label leading-snug text-white">
                        {DOMAINS.map((d) => d.shortName).slice(0, 3).join(' · ')} +4
                      </span>
                      <span className="type-label inline-flex items-center gap-1 font-semibold uppercase tracking-[0.06em]">
                        <span>Jump</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </a>
                  }
                />

                <div className="flex flex-col justify-end">
                  <ActionPill href="#domains" variant="outline" icon="right">
                    Explore Domains
                  </ActionPill>
                </div>
              </div>
            </div>

            {/* Center column (desktop): Unobstructed interactive 3D mechanical key switch */}
            <div className="relative hidden min-w-0 flex-col items-center justify-center lg:col-span-4 lg:flex">
              <div className="relative h-[500px] w-full max-w-[460px] xl:h-[540px] xl:max-w-[500px]">
                {isDesktop && (
                  <HeroKeySwitch
                    isOpen={isKeyOpen}
                    onToggleOpen={() => setIsKeyOpen((prev) => !prev)}
                    onHoverChange={setIsKeyOpen}
                    reducedMotion={reducedMotion}
                    pointer={pointer}
                  />
                )}
              </div>
              <div className="type-label mt-1 inline-flex items-center gap-2 rounded-full border border-[#F7F3F0]/14 bg-[#0C0B0B]/75 px-3.5 py-1 font-medium text-[#ECE6E3]/80 whitespace-nowrap backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
                <span>{isKeyOpen ? 'Opened · Move cursor away to close' : 'Hover key to open'}</span>
              </div>
            </div>

            {/* Right column: Floating glass Featured Domain FlipCard */}
            <div className="flex min-w-0 flex-col justify-end lg:col-span-3 lg:items-end lg:justify-between">
              <div className="hidden lg:block lg:h-6" aria-hidden="true" />

              <div className="w-full max-w-[292px] self-start lg:self-end">
                <FlipCard
                  width="100%"
                  height={374}
                  radius={24}
                  background="rgba(26, 12, 12, 0.72)"
                  color="#F7F3F0"
                  shadowColor="#280606"
                  shadowOpacity={0.52}
                  tiltMax={10}
                  glareOpacity={0.22}
                  ariaLabel="Flip Featured Domain IoT and Robotics card"
                  className="backdrop-blur-xl"
                  front={
                    <div className="glass-feature flex h-full w-full flex-col justify-between rounded-[24px] p-3.5 text-left">
                      <div>
                        <div className="type-label flex items-center justify-between gap-2 px-1 pb-2.5 font-semibold uppercase tracking-[0.12em] text-[#ECE6E3] whitespace-nowrap">
                          <span className="inline-flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2020]"
                              aria-hidden="true"
                            />
                            <span>Featured Domain</span>
                          </span>
                          <span className="font-mono num-code text-[#BDB8B5]">Flip</span>
                        </div>

                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#0C0B0B]">
                          <img
                            src="/images/featured-circuit.jpg"
                            alt="Close-up of a matte-black circuit board illuminated by scarlet light"
                            width={1000}
                            height={750}
                            decoding="sync"
                            className="h-full w-full object-cover"
                          />
                          <div
                            className="scrim-card-bottom pointer-events-none absolute inset-0"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="mt-3.5 px-1">
                          <div className="type-heading font-medium text-white">
                            IoT &amp; Robotics
                          </div>
                          <p className="type-label mt-1 text-[#BDB8B5]">
                            Sensors, microcontrollers and automation
                          </p>
                        </div>
                      </div>

                      <FlowButton
                        onClick={onSelectFeaturedDomain}
                        variant="scarlet"
                        icon="right"
                        text="Open Domain"
                        className="mt-3 w-full"
                      />
                    </div>
                  }
                  back={
                    <div className="flex h-full w-full flex-col justify-between rounded-[24px] bg-[#141212] p-5 text-left">
                      <div>
                        <div className="type-label flex items-center justify-between uppercase tracking-[0.12em] text-[#FF2020]">
                          <span className="font-mono num-code">Domain 02</span>
                          <span className="text-[#BDB8B5]">Front</span>
                        </div>
                        <h3 className="type-heading mt-3 font-medium text-white">
                          IoT &amp; Robotics
                        </h3>
                        <p className="type-body mt-2 text-[#BDB8B5]">
                          Bridge software and physical hardware by wiring sensors, programming
                          microcontrollers, and building autonomous systems.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {['Arduino', 'ESP32', 'Raspberry Pi', 'MQTT', 'PCB'].map((tech) => (
                            <span
                              key={tech}
                              className="type-label rounded-full border border-[#F7F3F0]/14 bg-[#050505] px-2.5 py-0.5 text-[#ECE6E3]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <FlowButton
                        onClick={onSelectFeaturedDomain}
                        variant="white"
                        icon="right"
                        text="Explore Track"
                        className="w-full"
                      />
                    </div>
                  }
                />
              </div>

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
