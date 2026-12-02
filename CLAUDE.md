# STELAARC — project notes

Marketing site + client demo for STELAARC (Architecture in Steel), a Bengaluru stainless-steel interiors design & manufacturing studio. Also read `AGENTS.md` (no hand-edited generated files, no history rewrites).

North star: homeowners and builders get custom interiors designed, made and installed by STELAARC. Metric: visitors who submit a project enquiry each month.

## Stack
TanStack Start (React 19, file routes, SSR) · Tailwind v4 (config lives in `src/styles.css`) · plain Vite config (`vite.config.ts`: tailwind, tsconfig paths, TanStack Start, nitro `cloudflare-module` on build, React) · Vitest.
No Lovable dependency or hosting: all media (photos, `hero-film.mp4`) is local in `src/assets/`. `hero-film-slow.mp4` (Showroom hero) is generated from it: half speed, motion-interpolated to 48 fps, last 1.5 s crossfaded into the start for a seamless loop, no audio (`ffmpeg ... setpts=2.0*PTS,minterpolate=fps=48:mi_mode=mci` then an `xfade` loop, all in ONE encode at `-crf 16 -tune film`; re-encoding twice or a lower bitrate visibly smears the dark stone detail). Room Viewer's still rooms (wardrobe, vanity, credenza) move with the CSS `room-push` animation, not baked video: ffmpeg `zoompan` on stills shakes (whole-pixel steps) and the 1024 px photos come out soft. The logo is the CSS text wordmark in `site.tsx`.

## Commands
- `npm run dev -- --port 5321 --host 127.0.0.1` (5180 is often taken by another local project)
- `npx tsc --noEmit -p .` · `npm test` · `npm run build`
- Deploy: `npm run deploy` → Cloudflare Worker `stelaarc` at https://stelaarc.preview.forareason.in (needs `npx wrangler login`). Compatibility date is pinned in the script because nitro stamps the local (IST) date, which Cloudflare rejects as "in the future" while UTC is still a day behind.
- Lint: the codebase is intentionally not Prettier-formatted; check real issues with `npx eslint src --rule "prettier/prettier: off"`.

## Concept showcase (landing page "/")
Seven art directions (01–04 grown from the original heroes, 05 customer-first, 06 modelled on an interactive room-viewer reference video, 07 from the client's warm brand-identity board):

| id | label | hero (`src/components/heroes.tsx`) | tone |
|---|---|---|---|
| architectural | 01 Architectural | ShutterHero (was /variant-a) | Light Architectural Luxury: ivory + limestone, Manrope light |
| cinematic | 02 Cinematic | FilmHero (original main) | Dark Sculptural Luxury: espresso + bronze, Cormorant |
| editorial | 03 Editorial | WindowHero (was /variant-b) | Editorial Minimalism: ivory paper/espresso ink, Instrument Serif + Inter Tight |
| immersive (default — picked as the strongest) | 04 Immersive | LightHero (was /variant-c) | Warm Material Elegance (light tone): limestone + sand, photos in espresso `.dark` frames |
| showroom | 05 Showroom | ShowroomHero (`experiences/Showroom.tsx`) | Customer-first (light): X-ray hero — drag to peel the finish back to the steel frame; look-first collection picker → pre-filled enquiry; big "Up to 10 years vs 25+ years" proof card; 4-step how-it-works |
| viewer | 06 Room Viewer | ViewerHero (`experiences/Viewer.tsx`) | Calm, image-first (light page, dark hero): one framed room over its blurred copy; rooms auto-advance with a motion-blur swipe (thin progress lines, paused while a card is open); 1–2 dots per room, placed in photo coordinates via `room-cover`, open a card with one WhatsApp enquiry button |
| atelier | 07 Warm Atelier | AtelierHero (`experiences/Atelier.tsx`) | Warm & welcoming, the only LIGHT hero (`heroTone: "light"`: no dark seam, header keeps the concept palette): the five brand colours as-is; swaying leaf shadows, champagne ribbons that drift on scroll and catch a pointer-following light; photos warm-graded (`atelier-warm`) and revealed with a rising arch (`arch-wipe`); kitchen cards led by CSS finish textures (photos are repeated crops until real collection photography exists); finishes as a sample board; one Espresso band (Craft) |

- URL is the single source of truth: `/?experience=<id>&preview=full|hero` (`validateSearch` in `src/routes/index.tsx`; defaults immersive/full). Always resolve via `resolveExperience()` — TanStack merges raw root search into child routes, so `useSearch()` can carry invalid values.
- `/variant-a|b|c` redirect to the matching concept in hero mode.
- `preview=hero` → concept hero + baseline `HomeSections` + baseline header/footer (respects the user light/dark toggle). `preview=full` → concept tokens + its own sections, header style and footer.
- Registry/identity: `src/lib/experiences.ts`. Palettes/fonts/button shape: `.exp-<id>` blocks in `src/styles.css` (palette only applies where the element is not `.dark`, so light concepts can flip the header dark over the hero).
- Sections + footers per concept: `src/components/experiences/{Architectural,Cinematic,Editorial,Immersive,Showroom,Viewer,Atelier}.tsx`; mapping + `ExperienceFooter` in `experiences/index.tsx`; header variants (`ExperienceHeader`, keyed by `config.nav`) in `src/components/site.tsx`. Header/footer read the concept from the URL via `useExperience()`.
- Demo toolbar: `src/components/demo/ExperienceSwitcher.tsx` (only on "/"). Keys: 1–7 concept, M hero/full, H hide/show.
- Shared factual copy lives in `src/lib/content.ts` — never invent facts, stats, testimonials or projects. It follows the client's Website Copy Deck v1.0; deck lines marked `[CONFIRM]` with no wording are left out until answered.
- Homepage sections from the deck (trust bar, pillars, steel vs wood, finishes, advantage, FAQ, brochure) are shared components in `src/components/home/blocks.tsx`; each concept keeps its own material intro, collections showcase, craft and closing CTA.
- Pages: `/studio`, `/why-steel`, `/collections` (→ `/collections/kitchens`), `/collections/wardrobes`, `/collections/vanities-credenzas`, `/craft`, `/enquire` (`?interest=&collection=` prefill). `/spaces` redirects to kitchens.
- No form backend yet: the enquiry and brochure forms open WhatsApp to the studio with the details pre-filled.

## Conventions / decisions
- Motion: scroll/mouse effects write styles via refs in rAF (no per-frame React state); pause off-screen; honour `prefers-reduced-motion` (CSS also zeroes animation delays).
- `ClipReveal` observes an unclipped wrapper — Chrome never reports a fully clip-path'd target as intersecting.
- Section transitions (all pages): put `<Seam />` after any dark hero; use `blend-y` instead of `bg-card` for tinted/dark-island bands. Both fade to `--page`, which only html/concept roots set — so nested `.dark` islands still blend into a light page.
- Only the active hero renders, so alternative hero videos are never downloaded.
- Colour: "Champagne Atelier" palette. Brand hexes live only as `--brand-*` primitives at the top of `src/styles.css`; components use semantic tokens (`steel` = muted/meta text, `steel-light` = emphasis, `detail` = bronze lines/indicators, `--shadow`, `--overlay`). Bronze `#B29A78` is never text on light grounds; use `--brand-bronze-ink`.
- Avoid Tailwind `dark:` variants inside concept components (html `.dark` reflects the user theme, not the concept); use tokens or `FullLogo tone=`.
