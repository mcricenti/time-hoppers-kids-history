# Time Hoppers — Daily Kids History Adventure

An iPad-friendly, 8–10 minute daily history app for two kids (ages **8** and **5**), with spaced repetition, mastery tracking, storybook "mini-movies," and a small library of history worlds.

## Features
- **Two kid profiles:** Age 8 mode uses story text written at about a 3rd–4th grade reading level. Age 5 mode uses shorter, playful text.
- **Read-aloud for both kids:** Story slides and quiz questions are read aloud automatically for both profiles. Parents can turn this off in Parent Corner. A chosen family voice is used when one is set up; otherwise the device's built-in voice reads.
- **8–10 minute daily missions:** Each world has 5 daily chapters with storybook scenes, real photos, fun facts, and quizzes.
- **Play Lab in every world:** One hands-on picture simulation per world, where what the child does changes what happens (pull stones on dry or damp sand, build an arch and take the wood away, follow the North Star). Open it from the world's page or inside the matching lesson. It reads aloud and works offline.
- **Spaced repetition & mastery:** Each quiz card moves through review boxes (`1 → 3 → 7 → 14 → 30 days`).
- **Mixed daily review:** Every chapter opens with due facts from all the worlds, taking turns (up to 8 at age 8, up to 6 at age 5). When more than that are waiting, "Start Today's Mission" becomes a **Memory Day**: up to 12 questions (10 at age 5) and no new chapter. After two Memory Days the next chapter always opens, and any chapter can still be picked from its world (`src/utils/dailyPlan.ts`).
- **Missed facts keep coming back:** A fact missed in a chapter quiz returns as the same question, with fewer wrong choices, until it is right. In the end the child says the answer together with the app, so nobody gets stuck. The same question is reviewed again the next day.
- **Parent Corner:** Tap the gear icon and answer a grown-up math check (a new two-digit × one-digit problem each time; three misses pause it for 30 seconds). From there you can rename profiles, see mastery, switch read-aloud, add your own video link to any mission, and back up or restore progress.
- **Backups:** Progress is saved in the browser. Use **Parent Corner → Save Backup File** now and then, and **Restore From Backup** on a new device.
- **Small steps:** After each story scene comes one quick "You try!" question about that idea, before the next scene. These are practice and never change a review card.
- **Answer first, then choices:** Every question hides its choices until the child has said or typed an answer. Typed answers are never saved or sent anywhere.
- **Fresh questions:** Every fact can be asked at least three ways, and each review or replay moves on to the next one (`src/utils/freshQuestions.ts`). Fact or Fib is only used inside a lesson, because it is a coin flip. Every review has three or more choices.
- **Mastery takes days:** A right answer moves a card up only when it is new or its review day has come. Replaying a chapter early is extra practice. A miss always brings the card back tomorrow.
- **Words light up** as they are read aloud. With a family voice, or a device voice that doesn't report each word, the timing is an estimate.
- **Works offline:** After the first visit, the storybook pictures and app files are saved so missions work in the car. Videos still need internet.
- **Accessible:** Pinch-zoom works, the device's Reduce Motion setting is honored, and keyboard focus is visible.
- **iPad Home Screen ready:** In Safari, tap **Share → Add to Home Screen** for a full-screen app. This also helps Safari keep saved progress.

