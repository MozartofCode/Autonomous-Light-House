/*
 * Pip's chalk trail on the grass. Tap an arrow to read it; the trail ends at a tin.
 * What they say lives in data/chalk.js.
 */
window.LR = window.LR || {};

(function () {
  var S = function (tag, attrs, parent) { return LR.svg(tag, attrs, parent); };

  function find(id) {
    for (var i = 0; i < LR.chalk.length; i++) if (LR.chalk[i].id === id) return LR.chalk[i];
    return null;
  }

  LR.panel.kinds.chalk = function (body, id, h) {
    var c = find(id);
    h.el("p", "kicker", c.tin ? "The end of the trail" : "On the grass near Larkspur House", body);
    h.el("h2", "", c.title, body).id = "panel-title";
    var page = h.el("div", "letter", "", body);
    c.text.forEach(function (t) { h.el("p", "", t, page); });
    var p = h.el("p", "about", "", body);
    var i = LR.chalk.indexOf(c);
    if (!c.tin) h.link("chalk", LR.chalk[i + 1].id, "Follow the arrow", p);
    else h.link("resident", "pip", "Say nothing to Pip", p);
  };

  LR.chalkTrail = {
    draw: function (layer) {
      var g = LR.group(layer, "chalktrail");
      LR.chalk.forEach(function (c) {
        var n = LR.group(g, "chalkmark hit", c.at[0], c.at[1]);
        n.setAttribute("data-kind", "chalk");
        n.setAttribute("data-id", c.id);
        n.setAttribute("tabindex", "0");
        n.setAttribute("role", "button");
        n.setAttribute("aria-label", c.title);
        S("title", {}, n).textContent = c.title;
        S("circle", { cx: 0, cy: 0, r: 14, "class": "hit-area" }, n);
        S("circle", { cx: 0, cy: 0, r: 9, "class": "focus-ring" }, n);
        if (c.tin) {
          S("rect", { x: -5, y: -3, width: 10, height: 6, rx: 1.2, "class": "tin" }, n);
          S("path", { d: "M -5 -1 h 10", "class": "tin-lid" }, n);
        } else {
          var a = LR.group(n, "", 0, 0);
          a.setAttribute("transform", "rotate(" + c.angle + ")");
          S("path", { d: "M -7 0 L 6 0 M 1 -4.5 L 6.5 0 L 1 4.5", "class": "chalk-line" }, a);
        }
      });
    }
  };
})();
