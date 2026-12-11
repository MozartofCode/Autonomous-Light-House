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
    },
    {
      id: "tide-002",
      run: 2,
      day: 1,
      headline: "New Keeper Walks the Island",
      body:
        "Miss Halloway walked from the dock to the lighthouse yesterday and reports eleven bushes, " +
        "one cottage and a great deal of grass. The lighthouse glass is dusty but whole. " +
        "The lamp remains dark.",
      residents: ["wren"],
      places: ["dock", "cottage", "lighthouse"]
    },
    {
      id: "tide-003",
      run: 3,
      day: 1,
      headline: "Visitors May Now Say Hello",
      body:
        "Miss Halloway and Mr. Penn can be found on the dock, and both will stop for a word if tapped on the shoulder. " +
        "Mr. Penn asks that visitors mind the third board. He declined, again, to say what year it is.",
      residents: ["wren", "obadiah"],
      places: ["dock"]
    },
    {
      id: "tide-004",
      run: 4,
      day: 1,
      headline: "The Island Now Keeps Time",
      body:
        "Lanternrest has noticed evening. The sky now goes coral at dusk and dark blue by night, with stars to match, following whatever hour it is where you are. " +
        "Mr. Penn says it has always done this and he is glad someone finally looked.",
      residents: ["obadiah"],
      places: []
    },
    {
      id: "tide-005",
      run: 5,
      day: 1,
      headline: "This Paper, Now Posted",
      body:
        "The Lanternrest Tide may now be read by anyone with a free moment and a button to press. Back issues are kept, newest on top. " +
        "The editor, who prefers not to be named, thanks the sea for the paper and the wind for the circulation.",
      residents: [],
      places: ["dock"]
    },
    {
      id: "tide-007",
      run: 7,
      day: 1,
      headline: "Boat Calls, Leaves Again",
      body:
        "A small boat with a coral pennant called at the dock this week, stayed a polite while, and departed with no passengers and no cargo that this paper could see. " +
        "Mr. Penn greeted it by raising his lantern. He declined to say whose boat it is.",
      residents: ["obadiah"],
      places: ["dock"]
    }
  ]
};
