/*
 * The Tide shelf, outside the library. Back issues are bound five to a volume.
 * Click the shelf to open it, then a volume to read its issues.
 */
window.LR = window.LR || {};

(function () {
  var S = function (tag, attrs, parent) { return LR.svg(tag, attrs, parent); };
  var PER_VOLUME = 5;
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];

  function volumes() {
    var out = [];
    LR.newspaper.items.forEach(function (it, i) {
      var v = Math.floor(i / PER_VOLUME);
      if (!out[v]) out[v] = [];
      out[v].push(it);
    });
    return out;
  }

  LR.panel.kinds.bookshelf = function (body, id, h) {
    var vols = volumes();
    h.el("p", "kicker", "Outside the library", body);
    h.el("h2", "", "The Tide Shelf", body).id = "panel-title";
    h.el("p", "today", "A narrow shelf by the library door, under a sign in Ines's handwriting: BACK ISSUES. PLEASE RETURN. " +
      "She binds every five issues of The Tide into a volume and stamps the spine RETURNED, though nobody has taken one yet.", body);
    vols.forEach(function (items, v) {
      var d = h.el("details", "volume", "", body);
      if (v === vols.length - 1) d.open = true;
      var first = items[0].run, last = items[items.length - 1].run;
      h.el("summary", "", "Volume " + (ROMAN[v] || v + 1) + " \u00b7 issues " + first + "\u2013" + last +
        (items.length < PER_VOLUME ? " (still being written)" : ""), d);
      items.forEach(function (it) {
        var a = h.el("article", "paper-item", "", d);
        h.el("p", "paper-dateline", "Issue " + it.run + " \u00b7 Day " + it.day, a);
        h.el("h3", "", it.headline, a);
        h.el("p", "about", it.body, a);
      });
    });
    h.link("resident", "ines", "Ask Ines about the shelf", h.el("p", "about", "", body));
  };

  LR.bookshelf = {
    draw: function (layer) {
      var g = LR.group(layer, "bookshelf hit", 590, 500);
      g.setAttribute("data-kind", "bookshelf");
      g.setAttribute("data-id", "library");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", "The Tide shelf: read back issues of the newspaper");
      S("title", {}, g).textContent = "The Tide Shelf";
      S("circle", { cx: 0, cy: -8, r: 15, "class": "hit-area" }, g);
      S("rect", { x: -10, y: -16, width: 20, height: 16, rx: 1, "class": "lf-crate" }, g);
      S("path", { d: "M -10 -8 h 20", "class": "lf-slat" }, g);
      var tones = ["shelf-a", "shelf-b", "shelf-c", "shelf-a"];
      for (var i = 0; i < 4; i++) {
        S("rect", { x: -8.5 + i * 4.2, y: -15, width: 3.4, height: 6.5, "class": tones[i] }, g);
        S("rect", { x: -8.5 + i * 4.2, y: -7, width: 3.4, height: 6, "class": tones[(i + 1) % 3] }, g);
      }
      S("rect", { x: -12, y: -18, width: 24, height: 20, rx: 3, "class": "focus-ring" }, g);
    }
  };
})();
