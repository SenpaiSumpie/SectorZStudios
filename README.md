# Sector Z Studios

The public website for an independent game studio, featuring Reverie of Fear, Star Sluggers and Elmetto.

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

- `src/data/games.ts`: everything each game page shows: logo, text, facts, pictures and clips. Adding a game here adds it to the homepage, `/games`, the footer and the sitemap.
- `src/data/star-sluggers.ts`, `encounter.ts`, `elmetto.ts`: the facts behind the playable sections (star picker, card table, score builder). Names, numbers and rules come from the games, so update them when a game changes.
- `src/components/play/`: those three sections. `src/components/games/Stage.tsx`: the fullscreen picture with a strip to pick from.
- `/press`: logos in `public/press/`, plus each game's facts and pictures.
- Each game's `links` appear on its page and in the footer. Open a link yourself before adding it.
- `src/data/devlog.ts`: intentionally empty until real development articles are ready to publish.
- `src/lib/site.ts`: canonical origin, game-site destination, and shared metadata.
- `src/lib/site.ts` also holds `socialLinks`: the footer shows a profile only once it is listed there.
- `src/app/page.tsx`: studio homepage. `src/app/studio/page.tsx`: about the studio.
- `/games` shows every game side by side. Unknown game/article URLs return 404.
- `/careers` and `/devlog` are honest status pages, marked noindex and excluded from the sitemap/navigation.
- Support opens the visitor's email application; the website does not send messages or claim successful delivery.
- Privacy and terms describe this website's actual behavior. The owner confirmed `support@sectorzstudios.com` for support, privacy, and terms inquiries. The publication report records the separate DNS/delivery limitation.

## Games and artwork

[Where each picture and clip came from](docs/artwork.md). Artwork is labelled artwork and gameplay is labelled gameplay.

- Star Sluggers is developed by Green Paint Productions and published by Sector Z Studios. Keep that credit on its page.
- Star Sluggers and Elmetto say "Coming to Steam". Add a store link only once the page is public.
- Do not add unconfirmed dates, prices, platforms or stores, and do not add other projects without the owner's approval.

## Look

The design comes from the studio logo. `src/components/brand/` holds the traced lettering, the 21 colour steps and each page's band of the spectrum. A new game gets its own band in `spectrum.ts`. The standalone logo is `public/brand/sector-z-studios-logo.svg`.

## Motion

The logo's two bars work like shutters: things open from the line between them. `src/components/motion/Aperture.tsx` runs the homepage opening and its scroll. Everything else is CSS in `globals.css`, using scroll-driven animations where the browser supports them. Short silent clips (`Loop.tsx`) play only while on screen, with a pause button. All of it is off for visitors who ask for reduced motion or have JavaScript turned off, and they get a plain layout with the same content.

## Release

Pushing to `main` deploys to production through Vercel. Run `npm run lint` and `npm run build` first.
