# Atlantic Lab — Complete UI Overhaul Plan

> For `Portfolio/portfolio` (UL Careers Lab portfolio, Assignment 1, 50%, deadline 13 Dec).
> Status: **PLAN ONLY — no code changed.** All reflection text, evidence images,
> links, word-count targets and section IDs stay exactly as-is.

---

## 0. Non-negotiables (verified 12 Dec 2026)

All choices below were checked against the real repo before writing:

- **Content freeze:** 7 graded sections + reading list + declarations. Verified
  `data-count` blocks in `index.html`: 150–250 (§1), 250–350 + 180–270 (§2),
  4× 100–200 (§3, total target 450–600), 200–300 (§4), 3× 80–150 (§5, total
  250–350), 3× 60–120 (§6, total 250–350), 200–300 + table (§7). Sticky total
  must stay 1,500–2,000. **No `.reflect` text is edited in this overhaul.**
- **IDs freeze:** `about, values, learning-from-others, industry, beyond,
  development, future, resources, declarations, contact, top, main, lightbox`
  — nav, TOC spy (`script.js`), and anchors depend on them.
- **Evidence freeze:** 20 files in `assets/` (5.0 MB total, site 10 MB).
  Every `src`/`alt`/`figcaption` stays. Only presentation (grid, reveal,
  lightbox) changes.
- **Stack freeze:** vanilla `index.html + styles.css + script.js`, no build
  step, `vercel.json` with `cleanUrls` only. Must stay dependency-free so
  Vercel static deploy + `python3 -m http.server` + print-to-PDF all keep working.
- **Marking constraints:** LinkedIn visible in header + About + footer; ≥4
  speakers reflected; Tines + food-bank evidence; Library Skills 7/7 +
  Assignment Toolkit 28/28; 3–5 goals + 5–10 resources; plagiarism + AI
  declarations signed; live word counters + 8-item checklist in left rail.
- **Accessibility + print:** WCAG 2.2 AA (skip link, focus ring, ≥4.5:1,
  `prefers-reduced-motion`), responsive 360px → desktop, `@media print`
  hides nav/counters/lightbox/canvas and expands URLs for the Brightspace PDF.

If any choice below conflicts with the above, the above wins.

---

## 1. Research — what god-tier portfolios actually do (2025–2026)

Sources: Awwwards SOTDs for Rauno Freiberg (Portfolio 2025, Honorable Mention),
Cyd Stumpel (Portfolio 2025, SOTD — CSS View Transitions + Scroll-Driven
Animations), G. Colombel (Portfolio 2026, SOTD), Corentin Bernadou (SOTD Mar 2026);
Brittany Chiang v4 (8k stars, anime.js + ScrollReveal); ByteByteGo / Boffin /
RationalGo motion guides; HTTP Archive 2025 Web Almanac (40–44% of pages ship
non-composited animations — we avoid that).

Distilled to 6 moves worth stealing, nothing else:

| # | Move | Spec that keeps it clean |
|---|------|--------------------------|
| 1 | Hero mask reveal | Lines rise from behind `overflow:hidden` mask, 0.8s/line, 0.1s stagger, `cubic-bezier(0.22,1,0.36,1)`. Content is in final layout position from first paint (no CLS). |
| 2 | Fade-up once | `opacity + translateY(16–24px)`, 500ms, 40–80ms stagger, max 6 items, `IntersectionObserver`, plays **once**. Never replays on scroll-up. |
| 3 | Image clip reveal | `clip-path: inset(8% 4% round 14px)` → `inset(0 round 14px)` + `scale 1.06 → 1`, scrubbed or once. Makes evidence feel deliberate. |
| 4 | Magnetic buttons + underline draws | `translate ≤6px` toward cursor (pointer:fine only), 200ms out; email/giant links get left→right underline draw 0.4s. |
| 5 | Reading spine | 3px progress bar top + TOC active pill + chapter numbers that fill. Boring, but markers skim — this is wayfinding, not decoration. |
| 6 | Reduced-motion kill-switch | `prefers-reduced-motion: reduce` → everything visible instantly, canvas off, no parallax. Chiang's `usePrefersReducedMotion` pattern, done in CSS + 5 lines JS. |

Explicitly **rejected**: preloader, custom cursor, WebGL hero, horizontal pin hijack on mobile, parallax layers, replay-on-scroll, anything that blocks text from being readable within 1s or breaks print.

---

## 2. Theme — "Atlantic Lab: field notebook of a builder"

Why this theme and not generic glassmorphism/dark-neon:

- **Your interests:** Philo = retrieval over pgvector (embeddings field);
  MatchDay-GAA = offline-first sideline tool (rain, no signal); LiftLogic =
  pose geometry. A vector-field / blueprint-grid hero with paper cards reads as
  *your* work, not a template.