## History worlds
1. **RMS Titanic (1912)** — Belfast shipyard, life aboard, the iceberg night, the Carpathia rescue, and the 1985 discovery.
2. **Ancient Egypt (3100 BCE – 30 BCE)** — the Nile, pharaohs and King Tut, pyramids, mummies and cats, hieroglyphs and the Rosetta Stone.
3. **History of Texas** — the Caddo, the Alamo and the Republic, vaqueros and cattle drives, Spindletop, and Houston's Mission Control.
4. **Apollo 11 (1969)** — the Saturn V, the crew, landing on the Moon, the moonwalk, and splashdown.
5. **Vikings (793 – 1066 CE)** — longships, life on a Viking farm, runes and sagas, the voyage to North America, and Viking traders.
6. **Ancient China & the Great Wall (221 BCE – 1644 CE)** — the first emperor and the Terracotta Army, the Great Wall, silk and the Silk Road, great inventions, and the Forbidden City.
7. **The Inca Empire & Machu Picchu (1400s – 1500s)** — Cusco, roads and rope bridges, quipu knot records, mountain farming, and Machu Picchu.
8. **Ancient Greece & the First Olympics (776 – 146 BCE)** — Athens and the Parthenon, the Olympic Games, myths, great thinkers, and the agora.
9. **Wright Brothers: First Flight (1878 – 1909)** — the Dayton bike shop, gliders at Kitty Hawk, the wind tunnel, December 17, 1903, and what came next.
10. **Ancient Rome & Pompeii (753 BCE legend – 476 CE)** — the city of Rome, Roman builders, a day in Pompeii, the eruption of Vesuvius, and the digs that uncovered the town.
11. **Age of Dinosaurs & Fossil Hunters** — deep time and fossils, gentle giants, T. rex and Sue, Mary Anning, and the birds that are living dinosaurs.
12. **Medieval Knights & Castles** — building a castle, from page to knight, armor, life in the great hall, and the tournament.
13. **Harriet Tubman & the Freedom Trail (1822 – 1913)** — growing up in Maryland, her escape, the Underground Railroad, Civil War scout, and a life of helping.
14. **Lewis, Clark & Sacagawea (1803 – 1806)** — the Louisiana Purchase, up the Missouri, winter with the Mandan, crossing the Rockies, and the Pacific Ocean.
15. **The California Gold Rush (1848 – 1855)** — Sutter's Mill, the forty-niners, panning for gold, boomtowns, and statehood.
16. **The Golden Spike Railroad (1862 – 1869)** — two railroad companies, Chinese workers in the Sierra Nevada, the Great Plains, the ten-mile day, and Promontory Summit.
17. **The American Revolution (1765 – 1783)** — the 13 colonies and taxes, the Boston Tea Party, Paul Revere's ride, the Declaration of Independence, and George Washington's win.
18. **The American Civil War (1861 – 1865)** — a country divided over slavery, life in camp, Black soldiers and the fight for freedom, Gettysburg and Lincoln's speech, and Appomattox and Juneteenth.
19. **The Ancient Maya** — rainforest cities, pyramids and Pakal the Great, glyphs and the number zero, calendars and stars, chocolate and the ball game, and the Maya people today.
20. **Mesopotamia: The First Cities (about 3500 – 539 BCE)** — farming between two rivers, Uruk and the ziggurat of Ur, writing on clay, Enheduanna, Hammurabi's laws and Gilgamesh, and Babylon's blue Ishtar Gate.

Ideas for more worlds can go in `src/data/futureSegments.ts` (the Coming Soon list on the home screen hides itself when it is empty).

## Videos
Only videos that were checked to play the named video are included. Right now that is National Geographic's *Ancient Egypt 101* on Egypt Day 1. Other missions hide the video tab until a parent adds a link in Parent Corner. When adding a built-in video, use each video for one mission only (a test checks this).

## Content checks
- `src/data/segments/segments.test.ts` checks every world, mission, and quiz card.
- `src/sims/sims.test.tsx` plays every Play Lab simulation from start to finish and checks its words and pictures.
- `src/utils/readability.test.ts` keeps the age 8 story text at an average reading grade of 4.5 or lower.
- `src/utils/dailyPlan.test.ts` plays 90 days of missions and checks that most facts are mastered and new chapters keep opening.
- `src/utils/freshQuestions.test.ts` checks that every card has three or more versions and every scene has its "You try!" question.
- History facts were checked against sources such as NASA, the National Park Service, the British Titanic inquiry, and Lamar University's Spindletop museum.

## Adding a new history world
1. Use the prompt in [docs/PROMPTS.md](docs/PROMPTS.md) to draft `src/data/segments/<topic>.ts`.
2. Add it to `SEGMENTS` in `src/data/segments/index.ts`.
   Newer worlds keep their tap-through widgets as data in `src/data/widgets/`, and their storybook scenes as SVG in `art/scenes/` (rendered to `public/scenes/*.jpg`). Real photos and their credits go in `src/data/missionEnrichments.ts`, and every picture must also be listed in `public/sw.js`.
   Give the world a Play Lab simulation: add one file in `src/sims/` (copy a small one like `texas.tsx`), register it in `src/sims/index.ts`, name it in a slide's `simId`, and add a play-through to `src/sims/demos.fixture.ts`. The pictures are drawn in code, so nothing goes in `public/sw.js`.
3. Run `npm test` and fix anything it flags (reading level, card ids, and so on).
4. Add `src/data/fresh/<topic>.ts` with one new question for each pick-one or Fact or Fib card and a "You try!" for each scene, register it in `src/data/fresh/index.ts`, and add its simulation's memory question to `src/data/fresh/simQuestions.ts`. The tests say which cards or scenes still need one.

## Local development
```bash
npm install
npm test
npm run dev
```

Tests and a build run automatically on every push and pull request (see `.github/workflows/ci.yml`).
