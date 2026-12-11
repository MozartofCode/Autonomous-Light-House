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
  }
];
