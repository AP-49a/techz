import type { DomainId } from './domains';

export interface ProjectRecord {
  id: string;
  title: string;
  domainId: DomainId;
  description: string;
  contributors: string[];
  stack: string[];
  screenshotSrc?: string;
  screenshotAlt?: string;
  repoUrl?: string;
  demoUrl?: string;
  isSample?: boolean;
}

/**
 * Add verified student projects here.
 * Up to three are shown initially; additional items expand inline via "Show More".
 */
const VERIFIED_PROJECTS: ProjectRecord[] = [];

/**
 * Development-only preview entries for testing project cards and inline expansion.
 * Stripped from production builds automatically.
 */
const DEV_SAMPLE_PROJECTS: ProjectRecord[] = import.meta.env.DEV
  ? [
      {
        id: 'sample-mesh-sensor',
        title: '[DEV SAMPLE] Telemetry Node Prototype',
        domainId: 'iot-robotics',
        description:
          'Development sample card illustrating hardware showcase typography, contributors list, and stack tags. Excluded in production.',
        contributors: ['Sample Contributor A', 'Sample Contributor B'],
        stack: ['ESP32', 'C++', 'MQTT'],
        screenshotSrc: '/images/featured-circuit.jpg',
        screenshotAlt: 'Matte-black microcontroller circuit board with scarlet lighting',
        isSample: true,
      },
      {
        id: 'sample-pipeline-runner',
        title: '[DEV SAMPLE] Container Build Monitor',
        domainId: 'cloud-devops',
        description:
          'Development sample card demonstrating the three-column asymmetric editorial grid layout. Excluded in production.',
        contributors: ['Sample Contributor C'],
        stack: ['Docker', 'TypeScript', 'Linux'],
        screenshotSrc: '/images/events-tile.jpg',
        screenshotAlt: 'Abstract dark metallic hardware with scarlet light streaks',
        isSample: true,
      },
      {
        id: 'sample-vision-classifier',
        title: '[DEV SAMPLE] Surface Defect Detector',
        domainId: 'ai-ml',
        description:
          'Development sample card showing AI/ML stack metadata and screenshot framing. Excluded in production.',
        contributors: ['Sample Contributor D', 'Sample Contributor E'],
        stack: ['Python', 'PyTorch', 'OpenCV'],
        screenshotSrc: '/images/about-workbench.jpg',
        screenshotAlt: 'Dark electronics workbench in dramatic scarlet light',
        isSample: true,
      },
      {
        id: 'sample-campus-web',
        title: '[DEV SAMPLE] Accessible Event Index',
        domainId: 'web-dev',
        description:
          'Fourth development sample card used to verify the inline Show More toggle without losing scroll position.',
        contributors: ['Sample Contributor F'],
        stack: ['React', 'Tailwind CSS', 'PostgreSQL'],
        screenshotSrc: '/images/hero-sculpture.jpg',
        screenshotAlt: 'Black metallic twisted fin sculpture with scarlet reflections',
        isSample: true,
      },
    ]
  : [];

export const PROJECTS: ProjectRecord[] = [...VERIFIED_PROJECTS, ...DEV_SAMPLE_PROJECTS];
