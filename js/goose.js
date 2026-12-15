/*
 * Admiral the goose: a small white figure with an orange beak, drawn instead of a person.
 * Whatever she has stolen sits in her beak (look.loot: "pencil").
 */
window.LR = window.LR || {};

LR.goose = function (body, look) {
  var S = LR.svg;
  S("path", { d: "M -3 -9 L -3 -3 M 3 -9 L 3 -3", "class": "goose-feet" }, body);
  S("ellipse", { cx: 0, cy: -13, rx: 10, ry: 7, "class": "goose-white" }, body);
  S("path", { d: "M 6 -15 Q 11 -17 9 -25 Q 8.5 -30 12 -30", "class": "goose-neck" }, body);
  S("ellipse", { cx: 12, cy: -30, rx: 4, ry: 3, "class": "goose-white" }, body);
  S("path", { d: "M 15 -31 L 21 -29.5 L 15 -28 Z", "class": "goose-beak" }, body);
  S("circle", { cx: 12.5, cy: -31, r: 0.8, "class": "hair-dark" }, body);
  S("path", { d: "M -9 -15 Q -4 -10 3 -12 Q -2 -17 -9 -15 Z", "class": "goose-wing" }, body);
  if (look && look.loot === "pencil") S("path", { d: "M 14 -28.5 L 25 -33", "class": "goose-pencil" }, body);
};
