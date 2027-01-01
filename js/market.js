/*
 * The market square: a cobbled patch with one stall, whose keeper changes each day.
 * Stalls live in data/market.js.
 */
window.LR = window.LR || {};

(function () {
  var S = function (tag, attrs, parent) { return LR.svg(tag, attrs, parent); };

  // Which stall is open today: by the visitor's date, or ?stall=N to look at one.
  function today() {
    var q = /[?&]stall=(\d+)/.exec(window.location.search || "");
    var n = LR.stalls.length;
    if (q) return LR.stalls[parseInt(q[1], 10) % n];
    var d = new Date();
    return LR.stalls[Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % n];
  }
  LR.stallToday = today;

  var goods = {
    loaves: function (g, x, y) { [0, 8, 16].forEach(function (i) { S("ellipse", { cx: x + i, cy: y, rx: 3.6, ry: 2.4, "class": "wood-light" }, g); }); },
    pots: function (g, x, y) { [0, 8, 16].forEach(function (i) {
      S("path", { d: "M " + (x + i - 2.5) + " " + y + " h 5 l -1 3.5 h -3 Z", "class": "roof" }, g);
      S("path", { d: "M " + (x + i) + " " + y + " v -4", "class": "sprout" }, g); }); },
    fish: function (g, x, y) { [0, 9].forEach(function (i) { S("ellipse", { cx: x + i + 2, cy: y, rx: 4.5, ry: 1.8, "class": "post" }, g); }); },
    books: function (g, x, y) { S("path", { d: "M " + x + " " + y + " h 18 v 3 h -18 Z", "class": "roof" }, g); S("path", { d: "M " + (x + 2) + " " + (y - 3) + " h 13 v 3 h -13 Z", "class": "shutter" }, g); },
    gears: function (g, x, y) { [2, 11].forEach(function (i) { S("circle", { cx: x + i, cy: y, r: 3, "class": "loupe-brass" }, g); S("circle", { cx: x + i, cy: y, r: 1, "class": "legs" }, g); }); },
    chalk: function (g, x, y) { [0, 5, 10, 15].forEach(function (i) { S("rect", { x: x + i, y: y - 3, width: 2.5, height: 5, rx: 1, "class": "clock-face" }, g); }); },
    feathers: function (g, x, y) { [0, 6, 12].forEach(function (i) { S("path", { d: "M " + (x + i) + " " + (y + 2) + " q 2 -6 5 -3", "class": "plank-line" }, g); S("circle", { cx: x + i + 9, cy: y, r: 1.6, "class": "handle" }, g); }); }
  };

  // Draw the square and today's stall, centred at (500, 452).
  LR.marketSquare = function (g) {
    var st = today();
    S("ellipse", { cx: 500, cy: 456, rx: 36, ry: 11, "class": "stone-dark", opacity: 0.35 }, g);
    S("path", { d: "M 474 456 h 5 M 486 460 h 6 M 504 462 h 5 M 516 457 h 6 M 494 452 h 4", "class": "plank-line" }, g);
    // Two posts, a counter, a striped awning.
    S("rect", { x: 480, y: 432, width: 2.5, height: 20, "class": "post" }, g);
    S("rect", { x: 517, y: 432, width: 2.5, height: 20, "class": "post" }, g);
    S("rect", { x: 478, y: 446, width: 44, height: 6, rx: 1, "class": "wood" }, g);
    S("path", { d: "M 474 436 L 526 436 L 520 426 L 480 426 Z", "class": "awning" }, g);
    for (var i = 0; i < 4; i++) {
      S("path", { d: "M " + (484 + i * 13) + " 426 l -2 10 h 6.5 l 0 -10 Z", fill: st.awning, opacity: 0.9 }, g);
    }
    goods[st.goods](g, 482, 444);
    S("circle", { cx: 500, cy: 442, r: 0.01, "class": "handle" }, g);
  };

  LR.panel.extras.market = function (body, h) {
    var st = today();
    h.el("h3", "", "Today's stall: " + st.name, body);
    h.el("p", "about", st.text, body);
    h.link("resident", st.keeper, "Visit the stall", h.el("p", "about", "", body));
    h.el("p", "about", "A different stall opens each day. Nobody remembers agreeing to that.", body);
  };
})();
