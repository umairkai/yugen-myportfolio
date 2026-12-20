# Umair Shaikh · Hero design proposals

**Original recommendation:** Eaves at Dawn. A Japanese timber veranda frames a blue-hour valley while Umair’s name and the path to his work occupy a quiet part of the same painting. The veranda gives the transition into work a physical edge to pass under. The entire composition still makes sense as a single still.

**Status:** Archived first round. Umair declined all three concepts and requested a new Eaves at Dawn exploration. [Revised proposals](HERO-DESIGN-REVISION.md)

## Reference analysis

I extracted and visually inspected 42 timestamped stills across the two clips with FFmpeg, with finer samples around the first scroll handoff and the return to each hero. Times describe the recordings. The clips show movement and sequencing, while the exact easing, trigger logic, and behavior on other devices remain unverified.

### KAMUI

20 stills from a 13.81-second recording at 720 × 540. [Source video](../references/VIDEO-2026-12-20-11-45-05.mp4)

| Recording time | What the frame sequence shows | What to carry forward |
| --- | --- | --- |
| **00:00.00–00:00.60** | A pavilion and stairs anchor the left, a bridge and two birds pull the eye through the lower middle, and the wordmark and pale CTA hold the right. Distant peach-lit peaks and lavender treetops sit behind harder blue-green architecture and near-black rocks. Large soft petals cross in front of smaller crisp ones. Lanterns echo the warm sky in the cool shadows. | Reserve a low-detail area for the name and action before painting. Use sharpness, overlap, warm reflected light, and a few large value masses to establish depth. Treat the bright petal field as evidence of depth, then test whether fog or reflected light can achieve it with fewer moving elements. |
| **00:00.95–00:02.25** | As the page moves down, the outdoor title softens, the foreground rock silhouette rises through the frame, and its dark mass carries into a lantern-lit interior. The exterior recedes while the next heading becomes readable on the left. | Design the first and last frame as one continuous palette. Give the transition a painted edge and let the next heading enter through native scroll. Keep the primary action legible while it remains onscreen. |
| **00:02.25–00:04.50** | The interior uses a compact left reading column and a brighter illustration on the right. Candlelight ties the table, cards, and wall together. The top navigation keeps its position while small links cross bright, busy imagery. The floor then ends at a straight purple section boundary. | Keep header link contrast consistent across frames and increase the size and clarity of supporting text. Reuse a value or edge between sections when continuity serves the story. Let the work section establish its own reading rhythm early. |
| **00:05.45–00:07.50** | The larger center card becomes the focus through its scale and edge-on flip. Side cards and aligned previous/next controls keep the rest of the composition stable. | Put motion on the element whose state is changing. For the portfolio, maintain stable work navigation and use straightforward links with visible labels and generous targets. |
| **00:09.00–00:13.50** | A violet scene reprises warm points of light and an opaque foreground. During the return through the interior to the hero, the exterior is recognizably the same place before the title and CTA fully recover. The small top links stay fixed through many changes in imagery. | Make the hero recognizable in an intermediate crop and keep its copy visible while the environment moves. Use static, predictable navigation even when a visitor scrolls back quickly. |

### Segesta

22 stills from a 14.10-second, 480 × 480 recording. The page is shown in an inset frame, so the blurred surround and frame size are part of how the recording presents the design. [Source video](../references/VIDEO-2026-12-20-11-46-17.mp4)

