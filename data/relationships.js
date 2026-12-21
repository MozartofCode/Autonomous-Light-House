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
  { from: "admiral", to: "obadiah", feeling: "tolerates", why: "He keeps the ledger and does not argue. She respects an officer who does not argue." }
];