- **Your talks:** Zooplus moats (barriers, scale), Whop hustle (ship small,
  test willingness-to-pay), SusAF 5 dimensions (environmental / individual /
  social / economic / technical), Stripe (operate inside real code), Tines
  ("let builders build", 1B+ actions/week). The through-line is *builders who
  measure*. So the design language is instruments: numbers, tags, timelines,
  live URLs — not slogans.
- **Your beyond:** Gaeltacht Cinnire (Gaeilge + English), Limerick food run
  (direct, immediate), Lourdes Elphin chariots (service rota). Tone must stay
  humble and factual. No playful emojis in headings, no gamified badges.
- **Your values:** curiosity (verify, don't guess), reliability (calm when
  live), inclusivity (bring others along). Motion follows the same rules:
  verify on scroll, calm easing, bring content along without hiding it.

Design tokens (keep current hues for marking continuity, retune for contrast):

```css
--navy: #16283e; --navy-2: #0f1e30;   /* ink, header, table head */
--teal: #0e7c7b; --teal-dark: #0a5f5e; /* RAG/vector accent, links, ok-state */
--amber: #f2a541;                      /* signal: progress fill, badges */
--paper: #fbfcfe; --card: #ffffff; --bg: #f3f5f8;
--ink: #1b2634; --muted: #5d6b7c; --line: #e3e8ef;
--max: 1160px; --pad: 28px; --gap: 20px; --radius: 16px;
--ease: cubic-bezier(0.22,1,0.36,1);
--shadow-sm / --shadow / --focus (unchanged contrast ≥4.5:1)
```

Typography: keep system stack (no webfont = fast + print-safe). Hero goes
oversized `clamp(2.8rem, 6vw, 4.4rem)`, `letter-spacing: -0.03em`,
`text-wrap: balance`. One italic accent word per H1 in teal (the "signal").
Section kickers become `01 — About me · 20%` ghost numerals so alignment is
structural, not eyeballed.

Background: paper + faint blueprint grid (`linear-gradient` 28px) at 4%
opacity + one canvas vector-field in hero only (see §4). Print hides both.

---

## 3. Layout — alignment fixed structurally

Root cause of today's ragged edges: every grid was defined ad-hoc
(`value-grid` 3-col, `speaker-grid` 2-col, `beyond/dev` undefined, gallery
captions variable height, `wordrow space-between` drifting). Fix: one chapter
pattern everywhere.

```
.wrap { max-width: 1160px; padding: 0 20px; }
.chapter { padding: 28px; }                    /* every card identical */
.sec-head { margin: 0 0 16px; }               /* kicker 0 / h2 8px / sub 0 */
.chapter-grid { display:grid; grid-template-columns: 200px 1fr; gap: 24px; }
  /* left: ghost number + kicker + target; right: content. All left edges align. */
```

Per area (HTML wrappers only, no text edits):

1. **Header (64px) + ticker (32px split):** `brand | nav-pill | LinkedIn+Contact`
   in one row; word-ticker moves to its own strip below with left-aligned
   `total` pill + status. Sticky offset stays 96px so TOC `scroll-margin-top`
   never overlaps. Mobile: nav collapses to Menu, CTA keeps LinkedIn only.
2. **Hero `1.15fr / 380px`, `align-items:start`:** left column capped at
   `62ch` so meta chips, buttons, hero-note share one left edge; right column
   width-locked — headshot `aspect 4/5 cover` + `quick-facts` same width,
   `dt 100px | dd 1fr` baseline grid. Canvas sits absolute behind, never
   shifting layout.
3. **§1 About:** `grid-2` becomes `1fr 1fr` with `align-items:start`; tags keep
   `9px 13px` rhythm; LinkedIn button + CV/GitHub line share baseline.
4. **§2 Values:** intro full-width; 3 value cards equal-height
   (`align-items:stretch`, `h3 min-height: 3em`), staggered reveal `--i`.
5. **§3 Talks (timeline, 1-col list):** each `.speaker` gets `dot + date-tag +
   content`. Talk 1's two figures wrap in `.fig-row 1fr 1fr`; Talks 2–4 single
   figure full-width with `clip-reveal`. Meta bar full-width above text so all
   four talks align. Fixes today's 2-vs-1 figure height jump.
6. **§4 Industry:** reflection full-width; gallery becomes scroll-snap strip
   (`grid-auto-flow: column`, snap, 3 visible desktop) with fixed
   `aspect 4/3 cover center` + `figcaption min-height: 5.2em` so rows align;
   falls back to 2-col / 1-col grid on tablet/phone/print.