| Recording time | What the frame sequence shows | What to carry forward |
| --- | --- | --- |
| **00:00.00–00:00.65** | The bright river draws the eye into a symmetrical street canyon. Deep violet vertical facades bracket pale mountains, and repeating lamp cones and shrinking windows indicate distance. The centered, widely spaced wordmark sits high against a complex sky. Small navigation runs along the top around a centered mark. | A single perspective axis can organize type and architecture. Give the name an uninterrupted reading zone and the top links enough space and contrast. Snowline tests the axis through roofs and snow. |
| **00:01.00–00:02.00** | The formerly distant line of water becomes a waterfall over the foreground lip. At 00:01.35 it occupies the center while the next heading becomes visible on the left. At 00:02.00 the waterfall remains between readable copy and warm-lit interior floors on the right. | Reuse one element on both sides of a section boundary. A painted timber sill can preserve the continuity at far lower visual intensity. Hold a separate lane for the content while it enters. |
| **00:04.00–00:08.00** | A dark floor marks a level change. Water reappears at the left behind a large wheel while copy switches to the right. Deeper down, water is on the right, paired with amber drips and still life on the left. Repeated cool vertical strokes and warm edge lights connect otherwise different rooms. | Repeat light direction and a small set of values through a seam. Keep the work listings aligned to a predictable reading grid. In the recording, repeated switches make the reader search for the next copy block. |
| **00:09.00–00:10.65** | A dark curved opening frames a bright coastal vista as the page reaches it. Close rocks, mid-distance headlands, and a soft horizon separate cleanly. The warm sun and its water reflection echo the first hero’s contrasting light. | One architectural opening can make a landscape feel like a destination. Keep the landscape visibly connected to the next useful action. Large painted silhouettes do enough work on their own. |
| **00:12.00–00:14.00** | The same waterfall restores the connection to the upper street during reverse scroll. At 00:12.40 the title reappears while the waterfall still occupies the bottom of the frame. | Check the seam in both directions. Reading order, navigation and focus should stay stable at every scroll position. |

KAMUI uses **occlusion** as the outdoor-to-indoor handoff. Segesta uses **one recurring element** to connect several levels of a place. Eaves at Dawn combines those principles in a single painted sill and a restrained edge light. The reference lighting, architecture, typography, and motion are observations for the original composition. The portfolio’s normal reading flow and visible work action set its pacing.

## Shared decisions for all three studies

- **Content and navigation.** Use one H1, “Umair Shaikh,” and a short introduction only once Umair supplies or approves it. The prototypes reserve its location. “View work” leads to the proposed **Selected work** heading. “Work,” “About,” and “Contact” are proposed visible routes or section links, each contingent on approved content. Show only verified social destinations. Visitors should be able to reach the work immediately from the header or hero CTA.
- **Spatial hierarchy.** Art can bleed to the edges. Text uses a deliberate reading zone and stays stable relative to the layout. One focal point carries each environment. Use the first approved project as the next section’s visual focal point, with an editorial presentation that can adapt to the work.
- **Layout and access.** Prototype at 390, 820, and 1440 CSS px. Recheck at 320 px, short landscape heights, and 200% zoom. Use natural wrapping and preserve pinch zoom. Paper or painted text zones must support at least 4.5:1 for copy and controls against the weakest frame, and 3:1 for focus indicators against adjacent colors. Use 44 × 44 px touch targets with at least 8 px between adjacent targets, a visible keyboard focus treatment, and a skip link. Use a meaningful text alternative for art that carries information and an empty alternative for decorative layers.
- **Interaction.** Use native document scroll and anchor navigation. Decorative motion can be interrupted by a scroll, tap, or focus change. Keyboard focus and activation are immediate. Fine-pointer hover gets a 140 ms color or underline transition. Pointer or touch press uses subtle scale to 0.97 over 120 ms with `cubic-bezier(0.23, 1, 0.32, 1)` and restores on release. There are no pointer-only actions. Suppress position and scale changes in reduced-motion mode. Keep a color response and at most a brief opacity transition where it clarifies a state.
- **Motion grammar.** The same ease-out governs short arrivals and pointer feedback. Use `cubic-bezier(0.77, 0, 0.175, 1)` for a self-contained movement with a clear start and end. Drive scroll shots by progress through the hero’s natural exit, so 0% is the start of leaving and 100% is the entry into work. The camera’s offsets are capped art transforms. Scroll links and keyboard activation move directly to readable content. Launch with at most one finite ambient cue per hero, and run it only while visible, so the page can settle.
- **Art and page weight.** Produce original painted masters after a direction is approved. Paint a complete static composition first, then split only the planes that move. Prioritize a responsive flat hero poster and a single critical display font file. Assess AVIF/WebP by visible brush texture and file weight, reserve dimensions up front, and defer motion planes and below-fold media. Provisional targets are ≤300 KB mobile poster, ≤550 KB desktop poster, and ≤250 KB additional motion art on the first desktop view. Test paint and decoded-memory cost on a midrange phone. Deliver the static frame if enhancement threatens readability or smooth scroll.

