/*
 * The Night of Small Lanterns: wishes written on paper lanterns and set on the water.
 *
 *   id      short unique name
 *   by      resident id who wrote it
 *   at      [x, y] where it floats on the map (on the sea, off the shore)
 *   wish    what the paper says
 */
window.LR = window.LR || {};

LR.lanterns = [
  { id: "l-wren", by: "wren", at: [330, 640],
    wish: "Please let the island be full again. (I will count.)" },
  { id: "l-obadiah", by: "obadiah", at: [415, 655],
    wish: "Only a date, crossed out neatly. It is not the year." },
  { id: "l-marisol", by: "marisol", at: [250, 590],
    wish: "Cardamom by dawn. Also, for Gerald, a quiet shelf." },
  { id: "l-tobias", by: "tobias", at: [470, 640],
    wish: "One silver eel. I will not tell the gulls." },
  { id: "l-admiral", by: "admiral", at: [545, 600],
    wish: "HONK. (Translated by Obadiah: she wants everything. Gently.)" },
  { id: "l-ines", by: "ines", at: [212, 520],
    wish: "The records. Or at least the last page." },
  { id: "l-pip", by: "pip", at: [200, 450],
    wish: "A secret worth keeping. Medium size. Chalk-proof." },
  { id: "l-dot", by: "dot", at: [236, 380],
    wish: "One lemon. Small, sour, and entirely mine." },
  { id: "l-hollis", by: "hollis", at: [660, 480],
    wish: "One minute. The one after 11:59. Early, if possible." }
];
