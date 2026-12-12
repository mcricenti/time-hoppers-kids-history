# Time Hoppers — Daily Kids History Adventure

An iPad-friendly, 8–10 minute daily history learning app built for kids aged **8** and **5**, featuring **spaced repetition**, **mastery tracking**, **animated mini-movie storytelling**, and a modular segment library.

## Features
- **Kid Profiles (Age 8 & Age 5 Modes):** Switch profiles in one tap. Age 5 mode uses shorter playful language and automatic Web Speech API read-aloud narration.
- **8–10 Minute Daily Missions:** Each history world has 5 bite-sized daily chapters combining animated SVG story scenes ("Play Mini-Movie"), fun facts, and interactive quizzes.
- **Leitner Spaced Repetition & Mastery:** Every quiz question tracks a child's mastery box (`1 → 3 → 7 → 14 → 30 days`). Due cards surface automatically in a quick Warm-Up, and missed cards loop back before the mission badge is awarded.
- **Parent Corner:** Tap the gear icon (quick math gate `6 × 4 = 24`) to rename profiles, inspect per-child mastery stats, or attach kid-safe YouTube links to any mission.
- **iPad Home Screen Ready:** Includes PWA manifest and Apple meta tags. In Safari on iPad, tap **Share → Add to Home Screen** for a full-screen app experience.

## Included Starter Segments
1. **RMS Titanic (April 1912)** — 5 missions from Belfast shipyards & the Floating Palace to the iceberg night, RMS Carpathia's rescue, and Dr. Robert Ballard's 1985 discovery.
2. **Ancient Egypt (3100 BCE – 30 BCE)** — 5 missions covering the Nile River, Boy King Tut, the Great Pyramids & Sphinx, mummies & sacred cats, and hieroglyphics + the Rosetta Stone.

## Suggested Future Segments
See `src/data/futureSegments.ts` for 12 ready-to-build ideas:
1. Apollo 11 Moon Landing (July 1969)
2. Age of Dinosaurs & Fossil Hunters
3. Wright Brothers: First Flight (December 1903)
4. Medieval Knights & Castles
5. Ancient Greece & First Olympics
6. Vikings & Dragon Longships
7. Ancient Rome & Pompeii (79 CE)
8. Ancient China & Great Wall
9. Harriet Tubman & Freedom Trail
10. Lewis, Clark & Sacagawea (1804–1806)
11. California Gold Rush (1848–1855)
12. The Golden Spike Railroad (1869)

## Adding a New History Segment
1. Copy the prompt in [docs/PROMPTS.md](docs/PROMPTS.md) to generate a new segment file in `src/data/segments/<topic>.ts`.
2. Import and append it to `SEGMENTS` in `src/data/segments/index.ts`.

## Local Development
```bash
npm install
npm test
npm run dev
```