The mockups below are generated visual studies. The type samples and button colors are approximate. Use the wireframes and tables for dimensions, type specifications, and approved copy rules. Final art is intended to be painted and authored as independent layers. Palette values are proposals.

## A. Eaves at Dawn

![Eaves at Dawn concept study with Umair’s name in the dark left side and a wet Japanese veranda opening onto a blue valley at right](hero-concepts/eaves-at-dawn.jpg)

**Art direction.** At blue hour, look out from a rain-darkened Japanese *engawa*, a timber veranda at the edge of a building. The eave enters from the top right. Wet planks converge toward a valley gap, and a waning crescent sits above the first gold on the far ridge. A faint highlight along the walkway connects the sky to the architecture. Use opaque gouache for carpentry and pine silhouettes, soft watercolor for the ridges and fog, and a dry brush for wet grain. One narrow source of dawn light sets the entire palette.

| Color | HEX | Role |
| --- | --- | --- |
| Cedar ink | `#142331` | Near timber, CTA text, next-section surface |
| Rain sky | `#1F324D` | Stable dark value under the copy |
| Slate rain | `#5D788D` | Midground ridge and roof undertones |
| Pearl fog | `#C3D2D7` | Distance and painted highlights |
| Dawn gold | `#F0CF9F` | Light, CTA fill, dark-surface focus ring |
| Chalk | `#F3F5EF` | Primary text |

Chalk on Rain sky is **11.79:1** in flat samples. Cedar ink on Dawn gold is **10.75:1**. Keep the actual left paint zone at or darker than the approved backing value under small text.

### Layout, type and responsive behavior

```text
Desktop · 12 columns                        Mobile · own tall composition
┌───────────────────────────────────────┐  ┌─────────────────────────┐
│                      Work About Contact│  │    Work  About  Contact │
│  quiet painted sky ①       ╲ eave ④  │  │ ① cool sky              │
│  Umair                                │  │ Umair                   │
│  Shaikh ②                  crescent ③│  │ Shaikh ②                │
│  [approved intro]        far ridges   │  │ [approved intro]        │
│  [View work]             mist      ╲  │  │ [View work]             │
│  [verified social links]        deck ④│  │    ③ ridge + crescent   │
│                           sill at edge│  │                  deck ④ │
└───────────────────────────────────────┘  └─────────────────────────┘
   Sill value carries into Selected work       Selected work
```

1. Desktop uses a 12-column grid with 64 px outer gutters at 1440 px and 24 px column gaps. Name, introduction, and action align to columns 1–5, slightly above the optical middle. Header links align right and sit on dark paint. Keep the upper-left sky and writing zone low-detail.
2. **Bricolage Grotesque** for display and body. Set the two-line name at 88–124 px, 650 weight, 0.88 line height, and about −0.045 em tracking. Use its full letter width. Introduction is 18/28 px at 400, up to 36 characters per line. Navigation and action use 15/22 px at 550. Space the introduction 24 px below the name and the action 24 px after it. If confirmed, place labeled social links below the CTA with 14 px text and a small optional platform icon. Use a plain solid CTA with a modest 4 px corner.
3. At tablet widths use an 8-column grid and 32 px margins. Name scales to 76–94 px and retains the left reading zone. Reframe the crescent and the illuminated ridge toward the middle-right so both survive the narrower viewport.
4. On mobile use a 20 px gutter and a 54–74 px display with a 16/24 px introduction. Paint an independent narrow crop with the ridge gap close to the right of center below the action. Retain both a short right eave and a connection to the deck in the lower quarter. Keep the links in the top row while they fit, then wrap at enlarged text sizes. Place social links at the work threshold or in Contact when vertical space is tight. The same tap or scroll reaches work on touch. The layout can extend past the fold on short screens.

### Illustration, framing and motion storyboard

**Back to front:** fixed sky and crescent → overlapping ridges with softened distance → thin pale valley fog → near timber eave, deck and foliage silhouette → interface. Frame at standing eye level. Draw the full ridge beneath the eave and the whole deck under its sill mask. Keep the crescent and valley gap in view across the camera range. Supply one wide and one narrow painted master with registered cutouts for fog and near timber. Start with camera overscan of 10% on moving edges and verify every crop. On desktop the 2.5D movement is approximately 0 / 16 / 48 px across distant, middle, and near planes. Touch uses the same perspective with a 24 px near-plane cap. The foreground can occlude the hills. Reserve the text column and action hit areas throughout.

