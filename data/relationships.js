/*
 * Who feels what about whom, and why. Shown in each resident's panel.
 * One entry per feeling (so A-about-B and B-about-A are separate lines).
 *   from, to   resident ids
 *   feeling    a short phrase: "fond of", "wary of", "rivals with"
 *   why        one sentence, in the island's voice
 * Keep in step with the Relationships section of TOWN_BIBLE.md.
 */
window.LR = window.LR || {};

LR.relationships = [
  { from: "marisol", to: "obadiah", feeling: "fond of", why: "He carried her flour sack unasked, and ate the first loaf standing up." },
  { from: "obadiah", to: "marisol", feeling: "fond of", why: "She is the first person to ask what the bell over her door sounds like from the dock." },
  { from: "tobias", to: "obadiah", feeling: "grateful to", why: "Obadiah lent him the bucket. Tobias says it was a loan." },
  { from: "obadiah", to: "tobias", feeling: "amused by", why: "The bucket was always the dock's. Obadiah will let him find that out slowly." },
  { from: "ines", to: "marisol", feeling: "fond of", why: "Cookbooks for warm loaves is the best trade she has made in three libraries." },
  { from: "marisol", to: "ines", feeling: "fond of", why: "Ines returns every cookbook, with a slip of paper on the last page." },
  { from: "ines", to: "obadiah", feeling: "curious about", why: "He carried her crate of books and did not ask what was in the last one." },
  { from: "obadiah", to: "ines", feeling: "careful around", why: "She reads the last page first, and he would rather she did not find his." },
  { from: "wren", to: "obadiah", feeling: "puzzled by", why: "He greeted her by name before she gave it." },
  { from: "obadiah", to: "wren", feeling: "watching over", why: "He seems to know more about her than she does about him." },
  { from: "tobias", to: "admiral", feeling: "rivals with", why: "She took his spare bobber. The gull started it, he insists." },
  { from: "admiral", to: "tobias", feeling: "eyeing", why: "His bucket is the best seat on the dock, and she has noticed." },
  { from: "wren", to: "admiral", feeling: "forgiving of", why: "Admiral kept her pencil. Wren sketches with a stub now." },
  { from: "pip", to: "dot", feeling: "devoted to", why: "Aunt Dot lets them keep the chalk and never asks where the arrows go." },
  { from: "dot", to: "pip", feeling: "watching out for", why: "Pip goes everywhere, and the seedlings have started reporting back." },
  { from: "pip", to: "admiral", feeling: "suspicious of", why: "Admiral stared at the chalk for a full minute. Pip is hiding it now." },
  { from: "dot", to: "marisol", feeling: "fond of", why: "Marisol trades warm loaves for mint, and has promised the first lemon to Gerald." },
  { from: "marisol", to: "dot", feeling: "fond of", why: "Dot is the first person to compliment the crust and the cardamom in the same breath." },
  { from: "hollis", to: "obadiah", feeling: "puzzled by", why: "Obadiah is the only person on the island who looked at the stopped clock and did not ask what time it was." },
  { from: "obadiah", to: "hollis", feeling: "glad of", why: "A clockmaker is exactly who a tower like that needs. He says that is all it is." },
  { from: "hollis", to: "marisol", feeling: "hopeful about", why: "Marisol has promised to name a loaf after the tower, and he plans to arrive for it four minutes early." },
  { from: "admiral", to: "obadiah", feeling: "tolerates", why: "He keeps the ledger and does not argue. She respects an officer who does not argue." }
];
