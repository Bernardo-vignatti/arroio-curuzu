---
name: Poluição Invisível no Arroio do Curuzu
description: A one-page descent through a stream column, where the water's colour is the data and only plastic is blue.
colors:
  plastic: "#7d9bff"
  plastic-on-paper: "#2b3f9e"
  particle-dark-fiber: "#8a93b8"
  particle-ochre: "#c9a45c"
  river: "#8fc7b0"
  water-source: "#05110f"
  water-transition: "#0c1a14"
  water-urban: "#1e1a0c"
  bone: "#e9efe8"
  bone-dim: "#a6b8b0"
  line: "rgb(233 239 232 / 0.16)"
  root: "#efe6d2"
  root-necrotic: "#4a2e18"
  bulb: "#e6dcc6"
  bulb-line: "#b8ab8e"
  leaf: "#8fb36a"
  paper: "#ecebe2"
  ink: "#17201d"
  ink-dim: "#4b5751"
  eyepiece: "#0a0f0e"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(3.3rem, 1.6rem + 8.4vw, 6rem)"
    fontWeight: 760
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(2.2rem, 1.4rem + 4vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 1.2rem + 3.4vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  item-title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  counter:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 1.3rem + 5vw, 5rem)"
    fontWeight: 760
    lineHeight: 0.9
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  measure:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    fontFeature: "tnum"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 0.98rem + 0.3vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "lnum"
  lead:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.18em"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  focus: "4px"
  photo: "6px"
  pill: "999px"
  eyepiece: "50%"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4.5rem)"
  section: "clamp(6rem, 16vh, 11rem)"
  rule-row: "1.6rem"
components:
  button-dive:
    backgroundColor: "rgb(5 17 15 / 0.7)"
    textColor: "{colors.bone}"
    typography: "{typography.measure}"
    rounded: "{rounded.pill}"
    padding: "1rem 1.5rem 1rem 1.6rem"
  button-dive-hover:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.water-source}"
  button-article:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.water-source}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.3rem"
  stop-panel:
    textColor: "{colors.bone-dim}"
    typography: "{typography.body}"
    width: "34rem"
  eyepiece-frame:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.eyepiece}"
    width: "clamp(14rem, 62vw, 21rem)"
  person-figure:
    textColor: "{colors.bone}"
  action-item:
    textColor: "{colors.bone-dim}"
    typography: "{typography.item-title}"
    padding: "1.6rem 0"
  depth-gauge-link:
    textColor: "{colors.bone-dim}"
    typography: "{typography.label}"
---

# Design System: Poluição Invisível no Arroio do Curuzu

## Overview

**Creative North Star: "The Descent Through the Stream"**

The page is a column of stream water and the visitor sinks through it. There is no page background in the usual sense: a full-viewport canvas paints the water itself, and its colour is a measurement. At the rural source it is a clear green-black; at the urban point it has gone to a murky olive-brown with a sediment veil over it. Everything else (type, roots, figures, rules) is drawn in bone-white strokes over that water, so the gradient from clean to polluted is felt before it is read.

One scroll axis carries the story. Inside the journey, a single progress value sets the water's murk, the length and damage of the onion roots, the inhibition counter and the marker's position on the river line, all at once and always in step. Sections outside the journey hand the water a fixed murk of their own, so the colour never resets to clean once the visitor has seen the town.

Against all that dark there is exactly one bright counter-material: the filter paper seen through a microscope. It appears first as the hero's eyepiece lens drifting over the water and later as a full paper-coloured section of real micrographs. And there is exactly one reserved hue: the blue of the plastic fibres themselves. The density is phone-first, one idea per viewport, with generous section padding and no cards.

**Key Characteristics:**
- The water is the ground and the ground is the data: background colour tracks pollution.
- One scroll value drives murk, roots, counters and the river marker together.
- Bone-white line drawing (roots, river, figures, icons) over dark water.
- A single pale counter-material, filter paper, seen through a dark eyepiece ring.
- A single reserved hue, plastic blue, used only for plastic.
- Absence drawn on purpose: every stunted root grows beside the dashed ghost of the control root.

## Colors

A dark, near-monochrome water world in which colour is rationed to what it means: blue is plastic, mint is the river route, bone is life and text, paper is the lab.

