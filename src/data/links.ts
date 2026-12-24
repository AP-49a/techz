export interface ExternalLinkItem {
  id: string;
  label: string;
  href: string;
  description?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context?: string;
}

/**
 * Verified RCCTechz links & contact details.
 * Leave values as `null` until officially confirmed — unavailable actions are omitted in the UI.
 */
export const CLUB_LINKS: {
  communityUrl: string | null;
  communityLabel: string;
  officialEmail: string | null;
  rcciitWebsiteUrl: string | null;
  socialProfiles: ExternalLinkItem[];
  achievements: AchievementItem[];
  developerCredits: string;
} = {
  communityUrl: null,
  communityLabel: 'Join Community Channel',
  officialEmail: null,
  rcciitWebsiteUrl: null,
  socialProfiles: [],
  achievements: [],
  developerCredits: 'Built by RCCTechz · RCCIIT',
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'domains', label: 'Domains', href: '#domains' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'team', label: 'Team', href: '#team' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
];
