---
target: .
p3_count: 3
total_score: 14
max_score: 20
p0_count: 1
p1_count: 1
p2_count: 4
title: "Hanna Mikulska-Delgaldo | Footwear Buyer"
target_identity: "file:/home/user/hannamd-pl/apps/web"
timestamp: 2026-12-13T20-43-52Z
slug: project
---
## Impeccable Audit: hannamd.pl (Astro build, `/` and `/en/`)

Evidence: `impeccable detect` against the built site at 1280×800 and 390×844 (PL + EN), a source scan of `apps/web/src`, and Playwright checks in Chromium (desktop + iPhone 13 emulation): heading outline, horizontal overflow, target sizes, accessible names, LCP, and a scripted scroll through the carousel. The carousel's touch gesture is a plain page scroll, so emulated scrolling covers it. Not tested: a physical device or Safari/WebKit.

### Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Section labels (`mist-500` on `#0d0d09`) are 2.3:1 at 12px, which fails AA |
| 2 | Performance | 3 | No framework JS, 440 KB total; Inter latin-ext (133 KB) loads late on the Polish page |
| 3 | Theming | 3 | Tokens are used throughout; a few hard-coded oklch tints in Process |
| 4 | Responsive Design | 3 | No overflow at 390px; language links are 28px tall (pass 24px, under 44px) |
| 5 | Implementation Integrity | 2 | Placeholder images ship as content; a generated "kicker above heading" pattern repeats on every section |
| **Total** | | **14/20** | **Good** (address weak dimensions) |

### Implementation Integrity Verdict

**Fail, but only because of missing assets. The system itself passes.** The palette, Lora/Inter pairing, oversized decorative numerals and the sticky scroll carousel form a coherent fashion-editorial system that is specific to this product. However:
- The **Work carousel shows five identical light-grey 400×400 squares** (`src/assets/footwear/*.png` all have the same hash). Their alt text describes pink slippers, tall boots and other items that are not in the images.
- The **hero photo is missing**, so the right half of the hero card is empty on desktop.

Both images used to come from Sanity's CDN, and this environment cannot reach it. These are content gaps, not design flaws, but the page should not ship without them.

### Executive Summary
- Audit Health Score: **14/20 (Good)**
- Issues: **P0: 1 · P1: 1 · P2: 4 · P3: 3**
- Top issues:
  1. Placeholder carousel images and missing hero photo (P0)
  2. Section-label contrast 2.3:1 on all six sections (P1)
  3. The About section has no heading, so it is missing from screen-reader heading navigation (P2)
  4. The language switcher's accessible names ("Switch to English") don't contain the visible text "EN" (P2)
  5. The carousel takes over about 2,300px of vertical scroll and has no reduced-motion alternative (P2)
- Next steps: add the real photos, fix label contrast and headings (`harden`), then work through typography and layout polish.

### Detailed Findings by Severity

**[P0] Placeholder imagery shipped as portfolio content**
- Location: `src/assets/footwear/01–05*.png`, `src/content/site/{pl,en}.json` → `work.images`; `hero.image` is absent
- Category: Implementation Integrity
- Impact: This is a portfolio, so the work is the product. Visitors see grey boxes, and screen-reader users hear descriptions of shoes that are not there. If this replaces the live Sanity-backed site, it is a visible regression.
- Recommendation: Put the real footwear photos and the hero portrait in `src/assets/`. Reference them from the JSON (`hero.image`, `hero.imageAlt`, `work.images[].src`). Astro will resize them and convert them to WebP.
- Suggested command: `/impeccable harden`

**[P1] Section labels fail text contrast**
- Location: `src/components/SectionLabel.astro` (`text-mist-500`), used 9× across About, Work, Skills, Process and Contact; the footer name (`text-mist-500/70`) in `Contact.astro`
- Category: Accessibility
- Impact: The 12px tracked uppercase labels measure 2.3:1 (detector: `#674446` on `#0d0d09`), so low-vision readers lose the section context.
- WCAG: 1.4.3 Contrast (Minimum), 4.5:1 required
- Recommendation: Move labels to `mist-300` or `mist-400` (about 7:1 / 4.6:1 on ink). Keep `mist-500` for rules and borders only. The footer `©` year (`muted-foreground/70`, 4.2:1) needs the same fix.
- Suggested command: `/impeccable colorize`

**[P2] About section has no heading**
- Location: `src/components/About.astro`: "About me / O mnie" is a `<p>` label; the heading outline goes h1 → h2 "My work"
- Category: Accessibility
- Impact: Screen-reader users who navigate by heading skip the About section entirely.
- WCAG: 1.3.1 Info and Relationships, 2.4.6 Headings and Labels
- Recommendation: Make the About title an `<h2>`. It can keep its current visual style.
- Suggested command: `/impeccable harden`

