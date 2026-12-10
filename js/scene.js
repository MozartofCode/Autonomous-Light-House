/*
 * The sea and the island itself: shallows, shore, grass, bushes and clouds.
 * Buildings live in js/buildings.js, people in js/people.js.
 */
window.LR = window.LR || {};

(function () {
  // The map's own coordinates. The sea runs far past them on wide screens.
  LR.VIEW = { x: 180, y: 30, w: 520, h: 690 };

  var ISLAND =
    "M 232 420 C 214 336 288 258 378 246 C 436 238 474 206 528 176 " +
    "C 584 146 640 168 642 218 C 644 266 612 300 622 352 " +
    "C 634 420 612 500 542 552 C 482 594 402 604 332 584 " +
    "C 262 564 244 500 232 420 Z";

  // The footpath: dock to cottage, cottage to lighthouse.
  var PATH =
    "M 368 590 C 372 540 412 470 440 410 C 456 376 462 350 468 316 " +
    "M 486 300 C 516 278 548 252 576 226";

  // Rough ellipse around the land, used to keep waves off it.
  function onLand(x, y, margin) {
    var dx = (x - 437) / (220 + margin), dy = (y - 385) / (225 + margin);
    return dx * dx + dy * dy < 1;
  }

  function defs(svg) {
    var d = LR.svg("defs", {}, svg);
    // A faint wobble, so the land looks drawn by hand rather than by ruler.
    var f = LR.svg("filter", { id: "wobble", x: "-5%", y: "-5%", width: "110%", height: "110%" }, d);
    LR.svg("feTurbulence", { type: "fractalNoise", baseFrequency: "0.035", numOctaves: "2", seed: "7", result: "n" }, f);
    LR.svg("feDisplacementMap", { "in": "SourceGraphic", in2: "n", scale: "3.5" }, f);
  }

  function sea(svg) {
    var g = LR.group(svg, "sea-layer");
    LR.svg("rect", { x: -4000, y: -4000, width: 9000, height: 9000, "class": "sea" }, g);
    var rand = LR.seeded(11);
    var waves = LR.group(g, "waves");
    for (var i = 0; i < 220; i++) {
      var x = -900 + rand() * 2700, y = -500 + rand() * 1700;
      if (onLand(x, y, 40)) continue;
      var w = 8 + rand() * 10;
      var wave = LR.svg("path", {
        d: "M " + x.toFixed(1) + " " + y.toFixed(1) + " q " + (w / 2) + " -5 " + w + " 0 t " + w + " 0",
        "class": "wave"
      }, waves);
      wave.style.animationDelay = (-rand() * 9).toFixed(2) + "s";
      wave.style.animationDuration = (6 + rand() * 5).toFixed(2) + "s";
    }
  }

  function land(svg) {
    var g = LR.group(svg, "land");
    g.setAttribute("filter", "url(#wobble)");
    LR.svg("path", { d: ISLAND, "class": "shallows-far" }, g);
    LR.svg("path", { d: ISLAND, "class": "shallows" }, g);
    LR.svg("path", { d: ISLAND, "class": "foam" }, g);
    LR.svg("path", { d: ISLAND, "class": "cliff", transform: "translate(0 16)" }, g);
    LR.svg("path", { d: ISLAND, "class": "shore" }, g);
    LR.svg("path", { d: ISLAND, "class": "grass" }, g);

    // Lighter and darker patches of grass.
    var rand = LR.seeded(5);
    for (var i = 0; i < 18; i++) {
      var px = 300 + rand() * 290, py = 280 + rand() * 260;
      if (!onLand(px, py, -60)) continue;
      LR.svg("ellipse", {
        cx: px, cy: py, rx: 18 + rand() * 30, ry: 8 + rand() * 12,
        "class": rand() < 0.5 ? "grass-light" : "grass-dark"
      }, g);
    }
    LR.svg("path", { d: PATH, "class": "footpath" }, g);
    bushes(g);
    rocks(g);
    return g;
  }

  function bushes(g) {
    var spots = [[300, 430], [318, 452], [560, 470], [575, 452], [540, 380], [330, 330],
      [410, 520], [600, 330], [270, 470], [505, 520], [420, 290]];
    spots.forEach(function (s, i) {
      var b = LR.group(g, "bush", s[0], s[1]);
      var r = 7 + (i % 3) * 2;
      LR.svg("ellipse", { cx: 0, cy: r * 0.7, rx: r * 1.3, ry: r * 0.4, "class": "shadow" }, b);
      LR.svg("circle", { cx: -r * 0.6, cy: 0, r: r * 0.8, "class": "bush-dark" }, b);
      LR.svg("circle", { cx: r * 0.6, cy: 0, r: r * 0.75, "class": "bush-dark" }, b);
      LR.svg("circle", { cx: 0, cy: -r * 0.4, r: r, "class": "bush" }, b);
      LR.svg("circle", { cx: -r * 0.3, cy: -r * 0.7, r: r * 0.35, "class": "bush-light" }, b);
    });
  }

  function rocks(g) {
    [[626, 236, 9], [640, 210, 6], [548, 196, 7], [612, 172, 5], [236, 400, 6], [612, 470, 7]]
      .forEach(function (r) {
        LR.svg("ellipse", { cx: r[0], cy: r[1] + 2, rx: r[2] * 1.2, ry: r[2] * 0.6, "class": "rock-dark" }, g);
        LR.svg("ellipse", { cx: r[0], cy: r[1], rx: r[2], ry: r[2] * 0.65, "class": "rock" }, g);
      });
  }

  // Grass tufts that sway. Drawn outside the wobble filter so motion stays cheap.
  function tufts(svg) {
    var g = LR.group(svg, "tufts");
    var rand = LR.seeded(23);
    for (var i = 0; i < 70; i++) {
      var x = 250 + rand() * 380, y = 230 + rand() * 350;
      if (!onLand(x, y, -45)) continue;
      if (Math.abs(x - 470) < 40 && Math.abs(y - 295) < 30) continue; // cottage
      if (Math.abs(x - 590) < 30 && y < 230) continue;                // lighthouse
      // The CSS sway replaces an element's transform, so the position goes on a parent.
      var spot = LR.group(g, "", x.toFixed(1), y.toFixed(1));
      var t = LR.svg("path", {
        d: "M 0 0 q -3 -7 -7 -11 M 0 0 q 0 -8 1 -14 M 0 0 q 3 -6 7 -10",
        "class": "tuft"
      }, spot);
      t.style.animationDelay = (-rand() * 6).toFixed(2) + "s";
    }
  }

  function clouds(svg) {
    var g = LR.group(svg, "clouds");
    [[-200, 120, 1, 170], [200, 560, 0.8, 230], [700, 330, 0.65, 200]].forEach(function (c, i) {
      var drift = LR.group(g, "cloud");
      drift.style.animationDuration = c[3] + "s";
      drift.style.animationDelay = (-i * 60) + "s";
      var shape = LR.group(drift, "", c[0], c[1]);
      shape.setAttribute("transform", "translate(" + c[0] + " " + c[1] + ") scale(" + c[2] + ")");
      [[0, 0, 34, 12], [-26, 6, 22, 9], [28, 5, 26, 10], [6, -9, 20, 10]].forEach(function (p) {
        LR.svg("ellipse", { cx: p[0], cy: p[1], rx: p[2], ry: p[3], "class": "cloud-puff" }, shape);
      });
    });
  }

  function labels(svg) {
    var g = LR.group(svg, "labels");
    LR.places.forEach(function (p) {
      if (!p.label) return;
      var t = LR.svg("text", { x: p.label[0], y: p.label[1], "class": "label" }, g);
      t.textContent = p.name;
    });
  }

  LR.scene = {
    ISLAND: ISLAND,
    draw: function (svg) {
      var v = LR.VIEW;
      svg.setAttribute("viewBox", [v.x, v.y, v.w, v.h].join(" "));
      svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      defs(svg);
      sea(svg);
      land(svg);
      tufts(svg);
      LR.buildings.draw(svg);
      labels(svg);
      // People go between the buildings and the clouds.
      LR.layers = { people: LR.group(svg, "people") };
      clouds(svg);
    }
  };
})();