### Primary
- **Plastic Fibre Blue** (`plastic`): the only saturated colour on the dark ground, and it belongs to plastic alone. It is the fibres drifting in the water canvas, the shards of the broken bottle on the 5 mm ruler, the fibre inside the masthead's water-drop mark, and the "Microplástico" label under the lab plant.
- **Fibre Ink Blue** (`plastic-on-paper`): the same plastic seen on the filter paper inside the hero lens, a deeper navy measured from the group's micrographs. It is the paper-side value of Plastic Fibre Blue, not a second accent.

### Secondary
- **River Mint** (`river`): the stream as a route. It is the river line in the journey, its stop rings, and the "Ponto N ·" prefix inside each stop's heading. It never fills an area larger than a stroke.

### Tertiary
- **Living Root** (`root`): bone-cream root strokes and healthy root tips. Damage blends each tip toward **Necrotic Tip** (`root-necrotic`) and thickens it, matching the darkened tissue observed at Ponto 3 and in the lab.
- **Bulb Cream** (`bulb`), **Bulb Vein** (`bulb-line`) and **Chive Green** (`leaf`): the onion's body. Chive Green appears only as the plant's three leaves.
- **Particle Slate** (`particle-dark-fiber`) and **Particle Ochre** (`particle-ochre`): the minority of drifting particles (dark fibres and ochre fragments) that keep the water's debris from reading as a single blue pattern.

### Neutral
- **Source Water** (`water-source`): the deepest, cleanest water. Page background, `theme-color`, masthead scrim, and the text colour on bone buttons.
- **Transition Water** (`water-transition`) and **Urban Water** (`water-urban`): the canvas interpolates source → transition → urban as murk rises from 0 to 1. Above 5% murk a brown sediment veil (`rgba(90,70,30, murk × 0.16)`) is laid over the water, and surface caustics fade as it thickens.
- **Bone** (`bone`): headings, primary text, the river marker, lit figures, focus rings.
- **Faded Bone** (`bone-dim`): secondary copy, labels, captions, the dimmer half of every two-level text pair.
- **Hairline** (`line`): every divider: fact lists, action rows, the table, the stop note, the credits border.
- **Filter Paper** (`paper`): the counter-material. Background of the "Sob a lente" section and the textured disc inside the hero lens.
- **Lab Ink** (`ink`) and **Faded Lab Ink** (`ink-dim`): text on paper, replacing bone and faded bone there. The masthead switches to ink on a paper scrim while it sits over the lens section.
- **Eyepiece Black** (`eyepiece`): the microscope ring, both around the canvas lens and around each micrograph.

### Named Rules
**The Reserved Blue Rule.** Plastic Fibre Blue appears only where plastic is: fibres, fragments, shards, the fibre in the mark, the microplastic group. No link, button, focus ring, chart series or highlight may use it. If something on screen is that blue, it is plastic.

**The Water Is the Data Rule.** The background is never a fixed colour. It is the water at a measured state: source for clean, urban for polluted. A new section sets a murk value that matches its place in the story (0 at the surface, up to 1 at the urban point); it never resets to a flat dark.

**The One Counter-Material Rule.** The only light surface is filter paper, and it is always framed as something seen under the lens. Dark text on paper uses the ink pair, never pure black.

## Typography

**Display Font:** Bricolage Grotesque (variable 200–800, with Arial Narrow, sans-serif)
**Body Font:** Atkinson Hyperlegible Next (variable 200–800, with system-ui, sans-serif)

**Character:** Bricolage brings tight, slightly quirky grotesque headlines and big counters that feel hand-set rather than corporate. Atkinson carries everything that must be read standing up at a fair, under bright light, on a phone. Both are self-hosted woff2 with the latin subsets preloaded.

