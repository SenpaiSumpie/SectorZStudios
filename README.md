# Sector Z Studios

The public website for a solo independent game studio. Reverie of Fear is the sole featured game and the first intended release.

Official domain: **sectorzstudios.com**. Canonical origin: **https://www.sectorzstudios.com**, matching the live apex-to-www redirect verified on September 30, 2026. The dedicated game website is **https://reverieoffear.com**.

## Run locally

```powershell
npm ci
npm run dev
```

For a production preview:

```powershell
npm run lint
npm run build
npm run start -- --port 3105
```

Open http://localhost:3105. The existing stack is Next.js App Router, React, TypeScript, and Tailwind CSS. No database, account system, or external service is needed.

## Content and pages

- `src/data/games.ts`: accurate public game records and media captions. Currently only Reverie of Fear.
- `src/data/devlog.ts`: intentionally empty until real development articles are ready to publish.
- `src/lib/site.ts`: canonical origin, game-site destination, and shared metadata.
- `src/lib/site.ts` also holds `socialLinks`: the footer shows a profile only once it is listed there.
- `src/app/page.tsx`: studio homepage. `src/app/studio/page.tsx`: solo-developer introduction.
- `/games` redirects to `/games/reverie-of-fear`. Unknown game/article URLs return 404.
- `/careers` and `/devlog` are honest status pages, marked noindex and excluded from the sitemap/navigation.
- Support opens the visitor's email application; the website does not send messages or claim successful delivery.
- Privacy and terms describe this website's actual behavior. The owner confirmed `support@sectorzstudios.com` for support, privacy, and terms inquiries. The publication report records the separate DNS/delivery limitation.

## Artwork and future additions

[Artwork provenance](docs/reverie-artwork.md) identifies the original files copied from the ReverieOfFear repository. Illustrations are explicitly labeled artwork, not gameplay screenshots. The game repository is not a runtime dependency and was not modified.

The game premise is grounded in `ReverieOfFear/docs/design/GAME_OVERVIEW.md`: cooperative horror deck-building for 1–5 players inspired by '80s slashers. Do not add unconfirmed dates, platforms, stores, staff, jobs, or fictional updates.

After an owner-approved game announcement, add its verified record and reviewed media, replace the single-game `/games` redirect with a real index, and update navigation, metadata, and the sitemap. Do not expose private pipeline projects automatically.

## Look

The design comes from the studio logo. `src/components/brand/` holds the traced lettering, the 21 colour steps and each page's band of the spectrum. A new game gets its own band in `spectrum.ts`. The standalone logo is `public/brand/sector-z-studios-logo.svg`.

## Motion

The logo's two bars work like shutters: things open from the line between them. `src/components/motion/Aperture.tsx` runs the homepage opening and its scroll. Everything else is CSS in `globals.css`, using scroll-driven animations where the browser supports them. All of it is off for visitors who ask for reduced motion or have JavaScript turned off, and they get a plain layout with the same content.

## Release

Pushing to `main` deploys to production through Vercel. Run `npm run lint` and `npm run build` first.
