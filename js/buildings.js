/*
 * Buildings, one drawing function per place id.
 * Each place is drawn into its own <g class="place" data-id="...">.
 */
window.LR = window.LR || {};

(function () {
  var S = function (tag, attrs, parent) { return LR.svg(tag, attrs, parent); };

  // x position of the tapered tower's left edge at height y.
  function towerLeft(y) { return 574 + (218 - y) / 114 * 7; }
  function band(g, top, bottom) {
    var l1 = towerLeft(bottom), l2 = towerLeft(top);
    S("path", {
      d: "M " + l1 + " " + bottom + " L " + (1180 - l1) + " " + bottom +
        " L " + (1180 - l2) + " " + top + " L " + l2 + " " + top + " Z",
      "class": "roof"
    }, g);
  }

  var draw = {
    lighthouse: function (g) {
      S("ellipse", { cx: 590, cy: 220, rx: 36, ry: 11, "class": "rock-dark" }, g);
      S("ellipse", { cx: 590, cy: 217, rx: 31, ry: 9, "class": "rock" }, g);
      S("path", { d: "M 574 218 L 606 218 L 599 104 L 581 104 Z", "class": "tower" }, g);
      band(g, 180, 192);
      band(g, 140, 152);
      S("path", { d: "M 590 218 L 606 218 L 599 104 L 590 104 Z", "class": "shade" }, g);
      S("path", { d: "M 585 218 L 585 209 Q 590 203 595 209 L 595 218 Z", "class": "wood" }, g);
      S("rect", { x: 588, y: 160, width: 4, height: 7, rx: 1, "class": "window-dark" }, g);
      S("rect", { x: 588, y: 122, width: 4, height: 7, rx: 1, "class": "window-dark" }, g);
      // Gallery and railing.
      S("rect", { x: 575, y: 100, width: 30, height: 5, rx: 1, "class": "ink-soft" }, g);
      S("path", { d: "M 577 100 v -6 M 583 100 v -6 M 597 100 v -6 M 603 100 v -6 M 576 94 h 28", "class": "rail" }, g);
      // The lamp room: dark for nine years.
      S("rect", { x: 582, y: 82, width: 16, height: 18, "class": "lamp-glass" }, g);
      S("path", { d: "M 587.3 82 v 18 M 592.7 82 v 18", "class": "mullion" }, g);
      S("path", { d: "M 584 85 l 3 -2", "class": "glint" }, g);
      S("path", { d: "M 578 83 L 602 83 L 590 66 Z", "class": "roof" }, g);
      S("circle", { cx: 590, cy: 65, r: 1.6, "class": "ink-soft" }, g);
    },

    cottage: function (g) {
      S("ellipse", { cx: 470, cy: 313, rx: 34, ry: 6, "class": "shadow" }, g);
      // The crooked chimney sits behind the roof.
      S("rect", { x: 482, y: 260, width: 8, height: 16, "class": "stone-dark", transform: "rotate(5 486 268)" }, g);
      S("rect", { x: 481, y: 258, width: 10, height: 3, "class": "stone", transform: "rotate(5 486 268)" }, g);
      S("rect", { x: 446, y: 284, width: 48, height: 28, rx: 1.5, "class": "stone" }, g);
      [[449, 304, 7], [458, 288, 6], [486, 305, 6], [480, 289, 5], [452, 296, 4]].forEach(function (s) {
        S("rect", { x: s[0], y: s[1], width: s[2], height: 3, rx: 1.5, "class": "stone-dark" }, g);
      });
      S("path", { d: "M 440 288 L 470 258 L 500 288 Z", "class": "roof" }, g);
      S("path", { d: "M 440 288 L 500 288", "class": "roof-edge" }, g);
      // Door and closed shutters.
      S("rect", { x: 466, y: 296, width: 9, height: 16, rx: 1, "class": "wood" }, g);
      S("circle", { cx: 473, cy: 304, r: 0.9, "class": "gold" }, g);
      [451, 481].forEach(function (x) {
        S("rect", { x: x, y: 292, width: 4.5, height: 9, "class": "shutter" }, g);
        S("rect", { x: x + 4.5, y: 292, width: 4.5, height: 9, "class": "shutter" }, g);
      });
      // Sea-thrift on the step.
      [[462, 313], [465, 314.5], [478, 313.5], [476, 315]].forEach(function (p) {
        S("circle", { cx: p[0], cy: p[1], r: 1.4, "class": "thrift" }, g);
      });
    },

    bakery: function (g) {
      S("ellipse", { cx: 365, cy: 473, rx: 34, ry: 6, "class": "shadow" }, g);
      // Tall chimney, with smoke that only shows at dawn.
      S("rect", { x: 380, y: 418, width: 9, height: 22, "class": "stone-dark" }, g);
      S("rect", { x: 379, y: 416, width: 11, height: 3, "class": "stone" }, g);
      var smoke = LR.group(g, "smoke");
      [0, 1, 2].forEach(function (i) {
        var p = LR.group(smoke, "", 384.5, 414);
        var puff = S("circle", { cx: 0, cy: 0, r: 3 + i, "class": "smoke-puff" }, p);
        puff.style.animationDelay = (-i * 2.2) + "s";
      });
      S("rect", { x: 343, y: 442, width: 44, height: 28, rx: 1.5, "class": "stone" }, g);
      S("path", { d: "M 337 446 L 365 420 L 393 446 Z", "class": "roof" }, g);
      S("path", { d: "M 337 446 L 393 446", "class": "roof-edge" }, g);
      // Warm window, open door and an awning.
      S("rect", { x: 349, y: 452, width: 11, height: 9, rx: 1, "class": "bakery-window" }, g);
      S("path", { d: "M 354.5 452 v 9 M 349 456.5 h 11", "class": "mullion" }, g);
      S("rect", { x: 368, y: 452, width: 10, height: 18, rx: 1, "class": "wood" }, g);
      S("path", { d: "M 365 449 h 16 l -2 5 h -12 Z", "class": "awning" }, g);
      // A loaf on the sill.
      S("ellipse", { cx: 354.5, cy: 461.5, rx: 4, ry: 1.8, "class": "crust" }, g);
    },

    shed: function (g) {
      S("ellipse", { cx: 442, cy: 566, rx: 30, ry: 5, "class": "shadow" }, g);
      // Weathered plank walls, a slanted roof and a door with a round porthole.
      S("rect", { x: 421, y: 540, width: 42, height: 24, "class": "wood-light" }, g);
      S("path", { d: "M 421 547 h 42 M 421 554 h 42 M 421 561 h 42", "class": "plank-line" }, g);
      S("path", { d: "M 416 541 L 424 528 L 468 528 L 466 541 Z", "class": "roof" }, g);
      S("path", { d: "M 416 541 L 466 541", "class": "roof-edge" }, g);
      S("rect", { x: 428, y: 548, width: 10, height: 16, rx: 1, "class": "wood" }, g);
      S("circle", { cx: 433, cy: 554, r: 2.2, "class": "bakery-window" }, g);
      // A net draped on the wall, and two buoys by the door.
      S("path", { d: "M 445 545 h 14 v 12 h -14 Z M 445 549 h 14 M 445 553 h 14 M 449 545 v 12 M 453 545 v 12 M 457 545 v 12", "class": "net" }, g);
      S("circle", { cx: 468, cy: 561, r: 3, "class": "buoy" }, g);
      S("circle", { cx: 474, cy: 563, r: 2.4, "class": "buoy-b" }, g);
      // The upturned bucket has followed him.
      S("path", { d: "M 413 558 h 8 l -1 6 h -6 Z", "class": "wood" }, g);
    },

    library: function (g) {
      S("ellipse", { cx: 556, cy: 464, rx: 34, ry: 5.5, "class": "shadow" }, g);
      // A tall stone house with a coral roof, tall windows and a round window up top.
      S("rect", { x: 536, y: 432, width: 40, height: 30, rx: 1.5, "class": "stone" }, g);
      S("path", { d: "M 530 435 L 556 411 L 582 435 Z", "class": "roof" }, g);
      S("path", { d: "M 530 435 L 582 435", "class": "roof-edge" }, g);
      S("circle", { cx: 556, cy: 426, r: 3.4, "class": "bakery-window" }, g);
      S("rect", { x: 541, y: 442, width: 7, height: 12, rx: 3.5, "class": "bakery-window" }, g);
      S("rect", { x: 564, y: 442, width: 7, height: 12, rx: 3.5, "class": "bakery-window" }, g);
      S("rect", { x: 552, y: 446, width: 8, height: 16, rx: 1, "class": "wood" }, g);
      S("path", { d: "M 549 462 h 14 M 547 464 h 18", "class": "plank-line" }, g);
      // A book trolley by the door, and a hand-lettered sign.
      S("rect", { x: 577, y: 453, width: 10, height: 7, rx: 1, "class": "wood-light" }, g);
      S("path", { d: "M 579 453 v -4 M 582 453 v -5 M 585 453 v -3", "class": "book-spines" }, g);
      S("circle", { cx: 579, cy: 461.5, r: 1.3, "class": "handle" }, g);
      S("circle", { cx: 586, cy: 461.5, r: 1.3, "class": "handle" }, g);
    },

    clocktower: function (g) {
      S("ellipse", { cx: 366, cy: 306, rx: 24, ry: 4.5, "class": "shadow" }, g);
      // A narrow stone tower with a round clock face. The hands are stopped.
      S("rect", { x: 354, y: 252, width: 24, height: 52, rx: 1.5, "class": "stone" }, g);
      S("path", { d: "M 350 255 L 366 230 L 382 255 Z", "class": "roof" }, g);
      S("path", { d: "M 350 255 L 382 255", "class": "roof-edge" }, g);
      S("circle", { cx: 366, cy: 270, r: 8.5, "class": "clock-face" }, g);
      S("path", { d: "M 366 270 L 365.4 263.5 M 366 270 L 365.9 266", "class": "clock-hand" }, g);
      S("path", { d: "M 366 262 v 1.5 M 366 276.5 v 1.5 M 358 270 h 1.5 M 372.5 270 h 1.5", "class": "clock-hand" }, g);
      S("rect", { x: 361, y: 288, width: 10, height: 16, rx: 5, "class": "wood" }, g);
      S("path", { d: "M 375 292 v 4", "class": "handle" }, g);
    },

    greenhouse: function (g) {
      S("ellipse", { cx: 324, cy: 507, rx: 30, ry: 4.5, "class": "shadow" }, g);
      // A greenhouse of mismatched window panes on a low stone footing.
      S("rect", { x: 300, y: 500, width: 48, height: 6, rx: 1, "class": "stone-dark" }, g);
      S("path", { d: "M 302 500 V 482 L 324 470 L 346 482 V 500 Z", "class": "glass" }, g);
      S("path", { d: "M 302 482 H 346 M 313 500 V 476 M 324 500 V 470 M 335 500 V 476 M 302 491 H 346", "class": "glass-bar" }, g);
      S("path", { d: "M 307 484 h 5 v 6 h -5 Z M 337 493 h 7 v 6 h -7 Z M 315 472 l 7 -3 v 6 h -7 Z", "class": "glass-warm" }, g);
      S("rect", { x: 319, y: 489, width: 10, height: 11, rx: 1, "class": "wood" }, g);
      LR.lemonSeedling(g, 324, 499);
    },

    larkspur: function (g) {
      S("ellipse", { cx: 297, cy: 424, rx: 32, ry: 5, "class": "shadow" }, g);
      // A squat stone house with a moss roof, a lopsided door and pots by the step.
      S("rect", { x: 278, y: 400, width: 38, height: 23, rx: 1.5, "class": "stone" }, g);
      S("path", { d: "M 272 403 L 297 384 L 322 403 Z", "class": "shutter" }, g);
      S("path", { d: "M 272 403 L 322 403", "class": "roof-edge" }, g);
      S("rect", { x: 283, y: 408, width: 8, height: 7, rx: 1, "class": "bakery-window" }, g);
      S("rect", { x: 299, y: 408, width: 7, height: 15, rx: 1, "class": "wood", transform: "rotate(-3 302 415)" }, g);
      S("path", { d: "M 281 415 h 10", "class": "plank-line" }, g);
      [[318, 420], [324, 422], [312, 424]].forEach(function (p) {
        S("path", { d: "M " + (p[0] - 2.5) + " " + p[1] + " h 5 l -1 4 h -3 Z", "class": "roof" }, g);
        S("path", { d: "M " + p[0] + " " + p[1] + " v -3", "class": "sprout" }, g);
      });
    },

    market: function (g) { LR.marketSquare(g); },

    dock: function (g) {
      // Posts first, so they peek out under the boards.
      [598, 626, 654, 690].forEach(function (y) {
        S("rect", { x: 353, y: y - 2, width: 4, height: 9, "class": "post" }, g);
        S("rect", { x: 379, y: y - 2, width: 4, height: 9, "class": "post" }, g);
        S("path", { d: "M 351 " + (y + 10) + " h 8 M 377 " + (y + 10) + " h 8", "class": "ripple" }, g);
      });
      S("rect", { x: 356, y: 584, width: 24, height: 92, "class": "wood-light" }, g);
      S("rect", { x: 349, y: 672, width: 38, height: 22, "class": "wood-light" }, g);
      var lines = "";
      for (var y = 591; y < 694; y += 7) {
        lines += y < 672 ? "M 356 " + y + " h 24 " : "M 349 " + y + " h 38 ";
      }
      S("path", { d: lines, "class": "plank-line" }, g);
      S("circle", { cx: 349, cy: 690, r: 2.2, "class": "ring" }, g);
      S("circle", { cx: 387, cy: 678, r: 2.2, "class": "ring" }, g);
    }
  };

  LR.buildings = {
    draw: function (svg) {
      var layer = LR.group(svg, "buildings");
      LR.places.forEach(function (p) {
        if (!draw[p.id]) return;
        var g = LR.group(layer, "place hit place-" + p.id);
        g.setAttribute("data-kind", "place");
        g.setAttribute("data-id", p.id);
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-label", p.name);
        draw[p.id](g);
        // A padded box behind the drawing: easier to tap, and shown as the focus ring.
        var b = g.getBBox(), pad = 6;
        var box = { x: b.x - pad, y: b.y - pad, width: b.width + pad * 2, height: b.height + pad * 2, rx: 8 };
        g.insertBefore(S("rect", Object.assign({ "class": "hit-area" }, box)), g.firstChild);
        S("rect", Object.assign({ "class": "focus-ring" }, box), g);
      });
      return layer;
    }
  };
})();
