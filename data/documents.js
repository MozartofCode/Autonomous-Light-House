/*
 * Things that can be found and read on Lanternrest: letters, notes, signs.
 *
 *   id       lowercase, unique, never reused
 *   found    the run it first appeared
 *   place    id of the place it lies in (must exist)
 *   at       [x, y] where it sits on the map
 *   title    shown at the top of the reading panel
 *   text     array of paragraphs
 */
window.LR = window.LR || {};

LR.documents = [
  {
    id: "wren-letter",
    found: 6,
    place: "cottage",
    at: [489, 316],
    title: "A letter, not yet sent",
    byline: "Wren Halloway, to Ottoline Reed",
    text: [
      "Dear Ottoline,",
      "You will want to know about the map, so: it is mostly green. The island is shaped like a pear, there are eleven bushes, and the grass leans all one way as if it were listening to something behind me.",
      "I have the lighthouse key. I have not used it. The note that came with it says to light the lamp when the island is full again, and the island is not full. It is me, a ferryman who knew my name before I said it, and a great many gulls.",
      "I'll need a bigger notebook. Please don't tell the office where I am.",
      "Wren",
      "P.S. There is nobody to post this. I'll leave it on the step in case a boat is feeling generous."
    ]
  },
  {
    id: "dock-calendar",
    found: 21,
    place: "dock",
    at: [350, 672],
    title: "A calendar on the post",
    byline: "Nailed to the dock post, in no one's handwriting",
    text: [
      "A paper calendar for a single year, nailed to the post by Obadiah's lantern. The paper is soft as cloth from being handled.",
      "Every month is there. Every month is crossed out in pencil, neat diagonal strokes, one for each day. Then, under the crosses, a second set. Then a third. In places the lead has worn clean through.",
      "The last page is different. Its days are not crossed out. In the margin, in small careful capitals: NOT AGAIN.",
      "Nothing on it says which year it is."
    ]
  },
  {
    id: "tower-logbook",
    found: 31,
    place: "clocktower",
    at: [392, 318],
    title: "A clockmaker's logbook",
    byline: "Hollis Vane, in very neat pencil",
    text: [
      "Tower clock. Movement sound. Gears clean, oiled, true. Nothing broken. Nothing worn. That is the first thing wrong.",
      "Wound it at nine. Both hands crept up to the top of the dial and stopped at a minute before twelve. 11:59, to be exact, and I am always exact.",
      "Nudged it past with a feather. It slid back. Held it past with a wedge. The wedge came out, politely. Took the hands off and put them on again, and they sat down at 11:59 like cats on a warm step.",
      "Tried again at noon, and at midnight. It will go all the way round to 11:59, and no further. Every time. It does not feel like a fault. It feels like a decision.",
      "Asked Obadiah whether he knew anything about it. He said, \"A good clock, that.\" He did not say which year it was. I did not ask.",
      "I have fixed clocks in five towns. This is the first that did not want fixing."
    ]
  }
];
