/*
 * Papers lying about on the map (letters, notes). Click one to read it.
 * What they say lives in data/documents.js.
 */
window.LR = window.LR || {};

(function () {
  function find(id) {
    for (var i = 0; i < LR.documents.length; i++) if (LR.documents[i].id === id) return LR.documents[i];
    return null;
  }

  function render(body, id, h) {
    var d = find(id);
    h.el("p", "kicker", "Found at " + placeName(d.place), body);
    h.el("h2", "", d.title, body).id = "panel-title";
    h.el("p", "byline", d.byline, body);
    var page = h.el("div", "letter", "", body);
    d.text.forEach(function (t) { h.el("p", "", t, page); });
    var p = LR.places.filter(function (x) { return x.id === d.place; })[0];
    if (p) h.link("place", p.id, "Back to " + p.name, h.el("p", "about", "", body));
  }

  function placeName(id) {
    var p = LR.places.filter(function (x) { return x.id === id; })[0];
    return p ? p.name : id;
  }

  LR.panel.kinds.document = render;

  LR.finds = {
    draw: function (svg) {
      var g = LR.group(svg, "finds");
      LR.documents.forEach(function (d) {
        var f = LR.group(g, "find hit", d.at[0], d.at[1]);
        f.setAttribute("data-kind", "document");
        f.setAttribute("data-id", d.id);
        f.setAttribute("tabindex", "0");
        f.setAttribute("role", "button");
        f.setAttribute("aria-label", "Read: " + d.title);
        LR.svg("title", {}, f).textContent = d.title;
        LR.svg("circle", { cx: 0, cy: -2, r: 14, "class": "hit-area" }, f);
        LR.svg("circle", { cx: 0, cy: -2, r: 8, "class": "focus-ring" }, f);
        LR.svg("rect", { x: -5, y: -5, width: 10, height: 7, rx: 0.8, "class": "paper" }, f);
        LR.svg("path", { d: "M -5 -5 L 0 -1 L 5 -5", "class": "paper-fold" }, f);
        LR.svg("circle", { cx: 0, cy: -1, r: 1.1, "class": "wax" }, f);
      });
    }
  };
})();
