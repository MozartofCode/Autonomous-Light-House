/*
 * The lost-and-found crate on the dock: things Admiral has taken, as Obadiah records them.
 *
 *   id      lowercase, unique, never reused
 *   run     the run it was taken
 *   owner   id of the resident it belongs to (must exist)
 *   what    short name of the thing
 *   status  "taken" (Admiral still has it) or "returned"
 *   text    one or two sentences
 */
window.LR = window.LR || {};

LR.lostfound = {
  note: "Obadiah's crate. A card on the lid says LOST, FOUND, OR TAKEN. ASK THE GOOSE LAST.",
  items: [
    { id: "wrens-pencil", run: 18, owner: "wren", what: "A pencil", status: "taken",
      text: "Short, yellow, well chewed at one end. Admiral carries it everywhere and will not say why. Wren has stopped asking nicely." },
    { id: "gerald-tag", run: 19, owner: "marisol", what: "A paper tag that says GERALD", status: "returned",
      text: "Found in the crate this morning, a little damp. Gerald is not for sale and, it seems, not for stealing either. Marisol tied it back on herself." },
    { id: "spare-bobber", run: 19, owner: "tobias", what: "A spare red-and-white bobber", status: "taken",
      text: "Tobias swears he had two. Obadiah's ledger lists it as 'taken, probably'. A very pleased goose floats near the dock at dusk." }
  ]
};
