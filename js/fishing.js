/*
 * A small fishing activity. When Tobias fishes from the dock, a line runs from
 * his rod to a bobber in the water. Tap the bobber to see what he reels in.
 * What he can catch lives in data/fishing.js.
 */
window.LR = window.LR || {};

(function () {
  var S = function (tag, attrs, parent) { return LR.svg(tag, attrs, parent); };
  var last = -1;

  function pull() {
    var i;
    do { i = Math.floor(Math.random() * LR.catches.length); } while (LR.catches.length > 1 && i === last);
    last = i;
    return LR.catches[i];
  }

  LR.panel.kinds.fishing = function (body, id, h) {
    var c = pull();
    h.el("p", "kicker", "Fishing off the dock", body);
    h.el("h2", "", c.what, body).id = "panel-title";
    h.el("p", "today", c.text, body);
    var p = h.el("p", "about", "", body);
    h.link("fishing", "dock", "Cast again", p);
    h.link("resident", "tobias", "Back to Tobias", h.el("p", "about", "", body));
  };

  LR.fishing = {
    draw: function (layer) {
      var t = LR.residents.filter(function (r) { return r.id === "tobias"; })[0];
      if (!t || t.location !== "dock" || !t.at) return;
      var x = t.at[0], y = t.at[1];
      var tipX = x + 27, tipY = y - 46;       // the rod tip, from people.js
      var bx = x + 42, by = y + 6;            // the bobber, out on the water
      var g = LR.group(layer, "fishing hit", bx, by);
      g.setAttribute("data-kind", "fishing");
      g.setAttribute("data-id", "dock");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", "Tobias's fishing line: see what he catches");
      S("title", {}, g).textContent = "Tobias's line";
      // The line is drawn from the rod tip, in the bobber's own coordinates.
      S("path", { d: "M " + (tipX - bx) + " " + (tipY - by) + " Q " + ((tipX - bx) * 0.3) + " " + (tipY - by + 6) + " 0 -2", "class": "fish-line" }, g);
      S("circle", { cx: 0, cy: -2, r: 20, "class": "hit-area" }, g);
      S("ellipse", { cx: 0, cy: 0, rx: 11, ry: 5, "class": "focus-ring" }, g);
      var bob = LR.group(g, "bobber");
      S("ellipse", { cx: 0, cy: 1, rx: 7, ry: 2, "class": "ripple fish-ripple" }, bob);
      S("path", { d: "M -2.6 0 a 2.6 2.6 0 0 1 5.2 0 Z", "class": "bobber-white" }, bob);
      S("path", { d: "M -2.6 0 a 2.6 2.6 0 0 1 5.2 0 L 2.2 -1.2 L -2.2 -1.2 Z", "class": "bobber-red" }, bob);
      S("rect", { x: -0.4, y: -5, width: 0.8, height: 2.4, "class": "bobber-red" }, bob);
    }
  };
})();
