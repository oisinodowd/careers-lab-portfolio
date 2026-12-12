# Careers Lab Professional Portfolio — Template

Single-page, dependency-free template (`index.html` + `styles.css` + `script.js`) built to hit **every requirement** in `Careers Lab Portfolio (1).pdf` (Assignment 1, 50%, deadline **13 Dec**).

## 1. Plan & design choices (research-backed)

Research (2025–26 portfolio guidance: Intuit, Salari, Finch, Waida, AlgoMaster, CoreCV):

- **Flat single page with anchored sections** — recruiters skim in ~1 min; one page with sticky nav + “On this page” rail beats multi-page for <4 projects.
- **Positioning statement first** (hero: who you are / what you build / what you seek + stack + availability + CTAs). Required by all sources.
- **Case-study structure, not screenshots**: Problem → Role → Decision/Trade-off → Result → “What I’d do differently”. Adapted here as reflection prompts (Key message → Surprise → Challenge → Future influence) to match the marking rubric’s “reflection over description”.
- **Grouped skills, no % bars** — % bars are explicitly flagged as noise; grouping (Languages / Frameworks / Data & infra / Practices) lets screeners tick boxes in seconds.
- **Evidence beside every claim** — repo/demo/README, notes, photos, LinkedIn connections, certificates. Each reflection block has an adjacent `<figure>` slot.
- **Accessibility (WCAG 2.2 AA)**: semantic landmarks, skip link, visible focus, ≥4.5:1 contrast (navy/teal on white), keyboard-operable nav, `prefers-reduced-motion` respected, alt text on every image, responsive (tested 360px → desktop).
- **Branding**: navy `#18324a` (from module schedule) + teal `#0e7c7b` + amber `#f2a541`; system font stack (fast, no webfont dependency); 70ch measure; card layout with generous whitespace — “professional, consistent, navigable” per §1 rubric.
- **Print stylesheet** for the PDF Archive Copy to Brightspace (`@media print`: hides nav/counters, expands URLs, avoids breaking cards).

## 2. Requirements coverage map

| # | Section (weight) | Target | Template location | Must-include status |
|---|---|---|---|---|
| 1 | About me (20%) | 150–250w | `#about` + hero | ☐ LinkedIn (header/About/footer) · photo · bio · skills · interests · CV (optional) · contact |
| 2 | Learn more (10%) | 250–350w | `#values` | ☐ 3 values + example each + teamwork + career link |
| 3 | Learned from others (20%) | 450–600w | `#learning-from-others` | ☐ ≥4 speakers (prompts + evidence slots). Candidates from schedule: J. Hill, E. O'Brien, R. Lyons, B. Penzenstadler, P. Clarke, J. Savage, M. Burkley, residency talks |
| 4 | Profession & industry (10%) | 200–300w | `#industry` | ☐ Career Connect (Tines Day 2 Dec) expectations/learned/conversations/actions + hack-day gallery (6 of 46 photos pre-copied to `assets/`) |
| 5 | Beyond classroom (15%) | 250–350w | `#beyond` | ☐ 2–3 activities: contribution → impact on others → impact on you |
| 6 | Developed this year (15%) | 250–350w | `#development` | ☐ **Library Skills + Assignment Toolkit certificates (required)** + 1 technical item, S→L→A→N format |
| 7 | Where next (10%) | 200–300w | `#future` + `#resources` | ☐ Identity evolution, employer impression, gaps + 3–5 SMART goals table + 5–10 annotated resources |
| — | Declarations | — | `#declarations` | ☐ Plagiarism (signed) + AI declaration (tool + purpose; keep prompts/responses all year) |

Total reflection target **1,500–2,000 words** (excl. evidence/CV/appendices) — live counters per section + sticky total bar (`script.js`).

## 3. Fill-in order (fastest path)

1. Search `TODO` in `index.html` — replace every `[BRACKET]`; delete helper comments before submit.
2. Hero + `#about` (photo → `assets/headshot.jpg`, CV → `assets/CV-YourName.pdf`, LinkedIn URL ×3, positioning statement).
3. `#values` (3 values, 1 paragraph each).
4. `#learning-from-others` (4 talks minimum — pick ones you actually attended; add notes photos).
5. `#industry` (Career Connect reflection + rewrite 6 gallery captions; swap/add photos from `../Tines Hack Day Photos/` if you want different ones).
6. `#beyond` + `#development` (upload `evidence-library-skills.jpg`, `evidence-toolkit.jpg` + any certs).
7. `#future` (goals table) + `#resources` (5–10 links) + `#declarations` (sign + AI statement).
8. Check: all 8 checklist boxes ticked (left rail, saved in browser), total in 1,500–2,000, LinkedIn visible without scrolling.

## 4. Preview & submit

```bash
cd portfolio
python3 -m http.server 8000   # → http://localhost:8000
# Print to PDF: Cmd/Ctrl+P → Background graphics ON → Save as PDF → upload to Brightspace
```

Submit: **(a)** site URL via MS Form + **(b)** PDF archive to Brightspace. Keep LinkedIn link live.

## 5. Systematically filling in (next steps)

- Replace `assets/*.jpg` placeholders with real evidence (keep filenames or update `src`).
- Keep reflections concise: markers reward *connections between experience → learning → future goals*, not length.
- Suggested speaker picks mapping to the schedule file: `CareersLab Schedule.html` dates/speakers are pre-listed as `<h3>` defaults — just fill under the ones you attended.

## Assets

- `assets/tines-*.jpeg` — 6 curated Tines Hack Day photos (full set of 46 stays in `../Tines Hack Day Photos/`).
- Add: `headshot.jpg`, `CV-YourName.pdf`, `evidence-*.jpg` (talk notes, library/toolkit certs, beyond-classroom proof).
