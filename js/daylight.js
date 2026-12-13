/*
 * Day, dusk and night, from the visitor's own clock.
 * A soft tint and a scatter of stars sit over the island; the lighthouse stays dark.
 * Try it: add ?time=night (or dawn, day, dusk, or an hour like ?time=21) to the address.
 */
window.LR = window.LR || {};

(function () {
  var PHASES = {
    dawn:  { tint: "#F2B8A0", alpha: 0.16, stars: 0.0,  line: "Day {d}. A pale light on the water." },
    day:   { tint: "#FFF4D6", alpha: 0.0,  stars: 0.0,  line: "Day {d}. The lighthouse is dark." },
    dusk:  { tint: "#D9715B", alpha: 0.26, stars: 0.25, line: "Day {d}. The sky turns coral. The lighthouse is dark." },
    night: { tint: "#0C1B3A", alpha: 0.55, stars: 1.0,  line: "Day {d}. Night. The lighthouse is still dark." }
  };

  // 5-7 dawn, 7-18 day, 18-21 dusk, 21-5 night.
  LR.phaseForHour = function (h) {
    if (h >= 5 && h < 7) return "dawn";
    if (h >= 7 && h < 18) return "day";
    if (h >= 18 && h < 21) return "dusk";
    return "night";
  };

  LR.chosenPhase = chosenPhase;

  function chosenPhase() {
    var q = /[?&]time=([a-z0-9]+)/i.exec(window.location.search || "");
    if (q) {
      var v = q[1].toLowerCase();
      if (PHASES[v]) return v;
      if (/^\d+$/.test(v)) return LR.phaseForHour(parseInt(v, 10) % 24);
    }
    return LR.phaseForHour(new Date().getHours());
  }

  function stars(parent) {
    var g = LR.group(parent, "stars");
    var rand = LR.seeded(77), v = LR.VIEW;
    for (var i = 0; i < 46; i++) {
      var s = LR.svg("circle", {
        cx: (v.x + rand() * v.w).toFixed(1), cy: (v.y + rand() * v.h).toFixed(1),
        r: (0.8 + rand() * 1.3).toFixed(1), "class": "star"
      }, g);
      s.style.animationDelay = (-rand() * 5).toFixed(2) + "s";
    }
    return g;
  }

  LR.daylight = {
    draw: function (svg) {
      var v = LR.VIEW;
      var g = LR.group(svg, "daylight");
      g.setAttribute("pointer-events", "none");
      var tint = LR.svg("rect", { x: v.x - 200, y: v.y - 200, width: v.w + 400, height: v.h + 400, "class": "tint" }, g);
      var phase = chosenPhase(), p = PHASES[phase];
      var starLayer = p.stars > 0 ? stars(g) : null; // no hidden twinkling stars by day
      tint.setAttribute("fill", p.tint);
      tint.setAttribute("opacity", p.alpha);
      if (starLayer) starLayer.setAttribute("opacity", p.stars);
      document.body.setAttribute("data-phase", phase);
      var tag = document.querySelector(".tagline");
      if (tag) tag.innerHTML = p.line.replace("{d}", '<span id="day">' + LR.world.day + "</span>");
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta && phase === "night") meta.setAttribute("content", "#0C1B3A");
      LR.phase = phase;
    }
  };
})();
