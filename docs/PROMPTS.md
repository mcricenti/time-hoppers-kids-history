# Time Hoppers — Reusable Prompts

Here are two ready-to-use prompts:
1. **Master App Prompt** — if you ever want to recreate or expand the app architecture from scratch.
2. **Add a New History Segment Prompt** — copy and paste this anytime you want to generate a brand-new 5-day history topic (like Apollo 11, Dinosaurs, or Vikings) and drop it straight into `src/data/segments/`.

---

## 1. Master App Creation Prompt

```text
Build a tablet-first (iPad) daily history learning web app called "Time Hoppers" using Vite, React, and TypeScript, designed for two siblings aged 8 and 5.

Core Learning Design:
- Daily 8–10 minute sessions ("missions") organized inside discrete history segments (e.g., RMS Titanic, Ancient Egypt).
- Dual-age profile switcher in the top bar:
  - Age 8 Mode: rich historical detail, Word of the Day vocabulary, smart distractors, and timeline/matching challenges.
  - Age 5 Mode: shorter playful sentences, per-option read-aloud buttons, and automatic Web Speech API narration.
- Leitner Spaced Repetition System (SRS) with 5 boxes (1, 3, 7, 14, and 30 days) persisted in localStorage per child profile:
  - Due review cards automatically appear in urgency order as a quick Warm-Up before today's mission.
  - Missed quiz cards re-queue at the end of the session for remediation while remaining scheduled in Box 1 (tomorrow).
  - Segment mastery meter tracks Box 4–5 cards as Mastered.
- Engaging Visuals, Hotspots & Interactive Labs:
  - Storybook 16:9 artwork with multi-angle camera framing (`wide`, `left`, `right`, `center-zoom`, `top`, `bottom`), tappable scene hotspots, hands-on interactive widgets (Morse Code tapper, Royal Cartouche hieroglyph maker, size/depth comparators), and "Play Mini-Movie" auto-narration.
  - Parent Corner (gated behind a quick math check) to customize kid names/avatars, toggle Age-5 auto-narration, reset a single child's progress, and attach curated YouTube video URLs per mission.
```

---

## 2. Add a New History Segment Prompt (Copy & Paste)

Replace `[INSERT TOPIC HERE]` (e.g. `Apollo 11 Moon Landing` or `Medieval Knights & Castles`) and run:

```text
Create a new 5-day history segment file for the "Time Hoppers" kids history app on the topic: [INSERT TOPIC HERE].

Requirements:
1. Export a single TypeScript object matching `HistorySegment` in `src/types/history.ts` (including `era`, `yearsAgoLabel`, and `regionLabel`).
2. Include 5 daily missions (Day 1 to Day 5), each taking 8–10 minutes total, with `locationLabel` and `yearLabel`.
3. Every mission must have:
   - 4 story slides using varied `cameraFocus` (`'wide' | 'left' | 'right' | 'center-zoom' | 'top' | 'bottom'`), interactive `hotspots` on Slide 1, a `vocab` Word of the Day spotlight, and both `textAge8` and `textAge5`.
   - 4 spaced-repetition quiz questions mixing `multiple-choice`, `true-false` ("Fact or Fib"), `match` (3 pairs), and an `order` chronological puzzle on Day 5.
   - Globally unique `cardId` strings for every question (verified by `src/data/segments/segments.test.ts`), and `promptAge8` / `promptAge5` must always share the exact same `correctOptionId` or `correctBool`.
4. Keep tone joyful, respectful, and exciting — never graphic or scary for a 5-year-old.
5. Add 16:9 storybook illustrations under `public/scenes/<id>.jpg`, register `IllustrationId` in `src/types/history.ts` and `src/components/SceneIllustration.tsx`, and append the segment to `SEGMENTS` in `src/data/segments/index.ts`.
```
