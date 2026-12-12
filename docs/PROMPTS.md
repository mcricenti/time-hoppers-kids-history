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
  - Age 8 Mode: rich vocabulary, fun historical details, and timeline challenges.
  - Age 5 Mode: shorter playful sentences, big visual cues, and automatic Web Speech API read-aloud narration.
- Leitner Spaced Repetition System (SRS) with 5 boxes (1, 3, 7, 14, and 30 days) persisted in localStorage per child profile:
  - Due review cards automatically appear as a quick Warm-Up before today's mission.
  - Missed quiz cards re-queue at the end of the session so the child reaches mastery before earning their badge.
  - Segment mastery meter tracks Box 4–5 cards as Mastered.
- Engaging Visuals & Mini-Movie Mode:
  - Custom animated SVG illustrations for every story slide.
  - "Play Mini-Movie" mode that automatically narrates slides in sequence with captions and animations.
  - Optional Parent Corner (gated behind a quick math check) to customize kid names/avatars, inspect mastery stats, and attach curated YouTube video URLs per mission.
- Modular Segment Registry (`src/data/segments/index.ts`) so new history topics can be added as single files without touching UI code.
- PWA manifest and Apple iPad Home Screen meta tags for full-screen app usage on iPad.
```

---

## 2. Add a New History Segment Prompt (Copy & Paste)

Replace `[INSERT TOPIC HERE]` (e.g. `Apollo 11 Moon Landing` or `Medieval Knights & Castles`) and run:

```text
Create a new 5-day history segment file for the "Time Hoppers" kids history app on the topic: [INSERT TOPIC HERE].

Requirements:
1. Export a single TypeScript object matching the `HistorySegment` interface below.
2. Include 5 daily missions (Day 1 to Day 5), each designed to take 8–10 minutes total.
3. Every mission must have:
   - 3 engaging, historically accurate story slides with both `textAge8` (2–3 vivid sentences for an 8-year-old) and `textAge5` (1–2 playful, easy sentences for a 5-year-old), plus optional `funFact`.
   - 3 spaced-repetition quiz questions (`multiple-choice`, `true-false` phrased as "Fact or Fib", and at least one `order` chronological puzzle on Day 5).
   - Unique `cardId` strings for every question so Leitner spaced repetition tracks each concept independently.
   - Encouraging, kid-friendly explanations for both Age 8 and Age 5.
4. Keep tone joyful, respectful, and exciting — never graphic or scary for a 5-year-old.
5. For `illustrationId`, either pick from existing scenes or add a matching SVG case in `src/components/SceneIllustration.tsx`.
6. Register the new segment in `src/data/segments/index.ts`.

TypeScript Schema:
- HistorySegment: { id, title, era, subtitle, emoji, themeColor, accentColor, gradient, heroIllustrationId, descriptionAge8, descriptionAge5, missions }
- Mission: { id, dayNumber, title, subtitle, estimatedMinutes, badgeEmoji, badgeName, videoUrl?, slides, questions }
- StorySlide: { id, title, illustrationId, textAge8, textAge5, funFact? }
- QuizQuestion: { id, cardId, type: 'multiple-choice' | 'true-false' | 'order', promptAge8, promptAge5, options?, correctOptionId?, correctBool?, orderItems?, explanationAge8, explanationAge5 }
```