| Beat | Picture and timing | Purpose |
| --- | --- | --- |
| First paint → 420 ms | Title, links, CTA, and static painting appear together. The adjacent fog plate makes one shallow 6 px settle at ease-out. | Let the valley fill in around an already readable frame. |
| Rest, up to 4 s | One thin mist bank drifts 8 px along the valley and settles with ease-in-out. Keep crescent and building still. | Give scale to the valley without competing for attention. |
| Fine-pointer hover | The cursor stays native. Test a damped ±3 px horizontal trim on the near eave only while the pointer is over art, settling in roughly 350 ms. Stop trim as soon as scroll begins. Apply shared hover feedback to links and CTA. | A small change in near-plane overlap clarifies perspective. Remove this effect if imperceptible or distracting. |
| Scroll 0–65% | Ease from 0 to a 48 px diagonal near-plane move, up and out toward the right, with fog and ridge moving at smaller rates. Keep the left copy in normal flow. | Suggest leaning past the veranda toward the valley. |
| Scroll 65–100% | The dark painted sill rises into the cedar value of Selected work. Keep a thin warm edge at the right until the sill leaves, and let the first project title enter with ordinary page scroll. | Carry a physical edge and its light into the next reading surface. |
| Reduced motion | Fixed poster, rendered sill seam, no drift or pointer trim. Native access to Selected work. | Retain the crossing from picture to work through composition and color. |

## B. The Tidal Observatory

![The Tidal Observatory concept study with an eclipse reflection in a framed painting on the left and Umair’s serif name on the right](hero-concepts/tidal-observatory.jpg)

**Art direction.** From a high oblique position, look onto a rocky tidal shelf and a weathered Japanese timber landing. The sun itself sits outside the composition. Its eclipse appears as a broken gold ring on cold water. Brush in slab edges with dark ink, lift softer current lines from translucent pigment, and favor mineral colors over high-contrast effects. The picture occupies a deliberate rectangular frame with a deep gutter separating it from the type. The open paper becomes the quiet part of the composition.

| Color | HEX | Role |
| --- | --- | --- |
| Mineral paper | `#E8EDE8` | Reading surface and CTA text |
| Green ink | `#122B29` | Primary text, CTA fill and light-surface focus ring |
| Cold tide | `#437973` | Midwater and soft wash |
| Tidal slate | `#385354` | Rocks and deepest water |
| Oxidized brass | `#A46347` | Timber joints and warm pigment accents |
| Ring light | `#F4E2BD` | Broken eclipse highlight |

Green ink and Mineral paper produce **12.62:1** in either direction. Keep the paper steady in the text column. Use brass within the art, where it can stay subtle.

### Layout, type and responsive behavior

```text
Desktop · split field                       Mobile · reading order first
┌───────────────────────────────────────┐  ┌─────────────────────────┐
│                      Work About Contact│  │  Work  About  Contact   │
│                                       │  │ Umair Shaikh ②          │
│ ┌─────────────────────┐   Umair       │  │ [approved intro]        │
│ │ landing ①           │   Shaikh ②    │  │ [View work]             │
│ │   rock       (  ) ③ │   [intro]     │  │ ┌─────────────────────┐ │
│ │       tide channels │   [View work] │  │ │ landing   (  ) ③    │ │
│ └─────────────────────┘   [social] ④  │  │ └─────────────────────┘ │
│ ───── work image aligns here ──────── │  │ Selected work           │
└───────────────────────────────────────┘  └─────────────────────────┘
```

1. At 1440 px use a 12-column grid, 48 px outer gutters, and 20 px track gaps. Use columns 1–7 for the inset painting, column 8 as the open gutter, and columns 9–12 for reading. Align the header links with the right text field’s outer edge. Frame the image at roughly 3:2 and align the intro column to its optical middle.
2. **Gloock** for the two-line display, 74–106 px, weight 400, 0.91 line height, −0.025 em tracking. Keep it only at display sizes where the hairlines hold up. Use **Instrument Sans** at 18/28 px and 400 for body, and 15/22 px and 550 for navigation and CTA. The name is left-aligned. Leave 24–32 px before the body to give the serif shape room. Use a square-cornered dark CTA with an independent visible focus outline.
3. On tablet keep the split field on wide landscape screens. At narrower tablet widths, use a 2:1 plate beneath the reading group and reduce outer gutters to 32 px. In the 20 px mobile inset, place the 52–68 px name first in the reading flow. Let it wrap cleanly. Use a dedicated 4:3 field focused on the landing and light ring so both remain legible. Tap works through the visible controls and the art needs no gesture. All sizes keep the same visible navigation labels.
4. Place approved social destinations as small platform text links below the CTA on desktop. On mobile place them in Contact. A platform icon is optional beside the label. Use the same ink color so the controls participate in the print-like hierarchy.

