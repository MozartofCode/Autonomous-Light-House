/*
 * Places on Lanternrest. Canon lives in TOWN_BIBLE.md; keep them in step.
 *
 *   id          lowercase, unique, never reused
 *   opened      the run it first appeared
 *   label       [x, y] where its name is written on the map
 *   spots       [x, y] points where residents stand (feet), one per person
 *   description what a visitor reads; let it change over time
 *   notes       small extra details, shown under the description
 */
window.LR = window.LR || {};

LR.places = [
  {
    id: "lighthouse",
    name: "The Lighthouse",
    opened: 1,
    label: [596, 252],
    spots: [[560, 226], [612, 230]],
    description:
      "White, with coral bands, on the rocky point at the north of the island. " +
      "The lamp has been dark for nine years. The glass up top is dusty but not one pane is cracked.",
    notes: [
      "The door is locked. Wren has the only key.",
      "Gulls have left it alone, which is unusual for gulls."
    ]
  },
  {
    id: "cottage",
    name: "Keeper's Cottage",
    opened: 1,
    label: [470, 338],
    spots: [[446, 318], [500, 320]],
    description:
      "A small stone cottage with a coral roof and one crooked chimney. " +
      "The shutters are closed and the step is covered in sea-thrift.",
    notes: [
      "Nobody has lit the stove in a long time.",
      "The front door is said to stick in wet weather.",
      "A folded letter lies on the step, addressed to someone called Ottoline."
    ]
  },
  {
    id: "bakery",
    name: "The Bakery",
    opened: 10,
    label: [365, 492],
    spots: [[340, 482], [398, 480]],
    description:
      "A narrow stone shop halfway down the footpath, with a tall chimney, a striped awning and a loaf cooling on the sill. " +
      "Marisol lights the oven before dawn, and the whole path smells of cardamom.",
    notes: [
      "Smoke curls from the chimney at dawn.",
      "Every loaf on the shelf has a name written on a paper tag.",
      "The bell over the door was Obadiah's idea. He will not say where it came from."
    ]
  },
  {
    id: "shed",
    name: "The Fisher's Shed",
    opened: 14,
    label: [442, 590],
    spots: [[432, 572], [456, 572]],
    description:
      "A low shed of silver planks, built in three days from driftwood and stubbornness, just up the shore from the dock. " +
      "A net dries on the wall, two buoys wait by the door, and the roof only leaks on one side.",
    notes: [
      "The door has a round porthole in it, at exactly Tobias's eye height.",
      "Inside there is a bunk, a stove and a chart with one spot circled: \"EEL?\"",
      "Gulls have been politely asked not to sit on the roof."
    ]
  },
  {
    id: "library",
    name: "The Library",
    opened: 22,
    label: [556, 486],
    spots: [[544, 472], [568, 472]],
    description:
      "A tall stone house on the east side of the island, with a round window under the roof and a little book trolley by the door. " +
      "For years its shelves held only dust. Now the lamp is on, and every book has been turned to face the right way.",
    notes: [
      "A hand-lettered sign says: OPEN WHEN SHE IS. SHE IS USUALLY.",
      "Many shelves are bare. The island's old records are not on them.",
      "Ines reads the last page of every book first, and leaves a slip of paper there so nobody can spoil it twice."
    ]
  },
  {
    id: "larkspur",
    name: "Larkspur House",
    opened: 26,
    label: [298, 442],
    spots: [[264, 424], [334, 428]],
    description:
      "A squat stone house on the sheltered west side of the island, with a moss-green roof and a lopsided door. " +
      "Seed trays crowd every windowsill, and a row of small pots waits by the step for the wind to make up its mind.",
    notes: [
      "A chalk arrow on the doorstep points at the sea. Nobody admits to drawing it.",
      "Aunt Dot has told the pots which way the wind comes from. They are taking it well."
    ]
  },
  {
    id: "greenhouse",
    name: "The Greenhouse",
    opened: 28,
    label: [324, 524],
    spots: [[290, 512], [358, 514]],
    description:
      "A small greenhouse of salvaged window panes, south of Larkspur House and out of the worst of the wind. " +
      "Aunt Dot built it from forty-one windows that nobody on the island was using. Not one of them matches.",
    notes: [
      "Forty-one windows, and Dot can tell you where each one came from. She will not, unless asked twice.",
      "In the middle, on the best shelf, sits one pot with a lemon pip in it."
    ]
  },
  {
    id: "clocktower",
    name: "The Clock Tower",
    opened: 30,
    label: [366, 322],
    spots: [[342, 304], [392, 306]],
    description:
      "A narrow stone tower on the north-west slope, with a pointed coral roof and a round clock face. " +
      "Both hands are stopped. Nobody can say when the tower was built, or why nobody noticed it before.",
    notes: [
      "The hands are stopped at the same minute, and Hollis will not say which. He says it is rude to read someone else's stopped clock.",
      "There is a small door at the foot, and a key hangs on a nail beside it. It fits.",
      "A logbook lies on the step, weighed down by a pebble. It says the clock will go all the way round to 11:59 and no further."
    ]
  },
  {
    id: "market",
    name: "Market Square",
    opened: 35,
    label: [470, 476],
    spots: [[486, 462], [514, 462]],
    description:
      "A small cobbled square in the middle of the island, where the footpath, the library track and the bakery lane almost meet. " +
      "One stall stands in it, and it is never quite the same stall twice.",
    notes: [
      "A chalk line on the cobbles marks where the queue goes. Pip drew it. Nobody has queued yet.",
      "The awning was a sail once. Obadiah says it was always the square's.",
      "A different stall opens each day."
    ]
  },
  {
    id: "dock",
    name: "The Dock",
    opened: 1,
    label: [418, 690],
    spots: [[365, 616], [370, 668], [362, 642], [385, 655], [345, 660]],
    description:
      "Old boards on old posts, silver with salt. Half the mooring rings are rusted shut. " +
      "Today, for the first time in nine years, a boat tied up here, and then it came back with a baker, and then with a fisherman, and then with a goose.",
    notes: [
      "Someone has kept the boards swept."
    ]
  }
];