### Hierarchy
- **Display** (760, `clamp(3.3rem, 1.6rem + 8.4vw, 6rem)`, 0.94): the hero headline only, set as clipped lines that rise into place.
- **Headline** (700, `clamp(2.2rem, 1.4rem + 4vw, 4.4rem)`, 1.02, balanced wrap): section h2s. The closing "Agora você sabe." uses a larger step (`clamp(2.6rem, 1.4rem + 6vw, 5.6rem)`); the credits title a smaller one (`clamp(1.5rem, 1.1rem + 1.8vw, 2.4rem)`).
- **Title** (700, `clamp(1.9rem, 1.2rem + 3.4vw, 3.6rem)`): journey stop headings and the sticky growth heading.
- **Item Title** (700, 1.45rem, -0.02em): action list headings.
- **Counter** (760, `clamp(2.5rem, 1.3rem + 5vw, 5rem)`, 0.9, tabular): the inhibition percentage. The growth day number is the same voice at `clamp(3.4rem, 2rem + 6vw, 6rem)`.
- **Measure** (Bricolage 700, ~1.05rem, tabular): small data readouts (centimetres under each plant, the ruler mark value at 17px, river stop numbers). Bricolage at weight 650 also sets the masthead mark and the dive button.
- **Body** (400, `clamp(1.05rem, 0.98rem + 0.3vw, 1.2rem)`, 1.55, lining numerals, pretty wrap): all running copy, held to roughly 34–38rem columns.
- **Lead** (1.18em, 1.45): the first paragraph of a section.
- **Label** (Atkinson 400, 0.78–0.85rem): definition-list terms, depth-gauge links, plant names, figure captions. Sentence case, no tracking.

### Named Rules
**The Lining Numbers Rule.** Every number is a lining numeral, and every number that changes with scroll (inhibition, day, centimetres, ruler mark) is also tabular so it does not jitter. Numbers use the pt-BR comma (8,9%).

**The Two Voices Rule.** Bricolage is for headings, counters and measurements; Atkinson is for anything read as a sentence. Labels stay in Atkinson at small size in sentence case; there are no uppercase tracked labels.

## Layout

Mobile-first single column with a fluid side gutter (`spacing.gutter`, 1.25rem to 4.5rem) and tall sections (`spacing.section` top padding). Text columns cap at 34–46rem. Every viewport carries one idea.

**Pinned scroll stages.** Three sections are tall tracks with a `position: sticky`, `100svh` stage inside; scroll progress through the track is the only input:
- Journey: 560vh. Progress maps to a value from -0.4 to 3, where each integer is a sampling point (P1, P2, P3, lab). Below 0 the root sprouts and the marker enters; at each point the state holds for the first 45% of the segment, then eases (smoothstep) to the next.
- Growth: 300vh. Progress maps day 1 → 7 and holds day 7 for the last 12%. A range slider mirrors it and moves the scroll position with it.
- Community: 420vh, four equal steps.

**Two versions, one page: phone and PC.** The phone version is a different composition, not the PC version shrunk. It is chosen by one media query, `(max-width: 767px), (pointer: coarse) and (max-width: 900px), (pointer: coarse) and (max-height: 500px)`, which appears in `main.ts` (`PHONE_QUERY`, which sets `html.is-phone`) and in the "VERSÃO CELULAR" block of `style.css`. If the result changes, the page reloads in the other version.

- **Phone opening (scroll scene).**
  - `.hero` is 280svh tall and holds a sticky `100svh` stage.
  - Reading order: title, lens slot, hint ("Role para olhar mais de perto."), subtitle, then the full-width "Olhar de perto" button in the thumb zone. `.hero__copy` uses `display: contents` so its children join that order.
  - **The lens opens with scroll.** It rests in its slot at radius `min(46% of slot width, 40vw, half slot height)` and drifts sideways. Between 10% and 55% of the scene it opens (smoothstep) until it covers the screen: radius up to half the screen diagonal + 24px, zoom 3.2 → 5.4, about 22 → 90 particles visible inside.
  - The text fades out early in the scene.
  - **Reveal.** From 52% to 72%, `.hero__reveal` appears in ink on the paper, behind a halo of paper colour: "De perto, a história é outra.", then a hedged sentence, then the label "Ilustração…".
  - **Leaving the scene.** The paper and the reveal fade together while the scene scrolls away. While the paper is open, the masthead switches to its paper colours.
  - The button scrolls to 80% of the scene; it never skips it.
- **PC opening.** The lens follows the mouse over the water and drifts on its own after 3s idle (70% / 52%, radius `min(20vh, 170px)`).
- **Phone journey.** The vertical river becomes a horizontal strip (`.river-h`) at the top, labelled Rural / Transição / Urbano, with the marker riding it. Below it come the stop panel, then the plant (plant | counter). The three water facts become one row each.
- **Phone lying down** (`.is-phone` + landscape + max-height 500px).
  - The opening splits into two columns: text and button on the left, lens on the right, with the lens centred on its own slot.
  - The journey becomes two columns under the strip.
