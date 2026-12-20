Yugen — Portfolio product, design and engineering plan
Owner: Umair Shaikh
Repository: umairkai/yugen-myportfolio
Local project: ~/Desktop/yugen
Status: Proposed implementation plan. The personal content and creative direction have been agreed; implementation details below are a proposed engineering baseline.
Public identity: Umair Shaikh. Yugen is the internal project name only.
1. Product brief
Create an extraordinary personal portfolio that demonstrates the owner's relationship with engineering, science, mathematics and art through the website itself. The site should act as both a readable portfolio and a carefully choreographed digital art experience. It should be immediately recognizable as the owner's work, not a conventional template or an imitation of another person's portfolio.

Primary reference: Şaho Bîrkar's portfolio. Study its typographic entrance, editorial composition, procedural/scientific artwork, creative navigation, motion, presentation of work, and personal writing. Transfer principles rather than copying its compositions, art, code, distinctive controls or animations. All previous sanctuary, manga-themed, Japanese-space and magical-world proposals are superseded, although manga art remains one of the owner's personal interests.

Audience: people who want to understand Umair's interests, see his projects, read his thoughts, and contact him. Visitors should be able to skip the more experimental interactions and reach useful content directly. The portfolio should remain honest about the owner's current stage of learning.
2. Content contract and information architecture
Use the following owner-approved wording. Preserve it unless the owner explicitly requests a change. All additional personal claims, project details and article text must be confirmed by the owner. Do not invent work, skill levels, results, testimonials, qualifications, screenshots or biographical details.
Home section	Purpose	Required content
Entrance	Introduce the owner with typography and motion	My name is UMAIR SHAIKH, and I study SCIENCE as an ART.
Hero	Express the duality of engineering and art	ENGINEERING by study. ART by instinct.
Philosophy	Introduce the shared theme	“Engineering and art should be seen through the same lens.” — Şaho Bîrkar (attributed quotation)
About	Personal identity without a portrait	Umair Shaikh; engineering student & artist; Bangalore, India; first-year Computer Science (AI & ML) student.
Works	Real projects and honest work in progress	Lucent; Machine Learning Experiments; Shelf Sync; AI Companion; Original Game (future).
Practice	Areas of exploration, not expertise claims	Artificial Intelligence & Machine Learning; Mathematics; Software Engineering; Art & Illustration.
Beyond Code	Creative and intellectual interests	Video editing; manga art; reading philosophy.
Notes	A personal writing and learning space	Science, philosophy, mathematics, things I am learning, creative explorations.
Contact	Direct ways to reach the owner	GitHub, LinkedIn, X, email and live Bangalore local time. No Instagram.
About copy (exact): I believe curiosity is a craft and learning is a skill you can sharpen. I look for the pattern beneath things, build to understand them, and treat every creation as a thought made visible.

Project content state:
Project	Approved information	Outstanding information
Lucent	Interactive mathematical visualization and learning platform; planned	Future demo, technical architecture, actual screenshots
Machine Learning Experiments	Ongoing exploration	Which experiments and metrics are approved for public display
Shelf Sync	Name only	Description, status, links, stack, screenshots
AI Companion	Name only	Description, status, links, stack, screenshots
Original Game	Future project	Do not fabricate a title, gameplay or artwork representing a completed product
Include unknown content as clearly labeled development placeholders only. Do not publish empty case studies or dead links. Hide unavailable articles and incomplete project details from release until useful material is supplied. Planned projects may be identified honestly if the owner confirms they should be displayed.

