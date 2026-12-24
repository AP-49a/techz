# RCCTechz — Single-Page Website

Responsive single-page portfolio for **RCCTechz**, the official technical club of RCCIIT. Built with React, TypeScript, Vite, and Tailwind CSS for static deployment (e.g., Cloudflare Pages via GitHub).

## Scripts

```bash
npm install
npm run dev       # Local development server (includes clearly labeled DEV SAMPLE records)
npm run typecheck # TypeScript verification
npm run build     # Production static build (excludes all DEV SAMPLE records)
npm run preview   # Preview the production dist/ bundle locally
```

## Structure

- `src/App.tsx` — Sticky header, all eight continuous sections (`#home`, `#about`, `#domains`, `#events`, `#projects`, `#team`, `#gallery`, `#join`), and footer.
- `src/sections/` — `Hero`, `About`, `Domains`, `Events`, `Projects`, `Team`, `Gallery`, `Join`.
- `src/components/` — `Header`, `ActionPill`, `SectionLabel`, `DomainPreview`, `Lightbox`.
- `src/data/` — Single typed source of truth:
  - `domains.ts` — Canonical `DOMAIN_IDS` (`dsa-cp`, `iot-robotics`, `cybersecurity`, `cloud-devops`, `ai-ml`, `app-dev`, `web-dev`) and technology strip items.
  - `events.ts` — Add verified events to `VERIFIED_EVENTS` with explicit `Asia/Kolkata` (`+05:30`) ISO timestamps.
  - `projects.ts` — Add verified student projects to `VERIFIED_PROJECTS`.
  - `team.ts` — Add approved faculty advisors, student leadership, and domain leads to `VERIFIED_TEAM`.
  - `gallery.ts` — Add approved club photos (stored under `public/images/`) to `VERIFIED_GALLERY`.
  - `links.ts` — Set verified `communityUrl`, `officialEmail`, `rcciitWebsiteUrl`, `socialProfiles`, and `achievements`. Unavailable values remain hidden in the UI.
- `src/hooks/` — `useActiveSection`, `useDomainHashSelection`, `useMotion`.
- `public/images/` — Optimized static assets (`hero-sculpture.jpg`, `featured-circuit.jpg`, `about-workbench.jpg`, `events-tile.jpg`).

## Notes

- All `DEV_SAMPLE_*` records are guarded by `import.meta.env.DEV` and are automatically tree-shaken out of production builds (`npm run build`).
- Zero invented people, achievements, metrics, partnerships, URLs, or upcoming events ship in production.
- Deep links such as `/#domain-iot-robotics` automatically reveal and scroll to the corresponding domain entry on both desktop and mobile viewports.
