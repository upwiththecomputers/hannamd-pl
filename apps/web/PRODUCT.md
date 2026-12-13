# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: freelance / B2B clients.** People at fashion and footwear brands (e-commerce brands, private-label projects, kids' and casual lines) who need an independent footwear buyer or production partner to take a collection from idea to delivered stock. They arrive from a referral, LinkedIn or a search, usually while vetting more than one candidate. Their job on the site: decide fast whether Hanna can own their production problem, then start a conversation.

Not the target (confirmed): in-house job recruiters. The site may still be seen by them, but copy and structure are not written for a hiring funnel.

## Product Purpose

hannamd.pl is the professional site of Hanna Delgaldo, a footwear buyer with 5+ years in the fashion industry. It exists to turn a prospective client's first visit into a project inquiry.

Success = a qualified brand gets in touch (email or LinkedIn) about a sourcing, private-label or collection-production project.

## Positioning

Three claims, all confirmed by the owner:

1. **End-to-end ownership.** Hanna runs the whole cycle herself: brief → design direction → sourcing → sampling → production → delivery. The client hands over one problem, not six vendors.
2. **Creative + commercial in one person.** Trend, material and design sense combined with negotiation, cost control and quality control. In the site's own words: "a strategist who bridges a brand's vision with market realities", not just a negotiator.
3. **Category depth in kids' and casual footwear:** sneakers, high-tops, slippers, children's shoes, boots, rather than general fashion buying.

Factory relationships in Poland, Eastern Europe and Asia (Vietnam, China) are a real capability that supports these claims, but the owner did not pick them as the headline differentiator.

## Operating Context

A client evaluates Hanna alongside agencies, sourcing offices and other freelance buyers, often on a phone first and a laptop later. They take the conversation to email or LinkedIn. The site is the calling card that has to survive that comparison. There is no portal, quoting or booking flow.

## Capabilities and Constraints

- **Bilingual:** Polish is the default at `/`; English is at `/en/`. Every piece of content must exist in both, and the build enforces this.
- **Content source:** Sanity CMS (project `s1yhlmxl`, dataset `production`), edited in Sanity Studio (`apps/studio`). Every text field is localised PL/EN. The site reads Sanity **at build time**, so a published change goes live on the next deploy. Automatic redeploys need a Sanity webhook → Vercel deploy hook, which the owner has not yet confirmed is set up.
- **Fallback copy:** `src/content/site/{pl,en}.json` holds UI strings that aren't in Sanity and fills any field Sanity leaves empty. Production builds fail rather than ship it when Sanity is unreachable.
- **Who edits content:** not established. Don't assume a non-technical editor.
- **Stack (existing):** Astro 7 static site with React islands (`@astrojs/react`), `@sanity/astro`, Tailwind CSS v4, deployed on Vercel with Speed Insights. Interactive parts use **ui-sdk** (`@ui-sdk/react`): Carousel for footwear photos, Separator. Prefer ui-sdk components for any new interactive pattern.
- **Contact channels:** email `hanna@mikulska-delgaldo.pl` and LinkedIn. No contact form.
- **Terminology:** "kupiec obuwia" / "footwear buyer"; collections are named SS and AW; "private label"; "sourcing"; "sampling / próbki".
- **Undecided:** whether past brands or employers may be named publicly. This is not confirmed, so treat every brand name as unapproved. That includes the "Bekkin" mention in current image alt text, which needs sign-off.

## Brand Commitments

- Name: **Hanna Delgaldo** (confirmed; previously Hanna Mikulska-Delgaldo). Site title pattern: "Hanna Delgaldo | Footwear Buyer" / "Hanna Delgaldo | Kupiec obuwia".
- Monogram **HMD** in the header and the domain hannamd.pl still reflect the old name. Whether to keep them is **undecided**.
- The contact email (hanna@mikulska-delgaldo.pl) and LinkedIn URL use the old name. They are real addresses, so leave them unless the owner supplies new ones.
- Voice: first person, professional and plain. Polish copy uses feminine forms ("kupcowa", "pracowałam").
- No other binding brand assets or references have been established.

## Evidence on Hand

- **Product photos:** real photos of the footwear exist (confirmed) but **are not in the repo yet**. `src/assets/footwear/*.png` are identical grey placeholders, and the hero portrait is missing. They should be uploaded in Sanity Studio (Hero → image, Work → Carousel Images). Sanity's current documents may already hold them; this couldn't be verified offline. Never present the placeholders as work.
- **Results / numbers:** concrete outcomes (e.g. cost savings, collections delivered, SKUs) exist (confirmed) but **have not been supplied**. Do not invent or estimate figures. Ask for them.
- **Copy:** full PL/EN text for hero, about, work areas, skills, process and contact is in `src/content/site/`.
- **Absent:** testimonials, client logos and case studies. None exist in the repo, so do not fabricate them.

## Product Principles

1. **The work is the proof.** Real footwear and real outcomes carry the argument. Claims without evidence stay modest.
2. **One owner, whole cycle.** Every section should reinforce that a client gets a single accountable partner from brief to delivery.
3. **Speak to a brand with a production problem.** Frame skills as what the client gets, not as a résumé.
4. **Polish first, English equal.** Both languages are first-class. Nothing ships in one language only.
5. **Make contact effortless.** Every path should end within reach of email or LinkedIn.

## Accessibility & Inclusion

Target: WCAG 2.2 AA. Already in place: skip link, per-locale `lang`, reduced-motion support. Open gaps are tracked in `/docs/impeccable-audit.md`.