Contact:
- GitHub: https://github.com/umairkai
- LinkedIn: https://www.linkedin.com/in/umair-shaikh-33ab68240/
- X: https://x.com/umairkai
- Email: umairshaikh1406@gmail.com
- Local time: format using IANA timezone Asia/Kolkata, regardless of the visitor's timezone; display a clear IST label. Copy-email control and mailto link. No contact form required.
Routes
- /: complete portfolio, with distinct section anchors (#work, #about, #practice, #beyond-code, #notes, #contact).
- /notes: public note index when there are published notes; legitimate empty state during development.
- /notes/[slug]: individual published note, full reading experience, related navigation.
- /works/[slug]: case study only for real, adequately documented projects; not mandatory for all five titles on day one.
- Accessible not-found experience and a way to return home.
3. Art direction and interface specification
Concept: from observation to understanding. Make the site itself embody scientific curiosity: an original system of abstract marks and particles gradually resolves into organized mathematical structure, and later into readable content. This is the recommended creative implementation, not a request to duplicate Bîrkar's visual centerpiece.
- Palette: near-black ink, warm off-white, neutral gray; test one restrained accent if it serves the visualization or interaction state. Establish contrast-tested design tokens rather than arbitrary one-off colors.
- Type: expressive bold/condensed display face, contrasting italic editorial serif, legible body sans or serif, small monospaced metadata. Choose specific licensed assets after comparing real type specimens; self-host and subset only required fonts. Never copy a proprietary font or asset without permission.
- Layout: an adaptable editorial grid, deliberately asymmetric compositions, strong type hierarchy, whitespace, precise alignment, useful line lengths. Avoid redundant section labels, fabricated metadata, gratuitous badges and repetitive generic cards.
- Icons: one consistent family for navigation and links; use semantic labels and accessible names. Custom marks may represent actual project ideas once their concepts are understood.
- Artwork: original generative geometry, line fields, stippling, halftone or dither textures, and carefully composed scientific illustration. No copied site artwork, game assets, trademarked graphics, or fictional product screenshots. Art is decorative or interactive as appropriate; factual content is always real HTML.
- Navigation: reachable, discoverable conventional section navigation styled to feel like an instrument. Provide an unobtrusive menu or index, visible current section where helpful, keyboard focus, alternative click/touch controls, and skip-to-content. Keep deep links and browser back/forward behavior intact.
Layout by section (initial blueprint)
Section	Composition	Interaction
Entrance	Purposeful typographic composition; name and keywords carry emphasis	Brief type reveal or focus morph; skip/dismiss; no mandatory long loading gate
Hero	Oversized two-part headline, spacious original procedural art, understated navigation	Responsive pointer/touch/keyboard interaction or a clear static fallback; user-controlled pause where needed
Philosophy	High-contrast editorial interlude; large quote with visible credit	Restrained typography reveal linked to natural scrolling
About	Asymmetric typographic layout, identity, location, education, personal philosophy	Grid elements resolve into position; no portrait
Works	Individually art-directed project rows or modules; actual titles, confirmed descriptions and states	Project details appear without requiring animation; real case-study links only
Practice	Four readable disciplines in graphic-led editorial layout	A hover/focus treatment may uncover additional confirmed details; no fake proficiency meters
Beyond Code	Three distinct interests with illustration or expressive type	Subtle motion and ordinary reading order
Notes	Quiet, high-legibility publication index and article pages	Category filter only when there is content to filter; normal links always work
Contact	Bold closing composition, contact links and clock	Copy email with accessible confirmation; direct links, back to top
Responsive design
Design around fluid layouts rather than a shrunken desktop. Test representative widths around 360–390, 768, 1024, 1440 and 1920px. On mobile, retain typography and the concept without trapping scroll or presenting tiny controls. Recompose text and art separately, reduce animation complexity, ensure tap targets and reading order, and support landscape/orientation changes. On reduced-motion systems, skip the immersive entrance, disable persistent decorative motion, use immediate non-disorienting navigation, and let all content remain accessible.
4. Recommended technical stack
Earlier exploration proposed React + Vite. For the actual product, Next.js App Router with React and TypeScript is recommended if the repository has no implemented application yet. The reason is first-class page routing, prerendered content pages and straightforward route metadata for a portfolio with a genuine publishing section; it can still ship as static files. If a working Vite app already exists, audit it and seek approval before migrating. Do not scaffold both frameworks.
Layer	Choice	Reason
Framework	Next.js App Router, React, TypeScript	Home and real content routes, prerendering, typed component boundaries
Rendering	Static export initially	No persistent server required; HTML pages and static assets produced at build time
Styling	CSS custom properties + global design tokens + CSS Modules	Fine control of visual craft, predictable styles; use utility classes only if justified
Motion	GSAP and ScrollTrigger; CSS transitions for simple interactions	Control timelines and scroll progress; no second large motion library by default
Creative graphics	Canvas 2D first; SVG for lightweight diagrams, CSS for simple effects	Interactive original artwork without immediately adopting expensive WebGL or 3D models
Optional graphics	WebGL only if a measured artistic requirement needs it	Separate experimental module; clean feature detection, fallback, and failure recovery
Icons	Lucide or small consistent custom licensed line marks	Accessible, lightweight control icons
Content	Typed project/profile records + local Markdown with validated frontmatter	Real data separate from visual presentation; simple publishing from Git
Markdown rendering	A build-time Markdown parser and renderer; no raw HTML by default	Accessible article content; avoid unsafe arbitrary embedded markup; optional math rendering when real entries require it
Tooling	npm lockfile, ESLint, TypeScript compiler; formatting rules	Reproducible, maintainable builds
Verification	Playwright, accessibility checks (e.g. axe-core), browser performance tools	Repeatable behavior, viewport, motion and visual checks
Hosting	Static-capable host; choose only after local review	No paid service or server demanded by the initial feature set
Use stable compatible versions supported by the actual installed Node version, verify documentation when dependencies are introduced, record exact package versions in the lockfile, and avoid premature installations. Read Next.js static exports, Next.js content routing and GSAP ScrollTrigger when implementing these choices.
5. Frontend architecture
yugen/
  AGENTS.md
  README.md
  .gitignore
  docs/
    BUILD-PLAN.md
    DESIGN-SYSTEM.md
    MOTION.md
    CONTENT.md
    DECISIONS.md
    PROGRESS.md
  references/                   # local only; not served to visitors
  src/
    app/
      layout.tsx
      page.tsx
      notes/page.tsx
      notes/[slug]/page.tsx
      works/[slug]/page.tsx      # create when case studies are ready
      not-found.tsx
    components/
      layout/                   # header, navigation, footer, skip link
      sections/                 # one component per home section
      ui/                       # real reusable controls
      motion/                   # scoped timelines, motion preferences
      artwork/                  # isolated custom renderer(s)
    content/
      profile.ts
      projects.ts
      interests.ts
      notes/
    lib/                        # content validation, formatting, utilities
    styles/                     # tokens, typography, reset, global styles
  public/
    artwork/
    fonts/
    images/
  tests/
    e2e/
Keep static and interactive components separate. Limit client-only code to navigation, rendering, animation, filters, and clock/copy controls. Keep layout and content primarily semantic HTML with straightforward native scrolling. Do not let visual effects control whether the text exists in the document. Encapsulate pointer events, resize handling, transitions and animation cleanup. Ensure no multiple uncontrolled loops update the same artwork. Validate state transitions before adding any global state-management package.
6. Backend and content architecture
V1: intentionally no running backend
The initial product does not require accounts, payments, a database, live user content, or an API. A traditional separate Node/Express server and database would introduce deployment, maintenance and security work without improving the visitor experience. Instead:
Owner writes Markdown / updates confirmed project data
             ↓
Git repository (versioned source)
             ↓
Node build-time content loading and validation
             ↓
Next.js prerendered HTML + metadata + static assets
             ↓
Static hosting and browser
The build-time content layer is our publishing system. It reads known local content, validates unique slugs, categories, dates and publication status, filters drafts, generates routes and metadata, and fails predictably for invalid records. A note has title, slug, summary, date, category, tags (optional), and draft. An example template may exist in the development repository but must never be published as the owner's writing. Notes are authored by Umair; only approved text is published. Avoid a form service or backend endpoint by using mailto plus copy-email. Format the Bangalore clock locally in the browser and clean up the timer when not in use.
Optional backend phase (only on request)
If the owner later wants to write and publish directly in a web editor, sync content across devices, handle submissions, or manage multiple authors, reassess. A future architecture could use a hosted CMS or a small authenticated backend, database, server-side validation, authenticated admin routes, draft/publish states, asset storage and rate-limited contact handling. Do not provision any of these now. Document the requirements and obtain separate approval before changing static hosting or introducing accounts, credentials, data collection, or paid services.
7. Motion and visual rendering plan
Scene	Motion intent	Implementation strategy
Arrival	Turn abstract marks into meaningful type; establish design tone	Short typographic reveal, optionally 0.8–1.5s for a first visit; skip available; never gate progress on a fake percentage
Hero	Invite curiosity and convey computation as art	One original responsive procedural field, driven by a controlled animation lifecycle; subtle pointer/touch or button changes; static art if renderer fails
Philosophy	Convert visual energy into an understandable statement	Scroll-linked, restrained transformation of text and framing; quote remains readable immediately
About, Works	Build a sense of progression	Section-specific entrances using transforms and opacity, subtle movement, no indiscriminate parallax
Practice, Notes, Contact	Let visitors comfortably read and act	Lower motion intensity, fine hover/focus and press effects; normal navigation
Use GSAP for deliberate timeline sequences, CSS for simple interaction states, and a single controlled Canvas render loop for the procedural art. Measure rather than assuming smoothness. Prefer transforms and opacity instead of repeated layout-changing animations; avoid forced synchronous layout. Cap renderer resolution and particle counts based on device capability; pause when offscreen or tab hidden; destroy listeners, animation frames and timelines on route change/unmount. Do not hold the scroll position hostage. Use native scrolling unless a measured experience genuinely requires extra control. Keep the skip path obvious, the interactive scene independent of essential navigation, and any continuous motion dismissible. Test reduced-motion from page load and when changing OS preference.
8. Development roadmap and approval gates
Do not attempt all phases as a single uncontrolled task. Each phase should produce a visible deliverable, verification evidence, concise decision notes and a pass/fail gate. The owner approves major creative changes. Normal bug fixes within the approved direction do not need repeated design approval.
Phase	Scope and concrete deliverable	Exit gate
0 — Audit and plan	Inspect the repository, AGENTS.md, Node/npm, current dependencies, skills, references, Git status. Preserve prior work and record abandoned proposals. Convert this document into the repo plan; identify unresolved content.	Confirm stack and baseline, report repo state; no destructive changes.
1 — Foundation	Initialize the chosen app only if needed. Configure TypeScript, scripts, CSS tokens, fonts, responsive grid, global layout, navigation and content types. Establish gitignore and README.	Dev server works; layout skeleton renders; lint/typecheck/build pass.
2 — Functional baseline	Build all approved home sections as semantic, responsive content, contact and clock. Add project structure and honest content states.	All sections accessible; all known links correct; basic mobile layout works even without motion.
3 — Signature experience	Create an original working hero artwork prototype and entrance/scroll sequence. Test separate motion and fallback paths. Establish actual visual design system.	Owner reviews live hero and visual identity; loading and controls remain usable; performance measured.
4 — Editorial refinement	Individually design About, Works, Practice, Beyond Code and transitions; test typography and art direction across viewports.	Owner reviews live desktop and mobile; no generic template feel or visible overflow.
5 — Publishing	Implement note index, note pages, content validation, draft filtering, route metadata and case-study routing for confirmed projects only. Provide a documented authoring workflow.	A nonpublished test fixture verifies routes and formatting; no fictional notes live; unknown slugs handled.
6 — Quality pass	Run browser tests, accessibility audit, responsive and reduced-motion checks, keyboard/touch checks, performance/build review. Fix problems and repeat affected checks.	Evidence for each check, real measured results, no known blocking issues.
7 — Release preparation	Final content review, asset licensing, remove debug fixtures, metadata, social previews, favicon, sitemap/robots as appropriate, build output, hosting and custom-domain decision.	Owner approves release; only then commit/push/deploy as separately authorized.
Suggested sequence for a one-week sprint: Day 1 phases 0–1; Day 2 phase 2; Days 3–4 phases 3–4; Day 5 phase 5; Days 6–7 phases 6–7. This is a target, not a guarantee. Reduce the scope of the artwork or defer incomplete content if needed, not quality or usability.
9. Codex workflow and persistent project context
AGENTS.md remains the repository's durable agent contract. Keep docs/BUILD-PLAN.md as the canonical approved scope. DESIGN-SYSTEM.md records typography, layout rules and color tokens; MOTION.md records actual scene timelines, state and fallbacks; CONTENT.md records approved text and project data gaps; DECISIONS.md records major decisions and rationale; PROGRESS.md records completed work, verification, next task and blockers. Do not create elaborate process artifacts with no purpose. Update the documents incrementally as phases are executed.
Task	Skills	Suggested effort
Audit, architecture and design system	frontend-design, ui-ux-pro-max; find-skills only for a concrete gap	High / Extra High
Foundation and content implementation	vercel-react-best-practices, frontend-design	High
Procedural artwork and motion	frontend-design, emil-design-eng	Extra High
Editorial layout and interaction refinement	ui-ux-pro-max, frontend-design, emil-design-eng	High
Publishing and routing	vercel-react-best-practices	High
Browser and quality audit	web-design-guidelines, webapp-testing	High / Extra High
Small copy and CSS adjustments	relevant skill only where useful	Low / Medium
Use actual installed SKILL.md instructions; if a skill is unavailable, report that instead of inventing its guidance. Avoid mixing toolsets without a need. In Codex, specify one phase at a time, let the agent inspect the real files, request a reviewable demo, verify, then continue. Use a new session when long context becomes unwieldy; point it to AGENTS.md and PROGRESS.md instead of repasting every discussion. Add meaningful Git checkpoint commits only when the owner explicitly approves committing. Never push, publish, change repo visibility, delete prior work, or perform an external deployment without the appropriate owner approval. Keep API keys, credentials, environment files, generated build artifacts and large reference recordings out of source control. Do not commit secrets or raw reference videos.
10. Verification and quality criteria
At completion of relevant phases, run documented npm scripts such as npm run lint, npm run typecheck, npm run build and npm run test:e2e (create and configure the scripts before relying on them). Test the actual dev and production builds, not just static images. Record genuine results and the exact tested browsers/viewport sizes.
- Content: spelling, all approved text, correct statuses, no invented credentials, no public draft notes, no false links.
- Navigation: keyboard tab order, skip link, section jumps, browser history, route reloads and correct 404; links and copy action function.
- Visual: screenshots at desktop, tablet, and mobile widths; intentional typographic hierarchy, no clipping or overlap, controls readable and correctly positioned.
- Motion: repeated scrolling, rapid jumps, route transitions, resize, pointer/touch, artwork load failure, reduced motion, no lingering timers or canvas/timeline leaks.
- Accessibility: semantic heading structure, accessible names, focus indication, contrast, no keyboard traps, pause/reduce option for ongoing animation, nonvisual alternatives for meaningful controls.
- Performance: lazy-load noncritical artwork; compress images; optimize/subset fonts; reserve media space; defer expensive rendering; check console and network failures; performance traces under representative conditions. Aim for good Core Web Vitals (LCP at or below 2.5s, CLS at or below 0.1, INP at or below 200ms in representative field data when available); local audits are approximations, not a claim about real users. Establish measured bundle and rendering budgets, not arbitrary promises.
- Publishing: validate note frontmatter, draft filtering, slug uniqueness, rendered Markdown, metadata and absence of raw untrusted HTML. Confirm real content and license status before release.
- Git: inspect diff and status, preserve existing work, no unwanted files, no unauthorized commit/push/deploy.
11. Codex launch instruction
After placing this plan at docs/BUILD-PLAN.md, paste the following into Codex:
Read AGENTS.md and docs/BUILD-PLAN.md completely. Inspect the actual repository and verify installed skills and toolchain. The prior designs are superseded by this plan. Apply the relevant frontend-design and ui-ux-pro-max skills during planning, and vercel-react-best-practices for implementation decisions. Begin Phase 0 only. Report the current repository state, chosen stack, constraints, and any discrepancies before making application code changes. Preserve existing files, and do not commit, push, deploy, install unnecessary dependencies, or fabricate personal details. Update docs/PROGRESS.md with the result and propose the precise Phase 1 task. Stop at the phase gate for owner review.

After reviewing Phase 0, use a scoped instruction at each gate:
Read AGENTS.md, docs/BUILD-PLAN.md and docs/PROGRESS.md, plus the relevant design/motion/content documents. Implement only the next approved phase. Use the prescribed skills. Verify the deliverable in the browser and run the applicable repository checks. Update progress with evidence, decisions and remaining gaps. Show the working result and stop at the phase gate.

12. Open decisions
- Confirm the proposed Next.js static-first stack versus retaining the earlier Vite proposal if implementation already exists.
- Confirm the first hero artwork concept after seeing the live interactive prototype; refine the design system from actual UI rather than endless static images.
- Supply Shelf Sync and AI Companion descriptions, links and statuses, and select specific ML experiments when available.
- Add real notes and project case studies as the owner creates them. Choose a hosting provider/domain only near release.
