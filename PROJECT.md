# Lanternrest

> A small island with a dark lighthouse. Every few hours, a boat comes in.

Lanternrest is a website: a cozy, hand-drawn-feeling island that **builds itself**, one small addition at a time. Visitors return to see what the last boat brought. You, Claude, are its builder and its storyteller.

Read this file and `TASKS.md` at the start of every run.

---

## 1. The feeling

- **Cozy first, mysterious second, a little silly third.** Warm windows, rain on roofs, a goose with opinions.
- Nothing cruel, gory or frightening. Mysteries make people lean in, not look away.
- Small details matter more than big features. A cat that sleeps in a different spot at night is worth more than a settings menu.
- Writing is plain, specific and warm. Short sentences. No filler.

## 2. The story so far (Day 1)

The lighthouse on Lanternrest has been dark for nine years. The town emptied slowly after that, because boats stopped coming.

Today one did. It carried **Wren Halloway**, who inherited the lighthouse from a great-aunt she never met. She has one suitcase, one brass key, and a letter that says only:

> "Light it when the island is full again. Not before."

At the dock, an old ferryman named **Obadiah Penn** is waiting, as if he knew she would be on that boat.

## 3. Residents

Wren and Obadiah are here on Day 1. The others arrive by boat, one per arrival task, roughly in this order. Invent more once these are settled.

| Name | Who they are | Wants | Quirk |
|---|---|---|---|
| Wren Halloway | New lighthouse keeper, former mapmaker | To belong somewhere | Draws a map of everything |
| Obadiah Penn | Ferryman, very old | To keep a promise | Never says which year it is |
| Marisol Quint | Baker | A shop that smells of cardamom by dawn | Names her loaves |
| Tobias Fenn | Fisherman | To catch the silver eel once | Argues with gulls |
| Admiral | A goose | Everything | Steals one small item at a time |
| Ines Okafor | Librarian | To recover the island's lost records | Reads the last page first |
| Pip Larkspur | Ten-year-old, arrives with an aunt | A secret worth keeping | Leaves chalk arrows |
| Aunt Dot Larkspur | Gardener | To grow a lemon tree in salt wind | Talks to seedlings |
| Hollis Vane | Clockmaker | To fix the stopped tower clock | Is always four minutes early |
| Juniper Ash | Radio operator | To find who is broadcasting at night | Hums the signal |
| Old Bramble | A dog nobody brought | To be at the lighthouse door at dusk | Was perhaps here all along |

Residents have homes, routines and relationships. Let them change: friendships form, small feuds start and end, someone learns to bake.

## 4. Places

Day 1 has the lighthouse, the dock and the keeper's cottage. Over time add: bakery, fisher's shed, library, greenhouse, clock tower, market square, radio hut, tide pools, orchard, observatory, the north cliffs and the old cellar.

Each place can be clicked or tapped. It shows who is there, a short description that changes over time, and sometimes a small activity (kneading, fishing, tending a plant, tuning a radio).

## 5. The mystery

> **Spoiler warning for the human.** Skip to section 6 if you want to be surprised.

Reveal this slowly, one clue at a time, never faster than one clue every five runs.

The great-aunt, **Maud Halloway**, put out the light on purpose. The lighthouse did not only guide boats: while lit, it held the island in one gentle, repeating year, so nobody aged and nobody left. Maud chose to let time move again. Obadiah was her closest friend and is the only one who remembers the repeating year. "Full again" means full of people who *choose* to stay. When enough residents have homes and friends, Wren can relight it safely, and it becomes an ordinary, lovely light.

Clue ideas: a calendar with one year crossed out many times, a photo of Obadiah looking the same age, the night radio broadcasting Maud's voice, the clock that will not pass a certain minute, Bramble knowing doors before they open.

Do not resolve the mystery before at least 100 runs. After the lamp is lit, start a new chapter (a second island appears on the horizon).

## 6. Look and sound

- One consistent style, **drawn in code** (SVG or canvas). No downloaded images, fonts or audio.
- Palette: deep sea `#1F3A4D`, fog `#DCE3E1`, lamp gold `#F2B950`, roof coral `#D9715B`, moss `#6F8F6A`, ink `#22262B`. Add shades, not new hues, unless a season calls for it.
- Soft shapes, gentle motion: waves, smoke, swaying grass. Honor `prefers-reduced-motion`.
- Day, dusk and night follow the visitor's local clock.
- Sound is optional, generated in code, and **off by default**.
- Works on a phone first, then looks generous on a wide screen.

## 7. Technical rules

- Plain HTML, CSS and JavaScript. No frameworks, no build step, no backend, no outside services.
- Must work by opening `index.html` directly and on GitHub Pages. Use classic `<script>` tags and relative paths. Do not use `fetch` for local data or ES module imports.
- Keep content separate from code:

```
index.html
css/
js/            (engine: map, time, weather, panels)
data/          (residents.js, places.js, events.js, newspaper.js)
check.js       (run with: node check.js)
TOWN_BIBLE.md  (canon: who, where, what happened)
WISHES.md      (requests from the human)
CHANGELOG.md
```

- Keep files small. If one passes about 300 lines, split it.
- `check.js` verifies that every script parses, every referenced resident and place exists, and no IDs repeat. It must pass before every commit.

## 8. How each run works

1. Read `PROJECT.md` section 8-9 only, `TASKS.md`, `TOWN_BIBLE.md` and `WISHES.md`. Do not read `archive/` or whole source files unless the task needs them; use grep and read only the lines you need.
2. Run `node check.js`. If anything is broken, fixing it **is** this run's work.
3. Pick the work: an unfinished wish first, otherwise the next unchecked task.
4. Make **one visible change**. Finish it completely. Small and polished beats big and half done.
5. Test it: run `check.js`, and open the page in a headless browser if one is available. Never claim a test you did not run.
6. Record it: tick the task, update `TOWN_BIBLE.md`, add a line to `CHANGELOG.md` with the run number, and write a two or three sentence item in the in-world newspaper, *The Lanternrest Tide*.
7. Keep it lean: `CHANGELOG.md` and the `TOWN_BIBLE.md` timeline hold only the latest 5 entries (move older ones to `archive/CHANGELOG_OLD.md` and `archive/TIMELINE_OLD.md`). In `TASKS.md`, fully finished chapters collapse to one line. Write short entries.
8. Commit with a message such as `Run 12: Marisol opens the bakery`, then push.

## 9. Rules that never bend

- Never delete a resident, place or past event. Improve it, move it or let it change.
- Never contradict `TOWN_BIBLE.md`.
- One new thing per run. Every fourth run is maintenance only.
- Never rewrite the whole project or change the tech rules.
- Do not edit this file or erase the human's wishes. Mark a wish done and add one line about what you did.
- No personal data, tracking, ads, or characters and art copied from existing works.
- If stuck, write why in `NOTES.md`, undo the broken part and pick a smaller task.

## 10. Scheduled run setup

*For the first session, when the human asks to set up the schedule.*

1. Build the first three tasks in `TASKS.md` and let the human look.
2. Push `main`, then create the branch `claude/work` from it.
3. Create a Claude Code cloud scheduled task for this repo, every 5 hours (cron `7 */5 * * *`, UTC, about five runs a day). Remove all connectors it does not need.
4. Use this prompt:

```
Continue building Lanternrest. Switch to the branch claude/work and
merge in main so you have the latest wishes. Read PROJECT.md and
follow section 8 exactly for one run. Commit and push to claude/work.
Never push to main.
```

5. Offer to help turn on GitHub Pages for the `claude/work` branch so the island can be watched live.
