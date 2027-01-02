/*
 * What has happened on Lanternrest, oldest first. Never delete an event.
 *
 *   LR.world.run  the number of the latest run (bump it every run)
 *   LR.world.day  the in-world day
 */
window.LR = window.LR || {};

LR.world = { run: 36, day: 1 };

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
    id: "unsent-letter",
    run: 6,
    day: 1,
    text:
      "With no post office and no postman, Wren wrote to Ottoline Reed anyway and left the letter on the cottage step, " +
      "weighted down with a pebble. She told no one where she was going, except, it seems, the island.",
    residents: ["wren"],
    places: ["cottage"]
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
  },
  {
    id: "quiet-day",
    run: 8,
    day: 1,
    text:
      "Nothing much happened on Lanternrest, which Obadiah said was the best kind of day. The gulls reorganised the dock posts. " +
      "Wren swept sand off the cottage step and left the letter exactly where it was.",
    residents: ["wren", "obadiah"],
    places: ["dock", "cottage"]
  },
  {
    id: "marisol-arrives",
    run: 9,
    day: 1,
    text:
      "The coral-pennant boat came back, and this time somebody got off. Marisol Quint, baker, stepped onto the dock with a sack of flour, " +
      "a tin of cardamom and a loaf named Gerald. Obadiah took her flour sack without being asked.",
    residents: ["marisol", "obadiah"],
    places: ["dock"]
  },
  {
    id: "bakery-opens",
    run: 10,
    day: 1,
    text:
      "Marisol found the narrow stone shop halfway down the footpath, looked up its chimney, and said it would do. " +
      "By the next dawn there was smoke, and the whole path smelled of cardamom. Obadiah ate the first loaf standing up.",
    residents: ["marisol", "obadiah"],
    places: ["bakery"]
  },
  {
    id: "tobias-arrives",
    run: 13,
    day: 1,
    text:
      "The coral-pennant boat came in a third time. Tobias Fenn, fisherman, stepped off with a rod, a bucket and a hat his sister knitted. " +
      "A gull landed on the nearest post. He told it, politely, that it was not invited.",
    residents: ["tobias", "obadiah"],
    places: ["dock"]
  },
  {
    id: "shed-built",
    run: 14,
    day: 1,
    text:
      "Tobias found a pile of driftwood above the tideline and a hammer in the cellar of nobody's house. " +
      "Three days later there was a shed. It leans slightly toward the sea, which he says is on purpose.",
    residents: ["tobias"],
    places: ["shed"]
  },
  {
    id: "weather-turns",
    run: 15,
    day: 1,
    text:
      "For the first time the island had weather that was not just 'nice'. Fog came in off the water and sat on the dock until Obadiah " +
      "said it could stay if it kept its voice down; the next afternoon it rained, and the bakery smoke rose anyway.",
    residents: ["obadiah", "marisol"],
    places: ["dock", "bakery"]
  },
  {
    id: "daytime-stars-retired",
    run: 16,
    day: 1,
    text:
      "Somebody noticed that the stars had been twinkling all day, unseen, and asked them to wait for dusk. They agreed, and the sky was quieter for it.",
    residents: ["obadiah"],
    places: ["dock"]
  },
  {
    id: "admiral-arrives",
    run: 18,
    day: 1,
    text:
      "Nobody saw a goose board the coral-pennant boat, but one stepped off it as if she had paid. She looked at the dock, at the gulls, " +
      "and at Wren's pencil. By the time the boat had left, the pencil had too.",
    residents: ["admiral", "wren", "obadiah"],
    places: ["dock"]
  },
  {
    id: "lost-and-found",
    run: 19,
    day: 1,
    text:
      "A crate turned up on the dock with a ledger in it. It lists what Admiral has taken: a pencil, a spare bobber, and one paper tag that was returned. " +
      "Nobody will say who started the ledger. Obadiah is the only one with ink on his thumb.",
    residents: ["obadiah", "admiral", "marisol", "tobias"],
    places: ["dock"]
  },
  {
    id: "dock-calendar",
    run: 21,
    day: 1,
    text:
      "A calendar for one year hangs on the dock post. Every month has been crossed out, and then crossed out again, and again. " +
      "Obadiah says it was there when he got here. He has not said when that was.",
    residents: ["obadiah", "wren"],
    places: ["dock"]
  }
  ,{
    id: "ines-arrives",
    run: 22,
    day: 1,
    text:
      "The coral-pennant boat came in a fourth time. Ines Okafor, librarian, stepped off with a crate of books and a stamp that says RETURNED. " +
      "She looked at the empty stone house on the east side of the island and said, \"That will do.\" By evening the lamp in its round window was lit.",
    residents: ["ines", "obadiah"],
    places: ["dock", "library"]
  }
  ,{
    id: "pip-dot-arrive",
    run: 26,
    day: 1,
    text:
      "The coral-pennant boat came in a fifth time. Aunt Dot Larkspur stepped off with a sack of seed packets, and Pip, aged ten, stepped off holding a stub of chalk. " +
      "They chose a squat stone house on the sheltered west side. By dusk there was a chalk arrow on the doorstep, and nobody would say who had drawn it.",
    residents: ["pip", "dot", "obadiah"],
    places: ["dock", "larkspur"]
  }
  ,{
    id: "greenhouse-built",
    run: 28,
    day: 1,
    text:
      "Aunt Dot built a greenhouse south of Larkspur House out of forty-one windows nobody was using. None of them match. " +
      "On the best shelf she set one pot with one lemon pip in it, and told it the wind was from the west.",
    residents: ["dot", "pip"],
    places: ["greenhouse", "larkspur"]
  }
  ,{
    id: "hollis-arrives",
    run: 30,
    day: 1,
    text:
      "The coral-pennant boat came in a sixth time. Hollis Vane, clockmaker, stepped off four minutes before it touched the dock. " +
      "He walked up the island to a tower nobody had mentioned, looked at its stopped clock face and said, \"Ah. There you are.\"",
    residents: ["hollis", "obadiah"],
    places: ["dock", "clocktower"]
  }
  ,{
    id: "clock-wont-pass",
    run: 31,
    day: 1,
    text:
      "Hollis wound the tower clock and watched both hands climb to a minute before twelve and stop. He pushed them past. They came back. " +
      "He wrote it all in a logbook and left it on the step, and Obadiah, passing, said it was a good clock.",
    residents: ["hollis", "obadiah"],
    places: ["clocktower"]
  },{
    id: "night-of-lanterns",
    run: 34,
    day: 1,
    text:
      "On the last night of the month, everyone wrote one wish on paper and set it afloat in a small lantern. " +
      "Obadiah's said only a date, crossed out. Admiral's was one honk, and nobody had to translate it.",
    residents: ["obadiah", "admiral", "wren"],
    places: ["dock"]
  },{
    id: "market-opens",
    run: 35,
    day: 1,
    text:
      "A cobbled square appeared between the bakery and the library, with one stall and one awning that had once been a sail. " +
      "By the end of the week it had held six different stalls, and nobody could say who had set them up.",
    residents: ["marisol", "dot", "tobias", "ines", "hollis", "pip", "admiral"],
    places: ["market"]
  },{
    id: "sound-arrives",
    run: 36,
    day: 1,
    text:
      "Somebody left a small button in the corner that says Sound: off. Pressed, the island gets waves, gulls and rain. " +
      "Tobias says the gulls are louder on the island than in the button. Obadiah says nothing, and that is also a sound.",
    residents: ["tobias", "obadiah"],
    places: ["dock"]
  }
];
