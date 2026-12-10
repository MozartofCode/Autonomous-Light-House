/*
 * What has happened on Lanternrest, oldest first. Never delete an event.
 *
 *   LR.world.run  the number of the latest run (bump it every run)
 *   LR.world.day  the in-world day
 */
window.LR = window.LR || {};

LR.world = { run: 1, day: 1 };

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
  }
];
