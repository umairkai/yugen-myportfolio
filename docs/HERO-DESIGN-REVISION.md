# Eaves at Dawn · Second design study

**Status:** Three new directions for review. The [first round](HERO-DESIGN.md) is archived at Umair’s request. The public identity is **Umair Shaikh**.

The original hero placed a white sans-serif headline, corner navigation, and a filled button over a blue mountain scene. The crescent could disappear without changing the landscape. In this round, celestial light determines the colors of the ground and buildings. The artwork supplies a strong baseline or margin for every interface element. The name belongs to the composition from the first sketch.

## A second look at the references

| Reference and time | Observation from the stills | Design decision |
| --- | --- | --- |
| KAMUI **00:00.20** | Peach sunlight breaks sharply across far mountain facets while blue and violet hold the middle distance. Near roofs, rocks, and the bridge have much clearer edges than the distant forest. Warm lanterns repeat the warm sky at a smaller scale. | Paint the cosmic source, reflected color, and silhouettes together. Make the world’s scale legible through a progression from timber details to distant ridges to celestial bodies. |
| KAMUI **00:01.20–00:02.25** | A dark rock edge fills the outgoing frame and becomes the value of the interior’s background. The lantern-lit room carries a warm accent through the cut. The pinned links occasionally land against bright details. | Extend a material or lighting value through each seam into work. Give the nav a predictable tonal surface and reserve a separate lane for reading. |
| Segesta **00:00.00–00:01.35** | Street façades and paired lamp cones establish scale around a bright river. The river becomes a vertical waterfall through the next view. A distant shape briefly becomes the closest element. | Give each hero a physical feature that can change apparent depth as the page moves. Keep one visual path open so visitors can read the image at a glance. |
| Segesta **00:04.40, 00:09.50** | Cool falling water and warm interior lighting recur in different rooms. The last dark ceiling frames an opening onto a sunlit coast. A single large shape announces a new place before its detail resolves. | Use one clear occluder at each work boundary. Repeat a single pigment or structural line instead of asking every section to introduce a new effect. |

Source clips. [KAMUI](../references/VIDEO-2026-12-20-11-45-05.mp4) · [Segesta](../references/VIDEO-2026-12-20-11-46-17.mp4)

## 1. Ring Shadow

![Ring Shadow desktop mockup with an immense ringed planet and portfolio typography aligned with a Japanese timber observation deck](hero-concepts/eaves-at-dawn-revisions/ring-shadow.jpg)

The viewer stands beneath a long, cantilevered *engawa* and looks across a basalt basin. A ringed gas giant is large enough for its banding and the shadow from its own rings to read. Tiny Japanese timber galleries descend into the valley and establish the near scale. Crisp brushwork in exposed post-and-beam joints gives way to lavender haze and broad strokes at the distances. The light is cold cyan where it strikes the basin and warm pearl at the sharp edge of the rings.

| Role | Color | Role | Color |
| --- | --- | --- | --- |
| Cedar shadow | `#171A32` | Indigo basalt | `#332642` |
| Ridge haze | `#7D88B9` | Ring light | `#AFE2E8` |
| Inscription ivory | `#F7E0B5` | Warm reflected light | `#D47968` |

**Layout and type.** The near eave carries About and Contact. The lower rail carries the single-line name and View work. In the desktop composition, the inscription sits about 5% in from the left, using **Montagu Slab** at 90–124 px, weight 560, display optical sizing, and approximately −0.025 em tracking. Make the lower rail wide enough for the name to feel cut into the architecture. Use **Atkinson Hyperlegible Next** at 16/24 px, weight 500, for the links. View work shares the beam’s horizontal line and has a short brass underlining independent of position or hover. Ivory on the proposed cedar tone measures **13.24:1** in a flat sample.

```text
UPPER EAVE       About   Contact
                 ┌──── open sky and ring arc ───────────┐
                 │ tiny galleries              basin   │
FOREGROUND RAIL  Umair Shaikh           View work
```

**Spatial and motion study.** Paint the planet as a still background, the valley and galleries as one depth plane, and a fog strip over the galleries. Give the deep visible rafters their own plane. Keep the type and its timber backing together in normal flow. On native downward scroll, the scene reveals the basin past the projecting rafters, with at most 36 px of art displacement on desktop and 10 px in the fog. In the last third of the hero’s exit, the timber color flows into the Selected work surface and the bronze edge becomes an aligned rule beside the heading. The orbit’s scale is legible in the first frame. A one-time, slow light variation on the fog can run for up to 3 s.

