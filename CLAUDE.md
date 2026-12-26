# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio (a home page and one page per piece of work): Next.js 16 (App Router, Turbopack, `cacheComponents` on), Tailwind CSS v4, shadcn/ui on **Base UI** (not Radix), Motion (`motion/react`), three.js through react-three-fiber and drei. Use pnpm for everything.

Next.js 16 has breaking changes compared with older versions. Before using an unfamiliar Next API, read the bundled docs in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Commands

```bash
pnpm dev                     # dev server
pnpm build                   # production build; also type-checks
pnpm start                   # serve the build
pnpm lint                    # eslint
pnpm test                    # vitest: content invariants (node only, no DOM)
pnpm exec tsc --noEmit       # type-check only (LayoutProps types appear after a dev/build run)
pnpm dlx shadcn@latest add <component>
```

`pnpm test` runs `content/*.test.ts` in Node: plain data checks, no component tests. CI (`.github/workflows/ci.yml`) runs lint, test, build, then `tsc` on every push to `main` and every PR.

`content/claims.test.ts` checks every figure in `works.ts` against the private résumé. It reads `RESUME_TEX`, or `../Resume/resume.tex` next to the repo, and is skipped when neither exists (CI and Vercel). Run it locally with `RESUME_TEX=~/projects/Resume/resume.tex pnpm test` from a worktree.

## Tasks

`TODO.md` is the project's running task list. Tasks there are goals, not specs, so choose the implementation within the rules in this file. A task flagged 🙋 needs something from Luis, such as a file, a figure, a decision or an account action. Build the code side and leave a clear placeholder, or ask. Tick or remove a task when it's done, and add new ones as they come up.

## Deployment

Vercel deploys `main` automatically. The canonical domain is `www.luisotee.com`; `portfolio-20-neon.vercel.app` serves the same site.

## Architecture

**The idea is one small living world.** Each piece of work is a place in a 3D scene: a workshop, an old town, a factory. The scene (`components/world/stage.tsx`) sits in the shared layout `app/(world)/layout.tsx`, so opening `/work/<slug>` flies the camera there and never replaces the world.

- `stage.tsx` is what loads first: the names (real links), and the scene behind them. It loads `world.tsx`, which holds everything that needs three.js, after the text is on screen. Never import three.js from a file that `stage.tsx` imports directly.
- `scene.ts` works out the hour, the season and whether the world moves. `controls.tsx` is the bar that changes them; it comes after the page in the layout, so the keyboard reaches the page's links first.
- `map.ts` says where each place stands. `places-own.tsx` and `places-company.tsx` draw them, and `land.tsx` the ground, houses, trees and traffic. All of it is modelled in code with `kit.tsx`: `Many` for still things (one draw call per shape), `Part` for things that move.
- What moves in a place shows what the work does. No decoration for its own sake.
- The river is a border: west of it is Brazil's rainforest, the same all year. East of it is a town with Essen's season (`Season` in `land.tsx`) and two of its landmarks, the city hall (Underdogs) and Zollverein (Akdo.ai).
- `components/apps/` shows each work in use, at the top of its page: the real app where it can run, else a replay of its screens (`components/demos/`). Never invent a control panel the product doesn't have.
  - agent-mesh is its real web app, built into `public/apps/agent-mesh/` with sample data and no server. Never edit that folder: change `scripts/agent-mesh-demo/` and run its `build.sh`.
  - TourLore is the real app served by `tourlore.co/embed/app`; its real screens stand in where that can't load. Its code is private, so it never goes into this repo.
  - Terra Krya is its two agents' WhatsApp chats (`chats` in `site.ts`), with the steps the real agents follow: ask for the place, show a preview, wait for a yes. What is registered there goes through `store.ts` and happens in the world. Volunteers put the fire out on foot, with beaters, backpack pumps and a blower: no fire engines.
- `way-out.ts` holds the ways back to the whole world besides the link: click open ground or sky, Escape, pinch out. Plain scrolling always reads the page.
- The bar at the bottom right sets the hour and the season. Both follow Essen until someone presses it.
- The page takes the colour of the sky over Essen: `data-sky` on `<html>` is `day`, `dusk` or `night`.
- Name, role, contact links and the full list of work are normal HTML. The page must make sense if the world never loads.

**Content is data, components only render it.** All copy lives in typed files in `content/`, with types in `content/types.ts`:
- `works.ts` holds every piece of work. An entry gets a page, a row in the list, a sitemap entry and a link preview. Give it a spot in `map.ts` and a drawing in `world.tsx` too.
- `demos.ts` holds the steps, captions and timing of each screen demo, keyed by slug.
- `privacy.ts` holds the `/privacy` policy. Change its `effective` date with the wording.
- `site.ts` holds identity, intro, contact links, the wording around the apps and `labels`. New copy goes in `content/`, never in JSX.

