export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  eventLabel?: string;
  year?: string;
  width: number;
  height: number;
  isSample?: boolean;
}

/**
 * Add approved RCCTechz activity photographs placed in `public/images/`.
 */
const VERIFIED_GALLERY: GalleryItem[] = [];

/**
 * Development-only sample photos for verifying the responsive grid and keyboard lightbox.
 * Excluded automatically from production builds.
 */
const DEV_SAMPLE_GALLERY: GalleryItem[] = import.meta.env.DEV
  ? [
      {
        id: 'sample-gal-1',
        src: '/images/about-workbench.jpg',
        alt: 'Electronics workbench with matte-black circuit boards under scarlet light',
        caption: '[DEV SAMPLE] Hardware prototyping bench setup',
        eventLabel: 'Sample Entry',
        width: 1024,
        height: 1280,
        isSample: true,
      },
      {
        id: 'sample-gal-2',
        src: '/images/featured-circuit.jpg',
        alt: 'Macro view of matte-black printed circuit board with red rim light',
        caption: '[DEV SAMPLE] Embedded PCB close-up',
        eventLabel: 'Sample Entry',
        width: 1200,
        height: 900,
        isSample: true,
      },
      {
        id: 'sample-gal-3',
        src: '/images/events-tile.jpg',
        alt: 'Dark anodized hardware with sweeping scarlet light trails',
        caption: '[DEV SAMPLE] Crimson light-trail visual study',
        eventLabel: 'Sample Entry',
        width: 1280,
        height: 800,
        isSample: true,
      },
      {
        id: 'sample-gal-4',
        src: '/images/hero-sculpture.jpg',
        alt: 'Black metallic twisted fin ring illuminated by crimson glow',
        caption: '[DEV SAMPLE] RCCTechz signature visual motif',
        eventLabel: 'Sample Entry',
        width: 1600,
        height: 900,
        isSample: true,
      },
    ]
  : [];

export const GALLERY_ITEMS: GalleryItem[] = [...VERIFIED_GALLERY, ...DEV_SAMPLE_GALLERY];
