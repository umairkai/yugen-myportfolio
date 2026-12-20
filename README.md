# Umair Shaikh’s portfolio

`yugen` is the internal project name. The current preview contains the functional portfolio and uses provisional design tokens.

## Local setup

Use Node.js 26 LTS and npm 11. The foundation was set up with Node 26.14.0 and npm 11.21.3.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [http://localhost:3000](http://localhost:3000) to see the portfolio. Use Tab to reveal the skip link or use the navigation to jump to a section.

## Checks and static preview

```sh
npm run lint
npm run typecheck
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open [http://localhost:4173](http://localhost:4173) to preview the exported pages. `out/404.html` contains the custom not-found page. A production static server should return that file with HTTP 404 for unknown paths.

## Source layout

| Directory | Purpose |
| --- | --- |
| `src/app/` | App Router pages, metadata, shared document shell, and not-found page |
| `src/components/layout/`, `sections/`, `ui/` | Shared layout, page sections, and accessible controls |
| `src/components/artwork/`, `motion/` | Reserved for the renderer and scoped motion modules |
| `src/content/` | Typed, owner-approved content |
| `src/styles/` | Global CSS and provisional color, type, spacing, grid, breakpoint, and motion tokens |
| `public/artwork/`, `fonts/`, `images/` | Reserved for public assets |
| `references/` | Local design reference material, excluded from Git |

Component-specific styles live beside their components in CSS Modules. The grid uses 4, 8, or 12 columns, with layout changes defined in `src/styles/tokens.css`.

See the [build plan](docs/BUILD-PLAN.md) for requirements and [progress](docs/PROGRESS.md) for phase gates and verification results.