**Copy rules.** This repo is public.
- Luis's location is Essen, Germany (CET/CEST). Use that wherever copy, metadata or structured data gives a location or timezone.
- Say that he is an EU citizen once, in `intro.text`. Don't add "no visa needed" or repeat it elsewhere.
- Every figure in `works.ts` is on the résumé. Never change a figure to make the check pass.
- Leave out activity counts (messages, PRs, tests, stars, repos): they say nothing to a hiring manager.
- There is no list of technologies. A tool appears only on the page of the work it was used in, with what it did there. Name the category (LLMs), and the product in the text.
- agent-mesh was designed and directed by Luis and built with its own agents. Don't write that he hand-wrote it.
- Mindprint and BrightConnect Voicebot are throwaway projects. Never show them.

**Demos play by themselves.** `DemoPlayer` keeps time and a scene only draws the moment it is given, so a scene must never wait for a click. Each step has a caption saying what is happening. With reduced motion the player opens on the last step and waits.

**Structured data.** `lib/json-ld.ts` builds the schema.org nodes, typed with `schema-dts`. The layout emits none: each page renders its own `<JsonLd data={jsonLdGraph(...pageNodes)} />`, which adds the site-wide Person and WebSite, so a new route must opt in. Pages reference the Person by `@id` and never repeat it. Don't add dates from `new Date()`.

**Link previews.** `lib/og-image.tsx` draws them, for each work page; the home page uses a picture of the world (`app/opengraph-image.png`). `ImageResponse` can't read woff2, so its fonts are ttf files in `assets/fonts/`.

**Links.** External links open in the same tab: no `target="_blank"`. Visitors who want a new tab can middle-click or ⌘-click, and Back restores the page from the back-forward cache.

## Styling rules

- **`app/globals.css` is the only stylesheet.** Use Tailwind utilities and shadcn tokens; no inline `style=` and no other CSS files. The exception is `lib/og-image.tsx`: `ImageResponse` only understands style objects.
- **Sky colours** are in `:root` and `:root[data-sky=…]`. `ink` and `paper` stay the same at any hour.
- **Place colours** are pairs of theme tokens, a ground and its ink (`mint`/`mint-ink`). A new one goes in `globals.css`, `PlaceColor` and both maps in `lib/colors.ts`. Text on a ground uses its full ink, never a faded one, to keep the contrast.
- **Display sizes** are theme tokens `text-name` and `text-title`. A new custom `text-*` size must also be registered in `lib/utils.ts`. Without that, `cn` treats it as a color and drops it in merges.
- **Imports:** `cn` is created with `createCn` from the `cn` package, not clsx/tailwind-merge. Generated `components/ui/*` files are switched to import from `@/lib/utils`; do the same for newly added shadcn components.

## Motion rules

- **Animate only transform and opacity.** Generated shadcn components had `transition-all`/`transition` swapped for `transition-transform` or `transition-[transform,opacity]`, so hover color changes are instant. Re-apply that change to any new shadcn component.
- **Reduced motion:** the world stands still and the camera jumps instead of flying (`still` in `scene.ts`, which the pause button also sets). `MotionProvider` sets `MotionConfig reducedMotion="user"` for the demos.
- **No entrance animations on scroll.** The world builds itself once on opening; after that, motion answers an action or shows what the work does.

## Base UI / shadcn notes

- **Polymorphism** uses `render` rather than `asChild`. A Button rendered as a link needs `render={<a href=… />}` plus `nativeButton={false}`.

## Analytics

- **PostHog** is initialized in `instrumentation-client.ts`, in production only and only when `NEXT_PUBLIC_POSTHOG_KEY` is set (see `.env.example`). posthog-js is loaded with a dynamic `import()` at the first idle moment (`requestIdleCallback`, 1.5 s timeout), so it stays out of first-load JS; keep it that way rather than importing it statically. Trade-off: anything before init, usually the first second or so (an instant bounce, a very fast click), isn't captured, and replays start at init. It runs with `cookieless_mode: "always"`. Autocapture records clicks, page views, scroll depth, heatmaps and replays, so components need no tracking code.
- **Proxy:** PostHog requests go through the `/ingest` rewrites in `next.config.ts`, to EU Cloud. `skipTrailingSlashRedirect` has to stay on, or capture breaks.
- **Vercel:** `<Analytics />` and `<SpeedInsights />` sit in `app/layout.tsx`. Both are cookieless.
- **No consent banner** is needed only while nothing is stored on the device. Don't call `posthog.identify()`, and don't add cookies or localStorage tracking, without adding a consent banner first.
