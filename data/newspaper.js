/*
 * The Lanternrest Tide, the island's newspaper. One item per run, oldest first.
 * Two or three sentences each. Never delete an item.
 */
window.LR = window.LR || {};

LR.newspaper = {
  name: "The Lanternrest Tide",
  items: [
    {
      id: "tide-001",
      run: 1,
      day: 1,
      headline: "A Boat, At Last",
      body:
        "For the first time in nine years, a boat has tied up at the Lanternrest dock. " +
        "It carried one passenger, Miss Wren Halloway, the new keeper of the lighthouse. " +
        "Obadiah Penn, ferryman, says he was not surprised.",
      residents: ["wren", "obadiah"],
      places: ["dock"]
    }
  ]
};
