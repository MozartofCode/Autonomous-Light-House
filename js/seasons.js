/*
 * Seasons, from the visitor's own date (northern-hemisphere months).
 * Grass and bushes shift shade; a few petals, leaves or flakes drift down.
 * Try it: add ?season=winter (or spring, summer, autumn) to the address.
 */
window.LR = window.LR || {};

(function () {
  var SEASONS = {
    spring: { bit: "#E8B4C0", n: 16, line: "Spring. Petals on the wind." },
    summer: { bit: null, n: 0, line: null },
    autumn: { bit: "#D98A4B", n: 18, line: "Autumn. The bushes are turning." },
    winter: { bit: "#F4F7F6", n: 24, line: "Winter. A thin frost on the grass." }
  };

  LR.chosenSeason = function () {
    var q = /[?&]season=([a-z]+)/i.exec(window.location.search || "");
    if (q && SEASONS[q[1].toLowerCase()]) return q[1].toLowerCase();
    var m = new Date().getMonth(); // 0 = January
    return m >= 2 && m <= 4 ? "spring" : m >= 5 && m <= 7 ? "summer" : m >= 8 && m <= 10 ? "autumn" : "winter";
  };

  LR.seasons = {
    draw: function (svg) {
      var kind = LR.chosenSeason(), s = SEASONS[kind];
      LR.season = kind;
      document.body.setAttribute("data-season", kind);
      if (s.line) {
        var tag = document.querySelector(".tagline");
        if (tag) tag.innerHTML += " " + s.line;
      }
      if (!s.n) return;
      var g = LR.group(svg, "season-bits"), v = LR.VIEW, rand = LR.seeded(31);
      g.setAttribute("pointer-events", "none");
      g.setAttribute("aria-hidden", "true");
      for (var i = 0; i < s.n; i++) {
        var x = v.x + rand() * v.w, y = v.y + rand() * v.h;
        var b = LR.svg("ellipse", { cx: x.toFixed(0), cy: y.toFixed(0), rx: kind === "winter" ? 2.4 : 4, ry: kind === "winter" ? 2.4 : 2.2, fill: s.bit, "class": "season-bit" }, g);
        b.style.animationDelay = (-rand() * 12).toFixed(1) + "s";
        b.style.animationDuration = (9 + rand() * 7).toFixed(1) + "s";
      }
    }
  };
})();
