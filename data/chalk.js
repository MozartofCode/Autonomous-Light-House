/*
 * Pip's chalk trail: arrows on the grass that lead to a hidden spot.
 *
 *   id      lowercase, unique, never reused
 *   found   the run it first appeared
 *   place   id of the nearest place (must exist)
 *   at      [x, y] on the map
 *   angle   degrees the arrow points (0 = right, 90 = down)
 *   title   heading of the panel
 *   text    array of paragraphs
 *   tin     true for the hidden spot at the end of the trail
 */
window.LR = window.LR || {};

LR.chalk = [
  {
    id: "arrow-1",
    found: 27,
    place: "larkspur",
    at: [326, 424],
    angle: 250,
    title: "Chalk arrow, number one",
    text: [
      "A white chalk arrow on the stone beside the doorstep, drawn with a very steady hand. It points up the slope, away from the sea, as if the sea were only the first guess.",
      "Under it, in tiny letters: 1."
    ]
  },
  {
    id: "arrow-2",
    found: 27,
    place: "larkspur",
    at: [272, 380],
    angle: 320,
    title: "Chalk arrow, number two",
    text: [
      "Another arrow, on a flat grey rock above the shore. It is smudged at the tail, as though someone ran past it.",
      "It points on, toward the long grass. Under it: 2."
    ]
  },
  {
    id: "arrow-3",
    found: 27,
    place: "larkspur",
    at: [296, 346],
    angle: 350,
    title: "Chalk arrow, number three",
    text: [
      "The last arrow, on a patch of bare earth. It points straight at the big round bush ahead, and then, in case you are slow, there is a second, smaller arrow pointing at the first.",
      "Under it: 3. And under that: LOOK LOW."
    ]
  },
  {
    id: "pip-tin",
    found: 27,
    place: "larkspur",
    at: [326, 346],
    angle: 0,
    tin: true,
    title: "A tin under the bush",
    text: [
      "A flat tin with a lid, pushed into the roots where only a ten-year-old would reach. Inside: half a stick of chalk, a gull feather, a very good pebble, and a folded page.",
      "The page says: SECRETS I HAVE. 1. This tin. 2. Somebody sweeps the dock at night. I stayed up to see who. I fell asleep. Will try again. 3. The goose knows about this tin. (She has not said anything. That is how I know.)",
      "At the bottom, smaller: If you found this, you followed the arrows, so it is not a secret any more. It is a thing we both know. That is better. Put it back."
    ]
  }
];