### Illustration, framing and motion storyboard

**Back to front:** distant water plate → submerged rock edge and tide channels → isolated elliptical light on water → near landing and posts. Control depth with crisp timber edges and lost edges under the water. Ship a wide editorial plate, a mobile plate, and one small animated light matte with paint beneath it. A straight mask edge makes the crop feel like a print. Keep the eclipse in the right-center of the plate. Camera framing is oblique and downward, with foreground-relative drift capped at 12 px. Treat timber and rocks as one rigid painting.

| Beat | Picture and timing | Purpose |
| --- | --- | --- |
| First paint → 320 ms | Paper, name, CTA and still appear together. Ease the reflection’s opacity from 0.65 to 1. | Give the eye one point to discover after reading the name. |
| Rest, up to 3.2 s | Move a narrow reflected streak 5 px along its painted water direction and let it settle. | Suggest water under the fixed geometry. |
| Fine-pointer hover | Keep the painting still. Give links a short underline or ink-value change. | Preserve the editorial reading surface. |
| Scroll 0–70% | Keep the plate’s exterior edge fixed in normal flow. Inside, the water and reflection travel up at most 12 px behind the mask. | Add movement within the picture while keeping its geometry stable. |
| Scroll 70–100% | The plate exits. The first work image begins along its left edge, sharing the paper background and gutter. | Use registration of the two images as a clean editorial cut. |
| Reduced motion | Still plate and direct anchor jump. | The alignment carries the transition independently. |

## C. Snowline

![Snowline concept study with a centered name on pale sky and a snowy Japanese timber courtyard below](hero-concepts/snowline.jpg)

**Art direction.** Look down a snow-filled alpine courtyard lined by Japanese timber roofs. The scene is arranged on a vertical axis with open luminous sky above and the convergence of the rooflines below. A thin green-violet aurora crosses the predawn sky near its outer edge, leaving the center calm. Use dry mineral pigment on the snow and washed edges in the sky. Dark spruce wood and the blank snow form simple shapes. The courtyard is the destination your eye descends toward.

| Color | HEX | Role |
| --- | --- | --- |
| Frost | `#E9F1EC` | Sky in reading zone, snow and CTA text |
| Celadon air | `#B9D5CC` | Upper sky and diffuse aurora |
| Glacial violet | `#ABAFCD` | Aurora fringes and distant ridges |
| Spruce ink | `#182C2A` | Display type, solid CTA and focus |
| Roof shadow | `#2B4140` | Timber rails, eaves and long shadows |
| Snowmelt | `#607F75` | Midground silhouettes and cool detail |

Spruce ink on Frost is **12.75:1**, and on Celadon air **9.39:1**. Keep brighter gradients behind the title and plan the vertical motion so the architecture never crosses the text.

### Layout, type and responsive behavior

```text
Desktop · centered axis                     Mobile · vertical diptych
┌───────────────────────────────────────┐  ┌─────────────────────────┐
│           Work  About  Contact         │  │   Work  About  Contact  │
│  ① sky           │       faint aurora │  │     ① pale sky         │
│           Umair Shaikh ②              │  │     Umair Shaikh ②     │
│            [approved intro]           │  │    [approved intro]     │
│              [View work]              │  │       [View work]       │
│                                       │  │                         │
│ roof edge ╲   courtyard ③    ╱ roof   │  │  roof ╲  ③   ╱ roof     │
│                  │                    │  │       snow seam ④      │
│ ④ snow seam ─────┴─────────────────── │  │     Selected work       │
└───────────────────────────────────────┘  └─────────────────────────┘
```

