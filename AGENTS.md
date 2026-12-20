# yugen — portfolio development guide

This repository is for the owner's personal portfolio. `yugen` is the internal project name. Use the owner-approved name and identity in public-facing content, including page titles, metadata, and social previews.

## 1. Plan the design

- Establish the audience, purpose, and available content from the owner's brief. List missing content and assets before they affect the design.
- Before writing application code, propose a visual direction and page layouts. Cover the content hierarchy, navigation, key sections, mobile and desktop compositions, art direction, typography, color, and the role of motion. Use sketches, wireframes, or references when they make a choice easier to review.
- Use `frontend-design` for art direction, composition, and typography. Use `ui-ux-pro-max` for information architecture, responsive layouts, accessibility, and interaction patterns. Use `emil-design-eng` when planning motion and interactions that shape the experience.
- Use `find-skills` when the available skills leave a specific gap. Read the instructions for each relevant skill before applying it.

## 2. Get the owner's approval

- Present the proposed direction and layouts to the owner and obtain explicit approval before implementing them. Summarize the recommendation, show what visitors would see or experience, and explain the trade-offs that matter to the decision.
- Return for approval before implementing any new or substantially revised direction, including changes to the public identity, page structure or navigation, typography or art direction, or signature motion. Use judgment on routine refinements within the approved direction.

## 3. Build and refine the approved design

- Prioritize original artwork made for the portfolio. Use typography to establish a clear hierarchy through scale, spacing, and rhythm. Create spatial depth through composition, layering, and scale while preserving legibility and reading order.
- Use cinematic motion selectively to direct attention or convey transitions. Refine timing, easing, focus, hover, and press states with `emil-design-eng`. Respect `prefers-reduced-motion` and provide a quieter experience with the same content and functionality.
- Keep the site responsive across narrow, intermediate, and wide viewports. Use semantic HTML, clear focus states, keyboard and touch support, sufficient contrast, and meaningful alternative text where appropriate.
- Protect load speed, layout stability, and interaction responsiveness. Size and compress artwork, reserve space for media, defer nonessential assets, and keep fonts, animation, and client-side JavaScript proportionate to their role. Apply `vercel-react-best-practices` during implementation and review if using React or Next.js.
- Use only owner-supplied or explicitly confirmed personal facts. Never invent biography, roles, clients, projects, awards, testimonials, or results. Flag missing information and keep clearly labeled placeholders in drafts only.

## 4. Review and verify in a browser

- Use `web-design-guidelines` to audit the implementation. Use `webapp-testing` to run the site and verify the rendered experience at mobile, tablet, and desktop widths.
- Compare the rendered pages with the approved layouts. Exercise navigation and key interactions, check keyboard focus and reduced-motion behavior, and inspect for overflow, broken assets, console errors, slow loads, and unexpected layout shifts.
- Fix issues found during the review and rerun the affected checks. Report the browsers or viewports tested, the checks completed, and any remaining gaps.

## 5. Record decisions

- Document important design and architectural decisions in the repository as they are made. Record the decision, its rationale, meaningful trade-offs, and owner approval when applicable. Include decisions such as the visual direction, content structure, rendering approach, and asset or motion strategy when they materially affect the site.