**[P2] Language links: accessible name ≠ visible label; small targets**
- Location: `src/components/Header.astro`
- Category: Accessibility / Responsive
- Impact: A voice-control user who says "click EN" gets no match, because the accessible name is "Switch to English". The targets are 33×28px: they pass WCAG 2.5.8 (24px) but fall short of the 44px touch guideline.
- WCAG: 2.5.3 Label in Name
- Recommendation: Drop `aria-label` and use visible text plus `lang`/`hreflang`, or a visually hidden suffix ("EN <span class=sr-only>– English</span>"). Pad the links to a 44px hit area.
- Suggested command: `/impeccable harden`

**[P2] Scroll-jacked carousel has no reduced-motion path**
- Location: `src/components/Work.astro` (inline script sets the section height to `100vh + trackWidth − vw`)
- Category: Accessibility / Responsive
- Impact: Scrolling down moves content sideways over about 1,650px (mobile) to 1,820px (desktop) of extra scroll, even with `prefers-reduced-motion: reduce`. Users who skim feel stuck in the section.
- WCAG: 2.3.3 Animation from Interactions (AAA)
- Recommendation: Under reduced motion, skip the script and render the track as a native `overflow-x: auto` scroll-snap row (or a simple grid).
- Suggested command: `/impeccable animate`

**[P2] Polish page pulls 133 KB of Inter latin-ext without a preload**
- Location: `src/styles/global.css` `@font-face`; `src/layouts/Base.astro` preloads only the latin subsets
- Category: Performance
- Impact: Polish diacritics (ą, ę, ł, ż) trigger a late download of the largest font file, which causes a visible re-flow in body text on the default locale.
- Recommendation: Subset Inter latin-ext to the Polish range (about 10 KB), or preload it on `/` only. Inter is also only used at weights 200–300 and 800, so a static-weight subset would be smaller still.
- Suggested command: `/impeccable optimize`

**[P3] Generated kicker-over-heading pattern on every section**
- Location: `SectionLabel` + `h2` in Work, Skills, Process, Contact (detector: `kicker-above-heading` ×4 per page)
- Category: Implementation Integrity
- Impact: The repeated "tiny tracked label → big heading" rhythm reads as a template, and the labels ("Let's work together", "Areas of expertise") restate their headings. Note: the detector's `italic-serif-display` flag on Lora italic h2s is a **false positive** here. The fashion-editorial register justifies it.
- Recommendation: Fold the useful words into the headings or the lead sentence and drop the rest.
- Suggested command: `/impeccable typeset`

**[P3] One-word last lines throughout body copy**
- Location: Skills, Process and Work descriptions (detector: `straggler`, 5–7 per page)
- Category: Implementation Integrity (typography)
- Recommendation: Add `text-wrap: pretty` to body copy (and `balance` to headings).
- Suggested command: `/impeccable typeset`

**[P3] Small theming/perf nits**
- Location: `Process.astro` (hard-coded `oklch(...)` step tints), `Skills.astro` (`bg-white/[0.02]`), `Work.astro` (scroll handler not rAF-batched; `will-change: transform` left on at rest)
- Category: Theming / Performance
- Recommendation: Promote the tints to `@theme` tokens. Wrap `onScroll` in `requestAnimationFrame`.
- Suggested command: `/impeccable polish`

### Patterns & Systemic Issues
- **The `mist-500` accent is used as a text color but is only dark enough for borders and rules.** Every low-contrast text finding traces back to it, so a token rename (`--color-accent-line` vs `--color-accent-text`) would prevent this from recurring.
- **Section scaffolding is copy-pasted** (label → h2 → grid) across five components. That makes the kicker pattern systemic rather than a one-off.

### Positive Findings
- **Ships ~0 KB of framework JS.** After the Astro migration, the only scripts are two short inline scripts plus Vercel Speed Insights. The whole site is 440 KB including fonts. LCP was 116–156ms locally.
- **Solid accessibility baseline:** skip link, `lang` per page, `hreflang` alternates, landmarks, visible focus rings, `aria-hidden` on all decorative numerals and wordmarks (so the detector's 1.1:1 contrast hits on them are false positives), and an sr-only "opens in new tab" on LinkedIn.
- **Motion respects preferences:** the hero entrance and scroll reveals turn off under reduced motion, and content stays visible without JS.
- **No horizontal overflow** at 390px, despite the 8–10rem decorative type.
- **Content is typed and validated:** a missing translation or bad email/URL now fails the build instead of rendering an empty section.

## Recommended Actions

1. **[P0] `/impeccable harden`**: add the real hero portrait and footwear photos (with accurate PL/EN alts) to `src/assets` and the content JSON
2. **[P1] `/impeccable colorize`**: split `mist-500` into line vs text tokens; bring labels and the footer up to 4.5:1
3. **[P2] `/impeccable harden`**: About `<h2>`, label-in-name for PL/EN links, 44px language targets
4. **[P2] `/impeccable animate`**: reduced-motion fallback for the scroll-driven carousel
5. **[P2] `/impeccable optimize`**: subset Inter latin-ext for Polish and preload it on `/`
6. **[P3] `/impeccable typeset`**: retire redundant kickers; `text-wrap: pretty`/`balance`
7. **[P3] `/impeccable polish`**: tokenise Process tints, rAF-batch the carousel, final pass
