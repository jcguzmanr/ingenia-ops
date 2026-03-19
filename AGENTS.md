# AGENTS.md

## Cursor Cloud specific instructions

### Overview

DocsGenerator is a static Next.js 15 landing page generator for Ingenia Latam. No database, no external APIs, no Docker required. Content lives in `/content/*.json` and renders at `/{slug}`.

### Running the application

- **Dev server**: `npm run dev` (Turbopack, port 3000)
- **Build**: `npm run build`
- **Lint**: `npm run lint`

See `CLAUDE.md` for full project conventions, content generation rules, and visual guidelines.

### Notes

- There are no automated tests (`test` script is not defined in `package.json`). Validation is done via lint and build.
- The project has no `.eslintrc.json` committed; `next lint` will auto-create one on first run if missing. An `.eslintrc.json` with `{"extends":"next/core-web-vitals"}` is sufficient.
- Tailwind CSS v4 is used with CSS-first configuration (no `tailwind.config.js`); theme tokens are in `src/app/globals.css`.
- The font warning from `next lint` about `no-page-custom-font` is a false positive (App Router loads fonts in `layout.tsx`, not `_document.js`).
