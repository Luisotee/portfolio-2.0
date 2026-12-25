# Portfolio

Next.js (App Router), Tailwind CSS v4, shadcn/ui (Base UI), Motion and react-three-fiber.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build && pnpm start
pnpm lint && pnpm test
```

## Editing content

All copy lives in typed files in `content/`. Components only render it.

- `content/works.ts`: every piece of work. An entry gets a page at `/work/<slug>`, a row in the list and a link preview. Its place in the 3D world is in `components/world/`.
- `content/demos.ts`: the steps, captions and timing of each demo. The drawings are in `components/demos/`.
- `content/site.ts`: name, intro, contact links, the wording of the controls and interface labels.

## Theme

Colors, fonts and display sizes are shadcn/Tailwind theme tokens in `app/globals.css`. It is the only stylesheet.
