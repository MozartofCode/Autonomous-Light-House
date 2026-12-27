/*
 * Residents drawn as small figures standing at their place's spots.
 * How each looks comes from resident.look in data/residents.js.
 */
window.LR = window.LR || {};

(function () {
  var S = function (tag, attrs, parent) { return LR.svg(tag, attrs, parent); };
  var SCALE = 1.35; // people are drawn a little large, so they read on a phone

  var SKIN = { fair: "skin-fair", weathered: "skin-weathered", medium: "skin-medium", deep: "skin-deep" };
  var COAT = { coral: "roof", sea: "coat-sea", moss: "shutter", gold: "gold", fog: "stone" };

  var HAIR = {
    bob: function (g) {
      S("path", { d: "M -6 -27 Q -6.5 -35.5 0 -35 Q 6.5 -35.5 6 -27 L 6 -23.5 L 3.5 -25 Q 3 -30 0 -30.5 Q -3 -30 -3.5 -25 L -6 -23.5 Z", "class": "hair-dark" }, g);
    },
    bun: function (g) {
      S("path", { d: "M -6 -27 Q -6.5 -34.5 0 -34.5 Q 6.5 -34.5 6 -27 Q 3 -31 0 -31 Q -3 -31 -6 -27 Z", "class": "hair-dark" }, g);
      S("circle", { cx: 0, cy: -37, r: 3.2, "class": "hair-dark" }, g);
    },
    "wool-hat": function (g) {
      S("path", { d: "M -6.3 -29 Q -6 -37.5 0 -37.5 Q 6 -37.5 6.3 -29 Z", "class": "hat-wool" }, g);
      S("rect", { x: -6.6, y: -31, width: 13.2, height: 2.6, rx: 1.2, "class": "hat-band" }, g);
      S("circle", { cx: 0, cy: -38.5, r: 1.8, "class": "hat-band" }, g);
    },
    "crop-glasses": function (g) {
      S("path", { d: "M -6 -27 Q -6.5 -35 0 -35 Q 6.5 -35 6 -27 Q 3 -31.5 0 -31.5 Q -3 -31.5 -6 -27 Z", "class": "hair-dark" }, g);
      S("path", { d: "M -4.6 -27.6 h 3.6 v 2.8 h -3.6 Z M 1 -27.6 h 3.6 v 2.8 h -3.6 Z M -1 -26.4 h 2", "class": "specs" }, g);
    },
    pigtails: function (g) {
      S("path", { d: "M -6 -27 Q -6.5 -34.5 0 -34.5 Q 6.5 -34.5 6 -27 Q 3 -31 0 -31 Q -3 -31 -6 -27 Z", "class": "hair-dark" }, g);
      S("circle", { cx: -7.5, cy: -26, r: 2.4, "class": "hair-dark" }, g);
      S("circle", { cx: 7.5, cy: -26, r: 2.4, "class": "hair-dark" }, g);
    },
    "sun-hat": function (g) {
      S("path", { d: "M -6 -29 Q -5 -35.5 0 -35.5 Q 5 -35.5 6 -29 Z", "class": "hat-wool" }, g);
      S("path", { d: "M -11 -29 Q 0 -26.5 11 -29", "class": "cap-brim" }, g);
    },
    loupe: function (g) {
      S("path", { d: "M -6 -27 Q -6.5 -34.5 0 -34.5 Q 6.5 -34.5 6 -27 Q 3 -31.5 0 -31.5 Q -3 -31.5 -6 -27 Z", "class": "hair-grey" }, g);
      S("circle", { cx: 3, cy: -28.5, r: 2.2, "class": "loupe" }, g);
    },
    "cap-beard": function (g) {
      S("path", { d: "M -5 -26 Q 0 -17 5 -26 Q 3 -22.5 0 -22.5 Q -3 -22.5 -5 -26 Z", "class": "beard" }, g);
      S("path", { d: "M -6.2 -29.5 Q 0 -37 6.2 -29.5 Z", "class": "coat-sea" }, g);
      S("path", { d: "M -6.5 -29.5 L 8.5 -29.5", "class": "cap-brim" }, g);
    }
  };

  var CARRY = {
    suitcase: function (g) {
      S("rect", { x: 7, y: -11, width: 10, height: 8, rx: 1.5, "class": "wood" }, g);
      S("path", { d: "M 10 -11 v -2 h 4 v 2", "class": "handle" }, g);
      S("path", { d: "M 7 -7.5 h 10", "class": "strap" }, g);
    },
    rod: function (g) {
      S("path", { d: "M 8 -9 L 20 -34", "class": "rod-line" }, g);
      S("path", { d: "M 20 -34 L 20 -24", "class": "rod-string" }, g);
      S("rect", { x: 7, y: -6, width: 7, height: 6, rx: 1, "class": "wood" }, g);
    },
    loaves: function (g) {
      S("ellipse", { cx: 10, cy: -10, rx: 6, ry: 3.2, "class": "crust" }, g);
      S("ellipse", { cx: 10, cy: -13, rx: 4.5, ry: 2.6, "class": "crust" }, g);
      S("path", { d: "M 8 -13.5 l 1.5 1.5 M 11 -13.5 l 1.5 1.5", "class": "strap" }, g);
    },
    gear: function (g) {
      S("circle", { cx: 9, cy: -12, r: 3.6, "class": "loupe-brass" }, g);
      S("circle", { cx: 9, cy: -12, r: 1.2, "class": "legs" }, g);
      S("path", { d: "M 9 -16 v 1.4 M 9 -8 v -1.4 M 5 -12 h 1.4 M 13 -12 h -1.4", "class": "loupe-brass" }, g);
    },
    book: function (g) {
      S("rect", { x: 5, y: -17, width: 8, height: 10, rx: 1, "class": "book-cover" }, g);
      S("path", { d: "M 8 -17 v 10", "class": "strap" }, g);
    },
    chalk: function (g) {
      S("rect", { x: 7, y: -13, width: 2.6, height: 6, rx: 0.8, "class": "chalk" }, g);
    },
    trowel: function (g) {
      S("path", { d: "M 9 -6 L 12 -17", "class": "handle" }, g);
      S("path", { d: "M 7 -5 L 11 -7 L 13 -4 Z", "class": "book-cover" }, g);
    },
    lantern: function (g) {
      S("path", { d: "M -9 -19 v -3", "class": "handle" }, g);
      S("rect", { x: -12, y: -19, width: 6, height: 8, rx: 1, "class": "lantern-frame" }, g);
      S("rect", { x: -11, y: -17.5, width: 4, height: 5, "class": "lantern-glass" }, g);
    }
  };

  function figure(parent, r, x, y) {
    var look = r.look || {};
    var g = LR.group(parent, "person hit");
    g.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + SCALE * (look.size || 1) + ")");
    g.setAttribute("data-kind", "resident");
    g.setAttribute("data-id", r.id);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", r.name + ", " + r.role);
    S("title", {}, g).textContent = r.name;

    // A generous invisible circle, so small fingers can find small people.
    S("circle", { cx: 0, cy: -17, r: 19, "class": "hit-area" }, g);
    S("ellipse", { cx: 0, cy: -17, rx: 14, ry: 21, "class": "focus-ring" }, g);
    S("ellipse", { cx: 0, cy: 0, rx: 8, ry: 2.5, "class": "shadow" }, g);

    var body = LR.group(g, "body");
    body.style.animationDelay = (-(r.id.length % 5) * 0.7) + "s";
    if (look.kind === "goose") { LR.goose(body, look); return g; }
    S("rect", { x: -4.5, y: -9, width: 3.5, height: 9, rx: 1.5, "class": "legs" }, body);
    S("rect", { x: 1, y: -9, width: 3.5, height: 9, rx: 1.5, "class": "legs" }, body);
    S("path", { d: "M -7.5 -7 L 7.5 -7 L 5.5 -21 Q 0 -24.5 -5.5 -21 Z", "class": COAT[look.coat] || "roof" }, body);
    S("circle", { cx: 0, cy: -28, r: 5.5, "class": SKIN[look.skin] || "skin-medium" }, body);
    if (HAIR[look.hair]) HAIR[look.hair](body);
    if (CARRY[look.carry]) CARRY[look.carry](body);
    return g;
  }

  LR.people = {
    draw: function (layer) {
      var byId = {}, used = {};
      LR.places.forEach(function (p) { byId[p.id] = p; });
      // Draw from the top of the map down, so nearer people overlap farther ones.
      var phase = LR.chosenPhase ? LR.chosenPhase() : "day";
      var placed = LR.residents.map(function (r) {
        var step = r.routine && r.routine[phase];
        if (step) { r.location = step[0]; r.today = step[1]; }
        var p = byId[r.location];
        var i = used[p.id] = (used[p.id] || 0) + 1;
        return { r: r, at: p.spots[i - 1] };
      }).sort(function (a, b) { return a.at[1] - b.at[1]; });
      placed.forEach(function (o) { o.r.at = o.at; figure(layer, o.r, o.at[0], o.at[1]); });
    }
  };
})();