1. Center the three nav links across the upper sky. Desktop uses 64 px margins and a 12-column frame. Give the name up to 10 columns and constrain introduction and CTA to around 4 centered columns. Put type in the upper half and the roofline convergence in the bottom third, with a breathing interval between the CTA and artwork.
2. Use **Archivo Narrow** at 104–156 px, 700 weight, −0.02 em tracking and 0.90 line height for the single-line name. The condensed form can occupy the axis without consuming the rest of the sky. Pair it with **Instrument Sans** at 18/28 px for the short centered intro and 15/22 px at 550 for controls. Introduction width is about 36 characters. Give the CTA a firm rectangular silhouette with 4 px corners. Place verified platform text links in Contact so the middle reads as name, introduction, action, then image.
3. At tablet sizes use 32 px margins, keep the central axis, and bring the twin roof edges closer to it. On mobile, use 20 px gutters, 48–68 px display and 16/24 px intro, with an intentional two-line break when needed. Paint a taller scene with a tighter angle on the courtyard rather than clipping the roofs off a desktop crop. Keep a visible roof, a hint of aurora, and clear CTA reach. Touch uses native scrolling and taps. The name and action can move higher in short landscape without stretching the artwork.
4. Carry the snow value into Selected work. Align that heading on the same axis at the seam, then return project descriptions to a left-aligned reading column for sustained reading.

### Illustration, framing and motion storyboard

**Back to front:** frost sky and thin aurora → low-contrast mountain flanks → high-contrast eaves and snowy courtyard → near snow bank → interface. Foreground snow makes the seam. Use a centered elevated viewpoint and paint matching roof angles in the desktop and tall studies. Paint beyond the snow bank as a clean plate so the descent reveals real picture detail. Deliver separate eaves and snow foreground only if their motion visibly clarifies depth. Plan 6 / 22 / 40 px travel for mountains, courtyard and snow bank at full desktop size. Use smaller offsets or a fixed plate on touch if the seam reads clearly without movement.

| Beat | Picture and timing | Purpose |
| --- | --- | --- |
| First paint → 360 ms | Name, controls and full scene are visible. Ease one increase in aurora opacity from approximately 0.55 to 0.8. | Introduce atmosphere without changing the center of gravity. |
| Rest, up to 3.5 s | Let a single existing aurora wisp drift 6 px along its diagonal and stop. | Put a slow cue at the periphery and keep the reading axis still. |
| Fine-pointer hover | Use the shared link and CTA feedback. The camera stays on axis. | Preserve symmetry and focus. |
| Scroll 0–75% | Let the upward passage of the near snow bank exceed the movement of the courtyard. Limit the latter to 22 px. No camera rotation. | Give the feeling of descending as the near roof edges clear the picture. |
| Scroll 75–100% | With the near bank out of view, snow and portfolio background share the same value. | Make a continuous vertical passage into the first heading and project. |
| Reduced motion | Static axial painting, no aurora motion, same snow seam. | Preserve the narrative in a single crop. |

## Critical review and recommendation

| Criterion | A · Eaves at Dawn | B · The Tidal Observatory | C · Snowline |
| --- | --- | --- | --- |
| Originality | Eye-level engawa becomes the threshold into work. The treatment depends on precise carpentry and light. | An eclipse seen only in tidal reflection is a surprising image. The editorial split is familiar. | An axial alpine descent gives the art a distinct geometry. Symmetry can look ceremonial. |
| Visual sophistication | Best use of warm against cool and hard against soft. Requires disciplined values behind the name. | Precise framing and mineral colors make the subtlest study. The image can feel remote. | Generous sky and clean pigments give composure. The bright field can look sparse before the art is refined. |
| Typography | Compact stacked name holds the left while maintaining an open horizon. | The serif has the clearest relationship to the editorial layout. Fine strokes depend on adequate size and rendering. | Most emphatic typography. The name can overpower the courtyard on short displays. |
| Immersion | Strongest sense of standing within a place. | A view into an image plate, with deliberate distance. | Strong vertical passage and clear direction, with less enveloping foreground. |
| Motion potential | Near timber, fog and ridge each justify a different travel distance. Requires careful alignment. | A small glint and an inside-frame drift deliver subtle depth. The transition is primarily graphic. | The vertical descent reads on a phone and has a meaningful exit. A large travel range would feel theatrical. |
| Portfolio usability | Immediate CTA and work seam. Actual artwork must preserve text contrast. | Strongest readability and easiest navigation audit. The work heading can appear early. | Clear routes and action. The stacked rhythm can push work lower on smaller screens. |
| Mobile | A dedicated painting keeps both atmosphere and intent, with extra art effort. | Most robust reflow and simplest crop. Mobile views experience the art after the title. | The portrait composition suits mobile well. Validate headline wrapping and call-to-action reach. |
| Performance | Medium cost. The flat poster and two small motion planes are the limiting factors. | Best initial load and fewest moving image layers. Two font faces add a modest overhead. | Medium cost. Foreground alpha and overscan need measurement. A static mobile plate is viable. |
| Feasibility | Feasible with registered 2D plates and bounded transforms. Needs a convincing painted seam in two crops. | Lowest risk. One fixed crop and a small reflection matte cover most of the effect. | Feasible with simple vertical transforms. Demands careful coordination of the tall artwork and centered type. |
| Alignment with the brief | Strongest combined expression of Japanese architecture, celestial scale, atmosphere, and 2.5D space. | Strong on polish, natural illustration and professional clarity. A quieter reading of immersion. | Strong on celestial atmosphere, scale, and mobile immersion. Architectural detail has a smaller role in the hero. |

