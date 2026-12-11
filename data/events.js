/*
 * What has happened on Lanternrest, oldest first. Never delete an event.
 *
 *   LR.world.run  the number of the latest run (bump it every run)
 *   LR.world.day  the in-world day
 */
window.LR = window.LR || {};

LR.world = { run: 7, day: 1 };

LR.events = [
  {
    id: "first-boat",
    run: 1,
    day: 1,
    text:
      "A boat came to Lanternrest for the first time in nine years. " +
      "Wren Halloway stepped off it with one suitcase. Obadiah Penn was waiting.",
    residents: ["wren", "obadiah"],
    places: ["dock"]
  },
  {
    id: "first-walk",
    run: 2,
    day: 1,
    text:
      "Wren walked the sandy path from the dock to the lighthouse and back, " +
      "counting bushes for her map. Eleven. The grass on the island grows in little tufts that lean with the wind.",
    residents: ["wren"],
    places: ["dock", "cottage", "lighthouse"]
  },
  {
    id: "dock-introductions",
    run: 3,
    day: 1,
    text:
      "Back on the dock, Obadiah told Wren to mind the third board, which has opinions. " +
      "He would not say what year he started rowing the ferry. \"A good one,\" was all he offered.",
    residents: ["wren", "obadiah"],
    places: ["dock"]
  },
  {
    id: "first-dusk",
    run: 4,
    day: 1,
    text:
      "The sky over Lanternrest turned coral, then ink. Wren sat on the dock with her notebook until she could no longer see the page. " +
      "Across the water, the lighthouse stayed dark, but the stars came out as if to keep her company.",
    residents: ["wren"],
    places: ["dock", "lighthouse"]
  },
  {
    id: "tide-pinned",
    run: 5,
    day: 1,
    text:
      "Somebody pinned the first four issues of The Lanternrest Tide to the dock post. Obadiah read them all twice and said the third board " +
      "had been treated unfairly in print. Nobody has admitted to writing the paper.",
    residents: ["obadiah"],
    places: ["dock"]
  },
  {
    id: "second-boat",
    run: 7,
    day: 1,
    text:
      "A small wooden boat with a coral pennant tied up beside the dock, waited as if for someone, and left again. " +
      "Nobody got off. Obadiah raised his unlit lantern to it, the way you would to a neighbour.",
    residents: ["obadiah"],
    places: ["dock"]
  }
];
