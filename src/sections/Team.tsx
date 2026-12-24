import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DOMAIN_BY_ID } from '../data/domains';
import { getAcademicYears, TEAM_MEMBERS, type TeamGroup, type TeamMember } from '../data/team';
import { SectionLabel } from '../components/SectionLabel';
import { useRevealRef } from '../hooks/useMotion';

const GROUP_META: Record<TeamGroup, { label: string; description: string }> = {
  'faculty-advisor': {
    label: 'Faculty Advisors',
    description: 'Academic guidance and club stewardship at RCCIIT.',
  },
  'student-leadership': {
    label: 'Student Leadership',
    description: 'Core coordination across events, operations, and community.',
  },
  domain: {
    label: 'Domain Leads & Members',
    description: 'Students mentoring and building within the seven domains.',
  },
};

const GROUP_ORDER: readonly TeamGroup[] = ['faculty-advisor', 'student-leadership', 'domain'];

export function Team() {
  const { ref, revealed } = useRevealRef<HTMLElement>();
  const years = useMemo(() => getAcademicYears(TEAM_MEMBERS), []);
  const [selectedYear, setSelectedYear] = useState<string>(years[0] ?? '');

  const filteredMembers = useMemo(() => {
    if (years.length <= 1 || !selectedYear) return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.academicYear === selectedYear);
  }, [selectedYear, years.length]);

  const grouped = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      meta: GROUP_META[group],
      members: filteredMembers.filter((m) => m.group === group),
    }));
  }, [filteredMembers]);

  return (
    <section
      id="team"
      ref={ref}
      aria-labelledby="team-heading"
      className="relative border-t border-[#F7F3F0]/10 py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className={`reveal-item ${revealed ? 'reveal-visible' : 'reveal-pending'}`}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <SectionLabel>Team</SectionLabel>
            </div>
            <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:col-span-9">
              <h2 id="team-heading" className="type-section text-white">
                <span>PEOPLE BEHIND</span>{' '}
                <span className="italic text-[#FF2020]">THE CLUB</span>
              </h2>

              {/* Academic-year selector renders ONLY when multiple years exist */}
              {years.length > 1 && (
                <div className="flex flex-wrap gap-2" role="group" aria-label="Select academic year">
                  {years.map((year) => {
                    const active = year === selectedYear;
                    return (
                      <button
                        key={year}
                        type="button"
                        onClick={() => setSelectedYear(year)}
                        aria-pressed={active}
                        className={`num-code type-label min-h-[44px] rounded-full px-4 font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-[#050505]'
                            : 'border border-[#F7F3F0]/16 bg-[#141212] text-[#ECE6E3] hover:border-[#F7F3F0]/40 hover:text-white'
                        }`}
                      >
                        {year}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {TEAM_MEMBERS.length === 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-14">
              {GROUP_ORDER.map((group) => (
                <div
                  key={group}
                  className="min-w-0 rounded-[24px] border border-[#F7F3F0]/10 bg-[#141212] p-6 sm:p-7"
                >
                  <span className="type-label font-semibold uppercase tracking-[0.12em] text-[#FF2020]">
                    {GROUP_META[group].label}
                  </span>
                  <p className="type-body mt-3 text-[#BDB8B5]">{GROUP_META[group].description}</p>
                  <p className="font-mono num-code type-label mt-5 border-t border-[#F7F3F0]/10 pt-4 text-[#9A9390]">
                    Status · Roster pending approval
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 space-y-12 lg:mt-14">
              {grouped
                .filter((section) => section.members.length > 0)
                .map(({ group, meta, members }) => (
                  <div key={group} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-3">
                      <h3 className="type-heading font-medium text-white">{meta.label}</h3>
                      <p className="type-label mt-1.5 text-[#BDB8B5]">{meta.description}</p>
                    </div>

                    <div className="min-w-0 divide-y divide-[#F7F3F0]/10 border-y border-[#F7F3F0]/10 lg:col-span-9">
                      {members.map((member: TeamMember) => (
                        <div
                          key={member.id}
                          className="flex min-w-0 flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex min-w-0 items-center gap-4">
                            {member.portraitSrc && (
                              <img
                                src={member.portraitSrc}
                                alt={`${member.name}, ${member.role}`}
                                width={52}
                                height={52}
                                loading="lazy"
                                className="h-13 w-13 shrink-0 rounded-full border border-[#F7F3F0]/16 object-cover"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="type-heading font-medium text-white">
                                  {member.name}
                                </span>
                                {import.meta.env.DEV && member.isSample && (
                                  <span className="font-mono num-code type-label rounded-full border border-dashed border-[#FF6247] px-2 py-0.5 text-[#FF6247] whitespace-nowrap">
                                    DEV SAMPLE
                                  </span>
                                )}
                              </div>
                              <div className="type-label mt-0.5 flex flex-wrap items-center gap-2 text-[#BDB8B5]">
                                <span>{member.role}</span>
                                {member.domainId && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[#ECE6E3]">
                                      {DOMAIN_BY_ID[member.domainId].shortName}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          {member.profileUrl && (
                            <a
                              href={member.profileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="type-label inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start rounded-full border border-[#F7F3F0]/16 px-4 font-medium text-white whitespace-nowrap transition-colors hover:border-white hover:bg-white hover:text-[#050505] sm:self-center"
                            >
                              <span>{member.profileLabel ?? 'Profile'}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
