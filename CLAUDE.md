# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio (a home page and one page per piece of work): Next.js 16 (App Router, Turbopack, `cacheComponents` on), Tailwind CSS v4, shadcn/ui on **Base UI** (not Radix), Motion (`motion/react`). Use pnpm for everything.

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

**The idea is a house of rooms.** Each piece of work is a room with its own colour. On the home page the rooms are closed: name, role, one line and a window onto the demo. Clicking one opens its page, `/work/<slug>`.

**Content is data, components only render it.** All copy lives in typed files in `content/`, with types in `content/types.ts`:
- `works.ts` holds every room (`works`) and the open-source projects that only link to GitHub (`smallWorks`).
- `demos.ts` holds each demo's steps, captions and timing, keyed by slug.
- `privacy.ts` holds the `/privacy` policy. Change its `effective` date with the wording.
- `site.ts` holds identity, intro, contact links, the last room and `labels` (interface copy such as "All work").

Adding an entry to `works` should never require touching a component, and there is no limit on how many there are. Keep it that way, and put new copy in `content/` rather than in JSX. A new demo also needs a scene in `components/demos/`, registered in `scene.tsx`; a room without one still works.

**Copy rules.** This repo is public.
- Luis's location is Essen, Germany (CET/CEST). Use that wherever copy, metadata or structured data gives a location or timezone.
- Say that he is an EU citizen once, in `intro.place`. Don't add "no visa needed" or repeat it elsewhere.
- Every figure in `works.ts` is on the résumé. Never change a figure to make the check pass.
- Leave out activity counts (messages, PRs, tests, stars, repos): they say nothing to a hiring manager.
- There is no list of technologies. A tool appears only in the room where it was used, with what it did there. Name the category (LLMs), and the product in the text.
- agent-mesh was designed and directed by Luis and built with its own agents. Don't write that he hand-wrote it.
- Mindprint and BrightConnect Voicebot are throwaway projects. Never show them.

**Never lose the visitor.** `RoomList` shows every room in the same fixed order on every work page (`orderedWorks` in `lib/works.ts`): the open one stays in its place, marked. Don't reorder it or take the open one out.

**Demos play by themselves.** `DemoPlayer` keeps time and a scene only draws the moment it is given, so a scene must never wait for a click. Each step has a caption saying what is happening. With reduced motion the player opens on the last step and waits. A closed room shows one still moment (`still`).

**Structured data.** `lib/json-ld.ts` builds the schema.org nodes, typed with `schema-dts`. The layout emits none: each page renders its own `<JsonLd data={jsonLdGraph(...pageNodes)} />`, which adds the site-wide Person and WebSite, so a new route must opt in. Pages reference the Person by `@id` and never repeat it. Don't add dates from `new Date()`.

**Link previews.** `lib/og-image.tsx` draws them, for the root and for each work page. `ImageResponse` can't read woff2, so its fonts are ttf files in `assets/fonts/`.

**Links.** External links open in the same tab: no `target="_blank"`. Visitors who want a new tab can middle-click or ⌘-click, and Back restores the page from the back-forward cache.

## Styling rules

- **`app/globals.css` is the only stylesheet.** Use Tailwind utilities and shadcn tokens; no inline `style=` and no other CSS files. The exception is `lib/og-image.tsx`: `ImageResponse` only understands style objects.
- **The site is dark only.** The palette is in `:root`, and `<html>` carries the `dark` class so shadcn's `dark:` variants apply.
- **Room colours** are pairs of theme tokens, a ground and its ink (`mint`/`mint-ink`). A new one goes in `globals.css`, `RoomColor` and both maps in `lib/colors.ts`. Text on a ground uses its full ink, never a faded one, to keep the contrast.
- **Display sizes** are theme tokens `text-name`, `text-title` and `text-room`. A new custom `text-*` size must also be registered in `lib/utils.ts`. Without that, `cn` treats it as a color and drops it in merges.
- **Imports:** `cn` is created with `createCn` from the `cn` package, not clsx/tailwind-merge. Generated `components/ui/*` files are switched to import from `@/lib/utils`; do the same for newly added shadcn components.

## Motion rules

- **Animate only transform and opacity.** Generated shadcn components had `transition-all`/`transition` swapped for `transition-transform` or `transition-[transform,opacity]`, so hover color changes are instant. Re-apply that change to any new shadcn component.
- **Opening a room** is a React `<ViewTransition>`: the room on the home page, its page and its place in the list share the name `room-<slug>`, so one grows into the other. The CSS is at the end of `globals.css`.
- **Reduced motion:** `MotionProvider` sets `MotionConfig reducedMotion="user"`, and the view transition is instant.
- **No entrance animations** on scroll or load. Motion only answers an action or explains something in a demo.

## Base UI / shadcn notes

- **Polymorphism** uses `render` rather than `asChild`. A Button rendered as a link needs `render={<a href=… />}` plus `nativeButton={false}`.

## Analytics

- **PostHog** is initialized in `instrumentation-client.ts`, in production only and only when `NEXT_PUBLIC_POSTHOG_KEY` is set (see `.env.example`). posthog-js is loaded with a dynamic `import()` at the first idle moment (`requestIdleCallback`, 1.5 s timeout), so it stays out of first-load JS; keep it that way rather than importing it statically. Trade-off: anything before init, usually the first second or so (an instant bounce, a very fast click), isn't captured, and replays start at init. It runs with `cookieless_mode: "always"`. Autocapture records clicks, page views, scroll depth, heatmaps and replays, so components need no tracking code.
- **Proxy:** PostHog requests go through the `/ingest` rewrites in `next.config.ts`, to EU Cloud. `skipTrailingSlashRedirect` has to stay on, or capture breaks.
- **Vercel:** `<Analytics />` and `<SpeedInsights />` sit in `app/layout.tsx`. Both are cookieless.
- **No consent banner** is needed only while nothing is stored on the device. Don't call `posthog.identify()`, and don't add cookies or localStorage tracking, without adding a consent banner first.