**Choose A.** It best joins the two jobs of the hero. The opening on the right makes the setting feel inhabited, and the motion of the sill gives Selected work a natural entrance. B is the strongest choice if an editorial reading experience is the priority. C has the boldest title and strongest portrait silhouette. A offers a stronger sense of physical depth than either while keeping the action within the opening frame. Its decisive design test is the two-crop still. The dark writing zone, crescent, and deck edge should remain clear at both 390 and 1440 px before motion is added.

### How the design pass changed

- I placed B’s eclipse entirely in the water so the tidal shelf can be seen from a steep angle. In C, I kept the center of the aurora open and dropped pointer motion to let the vertical descent guide the eye. For A, I developed a sill and its reflected light to connect sections, with fog supplying the close and distant cues that floating petals supply in KAMUI.
- The `ui-ux-pro-max` design-system search returned a conventional monochrome portfolio with blue accents, a sticky CTA, and feature cards. The proposals use its clear reading zones, contrast goals, mobile-first hierarchy, and reduced-motion guidance. Each palette comes from the depicted light and materials. A direct work link and editorial layout suit the content structure better.
- The `emil-design-eng` timing guidance governs interface feedback and interruptibility. Ambient cues are finite and secondary to the static first frame. Scroll-driven transforms give the primary cinematic beat its timing, so the visitor can reverse or skip it naturally. This reconciles longer cinematic motion with short UI response times.

## First-round approval scope

The first-round review covered the hero direction, layout, proposed typography, art treatment, and signature transition. The mockups used the built-in image generator for visual exploration. The archived studies are [Eaves at Dawn](hero-concepts/eaves-at-dawn.jpg), [The Tidal Observatory](hero-concepts/tidal-observatory.jpg), and [Snowline](hero-concepts/snowline.jpg).

<details>
<summary>Mockup direction prompts</summary>

All studies used a straight-on, borderless 16:9 desktop UI composition with the exact name “Umair Shaikh,” the links “Work,” “About,” and “Contact,” and the action “View work.” Reserve space for the approved introduction. Keep the scenery hand-painted in appearance and the interface spare.

- **Eaves at Dawn.** Paint an eye-level gouache and watercolor view from a Japanese engawa. Place a wet deck, right-hand eave and dawn crescent in the right field. Keep the left two-fifths in low-detail dark-blue shadow and set the stacked name in an expressive light grotesque. Remove any generated paragraph below the name and continue the mountain texture through that space.
- **The Tidal Observatory.** Use a mineral-paper editorial split. Frame a steeply angled ink-and-gouache tidal shelf on the left, with a small timber landing and a broken eclipse reflection in the water. Put a large dark green serif name and a square-cut action on the right.
- **Snowline.** Paint a snowy Japanese timber courtyard in mineral wash and dry brush. Align the courtyard to a centered vertical axis and add a pale mint-lavender aurora near the edges. Use a large, dark, condensed name against the open sky. Remove any generated paragraph below the name and continue the pale sky texture.

</details>