- **Micrograph strip.** On the phone, a "Deslize as fotos para o lado" hint sits above it.

**Breakpoints on the PC version.**
- 900px and up: the journey becomes three columns (9rem river | panel | plant, plant capped at `min(80svh, 46rem)`), and explain, method and community become two columns. Credits split into two columns.
- 1180px and up: the fixed depth gauge appears at the right edge; pinned stages reserve 9–10rem of right padding for it.

**Edges.** Safe-area insets pad the masthead top and the credits bottom; stages use `svh` so mobile toolbars do not crop them; the page clips horizontal overflow. The micrograph strip scrolls horizontally with mandatory snap and inline scroll padding equal to the gutter.

## Elevation & Depth

The system is flat; depth is water. Distance is conveyed by the canvas: particles carry a per-particle depth that scales their drift speed and opacity, surface caustics fall from above and fade as the water turns murky, and the sediment veil thickens over everything with pollution. The journey's background photographs sit inside the water at 12–17% opacity, desaturated and in luminosity blend, masked at top and bottom and darkened behind the copy by a radial scrim, so they read as something seen through water rather than as images on a page.

The one lifted object is the eyepiece. On canvas it casts a blurred shadow onto the water; as a photo frame it carries a fixed ring shadow. The masthead uses a gradient scrim of the current ground (water, or paper over the lens section), never a solid bar.

### Shadow Vocabulary
- **Eyepiece ring** (`box-shadow: 0 0 0 12px #0a0f0e, 0 0 0 13px rgb(10 15 14 / 0.25), 0 18px 40px -12px rgb(10 15 14 / 0.5)`): only on micrograph frames on paper.
- **Lens cast** (canvas: circle offset 10px down, radius + 14px, `rgba(0,0,0,0.35)`, 14px blur): only under the hero lens.

### Named Rules
**The Only the Lens Lifts Rule.** Nothing but the microscope eyepiece casts a shadow. Panels, buttons and lists sit in the water with no shadow and no fill.

## Shapes

Line drawing over solid fills. Illustrations (river, landscape, plants, ruler, people, action icons, masthead mark) are stroked SVG with round caps and joins, 1–2.4 stroke weights, in bone or the semantic colour of the thing drawn. Dashed strokes mean "absence" or "reference": the ghost roots (3 5 dash), the ruler mark (2 3), the legend swatch and the dashed underline on the glossary term.

Corners are either fully round or barely there. Actions are pills (`rounded.pill`); micrographs and the lens are perfect circles (`rounded.eyepiece`); the two method photographs take a soft 6px; focus rings 4px. Dividers are hairlines, never boxes. The circle is the system's one recurring silhouette: lens, micrographs, river stops, river marker, root tips, gauge dot.

## Components

### Buttons
- **Shape:** full pill (999px).
- **Dive ("Descer o arroio"):** outlined in bone (1px), translucent source-water fill, Bricolage 650 at 1.1rem, with a stroked down-arrow that bobs 4px every 2.4s. Hover inverts to a bone fill with source-water text over 0.4s.
- **Article (PDF):** solid bone pill with source-water text, Atkinson 700, a stroked diagonal-arrow icon; hover lifts it 2px. Used once, in the credits.
- **Text links:** inherit colour with a 1px underline at 0.2em offset, or a 1px bottom border (masthead article link, table toggle).
- **Focus:** 2px bone outline, 4px offset, 4px radius on dark; ink outline on paper.

### Stop Panels (journey)
Uncarded text blocks stacked in one slot; only the active stop is visible. Each has a Title heading with the River Mint "Ponto N ·" prefix inline, a three-column definition list of water observations (Atkinson label term, bold value), and bone-dim body copy up to 34rem. The lab stop adds a note above a hairline carrying the scientific caveat. Entering: fade in over 0.7s and slide up 1.2rem over 0.9s on the shared ease, 0.1s after the previous one leaves.

