import type { DomainId } from './domains';

export interface EventRecord {
  id: string;
  title: string;
  domainId: DomainId;
  /** Explicit ISO 8601 timestamp with Asia/Kolkata (+05:30) offset */
  startTime: string;
  /** Explicit ISO 8601 timestamp with Asia/Kolkata (+05:30) offset */
  endTime: string;
  venue: string;
  summary: string;
  recap?: string;
  posterSrc?: string;
  posterAlt?: string;
  registrationUrl?: string;
  photos?: { src: string; alt: string }[];
  /** Marks development-only placeholder entries; always excluded from production builds */
  isSample?: boolean;
}

/**
 * Add verified upcoming and past RCCTechz events here.
 * Always use explicit Asia/Kolkata offsets (+05:30) for startTime and endTime.
 */
const VERIFIED_EVENTS: EventRecord[] = [];

/**
 * Development-only preview entries to verify layout, expandable rows, and sorting.
 * Excluded automatically from production builds (`import.meta.env.DEV` is false).
 */
const DEV_SAMPLE_EVENTS: EventRecord[] = import.meta.env.DEV
  ? [
      {
        id: 'sample-iot-build-night',
        title: '[DEV SAMPLE] Embedded Systems & ESP32 Lab',
        domainId: 'iot-robotics',
        startTime: '2027-02-18T14:00:00+05:30',
        endTime: '2027-02-18T17:30:00+05:30',
        venue: 'Electronics Lab — Sample Venue',
        summary:
          'Development preview record demonstrating the next confirmed event card layout and Asia/Kolkata timing check. Excluded in production.',
        posterSrc: '/images/featured-circuit.jpg',
        posterAlt: 'Close-up of matte-black printed circuit board illuminated in scarlet light',
        isSample: true,
      },
      {
        id: 'sample-web-workshop',
        title: '[DEV SAMPLE] Full-Stack Architecture Session',
        domainId: 'web-dev',
        startTime: '2026-10-12T15:00:00+05:30',
        endTime: '2026-10-12T17:00:00+05:30',
        venue: 'Seminar Hall — Sample Venue',
        summary: 'Sample past event entry showing expandable recap disclosure rows.',
        recap:
          'This recap is a development-only sample so expandable rows can be tested without fabricating real club history in production.',
        posterSrc: '/images/about-workbench.jpg',
        posterAlt: 'Electronics workbench illuminated in red light',
        photos: [
          {
            src: '/images/about-workbench.jpg',
            alt: 'Sample hardware workbench photo',
          },
        ],
        isSample: true,
      },
      {
        id: 'sample-dsa-contest',
        title: '[DEV SAMPLE] Graphs & DP Practice Sprint',
        domainId: 'dsa-cp',
        startTime: '2026-09-05T10:00:00+05:30',
        endTime: '2026-09-05T12:30:00+05:30',
        venue: 'Computing Lab — Sample Venue',
        summary: 'Sample archive row for chronological ordering verification.',
        recap:
          'Development-only sample entry. Replace VERIFIED_EVENTS in src/data/events.ts with confirmed club events before launch.',
        isSample: true,
      },
    ]
  : [];

export const EVENTS: EventRecord[] = [...VERIFIED_EVENTS, ...DEV_SAMPLE_EVENTS];

export const IST_TIMEZONE = 'Asia/Kolkata';

export function isPastEvent(event: EventRecord, now: Date = new Date()): boolean {
  const endMs = Date.parse(event.endTime);
  if (Number.isNaN(endMs)) return true;
  return endMs < now.getTime();
}

export function formatEventDateRangeIST(event: EventRecord): string {
  const start = new Date(event.startTime);
  const end = new Date(event.endTime);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 'Date TBD';
  }

  const dateFmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timeFmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const startDate = dateFmt.format(start);
  const endDate = dateFmt.format(end);
  if (startDate === endDate) {
    return `${startDate} · ${timeFmt.format(start)}–${timeFmt.format(end)} IST`;
  }
  return `${startDate}, ${timeFmt.format(start)} – ${endDate}, ${timeFmt.format(end)} IST`;
}

export function partitionEvents(events: EventRecord[], now: Date = new Date()) {
  const upcoming = events
    .filter((ev) => !isPastEvent(ev, now))
    .sort((a, b) => Date.parse(a.startTime) - Date.parse(b.startTime));

  const past = events
    .filter((ev) => isPastEvent(ev, now))
    .sort((a, b) => Date.parse(b.endTime) - Date.parse(a.endTime));

  return { upcoming, past };
}
