/*
 * The lemon seedling in the greenhouse: drawn at the stage the current run has reached,
 * and described in the greenhouse panel. Stages live in data/lemon.js.
 */
window.LR = window.LR || {};

(function () {
  var S = function (tag, attrs, parent) { return LR.svg(tag, attrs, parent); };

  function stage() {
    var cur = LR.lemon[0];
    LR.lemon.forEach(function (s) { if (s.from <= LR.world.run) cur = s; });
    return cur;
  }

  // Draw the pot and plant with its base at (x, y).
  LR.lemonSeedling = function (g, x, y) {
    var st = stage(), h = st.height;
    var p = LR.group(g, "lemon", x, y);
    p.setAttribute("transform", "translate(" + x + " " + y + ")");
    S("path", { d: "M -3 0 h 6 l -1 -4.5 h -4 Z", "class": "lemon-pot" }, p);
    if (h === 0) return;
    var top = -4.5 - h * 3.2;
    S("path", { d: "M 0 -4.5 V " + top, "class": "lemon-stem" }, p);
    var n = [0, 1, 2, 4, 8][h];
    for (var i = 0; i < n; i++) {
      var side = i % 2 ? 1 : -1;
      var ly = -6.5 - i * (h * 3.2 - 2) / n;
      S("ellipse", { cx: side * 2.6, cy: ly, rx: 2.4, ry: 1.2, "class": "lemon-leaf",
        transform: "rotate(" + (side * -25) + " " + side * 2.6 + " " + ly + ")" }, p);
    }
  };

  LR.panel.extras.greenhouse = function (body, h) {
    var st = stage();
    h.el("h3", "", "The lemon seedling", body);
    h.el("p", "kicker", st.name, body);
    h.el("p", "about", st.text, body);
    var next = null;
    LR.lemon.forEach(function (s) { if (!next && s.from > LR.world.run) next = s; });
    h.el("p", "about", next ? "Dot says it will do something new in a few days. She will not say what." : "Dot has stopped saying 'if'.", body);
    h.link("resident", "dot", "Ask Dot about it", h.el("p", "about", "", body));
  };
})();
