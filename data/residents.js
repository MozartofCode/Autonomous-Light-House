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
    friends: ["wren"],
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
    friends: ["obadiah"],
    look: { skin: "medium", coat: "gold", hair: "bun", carry: "loaves" }
  }
];
