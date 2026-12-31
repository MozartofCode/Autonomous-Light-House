/*
 * The Night of Small Lanterns. Paper lanterns float on the water, each with a wish.
 * It happens on the last day of every month, from dusk to dawn.
 * Try it: add ?festival=on (and ?time=night) to the address.
 */
window.LR = window.LR || {};

(function () {
  LR.festivalOn = function () {
    var q = /[?&]festival=([a-z]+)/i.exec(window.location.search || "");
    if (q) return q[1].toLowerCase() === "on";
    var d = new Date();
    return d.getDate() === new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  };

  function find(id) {
    return LR.lanterns.filter(function (l) { return l.id === id; })[0];
  }

  LR.panel.kinds.lantern = function (body, id, h) {
    var l = find(id), r = LR.residents.filter(function (x) { return x.id === l.by; })[0];
    h.el("p", "kicker", "The Night of Small Lanterns", body);
    h.el("h2", "", "A lantern from " + r.name, body).id = "panel-title";
    h.el("div", "letter", "", body).appendChild(h.el("p", "", "\u201C" + l.wish + "\u201D"));
    h.link("resident", r.id, "Visit " + r.name, h.el("p", "about", "", body));
  };

  LR.lanternFest = {
    draw: function (svg) {
      var ph = LR.phase;
      if (!LR.festivalOn() || ph === "day") return;
      var g = LR.group(svg, "lanterns"), rand = LR.seeded(5);
      var tag = document.querySelector(".tagline");
      if (tag) tag.innerHTML += " Tonight is the Night of Small Lanterns.";
      LR.lanterns.forEach(function (l) {
        var f = LR.group(g, "lantern hit", l.at[0], l.at[1]);
        f.setAttribute("data-kind", "lantern");
        f.setAttribute("data-id", l.id);
        f.setAttribute("tabindex", "0");
        f.setAttribute("role", "button");
        f.setAttribute("aria-label", "Read a lantern wish");
        LR.svg("title", {}, f).textContent = "A small lantern";
        var b = LR.group(f, "lantern-bob");
        b.style.animationDelay = (-rand() * 6).toFixed(1) + "s";
        LR.svg("circle", { cx: 0, cy: -2, r: 15, "class": "hit-area" }, b);
        LR.svg("circle", { cx: 0, cy: -2, r: 9, "class": "focus-ring" }, b);
        LR.svg("circle", { cx: 0, cy: -3, r: 11, "class": "lantern-glow" }, b);
        LR.svg("rect", { x: -4, y: -7, width: 8, height: 8, rx: 2, "class": "lantern-body" }, b);
        LR.svg("rect", { x: -4.5, y: -8, width: 9, height: 1.6, rx: 0.8, "class": "lantern-cap" }, b);
        LR.svg("ellipse", { cx: 0, cy: 3, rx: 6, ry: 1.6, "class": "lantern-ripple" }, f);
      });
    }
  };
})();