**Small screens.** On a narrow crop, preserve one exposed joint in the near eave, one small gallery, and the curve of the ring high in the middle. Carry the two-line 52–68 px name and the action in a deeper near beam at the bottom of that crop. At tablet widths, use two lines only when the lower rail cannot accommodate the action beside the name. Give the large planet room above the title so that the artwork stays readable at mobile scale.

## 2. Totality

![Totality desktop mockup with a dark eclipse over a pale caldera and tall right-aligned portfolio typography](hero-concepts/eaves-at-dawn-revisions/totality.jpg)

An eclipsed sun hangs over a pale salt caldera. Japanese covered stairs stagger diagonally down its walls and disappear into the basin. The viewpoint sits out on the rim, close enough to read the roof joinery and far enough to see an enormous drop. The eclipse makes the sky chalky and the shadows plum, with a trace of persimmon under the eaves. Draw the dark disc as a broad matte shape with a ragged pearl corona. Use stark contours, dry mineral brushwork, and quiet, luminous distance.

| Role | Color | Role | Color |
| --- | --- | --- | --- |
| Eclipse ink | `#2B1521` | Pale salt | `#F4E7D4` |
| Warm haze | `#DBB0A5` | Midground mauve | `#AD899E` |
| Mineral red | `#B34D37` | Corona pearl | `#FFF4E3` |

**Layout and type.** Reserve the pale sky to the right of the disc. Set the name 105–160 px in **Big Shoulders**, weight 750, 0.81 line height, with both lines flush to a right inset of at least 4% of the viewport. Their different lengths put tension into the open light. Align About, Contact, and View work to the same inset. The action underline picks up the nearly horizontal edge of a salt terrace. Give navigation and action 16/24 px and 18/26 px respectively in Atkinson Hyperlegible Next. Dark ink on Pale salt measures **13.98:1** in a flat sample. Keep solar shadow away from the copy zone throughout the motion.

```text
                    pale air          About │
        SOLAR DISC                  Contact │
   eave                                 Umair│
  ┌─────╲ roofed staircase             Shaikh│
  └───────╲ cliff edge         _____View work│
```

**Spatial and motion study.** Paint the sky and eclipse as one background, then a haze plate, distant roofs and a close cantilever silhouette. On scroll, one leading edge travels 28 px up and to the left on desktop, like a descent past a landing, with the pale exposure beyond held stable. The last roof shadow leaves an open light plane under which the first work title comes into view. One optional 480 ms ease-out of the corona highlights is enough for the entrance. Let the eclipse hold still.

**Small screens.** Use a tall repaint with the eclipse in the upper left and the two-line 62–80 px name lower right. Keep a sliver of descending timber toward the bottom to preserve the sense of immense scale. Move the two secondary links to a single row at narrow widths and align the action to the name. Stack the scene and reading space at oversized text settings.

## 3. Polar Current

![Polar Current desktop mockup with an aurora over an ice ravine, the portfolio name following the bridge and navigation along its edge](hero-concepts/eaves-at-dawn-revisions/polar-current.jpg)

A high oblique view takes in an extraterrestrial ice fault. A long Japanese covered causeway crosses it almost horizontally while folded aurora curtains and slabs of broken ice run diagonally through the picture. Haze pushes the far ice away. The fronts of the nearest slabs are hard indigo, with warm copper and jade accents where the aurora catches the wood. Use broad opaque pigment fields and small amounts of dry brush grain. The near deck’s straight line holds the eye against the irregular landscape.

| Role | Color | Role | Color |
| --- | --- | --- | --- |
| Timber ink | `#0F2130` | Peacock ice | `#102C42` |
| Pressure blue | `#5263A8` | Aurora frost | `#B8ECE0` |
| Copper highlight | `#F0AE83` | Pearl text | `#EDF4DF` |

**Layout and type.** Use a level **Fahkwang** wordmark at 92–132 px, weight 600, with about −0.035 em tracking. Its wide forms play the role of a crosspiece against the diagonal terrain. Set it on the longest timber beam and center it optically against the heavier foreground at left. Use **Instrument Sans** at 16/24 px for secondary links and 18/26 px for View work. Put About and Contact to the left on the near plank edge and the action on the right. Keep the lower control line in the opening view and in normal document flow. Pearl text on Timber ink gives **14.53:1** in a flat sample. The copper link shade gives **8.66:1**.

```text
         ╲ AURORA               far ice
          ╲        deep diagonal ravine
BEAM ───────────── Umair Shaikh ─────────────
NEAR PLANK About   Contact         View work
```

