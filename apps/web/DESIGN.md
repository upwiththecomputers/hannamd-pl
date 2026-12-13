---
name: Hanna Delgaldo
description: A footwear buyer's swatch book. Six material stage cards bound on one brass rivet, laid on graphite mount board.
colors:
  board: "#141311"
  board-raised: "#1c1b18"
  chalk: "#ece7dd"
  chalk-dim: "#b3ac9f"
  ink: "#17150f"
  rule: "rgb(236 231 221 / 0.12)"
  brass: "#c9a15e"
  brass-bright: "#dcb878"
  bone: "#e3d9c6"
  oxblood: "#5a1d22"
  navy: "#22324a"
  sage: "#808b6c"
  mesh: "#252724"
  kraft: "#a57f51"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.2vw, 4.25rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 122"
  display-close:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 5rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.25rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  headline-sm:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.25
    fontVariation: "'wdth' 110"
  quote:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.4vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 104"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  wordmark:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 125"
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.7rem"
    fontWeight: 400
    letterSpacing: "0.025em"
rounded:
  window-sm: "6px"
  window: "8px"
  card: "14px"
  pill: "9999px"
spacing:
  gutter: "1.25rem"
  gutter-sm: "2rem"
  section: "6rem"
  section-md: "8rem"
  card-stack: "0.625rem"
  stitch-inset: "0.55rem"
  container: "80rem"
components:
  button-brass:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 24px 12px 12px"
    height: "48px"
  button-brass-hover:
    backgroundColor: "{colors.brass-bright}"
  button-brass-outline:
    textColor: "{colors.brass-bright}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-brass-outline-hover:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.ink}"
  carousel-control:
    textColor: "{colors.brass-bright}"
    rounded: "{rounded.pill}"
    size: "48px"
  stage-card:
    rounded: "{rounded.card}"
    padding: "40px 40px"
  cover-card:
    backgroundColor: "{colors.board-raised}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.card}"
    padding: "24px"
  label-card:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  order-card:
    backgroundColor: "{colors.kraft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "80px 56px"
---

# Design System: Hanna Delgaldo

## Overview

**Creative North Star: "The Swatch Book"**

One person carries a shoe from brief to delivered carton, so the site is her swatch book: six stage cards cut from six real materials, bound on one brass rivet and laid on a dark graphite mount board. Every surface is a physical thing a buyer would hold at a factory table: paper, leather, nubuck, suede, mesh, carton, and the metal hardware that binds them. The page reads as the cycle itself, fanned in one hand in the first viewport and opened card by card below.

The board is quiet and dark so the materials carry all the colour. Brass is hardware, never light: it binds, it marks the action, it never glows. Type is a single grotesk family stretched wide for headlines and printed small in a mono face for material codes, the way a tag or tech-pack would be labelled.

This world replaces an earlier light theme with serif display and a monogram; none of it carries forward. It also refuses the category default of a moody fashion portfolio with an italic serif hero and kicker-over-heading sections.

