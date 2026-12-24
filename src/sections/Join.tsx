import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { ActionPill } from '../components/ActionPill';
import { MiddleTruncate } from '../components/MiddleTruncate';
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
      className="relative border-t border-[#F7F3F0]/10 pt-16 pb-10 sm:pt-20 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className={`reveal-item ${revealed ? 'reveal-visible' : 'reveal-pending'}`}>
          {/* Main Join CTA Card */}
          <div className="relative overflow-hidden rounded-[28px] border border-[#F7F3F0]/12 bg-[#0C0B0B] p-8 sm:p-12 lg:rounded-[32px] lg:p-16">
            {/* Eased crimson ambient glow */}
            <div className="scrim-join-glow pointer-events-none absolute inset-0" aria-hidden="true" />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 lg:col-span-8">
                <SectionLabel>Join the Community</SectionLabel>

                <h2 id="join-heading" className="type-display mt-6 text-white">
                  <span>JOIN</span> <span className="italic text-[#FF2020]">RCCTECHZ</span>
                </h2>

                <p className="type-body mt-5 max-w-xl text-[#BDB8B5]">
                  Curious about algorithms, hardware, security, cloud, AI, mobile, or web? Connect
                  with fellow builders at RCCIIT and start contributing across our seven domains.
                </p>

                {/* Verified actions only — unavailable actions are omitted */}
                <div className="mt-8 flex min-w-0 flex-wrap items-center gap-3.5">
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
                      className="type-label inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-full border border-[#F7F3F0]/24 bg-[#141212] px-5 font-medium text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#FF2020]" aria-hidden="true" />
                      <MiddleTruncate text={CLUB_LINKS.officialEmail} tailLength={14} />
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
                    <div className="type-label inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F7F3F0]/14 bg-[#141212] px-4 py-2 text-[#BDB8B5]">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2020]"
                        aria-hidden="true"
                      />
                      <span>Official community, email &amp; social links pending verification</span>
                    </div>
                  )}
                </div>
              </div>

              {CLUB_LINKS.socialProfiles.length > 0 && (
                <div className="min-w-0 lg:col-span-4 lg:flex lg:flex-col lg:items-end">
                  <div className="w-full max-w-xs space-y-2">
                    <span className="type-label block font-semibold uppercase tracking-[0.12em] text-[#BDB8B5]">
                      Official Channels
                    </span>
                    {CLUB_LINKS.socialProfiles.map((profile) => (
                      <a
                        key={profile.id}
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="type-body flex min-h-[44px] items-center justify-between rounded-2xl border border-[#F7F3F0]/12 bg-[#141212]/88 px-4 text-white whitespace-nowrap transition-colors hover:border-[#FF2020]"
                      >
                        <MiddleTruncate text={profile.label} tailLength={10} />
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF2020]" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-10 flex flex-col gap-5 border-t border-[#F7F3F0]/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 type-label text-[#BDB8B5]">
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
              <span aria-hidden="true" className="hidden text-[#F7F3F0]/25 sm:inline">
                /
              </span>
              <span>Official Technical Club of RCCIIT</span>
              <span aria-hidden="true" className="text-[#F7F3F0]/25">
                /
              </span>
              <span>{CLUB_LINKS.developerCredits}</span>
            </div>

            <a
              href="#home"
              className="type-label inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-full border border-[#F7F3F0]/16 bg-[#141212] px-4 font-semibold uppercase tracking-[0.08em] text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </footer>
        </div>
      </div>
    </section>
  );
}