### Root Plant (SVG, signature)
A chive bulb in cream with veined lines and three green leaves, seven bone-cream root strands of different lengths and sway, short secondary root hairs along each strand, and a round tip per strand. Root length is drawn by dash offset against the measured centimetres (52 SVG units per cm, 4.5 cm full scale). Damage (0–1) blends tips toward Necrotic Tip, enlarges them, and shortens then removes the secondary hairs above 0.55.
- **Ruler:** a millimetre ruler on the left, ticks every mm with longer 5 mm and cm ticks, cm numbers in Atkinson 13px and a "cm" unit; a dashed horizontal mark tracks the current length with its value in Measure type.
- **Ghost:** behind the live roots, the full-length control roots drawn as dashed faded strokes, so the missing length is visible. A legend swatch explains it ("raízes na água mineral (4,5 cm)").
- **Compact variant:** used five across in the growth row, only the first with a ruler, each with a centred name label and centimetre readout; the microplastic group's name is Plastic Fibre Blue.

### Inhibition Counter
The Counter-type percentage beside the journey plant, updated live with scroll and announced politely to assistive tech, over a bone-dim label capped at 16ch.

### River Line
A stroked mint path down the journey's left column with a soft 16px translucent bank behind it, three stop rings with Bricolage numbers, and a bone marker ring that travels along the path with scroll. On wide screens faint outlined hills, fences and buildings flank it, rural to urban.

### Community Grid (27 people)
A 9 × 3 grid of simple stroked person glyphs (head circle plus shoulders), one per surveyed resident. Each step lights a fixed subset (27, 15, 15, 23) by filling and stroking them in bone; unlit figures are a 40% bone outline. Transitions take 0.5s. The step sentence beside it swaps in place with a 0.8rem rise, its number set in Bricolage.

### Eyepiece Photo Frames (lens section)
Circular micrograph crops on Filter Paper, each wrapped in the Eyepiece ring shadow, in a horizontally scrolling snap strip (each item `clamp(14rem, 62vw, 21rem)` wide), with a bold ink caption centred below. The hero's canvas lens is the same object: a paper-textured disc magnifying the water's particles 3.2×, with a blue-grey vignette, a 10px eyepiece rim and a faint bone hairline ring. It follows the mouse, can be dragged sideways on touch, and wanders on its own after 3s idle.

### Action List
Rows divided by hairlines, each a 3.2rem icon column and a text column: a 3rem stroked bone icon (bin, crossed-out cup, speech bubbles), an Item Title heading and a bone-dim sentence. No cards, no numbering.

### Navigation
- **Masthead:** fixed, transparent with a gradient scrim of the current ground; water-drop mark with a blue fibre inside it plus the stream name on the left, the article link on the right. It hides upward when scrolling down past half a viewport and returns on scroll up; over the paper section it switches to ink on a paper scrim.
- **Depth gauge (≥1180px):** a fixed vertical list of section names on a faint left rule, in difference blend. Links are 45% bone; the active one turns bone and gains a 7px dot that scales in. It fades out over the paper section.

### Data Table
A disclosure ("Ver a tabela com todas as medidas") opening the full Table 1: tabular numerals, right-aligned values, hairline rows, a bold final inhibition column, horizontal scroll on narrow screens. It is the text fallback for every animated number.

## Do's and Don'ts

### Do:
- **Do** drive every scroll-linked change in a scene from one progress value, so water, roots, counters and markers can never disagree.
- **Do** give every new section a murk value that matches its place in the story, between 0 (surface) and 1 (urban point).
- **Do** draw illustrations as round-capped strokes in bone or in the semantic colour of the thing drawn.
- **Do** show what is missing: compare a damaged state against a dashed ghost of the control rather than only stating a percentage.
- **Do** use the shared ease (`cubic-bezier(0.16, 1, 0.3, 1)`) for every state transition, and keep the content complete under reduced motion (no smooth scroll, no intro, transitions near zero, a still canvas, states set directly).
- **Do** frame anything shown on Filter Paper as seen through the eyepiece: circular, with the Eyepiece Black ring.
- **Do** keep every animated number available as text (the table, the live region).

### Don't:
- **Don't** use Plastic Fibre Blue for anything that is not plastic: not links, focus, buttons, highlights or a data series.
- **Don't** put the content on a fixed flat background colour; the ground is the water at a stated murk, or Filter Paper.
- **Don't** wrap content in cards, boxed panels or stat tiles; separate with hairlines and space.
- **Don't** add shadows to anything but the eyepiece.
- **Don't** introduce a second light surface or a second accent hue.
- **Don't** set labels in uppercase with tracking; labels are small sentence-case Atkinson.