**Spatial and motion study.** Use a far curtain and sky, two ice value planes, and one sharply cut near causeway. A 3.2 s drift over no more than 8 px can move one aurora fold along its own curve and then settle. On scroll, let the foreground ice drift diagonally up by about 28 px and the far ice by about 8 px. Keep the bridge, near plank, and type together in normal flow. As the ice diagonal passes out of the frame, the near plank gives way to the work heading on the same dark value.

**Small screens.** Commission a narrow panel with steeper ice and a shortened span. At tablet widths keep the same lower navigation line while it fits cleanly. Use a centered 52–72 px title on mobile, wrap by word at 320 px, and move the two secondary links into the top safe area where the action and deck need room. Keep the visual link between type and beam through matched vertical spacing and color.

## Motion and interface constraints

- Use one semantic name heading, one direct View work action, and visible About and Contact links. Introductory copy and social destinations depend on owner-supplied content. Give touch controls 44 × 44 px hit areas with 8 px between adjacent targets. Preserve visible focus with an offset outline, with normal keyboard navigation and direct activation.
- Keep the controls and title readable from first paint. Build the architectural reading plane into the still and check 4.5:1 for small text against the actual brightest or darkest underlying frame, as applicable. The ratios above describe the color pairs. Test again at 320 px and 200% zoom, with the visual reading order and focus order aligned.
- Give pointer hover one color or underline transition around 140 ms. On pointer press, let the action briefly give to 0.97 over 120 ms, with `cubic-bezier(0.23, 1, 0.32, 1)` for responsive release. Keyboard focus and activation are immediate. Use `cubic-bezier(0.77, 0, 0.175, 1)` for a finite environmental drift. These cues convey feedback or spatial continuity. The title and navigation have no choreographed entrance.
- Keep scroll native and reversible. Visual motion can stop immediately when the hero leaves view or the visitor activates a link. Use a static still and the same painted seam under reduced motion. Leave enough room for the work heading to scroll into view with keyboard focus visible.
- Paint the complete original static site art first, then split out one or two moving layers if the transition benefits. Supply responsive widescreen and portrait artwork. Favor a light first poster, a few bounded transform and opacity cues, and deferred motion plates.

## Comparison

| Direction | Strongest quality | Risk to resolve in a next design pass |
| --- | --- | --- |
| Ring Shadow | The planetary scale comes through immediately. The typography gains weight from the slab serif and depth from the near timber plane. | A huge orb and a black frame can recall a game splash screen. Keep the foreground’s hardware details small and the work link clear. On mobile, reserve enough sky to preserve the ring’s scale. |
| Totality | The strongest departure. A bright eclipse scene is distinctive and has room for an ambitious typography column. | The far-right control positions need enough inset for touch and larger type. Separate the eclipse and name with more pale space if their silhouettes compete. |
| Polar Current | The most graphic conversation between the name and the environment. The long beam steadies the off-axis ice and aurora. | The low navigation can be missed on short screens. Keep the action within the opening view and reduce visual noise directly around the name. |

**Lead for critique: Totality.** Its illuminated mineral atmosphere, oblique view into the caldera, and tall right-aligned type make the biggest break from the first round. Ring Shadow is the strongest choice if the cosmic body should dominate on sight. Polar Current is the strongest if the bridge and the wordmark should read as one shape.

The asymmetry and contrast checks draw on the `ui-ux-pro-max` design-system and focus searches. The palette and type experiments use the `frontend-design` critique pass to replace the old title-and-button treatment. The `emil-design-eng` motion pass restricts the scene to one purposeful ambient cue and one scroll handoff with prompt action feedback.

<details>
<summary>Built-in image generation direction</summary>

- **Ring Shadow.** Frame an enormous ringed planet and lavender basalt basin with a blackened cedar *engawa*. Set a wide ivory slab-serif name and underlined action on the lower rail, with two links beneath the upper eave.
- **Totality.** Set a massive, dark eclipsed sun over a luminous salt caldera. Draw a diagonal series of Japanese covered stairways into the basin. Align tall condensed wine-dark letters and navigation to the pale right edge.
- **Polar Current.** Draw a graphic aurora over diagonally fractured turquoise ice. Let a level Japanese causeway run across it. Center a wide geometric wordmark on its beam and arrange three plain text links along the near deck.

Desktop studies use generated type approximations and color. The named faces and layout specifications are proposals for review. Public-facing text in the studies is limited to the name and three link labels.

</details>
