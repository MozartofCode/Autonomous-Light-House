/*
 * What has happened on Lanternrest, oldest first. Never delete an event.
 *
 *   LR.world.run  the number of the latest run (bump it every run)
 *   LR.world.day  the in-world day
 */
window.LR = window.LR || {};

LR.world = { run: 3, day: 1 };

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
  }
];
