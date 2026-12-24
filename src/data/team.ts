import type { DomainId } from './domains';

export type TeamGroup = 'faculty-advisor' | 'student-leadership' | 'domain';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: TeamGroup;
  academicYear: string;
  domainId?: DomainId;
  portraitSrc?: string;
  profileUrl?: string;
  profileLabel?: string;
  isSample?: boolean;
}

/**
 * Add approved faculty advisors, student leadership, and domain leads here.
 * Do not fabricate names or profile URLs.
 */
const VERIFIED_TEAM: TeamMember[] = [];

/**
 * Development-only preview entries to verify grouping and optional academic-year selector.
 * Excluded automatically from production builds.
 */
const DEV_SAMPLE_TEAM: TeamMember[] = import.meta.env.DEV
  ? [
      {
        id: 'sample-faculty-1',
        name: '[DEV SAMPLE] Faculty Advisor',
        role: 'Faculty Coordinator',
        group: 'faculty-advisor',
        academicYear: '2026–27',
        isSample: true,
      },
      {
        id: 'sample-lead-1',
        name: '[DEV SAMPLE] Club Convenor',
        role: 'Student Lead',
        group: 'student-leadership',
        academicYear: '2026–27',
        isSample: true,
      },
      {
        id: 'sample-domain-iot',
        name: '[DEV SAMPLE] Hardware Lead',
        role: 'Domain Lead',
        group: 'domain',
        domainId: 'iot-robotics',
        academicYear: '2026–27',
        isSample: true,
      },
      {
        id: 'sample-domain-web',
        name: '[DEV SAMPLE] Web Lead',
        role: 'Domain Lead',
        group: 'domain',
        domainId: 'web-dev',
        academicYear: '2026–27',
        isSample: true,
      },
    ]
  : [];

export const TEAM_MEMBERS: TeamMember[] = [...VERIFIED_TEAM, ...DEV_SAMPLE_TEAM];

export function getAcademicYears(members: TeamMember[]): string[] {
  return Array.from(new Set(members.map((m) => m.academicYear))).sort((a, b) =>
    b.localeCompare(a),
  );
}
