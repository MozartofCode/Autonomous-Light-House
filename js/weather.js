/*
 * Weather: clear, fog or rain. It changes every few hours with the visitor's clock,
 * the same for everyone at the same hour. Try ?weather=fog (or rain, clear).
 * Fog drifts as soft bands; rain falls as thin streaks. Reduced motion holds both still.
 */
window.LR = window.LR || {};

(function () {
  var KINDS = ["clear", "fog", "rain"];
  var LINES = {
    clear: null,
    fog: "Fog on the water. The lighthouse is a pale idea.",
    rain: "Rain on the sea. The lighthouse is dark and wet."
  };

  LR.chosenWeather = function () {
    var q = /[?&]weather=([a-z]+)/i.exec(window.location.search || "");
    if (q && KINDS.indexOf(q[1].toLowerCase()) >= 0) return q[1].toLowerCase();
    var d = new Date();
    var block = Math.floor(d.getHours() / 4);
    var n = (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 6 + block;
    var r = ((n * 2654435761) >>> 0) % 10; // a steady shuffle, no randomness
    return r < 5 ? "clear" : r < 8 ? "fog" : "rain";
  };

  function fog(parent) {
    var g = LR.group(parent, "fog-bands"), v = LR.VIEW, rand = LR.seeded(5);
    for (var i = 0; i < 7; i++) {
      var y = v.y + 40 + i * (v.h / 7), w = 380 + rand() * 260;
      var b = LR.svg("ellipse", {
        cx: (v.x + rand() * v.w).toFixed(0), cy: y.toFixed(0), rx: w.toFixed(0), ry: (34 + rand() * 24).toFixed(0), "class": "fog-band"
      }, g);
      b.style.animationDelay = (-rand() * 30).toFixed(1) + "s";
      b.style.animationDuration = (26 + rand() * 18).toFixed(1) + "s";
    }
  }

  function rain(parent) {
    var g = LR.group(parent, "rain-streaks"), v = LR.VIEW, rand = LR.seeded(9);
    for (var i = 0; i < 70; i++) {
      var x = v.x + rand() * v.w, y = v.y + rand() * v.h;
      var s = LR.svg("path", { d: "M " + x.toFixed(0) + " " + y.toFixed(0) + " l -4 14", "class": "raindrop" }, g);
      s.style.animationDelay = (-rand() * 1.2).toFixed(2) + "s";
      s.style.animationDuration = (0.7 + rand() * 0.5).toFixed(2) + "s";
    }
  }

  LR.weather = {
    draw: function (svg) {
      var kind = LR.chosenWeather();
      LR.weatherKind = kind;
      document.body.setAttribute("data-weather", kind);
      if (kind === "clear") return;
      var g = LR.group(svg, "weather");
      g.setAttribute("pointer-events", "none");
      g.setAttribute("aria-hidden", "true");
      if (kind === "fog") fog(g); else rain(g);
      var tag = document.querySelector(".tagline");
      if (tag && LINES[kind]) tag.innerHTML = tag.innerHTML.replace(/\.[^.]*lighthouse[^.]*\.?$/i, ".") + " " + LINES[kind];
    }
  };
})();
