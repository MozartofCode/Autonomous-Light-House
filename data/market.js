/*
 * The market square's rotating stall. One stall is open each day of the week
 * (by the visitor's local date; try ?stall=2 to see the third one).
 *
 *   keeper   resident id who runs it today
 *   name     what the sign says
 *   awning   colour of the stripe on the awning
 *   goods    what is laid out, drawn as small shapes: "loaves", "pots", "fish", "books", "gears", "chalk", "feathers"
 *   text     what a visitor reads
 */
window.LR = window.LR || {};

LR.stalls = [
  { keeper: "marisol", name: "Named Loaves", awning: "#D9715B", goods: "loaves",
    text: "Marisol's loaves sit in rows, each with a paper tag. Today's are called Gerald, Sunday Regret and Mildly Optimistic." },
  { keeper: "dot", name: "Seedlings, Gently", awning: "#6F8F6A", goods: "pots",
    text: "Dot's seedlings are priced by how much they complain. The mint is free. It has opinions about the price." },
  { keeper: "tobias", name: "Catch of the Morning", awning: "#1F3A4D", goods: "fish",
    text: "Tobias lays out silver fish on cold slate. A small sign reads: NOT THE EEL. He has had to add it." },
  { keeper: "ines", name: "Swap-a-Book", awning: "#DCE3E1", goods: "books",
    text: "Ines lets you swap one book for another, provided you read the last page aloud first. Most people decline, and take the book anyway." },
  { keeper: "hollis", name: "Small Repairs", awning: "#F2B950", goods: "gears",
    text: "Hollis fixes watches, hinges and one umbrella. He arrived four minutes before opening, and has already fixed the queue." },
  { keeper: "pip", name: "Chalk & Secrets", awning: "#F2B950", goods: "chalk",
    text: "Pip sells chalk by the stub and secrets by the whisper. Nobody knows what a secret costs. Pip is not telling." },
  { keeper: "admiral", name: "Found Things", awning: "#DCE3E1", goods: "feathers",
    text: "Admiral has set up a stall of small items. None of it is for sale. Some of it is, technically, yours." }
];
