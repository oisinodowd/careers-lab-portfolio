# Oisín O'Dowd

Sligo, Ireland · 089 441 6255 · oisinodowd22@gmail.com · linkedin.com/in/oisín-o-dowd-33268328a

## Profile

Immersive Software Engineering student at the University of Limerick, building across retrieval-augmented web apps, offline-first PWAs and computer vision. Works end to end — schema design, API, interface, tests and deployment — and is looking for a software engineering placement.

## Education

**University of Limerick** — Immersive Software Engineering (ISE) — Limerick, Ireland — 2026–2030 (expected)
Integrated BSc/MSc in which roughly half the degree is spent in paid industry residencies. Relevant coursework: CS4421 Problem Solving with Computers.

## Technical Skills

- **Languages:** Python, TypeScript, JavaScript, Java, C, SQL, Lua
- **Frameworks & libraries:** Next.js (App Router), React, Astro, Streamlit, Tailwind CSS, OpenCV, MediaPipe, pandas
- **Data:** PostgreSQL (Supabase), pgvector, SQLite, IndexedDB (Dexie)
- **Infrastructure & tooling:** Docker, AWS (ECS, CDK, S3, CloudFront), GitHub Actions, Git, Linux, Vercel
- **Spoken languages:** English, Irish

## Projects

**Philo — Retrieval-augmented philosophy study and debate platform**
*Next.js 15, TypeScript, Supabase/Postgres, pgvector, Tailwind CSS, OpenAI, Stripe, Deepgram*
- Designed a nine-migration Postgres schema for philosophers → works → chapters → passages, plus annotations, subscriptions and debate matches, with row-level security on every user-owned table.
- Built the RAG tutor: embed the question, cosine-match passages through a pgvector RPC, pass the top eight to GPT-4o-mini and validate with Zod — refusing to answer when retrieval confidence is low.
- Added five-persona AI debate judging, Stripe subscription webhooks with signature verification, Deepgram voice-note transcription and an energy system that rate-limits usage.

**MatchDay-GAA — Offline-first match recorder for Gaelic games**
*Next.js 16, React 19, TypeScript, Zustand, Dexie, Supabase, Recharts, PWA*
- Built a phone-first sideline recorder: team sheets, live scoring timeline, player and official management, and post-match reports for club games.
- Kept it working with no signal — match state persists to IndexedDB through Dexie, the app installs as a PWA via next-pwa, and Supabase handles auth and sync once the phone reconnects.
- Added drag-to-reorder events with soft delete and undo, plus a high-contrast "rain mode" for readability outdoors.

**LiftLogic — Powerlifting analytics and form analysis**
*Python, Streamlit, SQLite, pandas, NumPy, OpenCV, MediaPipe*
- Built a Streamlit dashboard that logs sets to SQLite, estimates 1RM with the Epley formula and charts PR and volume trends.
- Implemented a 5/3/1 program generator that derives working weights from a 90% training max, rounds to the nearest 2.5 kg plate and flags AMRAP sets.
- Wrote the joint-angle maths with arctan2 and a MediaPipe pose pipeline that tracks hip–knee–ankle depth live, declining to score frames below 0.5 landmark confidence.

**StudyFlow — Leaving Certificate study planner**
*React 18, TypeScript, Vite, Tailwind CSS, localStorage*
- Implemented 1/3/7/16/35-day spaced-repetition scheduling, flashcard and active-recall review, interleaved sessions and a Pomodoro timer over a typed client-side store with no backend.
- Built a CAO points calculator that selects the best six subjects and applies the Higher Level Maths bonus.

**Also built** — *a containerised MDX blog with RSS, sitemap and Open Graph metadata, deployed statically to S3/CloudFront and as an ECS container via CDK with GitHub Actions CI (University of Limerick module CS4421).*

## Experience

**Five Star Fun** — Go-Kart Operator — Sligo — 2 years
- Ran track sessions for public and group bookings, briefing drivers and enforcing safety procedures on a live track.
- Held the role for two years of weekend and holiday shifts while in school, dealing with the public directly and keeping sessions on schedule.

**Overstock** — Transition Year Work Experience — Sligo — 2 weeks
- Completed a two-week placement in a commercial technology environment, working alongside staff on day-to-day operations.

## Honours & Activities

- **All-Ireland Finalist** — second board on the school chess team that reached an All-Ireland final, and an individual All-Ireland finalist in Turbo Javelin.
- **Gaeltacht Cinnire** — supervised and mentored students on an Irish-language immersion course.
- **Papal Cross Award and John Paul II Award**, Summerhill College.
