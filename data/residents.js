/*
 * Residents of Lanternrest. Canon lives in TOWN_BIBLE.md; keep them in step.
 * Never delete a resident. Let them change instead.
 *
 *   id        lowercase, unique, never reused
 *   arrived   the run they reached the island (0 = already here)
 *   home      place id where they live (optional until they have one)
 *   location  place id where they are right now
 *   today     one or two sentences: what they are doing now
 *   about     short paragraphs about who they are
 *   sayings   things they might say; one is shown at random
 *   friends   resident ids
 *   routine   where they are by phase: {dawn|day|dusk|night: [placeId, what they are doing]}
 *   look      how the engine draws them (js/people.js)
 */
window.LR = window.LR || {};

LR.residents = [
  {
    id: "wren",
    name: "Wren Halloway",
    role: "Lighthouse keeper, newly arrived",
    arrived: 1,
    home: "cottage",
    location: "dock",
    wants: "To belong somewhere.",
    quirk: "Draws a map of everything.",
    today:
      "Standing on the dock with her suitcase, already sketching the coastline " +
      "on the back of her ferry ticket.",
    about: [
      "Wren used to draw maps of other people's towns. Then a letter came saying she owned a lighthouse.",
      "She inherited it from a great-aunt, Maud, whom she never met. She brought one suitcase, " +
      "one brass key, and a very short letter."
    ],
    sayings: [
      "\"Nobody told me it would be this green.\"",
      "\"I'll need a bigger notebook.\"",
      "\"Is it always this quiet, or is it being polite?\""
    ],
    friends: ["obadiah"],
    routine: {
      dawn: ["dock", "Watching the sun come up over the water, pencil already moving."],
      day: ["lighthouse", "Pacing around the dark lighthouse, counting steps for her map."],
      dusk: ["dock", "Back on the dock, comparing her map with the sunset."],
      night: ["cottage", "Writing by candlelight in the cottage, the suitcase still not unpacked."]
    },
    look: { skin: "fair", coat: "coral", hair: "bob", carry: "suitcase" }
  },
  {
    id: "obadiah",
    name: "Obadiah Penn",
    role: "Ferryman, very old",
    arrived: 0,
    home: "dock",
    location: "dock",
    wants: "To keep a promise.",
    quirk: "Never says which year it is.",
    today:
      "Waiting at the end of the dock with a lantern he has not lit. " +
      "He was there before the boat came into sight.",
    about: [
      "Obadiah has rowed the Lanternrest ferry for longer than anyone can say. " +
      "His coat has more patches than coat.",
      "He greeted Wren by name before she had given it."
    ],
    sayings: [
      "\"The lighthouse has waited nine years. It can wait an afternoon.\"",
      "\"What year is it? A good one, so far.\"",
      "\"Mind the third board. It has opinions.\""
    ],
    friends: ["wren", "marisol", "tobias", "ines"],
    routine: {
      dawn: ["dock", "Already at the end of the dock, as if he never left it."],
      day: ["dock", "Sweeping a board that was already clean."],
      dusk: ["dock", "Holding his unlit lantern and watching the lighthouse."],
      night: ["dock", "Still on the dock. Nobody has seen him leave it."]
    },
    look: { skin: "weathered", coat: "sea", hair: "cap-beard", carry: "lantern" }
  },
  {
    id: "marisol",
    name: "Marisol Quint",
    role: "Baker",
    arrived: 9,
    home: "bakery",
    location: "bakery",
    wants: "A shop that smells of cardamom by dawn.",
    quirk: "Names her loaves.",
    today:
      "Shaping dough in the doorway of her new bakery, a smudge of flour on her cheek. " +
      "The first batch is for Obadiah, who has been told not to say it is the best bread of his life.",
    about: [
      "Marisol Quint has baked in three towns and been asked to leave none of them. " +
      "She just likes a bigger oven than the world usually offers.",
      "She arrived on the coral-pennant boat with a sack of flour, a tin of cardamom and a loaf called Gerald."
    ],
    sayings: [
      "\"This is Gerald. He's had a long journey. Be kind.\"",
      "\"An island this green and not one bakery? Someone has been wasting the mornings.\"",
      "\"Give me a chimney and a week.\""
    ],
    friends: ["obadiah", "ines"],
    routine: {
      dawn: ["bakery", "Lighting the oven in the dark; the chimney is already smoking."],
      day: ["bakery", "Shaping dough in the doorway, flour on her cheek."],
      dusk: ["dock", "Down on the dock with the day's leftover loaves, for Obadiah."],
      night: ["bakery", "Asleep above the shop, Gerald on the shelf below."]
    },
    look: { skin: "medium", coat: "gold", hair: "bun", carry: "loaves" }
  },
  {
    id: "tobias",
    name: "Tobias Fenn",
    role: "Fisherman, newly arrived",
    arrived: 13,
    home: "shed",
    location: "shed",
    wants: "To catch the silver eel, once.",
    quirk: "Argues with gulls.",
    today:
      "Sitting on an upturned bucket at the end of the dock with a fishing rod across his knees, " +
      "explaining to a gull why it may not have his sandwich.",
    about: [
      "Tobias Fenn has fished every coast he could reach and heard about the silver eel on all of them. " +
      "Nobody he has met has seen it twice.",
      "He arrived on the coral-pennant boat with a rod, a bucket and a hat knitted by a sister who disapproves of his plans."
    ],
    sayings: [
      "\"That gull and I have an understanding. It is wrong, and I am right.\"",
      "\"One eel. Silver. I only need to see it once. Twice would be showing off.\"",
      "\"Does anyone here own a shed? I will pay in fish.\""
    ],
    friends: ["obadiah"],
    routine: {
      dawn: ["dock", "Casting off the end of the dock before the gulls are awake. They wake anyway."],
      day: ["shed", "Hammering the last plank of his new shed, then standing back to admire it."],
      dusk: ["dock", "Counting what he caught, which is one boot. He is counting it twice."],
      night: ["shed", "Asleep in the shed, the chart with its one circle pinned above the bunk."]
    },
    look: { skin: "fair", coat: "moss", hair: "wool-hat", carry: "rod" }
  },
  {
    id: "admiral",
    name: "Admiral",
    role: "Goose, in charge",
    arrived: 18,
    home: "dock",
    location: "dock",
    wants: "Everything.",
    quirk: "Steals one small item at a time.",
    today:
      "Marching up and down the dock with Wren's pencil held crosswise in her beak, " +
      "daring anyone to mention it.",
    about: [
      "Admiral is a white goose with an orange beak and the bearing of a retired naval officer. " +
      "Nobody knows where she came from. She did not ask permission.",
      "She takes one small thing at a time and keeps it somewhere only she knows. The first was Wren's pencil."
    ],
    sayings: [
      "\"HONK.\" (Obadiah says this means: the dock is hers now.)",
      "\"Honk, honk.\" (Tobias says this means: the gull started it.)",
      "\"...\" (She is looking at your pocket.)"
    ],
    friends: [],
    routine: {
      dawn: ["dock", "Inspecting the dock for anything unattended."],
      day: ["dock", "Marching up and down the dock with Wren's pencil held crosswise in her beak."],
      dusk: ["dock", "Standing very close to Tobias's bucket, apparently by coincidence."],
      night: ["dock", "Asleep on the end post, one eye open, the pencil nowhere to be seen."]
    },
    look: { kind: "goose", loot: "pencil" }
  }
  ,{
    id: "ines",
    name: "Ines Okafor",
    role: "Librarian, newly arrived",
    arrived: 22,
    home: "library",
    location: "library",
    wants: "To recover the island's lost records.",
    quirk: "Reads the last page first.",
    today:
      "Dusting a shelf and reading the last page of a book she has not started, " +
      "nodding as if it had confirmed something.",
    about: [
      "Ines Okafor has kept three libraries and lost none of their books. She believes an island with no records " +
      "is an island that has been told to forget something.",
      "She arrived on the coral-pennant boat with a crate of her own books, a ring of keys and a stamp that says RETURNED."
    ],
    sayings: [
      "\"Nine years of dust. Somebody has been very thorough about not reading.\"",
      "\"Don't tell me how it ends. I already know. I checked.\"",
      "\"Where are the island's records? Not on the shelves, which is the interesting part.\""
    ],
    friends: ["obadiah", "marisol"],
    routine: {
      dawn: ["library", "Unlocking the library door and turning the sign around."],
      day: ["library", "Dusting shelves and reading last pages."],
      dusk: ["bakery", "At the bakery, trading a borrowed cookbook for a warm loaf."],
      night: ["library", "Reading by a lamp in the round window, last page first."]
    },
    look: { skin: "deep", coat: "fog", hair: "crop-glasses", carry: "book" }
  }
];
