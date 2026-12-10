/*
 * Tiny SVG helpers shared by the drawing code.
 * Colors come from CSS classes (css/scene.css), so day and night can
 * change the palette without touching the drawing.
 */
window.LR = window.LR || {};

(function () {
  var NS = "http://www.w3.org/2000/svg";

  // LR.svg("circle", { cx: 1, cy: 2, r: 3, class: "x" }, parent)
  LR.svg = function (tag, attrs, parent) {
    var node = document.createElementNS(NS, tag);
    for (var k in attrs) {
      if (attrs[k] !== undefined && attrs[k] !== null) node.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(node);
    return node;
  };

  // A group, optionally moved to (x, y).
  LR.group = function (parent, cls, x, y) {
    var attrs = { "class": cls };
    if (x !== undefined) attrs.transform = "translate(" + x + " " + y + ")";
    return LR.svg("g", attrs, parent);
  };

  // A small, repeatable random sequence, so the island looks the same on every visit.
  LR.seeded = function (seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  LR.reducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };
})();
