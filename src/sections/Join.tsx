import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { ActionPill } from '../components/ActionPill';
import { SectionLabel } from '../components/SectionLabel';
import { CLUB_LINKS } from '../data/links';
import { useRevealRef } from '../hooks/useMotion';

export function Join() {
  const { ref, revealed } = useRevealRef<HTMLElement>();

  const hasVerifiedLinks =
    Boolean(CLUB_LINKS.communityUrl) ||
    Boolean(CLUB_LINKS.officialEmail) ||
    Boolean(CLUB_LINKS.rcciitWebsiteUrl) ||
    CLUB_LINKS.socialProfiles.length > 0;

  return (
    <section
      id="join"
      ref={ref}
      aria-labelledby="join-heading"
      className="relative border-t border-white/10 pt-16 pb-10 sm:pt-20 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Main Join CTA Card */}
        <div
          className={`relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0c0c0c] p-8 sm:p-12 lg:rounded-[32px] lg:p-16 reveal-item ${
            revealed ? 'reveal-visible' : 'reveal-pending'
          }`}
        >
          {/* Ambient crimson glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 80% at 88% 50%, rgba(255,32,32,0.28) 0%, rgba(139,0,0,0.22) 38%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionLabel>Join the Community</SectionLabel>

              <h2
                id="join-heading"
                className="display-heading mt-6 text-[clamp(2.6rem,7vw,5.8rem)] text-white"
              >
                <span>JOIN</span> <span className="italic text-[#FF2020]">RCCTECHZ</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#BDBDBD] sm:text-base">
                Curious about algorithms, hardware, security, cloud, AI, mobile, or web? Connect
                with fellow builders at RCCIIT and start contributing across our seven domains.
              </p>

              {/* Verified actions only — unavailable actions are omitted */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {CLUB_LINKS.communityUrl && (
                  <ActionPill
                    href={CLUB_LINKS.communityUrl}
                    variant="scarlet"
                    icon="up-right"
                    external
                  >
                    {CLUB_LINKS.communityLabel}
                  </ActionPill>
                )}

                {CLUB_LINKS.officialEmail && (
                  <a
                    href={`mailto:${CLUB_LINKS.officialEmail}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-[#141414] px-5 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                  >
                    <Mail className="h-4 w-4 text-[#FF2020]" aria-hidden="true" />
                    <span>{CLUB_LINKS.officialEmail}</span>
                  </a>
                )}

                {CLUB_LINKS.rcciitWebsiteUrl && (
                  <ActionPill
                    href={CLUB_LINKS.rcciitWebsiteUrl}
                    variant="outline"
                    icon="up-right"
                    external
                  >
                    RCCIIT Website
                  </ActionPill>
                )}

                {!hasVerifiedLinks && (
                  <div className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-[#BDBDBD]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF2020]" aria-hidden="true" />
                    <span>Official community, email &amp; social links pending verification</span>
                  </div>
                )}
              </div>
            </div>

            {/* Social profiles list when supplied */}
            {CLUB_LINKS.socialProfiles.length > 0 && (
              <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end">
                <div className="w-full max-w-xs space-y-2">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BDBDBD]">
                    Official Channels
                  </span>
                  {CLUB_LINKS.socialProfiles.map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between rounded-2xl border border-white/10 bg-[#141414]/80 px-4 text-sm text-white transition-colors hover:border-[#FF2020]"
                    >
                      <span>{profile.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#FF2020]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-[#BDBDBD]">
            <a
              href="#home"
              aria-label="RCCTechz Home"
              className="inline-flex min-h-[44px] items-center transition-opacity hover:opacity-90"
            >
              <img
                src="/images/rcctechz-logo.png"
                alt="RCCTechz"
                width={598}
                height={529}
                loading="lazy"
                className="h-16 w-auto object-contain"
              />
            </a>
            <span aria-hidden="true" className="text-white/25 hidden sm:inline">
              /
            </span>
            <span>Official Technical Club of RCCIIT</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>{CLUB_LINKS.developerCredits}</span>
          </div>

          <a
            href="#home"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-white/15 bg-[#141414] px-4 text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
}
