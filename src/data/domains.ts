/**
 * Single typed source of truth for all seven RCCTechz domain IDs.
 * Every other data module (events, projects, team) references DomainId from here.
 */
export const DOMAIN_IDS = [
  'dsa-cp',
  'iot-robotics',
  'cybersecurity',
  'cloud-devops',
  'ai-ml',
  'app-dev',
  'web-dev',
] as const;

export type DomainId = (typeof DOMAIN_IDS)[number];

export type DomainPreviewType =
  | 'sorting-bars'
  | 'circuit-board'
  | 'network-diagram'
  | 'infrastructure-nodes'
  | 'neural-network'
  | 'phone-interface'
  | 'browser-preview';

export interface DomainRecord {
  id: DomainId;
  number: string;
  name: string;
  shortName: string;
  anchorId: string;
  previewType: DomainPreviewType;
  previewLabel: string;
  focus: string;
  description: string;
  technologies: string[];
  /** Optional highlights — factual scope only, no invented metrics */
  tracks: string[];
}

export const DOMAINS: readonly DomainRecord[] = [
  {
    id: 'dsa-cp',
    number: '01',
    name: 'DSA & CP',
    shortName: 'DSA & CP',
    anchorId: 'domain-dsa-cp',
    previewType: 'sorting-bars',
    previewLabel: 'Animated sorting bars',
    focus: 'Algorithms and competitive programming',
    description:
      'Build sharp problem-solving instincts through data structures, algorithmic thinking, complexity analysis, and timed practice sessions.',
    technologies: ['C++', 'Python', 'Java', 'Algorithms', 'Graph Theory', 'Dynamic Programming'],
    tracks: ['Core Data Structures', 'Contest Strategy', 'Problem Solving'],
  },
  {
    id: 'iot-robotics',
    number: '02',
    name: 'IoT and Robotics',
    shortName: 'IoT & Robotics',
    anchorId: 'domain-iot-robotics',
    previewType: 'circuit-board',
    previewLabel: 'Circuit board',
    focus: 'Sensors, microcontrollers and automation',
    description:
      'Bridge software and physical hardware by wiring sensors, programming microcontrollers, prototyping circuits, and building autonomous systems.',
    technologies: ['Arduino', 'ESP32', 'Raspberry Pi', 'C / Embedded C', 'MQTT', 'PCB Design'],
    tracks: ['Embedded Firmware', 'Sensor Networks', 'Hardware Prototyping'],
  },
  {
    id: 'cybersecurity',
    number: '03',
    name: 'Cybersecurity',
    shortName: 'Cybersecurity',
    anchorId: 'domain-cybersecurity',
    previewType: 'network-diagram',
    previewLabel: 'Network diagram',
    focus: 'Digital safety, defensive security and forensics',
    description:
      'Explore how systems break and how to harden them — covering network fundamentals, web security, digital forensics, and defensive practice.',
    technologies: ['Linux', 'Wireshark', 'Burp Suite', 'Networking', 'Cryptography', 'CTF Labs'],
    tracks: ['Network Defense', 'Web App Security', 'Digital Forensics'],
  },
  {
    id: 'cloud-devops',
    number: '04',
    name: 'Cloud and DevOps',
    shortName: 'Cloud & DevOps',
    anchorId: 'domain-cloud-devops',
    previewType: 'infrastructure-nodes',
    previewLabel: 'Connected infrastructure nodes',
    focus: 'Deployment, containers and automation',
    description:
      'Learn how reliable software ships and scales in production through containerization, CI/CD pipelines, Linux administration, and cloud architecture.',
    technologies: ['Docker', 'Kubernetes', 'GitHub Actions', 'Linux', 'Terraform', 'Nginx'],
    tracks: ['Containers & Orchestration', 'CI/CD Pipelines', 'Cloud Infrastructure'],
  },
  {
    id: 'ai-ml',
    number: '05',
    name: 'AI/ML',
    shortName: 'AI / ML',
    anchorId: 'domain-ai-ml',
    previewType: 'neural-network',
    previewLabel: 'Neural network',
    focus: 'Data, models and machine learning',
    description:
      'Move from data preprocessing and classical machine learning to deep neural architectures, computer vision, and practical model evaluation.',
    technologies: ['Python', 'PyTorch', 'scikit-learn', 'NumPy', 'Pandas', 'OpenCV'],
    tracks: ['Applied ML', 'Deep Learning', 'Data Pipelines'],
  },
  {
    id: 'app-dev',
    number: '06',
    name: 'App Development',
    shortName: 'App Dev',
    anchorId: 'domain-app-dev',
    previewType: 'phone-interface',
    previewLabel: 'Phone interface',
    focus: 'Mobile apps and interaction design',
    description:
      'Design and engineer responsive mobile applications with smooth gestures, resilient offline state, clean architecture, and thoughtful UI polish.',
    technologies: ['Flutter', 'React Native', 'Kotlin', 'Dart', 'REST APIs', 'Figma'],
    tracks: ['Cross-Platform Apps', 'Native Android', 'Mobile UI Systems'],
  },
  {
    id: 'web-dev',
    number: '07',
    name: 'Web Development',
    shortName: 'Web Dev',
    anchorId: 'domain-web-dev',
    previewType: 'browser-preview',
    previewLabel: 'Browser preview',
    focus: 'Frontend, backend and web applications',
    description:
      'Craft fast, accessible interfaces paired with robust APIs and databases — taking full-stack web applications from wireframe to deployment.',
    technologies: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    tracks: ['Frontend Engineering', 'Backend APIs', 'Accessibility & Performance'],
  },
];

export const DOMAIN_BY_ID: Record<DomainId, DomainRecord> = DOMAINS.reduce(
  (acc, domain) => {
    acc[domain.id] = domain;
    return acc;
  },
  {} as Record<DomainId, DomainRecord>,
);

export function isDomainId(value: string): value is DomainId {
  return (DOMAIN_IDS as readonly string[]).includes(value);
}

/**
 * Slim monochrome technology strip displayed below the hero.
 * Neutral tools commonly used across the seven domains — implies no sponsorship.
 */
export const TECH_STRIP_ITEMS: readonly string[] = [
  'C++',
  'Python',
  'TypeScript',
  'React',
  'Docker',
  'Linux',
  'Arduino',
  'PyTorch',
  'Flutter',
  'Git',
];
