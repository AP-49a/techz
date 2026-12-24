import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/links';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050505]/82 backdrop-blur-xl py-2.5'
          : 'bg-transparent py-3 md:py-3.5'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-8 lg:px-10">
        {/* Left: RCCTechz Logo Mark + Wordmark */}
        <a
          href="#home"
          aria-label="RCCTechz Home"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 transition-opacity hover:opacity-90 sm:gap-2.5"
        >
          <img
            src="/images/rcctechz-mark.png"
            alt=""
            width={590}
            height={447}
            className="h-7 w-auto object-contain sm:h-9"
            aria-hidden="true"
          />
          <span className="font-display text-[17px] leading-none tracking-[-0.03em] sm:text-[22px]">
            <span className="font-bold text-white">RCC</span>
            <span className="font-normal text-[#FF2020]">TechZ</span>
          </span>
        </a>

        {/* Center: Floating Navigation Pill (desktop) */}
        <nav
          aria-label="Primary"
          className="glass-nav hidden items-center gap-0.5 rounded-full p-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex min-h-[38px] items-center rounded-full px-3.5 text-[13px] font-medium whitespace-nowrap transition-all duration-200 xl:px-4 ${
                  isActive
                    ? 'bg-white text-[#050505] shadow-[0_2px_10px_rgba(255,255,255,0.18)]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Join Us CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#join"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF2020] pl-3.5 pr-1.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-white whitespace-nowrap shadow-[0_8px_24px_rgba(255,32,32,0.3)] transition-all duration-200 hover:bg-[#ff3636] sm:gap-2.5 sm:pl-4 sm:text-xs"
          >
            <span>Join Us</span>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#050505] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
            </span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="glass-nav inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-white transition-colors hover:border-white/30 lg:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile / Tablet Navigation Panel */}
      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="mx-4 mt-3 overflow-hidden rounded-3xl border border-white/15 bg-[#0c0c0c]/95 p-3 shadow-2xl backdrop-blur-2xl sm:mx-8 lg:hidden"
        >
          <nav aria-label="Mobile" className="grid grid-cols-1 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[46px] items-center justify-between rounded-2xl px-4 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white text-[#050505]'
                      : 'text-white/85 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#FF2020]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