7. **§5 Beyond + §6 Dev:** each item `1fr / 340px` — text left, figure right,
   `align-items:start`. Stacks under 860px. Ends the squeeze that made long
   Cinnire/Lourdes text fight tall photos.
8. **§7 Future:** reflection + goals table (`min-width:640px` scroll-x) share
   chapter padding; table head navy, row hover `#f6faf9`.
9. **Resources:** 2-col cards desktop, 1-col mobile; `::marker` teal bold.
10. **Declarations (the "AI alignment"):** new `.decl-grid 1fr 1fr` — left
    plagiarism card, right AI card, both with amber top rule, signature line
    as inset box (`ID / Date` fields keep `[TODO]` placeholders intact for you
    to fill). Stacks on mobile. Left edges align with every other chapter.
11. **Contact:** centred dark panel (`navy → teal` gradient), giant email with
    underline-draw, three centred buttons. Footer `1fr auto` baseline-aligned.

Breakpoints: `980px` (TOC unstick, hero 1-col, grids 1–2 col), `640px`
(single col, gallery 1-col, quick-facts 1-col, ticker wraps). Print: hide
`.no-print, header, toc, progress, ticker, lightbox, canvas`; cards lose
shadow, `break-inside: avoid`; links expand `href` in parens.

---

## 4. Animation spec — nice but restrained

| Element | Animation | Trigger | Duration / stagger |
|---------|-----------|---------|--------------------|
| Hero eyebrow/H1/lede/meta/actions | mask-rise | on load | 0.8s, 0.1s stagger, `--ease` |
| Hero canvas field | 60 drifting vector dots, reacts 40px to cursor | rAF, pointer:fine only | paused offscreen / reduced-motion / print |
| Chapters | fade-up 20px | IO threshold 0.15, once | 500ms, `--i * 60ms` max 6 |
| Value/speaker/beyond/dev cards | fade-up + `clip-reveal` on figure | IO once | 500ms, 70ms stagger |
| Gallery strip | cards fade-up; cover `scale 1.06→1` while crossing | IO once + view scrub fallback | 450ms |
| Buttons | magnetic ≤6px + lift `-1px` + shadow | hover | 150–200ms out |
| Email/giant links | underline draw L→R | hover/focus | 0.4s |
| Counters | count-up 28/28, 7/7, 92hrs, total words | IO once | 800ms, tabular-nums |
| TOC + progress | active pill + 3px bar fill | scroll (passive) | 100ms linear |
| Lightbox | fade + scale 0.98→1 | click / Esc | 200ms |

Performance/accessibility guards (verified choices):
- Animate `opacity, transform, clip-path` only (composited). Never animate
  layout props. Elements occupy final space from first paint → zero CLS.
- `IntersectionObserver`, not scroll listeners, for reveals. Passive listener
  only for progress bar.
- `@media (prefers-reduced-motion: reduce)`: all `.reveal` visible, canvas
  removed, stagger 0, lightbox instant.
- Focus-visible ring kept; lightbox traps Esc + restores `overflow`.

---

## 5. Implementation steps (when approved)

1. `styles.css` rewrite (~700 lines): tokens, base, header/ticker, hero +
   canvas layer, chapter system, timeline, grids, gallery strip, decl-grid,
   contact, footer, lightbox, animations, responsive, print.
2. `index.html` wrapper-only edits: add `.mask-line` spans in H1, `.fig-row`
   around Talk 1 figures, `.decl-grid` around the two declarations, chapter
   left-rail divs. No `.reflect` text, link, `src`, `alt`, ID or TODO touched.
3. `script.js` additions (~120 lines): IO reveal (`[data-reveal]` + `--i`),
   hero field canvas, magnetic buttons, count-up, keep existing counters /
   checklist / nav-spy / lightbox untouched.
4. Verify: `node --check script.js`; `python3 -m http.server` smoke;
   word-total still 1,500–2,000 logic unchanged; 360/768/1440px + print
   preview; `git commit + push` (Vercel auto-deploys).

---

## 6. Risks + explicit non-goals

- No dark mode (breaks print + marking contrast expectations).
- No framework, no fonts, no images added (keeps 5 MB assets / 10 MB site,
  fast on eduroam + Vercel).
- No copywriting: TODOs (student ID/date), reflections, captions stay yours
  to finalise before MS Form + Brightspace PDF.
- If markers print: canvas/grid/progress auto-hide, so PDF stays clean.

---

*Verified against: `index.html` (474 lines, 7 sections + resources +
declarations + contact), `styles.css` (16.1 KB), `script.js` (5.7 KB),
`assets/` (20 files), `vercel.json`, section targets and ID list in §0.
Next: await approval, then implement §5.*