**Key Characteristics:**
- Graphite mount board ground (#141311) with a faint fibre grain over the whole page.
- Six material fields, each owning one stage of the cycle, each with its own CSS texture.
- Brass eyelets and one brass rivet as the only hardware; brass pills for actions.
- Dashed stitch line inset 0.55rem inside every card.
- Archivo variable, wide (wdth 104 to 125) for display, plain for body; Martian Mono for printed codes.
- Soft, dark, downward card shadows; no glow anywhere.

## Colors

A near-black board and a warm chalk text, with all chroma held by six material swatches and one metal.

### Primary
- **Brass** (#c9a15e): the metal. Eyelets, the binding rivet, the primary mailto pill, active carousel indicator, text selection.
- **Bright Brass** (#dcb878): polished brass. Pill hover, outline-button and carousel-control text, the focus ring, the highlight band inside each eyelet.

### Materials (one per stage, in cycle order)
- **Bone Paper** (#e3d9c6), ink text: 01 Brief. Fine woven paper grid texture.
- **Oxblood Leather** (#5a1d22), chalk text: 02 Design. Pebble-grain noise multiplied at 12%.
- **Navy Nubuck** (#22324a), chalk text: 03 Sourcing. Directional nap noise at 10%.
- **Sage Suede** (#808b6c), ink text: 04 Sampling. Grain plus a soft 125deg nap sheen.
- **Black Mesh** (#252724), chalk text: 05 Production. 6px dot-perforation grid.
- **Kraft Carton** (#a57f51), ink text: 06 Delivery. Fibre grain plus faint horizontal corrugation lines.

### Neutral
- **Graphite Board** (#141311): page ground, browser theme colour, the punched hole in every eyelet.
- **Raised Board** (#1c1b18): the cover card, carousel frames, the Skills sheet; at 50% as the About band.
- **Chalk** (#ece7dd): primary text on board and on dark materials.
- **Dim Chalk** (#b3ac9f): subheads, paragraphs beside a headline, footer, inactive language link.
- **Ink** (#17150f): text on light materials (bone, sage, kraft) and on brass.
- **Rule** (chalk at 12%): hairlines, header border, list dividers, card rings, separators.

### Named Rules
**The One Stage, One Material Rule.** Each of the six materials owns exactly one stage, assigned by index through `materialOf(i)` in cycle order. A material appears outside its stage only as a label card that echoes that stage's meaning: bone paper as the profile label in About (the brief sheet), kraft as the order card that closes the book in Contact (the delivery carton). Skills and photo frames sit on stitched raised board, never on a stage material.

**The Brass Is Metal Rule.** Brass is rendered as a turned metal (radial gradient from dark rim through a bright band) and casts only a dark, downward shadow. No brass glow, no brass box-shadow colour, no brass gradient text.

## Typography

**Display and Body Font:** Archivo (variable, wght 100 to 900, wdth 62 to 125), fallback system-ui. One family does every job; width is the voice. Headlines are set wide (wdth 112 to 125), titles moderately wide (108 to 118), body at normal width.
**Label Font:** Martian Mono (400 to 500), fallback ui-monospace. Used only for printed codes: stage codes (01/06), material names, role line, email and LinkedIn labels, language switch, copyright.

### Hierarchy
- **Display** (500, clamp 2.4 to 4.25rem, line-height 0.98, -0.025em, wdth 122): the hero headline only. Set sentence by sentence: each sentence is its own block span with `text-wrap: balance`, so no word dangles.
- **Display Close** (500, clamp 2.6 to 5rem, line-height 0.95, wdth 112): the Contact heading on the order card.
- **Headline** (500, clamp 2.4 to 4.25rem, line-height 1, -0.02em, wdth 112): Process and Work section titles. **Headline Small** (clamp 2.2 to 3.25rem) for About and Skills.
- **Title** (600, 1.5rem rising to 2rem at md, line-height 1.25, wdth 110): stage card titles and work item headings; 1.25rem at wdth 108 for skill names.
- **Quote** (400, clamp 1.4 to 2rem, line-height 1.3, wdth 104): the About pull quote.
- **Body** (400, 1.125rem, line-height 1.625, `text-wrap: pretty`): paragraphs; 1rem inside stage cards below md. Hero subheading 1.125 to 1.25rem, max 28rem.
- **Wordmark** (600, 0.8rem, uppercase, 0.14em, wdth 125): the site name in header and footer.
- **Label** (Martian Mono 400, 0.7rem minimum, tracking 0.025em, uppercase): printed codes. Language nav and copyright at 0.75rem.

### Named Rules
**The No Kicker Rule.** Headings stand alone. No eyebrow, kicker or small label above a section heading; a subtitle, when present, sits beside or below it in dim chalk.

**The Printed Code Floor Rule.** Mono labels never go below 0.7rem.

## Layout

- **Container:** max 80rem, centred, side gutters 1.25rem, 2rem from sm.
- **Grid:** 12 columns from md (lg for the hero). Hero splits 5/12 copy and 7/12 fan; section headers split 7/12 heading and 5/12 subtitle, aligned to the end. About splits 4/8.
- **Section rhythm:** 6rem vertical padding, 8rem from md. Heading blocks sit 3.5rem (md 5rem) above their content.
- **Hero:** fills the viewport below the 4rem header from lg (`100svh - 4rem`). Below lg the copy and actions come first and the fan follows at full width.
- **Card stack:** Process cards stack with a 0.625rem gap, like pages in a bound book; inner grid `13rem / 1fr / 1.2fr` at md, eyelet-and-code column first.
- **Breakpoints:** Tailwind defaults (sm 640px, md 768px, lg 1024px).
- **Header:** sticky, 4rem tall, board at 85% with backdrop blur and a rule border.

## Elevation & Depth

Depth is physical: cards are stacked objects lifted off the board, lit from above, and their shadows are always dark, soft and pushed downward with negative spread so they pool beneath rather than halo.

**Shadow Vocabulary**
- Card rest (`0 14px 30px -16px rgb(0 0 0 / 0.9)`): stage cards, label card, Skills sheet, order card, carousel frames.
- Fan card (`0 18px 40px -18px rgb(0 0 0 / 0.9)`): each stage card in the hero fan.
- Cover card (`0 24px 60px -20px rgb(0 0 0 / 0.95)`): the front card of the fan, highest in the stack.
- Brass pill (`0 10px 24px -12px rgb(0 0 0 / 0.9)`): the primary mailto button.
- Eyelet (`0 1px 2px rgb(0 0 0 / 0.5)`): hardware sitting on a surface.
- Window inset (`inset 0 2px 10px rgb(0 0 0 / 0.8)`): the portrait window cut into the cover card.

### Named Rules
**The Dark Shadow Rule.** Every shadow is black with a negative spread or a tight 1 to 2px offset. A coloured or glowing shadow does not exist in this world.

## Shapes

- **Cards** are 14px rounded rectangles; the portrait window 8px; carousel images 6px; actions and controls are full pills or circles.
- **Stitching:** every card that is a sewn object carries a 1px dashed border in `currentColor` at 28% opacity, inset 0.55rem, with radius `card - 0.4rem`. It adapts to ink or chalk automatically.
- **Eyelets:** 1.05rem brass discs with a punched board-coloured centre; 1.5rem inside the primary pill; 1.75rem for the rivet binding the fan.
- **Textures** live on a `::before` layer under content (`.material`), never on the text layer.

## Components

### Brass Pill (primary action)
Polished hardware you press. Brass fill, ink text, semibold, 48px min height, pill radius, an inset 1.5rem eyelet at the leading edge (padding 12px left, 24px right). Hover moves to bright brass. Used once per viewport for the mailto action.

### Brass Outline Pill (secondary action)
Brass at 60% as a 1px border, bright brass text, 44px min height, 20px side padding. Hover fills with brass and turns text ink. Header contact link, hidden below sm.

### Text Link
Chalk text with a brass underline at 60%, full brass on hover; 1px thickness, 0.22em offset. On kraft, ink underline at 40% rising to full ink.

### Carousel Control
48px brass-outline circle with a 1.5px-stroke chevron; hover fills brass, ink chevron. Disabled at 30% opacity with hover suppressed. Indicators are 0.375rem bars, 0.75rem wide in chalk at 25%, growing to 1.75rem brass when selected, inside a 2rem hit area.

### Stage Card (signature)
A material swatch carrying one stage. `.material .stitched .mat-{material}`, 14px radius, card-rest shadow, padding 2rem 1.5rem (2.5rem 2.5rem at sm and md). Left column: eyelet, mono stage code (01/06) and material name at 80% opacity. Title, then description. Anchored as `#stage-n` so the fan links into it.

### Swatch Fan (signature)
The six stage cards stacked behind the cover card, each rotated `(i + 1) * --fan-step` around a pivot at 9% / 92% of the card, bound by a 1.75rem brass rivet placed exactly on that pivot. `--fan-step` is 11deg on phones and 7.5deg from sm, so each stage name clears the next card. Stage names run vertically at the card's right edge: on phones 0.75rem at wdth 70 (condensed) with no code; from sm 1.05rem at wdth 108 with the mono code. Cards open from 0deg on load (1.3s expo-out, 70ms stagger after 150ms) and lift 0.4rem right and 0.9rem up on hover or focus; both only without reduced-motion. Each card is a link to its stage.

### Cover Card
Raised board, stitched, ring in rule colour, 24px padding (20px on phones). Holds the portrait window (4:5, 8px radius, window inset) and the site name with the mono role line underneath, indented to clear the rivet.

### Label Card and Order Card
Label card: bone paper, stitched, eyelet, site name at Title scale, mono role line; max 20rem. Order card: kraft carton, stitched, eyelet over the Display Close heading, mono labels over the email and LinkedIn links. These are the only two places a stage material appears outside Process.

### Spec Sheet
The Skills block: one stitched raised-board card holding a two-column definition list, each row topped by a rule hairline; name at Title-sm, spec in dim chalk.

### Navigation
Sticky header: eyelet plus wordmark on the left; mono PL / EN with a 1px vertical rule separator, each link at least 44px square, current locale in chalk and the other in dim chalk; brass outline pill at the right from sm.

## Do's and Don'ts

### Do:
- **Do** give each stage exactly one material through `materialOf(i)`, in cycle order bone, oxblood, navy, sage, mesh, kraft.
- **Do** set ink (#17150f) on bone, sage, kraft and brass, and chalk (#ece7dd) on oxblood, navy, mesh and board.
- **Do** put the dashed stitch (1px, currentColor, 28%, inset 0.55rem) on every card that is a sewn or bound object.
- **Do** use brass only as hardware and action: eyelets, rivet, pills, controls, selected indicator, focus ring.
- **Do** keep every shadow black and downward (card rest `0 14px 30px -16px rgb(0 0 0 / 0.9)`).
- **Do** set the hero headline one sentence per balanced block.
- **Do** keep mono labels at 0.7rem or larger, uppercase, tracking 0.025em.
- **Do** widen the fan step on phones (11deg) and condense the stage names (wdth 70) instead of shrinking the fan.

### Don't:
- **Don't** put a kicker, eyebrow or small label above a section heading.
- **Don't** give brass a glow, a coloured shadow or a gradient-text treatment.
- **Don't** reuse a stage material for an unrelated block; Skills and photo frames sit on raised board.
- **Don't** add a second type family; Archivo width and Martian Mono cover every role.
- **Don't** bring back the earlier light theme, serif display faces or the HMD monogram.
- **Don't** use an italic serif hero or the moody fashion-portfolio look.
- **Don't** animate the fan or lift cards when the visitor prefers reduced motion.
