# Portfolio implementation progress

## Phase 3A reopening

**Status** — Umair approved an expressive 1.8-second typographic opening with SCIENCE and ART as the climax, followed by a transition into the existing hero. The revision is implemented and ready for desktop review.

### Reference study

- At 1440×900 in Chrome, Bîrkar’s opening establishes the full sentence as a compact left-aligned block surrounded by white space. Italic connectors and dense capitals share each line, so the hierarchy is apparent even while the type is soft. The opening resolves continuously from violet softness to sharp black while the text holds its position. Frame samples show a gradual settle over several seconds. Browser and capture speed affect the observed timing. [Live reference](https://birkar.me/)
- Scrolling brings a frame around the key word. The frame grows as the rest of the sentence falls away, then the word carries into the next composition at a new position and scale. The opening and handoff use different rhythms and share a clear point of attention. [Live reference](https://birkar.me/)
- The previous desktop Phase 3A recording moves four clipped fragments along separate paths. The sentence only becomes readable after the name assembles, and the later masks start a separate action on each phrase. The raw local KAMUI and Segesta clips also show how an edge or recurring element can connect adjacent compositions. [Previous Phase 3A desktop recording](review/phase-3a-desktop.mp4)

### Approved opening

Retain the approved sentence exactly: “My name is UMAIR SHAIKH, and I study SCIENCE as an ART.” The first clause reads from the upper left on desktop and the second lands at the lower right. At narrow widths the clauses stack left and use a shorter sweep. Barlow Condensed 800 carries the name and key terms. Newsreader italic carries the connective text. The existing ink (`#191916`), paper (`#f5f3ee`), secondary text (`#c4c0b8`) and rule (`#68665f`) set the colors. The existing navigation and visible skip link provide immediate access to the portfolio.

```text
Desktop                                      Narrow
My name is                                   My name is
UMAIR SHAIKH,                                UMAIR SHAIKH,
                             and I study     and I study
                      SCIENCE as an ART.     SCIENCE as an ART.
────────────────────────────────────────     ───────────────────
                       Skip to portfolio       Skip to portfolio
```

| Approximate time | What visitors see |
| --- | --- |
| 0–0.87 s | “My name is” gives the eye a starting point. The full name rises on one baseline, briefly set wider, then contracts toward the left edge. |
| 0.52–1.43 s | “and I study” enters on the next alignment. SCIENCE arrives wide from the left, and ART pulls in from the right. “as an” sits between them as the pair reaches its largest scale. |
| 1.24–1.80 s | The closing line settles onto its baseline. On scroll, it shifts gently toward the hero’s left alignment as the ink gives way to paper. |

Whole words carry the motion. Early ease-outs make the entrances decisive. Slower changes in scale and position tie the later beats together. The opening uses CSS keyframes on server-rendered text and preloads the existing fonts. Browsers with view timelines add a small, scroll-driven shift at the ink-to-paper boundary. Focus in the opening, fragment links and reduced motion expose the settled sentence immediately. The hero enters in normal document flow.

The production build and lint passed. Reviewed one 1440×900 Chrome 158 recording from the first paint through the scroll into the hero. The 4.1-second clip includes the 1.8-second animation, a short hold and the handoff. Checked exact wording, keyboard skip, and the settled layout with reduced motion at 390, 768 and 1440 px. [Desktop recording](review/phase-3a-kinetic-desktop.mp4)

## Previous Phase 3A cinematic opening

**Status at the previous review** — The first opening was declined. The four-piece revision was presented for visual approval at `http://127.0.0.1:3000/`.

- **Diagnosis.** On a normal Chrome reload at `/`, the original CSS did animate. The name started 35 px below its final position at 62% opacity. By 261 ms after navigation, it was within 7 px of its destination at 93% opacity. The full name was visible from the start. Reloads with reduced motion or a `#hero` fragment ran zero opening animations.
- **Revision.** Four clipped pieces of the name start at different angles and scales, then lock into their shared baseline. The italic connective text and bold terms enter through staggered masks without opacity fades. The rule beneath the sentence draws toward the existing hero’s left alignment and completes the roughly 2.1-second sequence. The ink-to-paper boundary stays in normal document flow.
- The approved sentence has a single accessible text equivalent. Its visual copy uses **Barlow Condensed 800** and **Newsreader italic**, with the last phrase aligning right on wide screens and left on narrow screens. The native skip link moves focus to the existing hero heading. Reduced motion, focus in the opening, and fragment loads show the settled composition directly.
- The two self-hosted Latin WOFF2 files total 39,320 bytes. License notices sit beside the assets. The opening uses the existing runtime dependencies. [Barlow Condensed license](../public/fonts/barlow-condensed-800-OFL.txt) · [Newsreader license](../public/fonts/newsreader-italic-400-OFL.txt)

### Targeted verification

- `npm run lint`, `npm run typecheck`, and `npm run build` passed.
- Recorded ordinary Chrome `158.0.8127.37` reloads at 1440×900 and 390×844. The recordings use actual browser frames with their playback timing. Visually inspected frames around fragment arrival, name assembly, the staggered statement, the settled rule, and the desktop scroll into the hero. [Desktop recording](review/phase-3a-desktop.mp4) · [Mobile recording](review/phase-3a-mobile.mp4)
- On both development and static export, checked exact accessible text, early keyboard skip, hero focus, fragment-load bypass, and the settled reduced-motion state at 320 px with JavaScript disabled. Browser coverage for this gate was Chrome.

## Phase 2 functional portfolio

**Status** — Approved by Umair before Phase 3A.

- Replaced the foundation preview with the approved Entrance, Hero, Philosophy, About, Works, Practice, Beyond Code, Notes, and Contact content. The home page uses semantic headings, lists, and a quotation with credit. Section labels stack above content on narrow screens and sit beside it on wider screens.
- Added native links for all six section anchors, keyboard skip navigation, and back-to-top navigation. The contact area includes the approved social links, a mailto link, copy-email feedback, and a live `Asia/Kolkata` clock labeled `IST`. The mailto link remains usable with JavaScript disabled.
- Works lists the approved titles and known statuses without case-study links. Notes shows the approved topics on the home page. The primary source for the approved quotation still needs verification before publication. Publishable articles and further project details remain outstanding.
- Reused the Phase 1 styles and dependencies. The entrance and hero render as static typography for this gate.

### Targeted verification

- `npm run lint`, `npm run typecheck`, and `npm run build` passed.
- Chrome `158.0.8127.37` via Playwright checked development and static export at 390×844, 768×1024, and 1440×900 CSS px. Checks passed for section anchors, heading visibility, horizontal overflow, keyboard skip and fragment focus, back-to-top, the configured social and email URLs, clipboard contents, and Bangalore time in a Los Angeles browser context. The static mailto link and Contact anchor also worked with JavaScript disabled. External profile pages and other browsers were outside this focused pass.

## Phase 1 foundation · 2026-12-20

**Status** — Phase 1 passed its foundation checks and was followed by the Phase 2 implementation above.

### Delivered

- Initialized one Next.js App Router project under `src/` with React, strict TypeScript, npm, and static export. The lockfile resolves Next.js `16.5.3`, React and React DOM `19.3.1`, TypeScript `6.0.3`, and ESLint `10.17.0` on Node `26.14.0` and npm `11.21.3`.
- Added a semantic document shell, a visible keyboard skip link, working preview navigation, and a custom not-found page with a home link. The only owner content shown is the approved name. The foundation preview exercises the layout without taking on Phase 2 content.
- Added provisional ink, paper, neutral, and focus colors, system-font stacks, a spacing scale, 4/8/12-column grid, breakpoints at 48/64/90rem, and reduced-motion-aware timing tokens. CSS Modules own component-level styling. Artwork, motion, and public asset directories are reserved for later work.
- Added [README.md](../README.md), npm scripts, and ignore rules for dependencies, generated output, environment files, local reference recordings, and macOS metadata.

### Decisions

- The bundled lint preset pulled in plugins whose declared peer ranges stopped at ESLint 9. The flat config uses the official Next.js rules directly with compatible ESLint 10, TypeScript ESLint, and React Hooks rules. A clean `npm ci` reproduced the lockfile and `npm ls --all` exited successfully.
- Native fragment navigation moves focus to the Foundation heading. A narrow exception to Next.js’s internal-link lint rule documents that choice. The preexisting `AGENTS.md` is byte-for-byte identical to the input after disabling the framework’s generated instruction blocks. [Next.js agent file configuration](https://nextjs.org/docs/app/guides/ai-agents)
- A provisional initial serves as the browser tab icon. Final brand assets remain part of the later design and release review.

### Verification

- `npm run lint`, `npm run typecheck`, and `npm run build` passed. The build produced `out/index.html` and `out/404.html`.
- Chrome `158.0.8127.37`, driven by isolated Python Playwright `1.66.1`, passed checks on the dev server and a local HTTP server serving `out/` at 320×800, 390×844, 768×1024, 1024×768, 1440×900, and 1920×1080 CSS px. The checks covered landmarks and headings, horizontal overflow, 44 px minimum navigation target height, visible keyboard focus, skip and Foundation links, reduced-motion timings, and home-page console errors. The custom not-found page returned HTTP 404 and its recovery link returned to the home page. The exported name and navigation also worked with JavaScript disabled.
- Inspected mobile, tablet, and desktop screenshots at widths of 390, 768, and 1440 CSS px. The preview stacks at narrow widths and opens into an asymmetric editorial grid as space increases. Browser coverage for this gate was Chrome.
- Provisional ink and muted text on paper measure 15.89:1 and 8.16:1. The focus color on paper measures 10.29:1. Git confirmed the ignore rules for a reference recording, `.DS_Store`, `.env.local`, `node_modules/`, and `out/`.

## Phase 0 audit · 2026-12-20

**Status** — Audit complete. Umair approved the architecture before Phase 1.

[BUILD-PLAN.md](BUILD-PLAN.md) is the canonical product and engineering scope. [AGENTS.md](../AGENTS.md) remains the repository workflow. The current direction is the science-and-art editorial portfolio for **Umair Shaikh**. The [initial hero concepts](HERO-DESIGN.md) and [Eaves at Dawn revisions](HERO-DESIGN-REVISION.md) are preserved as superseded design history.

### Repository and toolchain

| Area | Observed baseline |
| --- | --- |
| Git | `main` has no commits or tracked files. The configured `origin` matches `umairkai/yugen-myportfolio`. That check verified the local remote configuration. Working files are untracked. |
| Application | Repository contains the plan, agent instructions, previous design documents and mockups, and two local reference recordings. Application directories, `package.json`, a lockfile, framework config, and test config are absent. There is no local Vite app to migrate. |
| Local tooling | Apple Silicon macOS 27.2.1, Node `26.14.0` LTS (Lithium), npm `11.21.3`, Apple Git `2.54.0`, Python `3.14.7`, FFmpeg and ffprobe `9.0.2`. Xcode Command Line Tools are present. |
| Browsers and test runner | Chrome `158.0.8127.37` and Safari `27.2` are installed. No global Playwright, Python Playwright module, default Playwright browser cache, TypeScript CLI, or ESLint CLI was found. There are no project-local dependencies yet. |
| Source control hygiene | `.gitignore` is absent. `.DS_Store` files and both raw recordings show up in Git status. Before the first authorized staging, add ignore rules for local references, OS metadata, generated output, dependencies, and local environment files. Preserve the existing local files. |

All seven skills named in the roadmap have readable installed `SKILL.md` files: `frontend-design`, `ui-ux-pro-max`, `emil-design-eng`, `find-skills`, `vercel-react-best-practices`, `web-design-guidelines`, and `webapp-testing`. The UX design-system and focus queries ran successfully. The design search’s generic single-column and neumorphic styling differs from the agreed editorial direction. Keep its practical checks for contrast, focus and small-screen hierarchy, and use the owner’s brief for visual direction. From the React skill, apply small client boundaries, minimal serialized data, and deferred loading of the artwork and animation code.

### Proposed implementation baseline

| Layer | Decision and constraints |
| --- | --- |
| Framework and tooling | Use **Next.js 16 App Router, React 19, TypeScript, and npm**. Node `26.14.0` satisfies the documented Next.js minimum and falls within Playwright’s supported 26.x line. The published Next.js `16.5.3` package was checked as a candidate and accepts React 19 for both `react` and `react-dom`. Confirm current stable versions and their peers at setup, then record exact resolved versions in `package-lock.json`. [Next.js installation](https://nextjs.org/docs/app/getting-started/installation), [package manifest](https://raw.githubusercontent.com/vercel/next.js/v16.5.3/packages/next/package.json), [Node release status](https://nodejs.org/en/about/previous-releases), [Playwright requirements](https://playwright.dev/docs/intro#system-requirements) |
| Rendering and hosting | Set `output: 'export'` and use `next build` to produce `out/`. Preview `out/` through a local HTTP static server as well as running `next dev`. The production host will need clean URL or directory-index handling and must serve `404.html` with a real 404 for unknown paths. Serve sized, compressed static images. The default Next.js image optimizer, Server Actions, request-time features, ISR, Draft Mode, and experimental Cache Components/Partial Prefetching are outside this baseline. Select the host and domain later. [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) |
| Routes and content | Put semantic HTML and metadata in App Router Server Components at build time. Keep approved profile and project data in typed local records. Build a single validated set of public notes and case studies and reuse it for routes, indexes, links and metadata. Generate published slugs with `generateStaticParams` and disable runtime dynamic params. Prove the zero-publication export in Phase 5. Add detail routes when there is material to publish and keep test fixtures out of the release export. Parse local Markdown and validate frontmatter at build time, with raw HTML disabled. [Static params](https://nextjs.org/docs/app/api-reference/functions/generate-static-params), [metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [Markdown renderer candidate](https://github.com/remarkjs/react-markdown#appendix-a-html-in-markdown) |
| Styles and assets | Use global CSS custom properties, an editorial grid, CSS Modules, and licensed local fonts. Confirm font families using real specimens and subset when the license permits. The foundation can use fallback type while specimens are reviewed. Keep raw reference materials outside `public/` and out of the export. [Next.js CSS](https://nextjs.org/docs/app/getting-started/css), [local fonts](https://nextjs.org/docs/app/getting-started/fonts#local-fonts) |
| Interactivity and artwork | Use small client components for navigation enhancements, the clock, and copy-email. Use Canvas 2D for the first procedural art prototype, with a static fallback and the approved copy in HTML. Load GSAP and ScrollTrigger with the motion feature. Scope timelines and one controlled Canvas frame loop to their owning components, stop them on unmount, and pause decorative rendering offscreen or while the tab is hidden. Honor reduced motion on initial load and preference changes. Keep the route and anchor paths fully usable from the static document. [Canvas 2D](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D), [GSAP and React cleanup](https://gsap.com/resources/React/), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) |
| Quality checks | Give `lint` a standalone ESLint CLI command with flat config. Next.js 16 removed `next lint` and `next build` does not run ESLint. Generate Next types before `tsc --noEmit` so the check works from a fresh install. Plan a single project-local Playwright runner with matching browser binaries for repeatable checks. The `webapp-testing` skill’s helper uses Python Playwright, so selecting a runner is an explicit tooling choice before automation setup. An npm-managed Playwright Test suite is the baseline recommendation for `npm run test:e2e`. [Next.js ESLint](https://nextjs.org/docs/app/api-reference/config/eslint), [Next.js TypeScript](https://nextjs.org/docs/app/api-reference/config/typescript#route-aware-type-helpers), [Playwright browsers](https://playwright.dev/docs/browsers) |

The Bangalore clock can stay browser-local. A fixed-input Node `Intl.DateTimeFormat` check with `Asia/Kolkata` converted `2026-12-20T18:45:00Z` to `Mon, 00:15`. This runtime reports the equivalent `Asia/Calcutta` identifier, so display the plan’s explicit `IST` label. Verify the browser clock, clipboard permission handling, and visible mailto fallback in Phase 2. [Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText)

### Discrepancies and open material

- `references/` contains only the earlier KAMUI and Segesta recordings. The new primary portfolio is named in the plan without a direct URL or local capture. I found secondary mentions of Şaho Bîrkar’s portfolio, but could not verify its canonical URL or the quotation against a primary source. Preserve the approved wording in the plan and resolve the source before publishing the attribution. This is open for the creative and content phases. [Secondary portfolio listing](https://coolrandomwebsite.com/p/bookmark-1280/websites/experimental/?page=3)
- **Works:** Lucent is planned. Its demo, architecture, and screenshots are outstanding. For Machine Learning Experiments, select which experiments, metrics and supporting assets can go public. Shelf Sync and AI Companion still need descriptions, statuses, links, and any approved screenshots or stack details. Original Game stays a future project. Confirm which planned items should appear publicly.
- **Publishing and design:** Author-approved notes and case-study material are outstanding. Final font selection and the live procedural artwork review belong to their design phases. The hosting provider and domain remain open until release planning.
- **Verification boundary:** This audit verified the filesystem, local Git state, tool versions, skill files, and documented stack compatibility. Lint, typechecking, dependency resolution, a production export, and browser application checks are pending an application foundation.

### Phase 1 task after architecture review

1. Initialize one Next.js App Router project in the existing repository with React 19, strict TypeScript, npm, CSS Modules and static export. Preserve `AGENTS.md`, the plan, the design history, and local references. Record the selected Node/npm baseline and dependency resolutions in the project setup.
2. Add `.gitignore`, `README.md`, and the `dev`, `lint`, `typecheck`, and `build` scripts. Establish the global token roles, typography foundation, responsive grid, semantic root shell, skip link, section navigation, accessible not-found page, and local content types. Keep the shell aligned with the plan’s approved copy and anchors.
3. Run the dev server and inspect the shell at mobile and desktop widths. Run the lint, typecheck, and build scripts. Serve `out/` over local HTTP and verify `/` and an unknown URL, including its 404 status. Record the tested browser versions, viewport sizes, and exact results here before stopping at the Phase 1 gate.
