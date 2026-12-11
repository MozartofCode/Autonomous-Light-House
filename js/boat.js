/*
 * The boat. It sails in from the south-east, ties up beside the dock for a while,
 * then sails away again. Motion is CSS (see .boat-travel in css/scene.css);
 * under reduced motion it simply stays tied up.
 */
window.LR = window.LR || {};

(function () {
  var MOOR = [408, 652]; // where it ties up, just east of the dock

  function hull(g) {
    var S = LR.svg;
    S("ellipse", { cx: 0, cy: 7, rx: 22, ry: 4, "class": "shadow" }, g);
    S("path", { d: "M -23 -3 Q -14 8 0 8 Q 14 8 23 -3 Z", "class": "boat-hull" }, g);
    S("path", { d: "M -23 -3 L 23 -3", "class": "boat-rail" }, g);
    S("path", { d: "M -17 1 Q 0 6 17 1", "class": "boat-stripe" }, g);
    S("rect", { x: -3, y: -9, width: 6, height: 6, rx: 1, "class": "boat-crate" }, g);
    S("path", { d: "M 14 -3 V -12", "class": "handle" }, g);
    S("path", { d: "M 14 -12 L 22 -7 L 14 -6 Z", "class": "roof" }, g); // a small coral pennant
  }

  LR.boat = {
    draw: function (svg) {
      var g = LR.group(svg, "boat", MOOR[0], MOOR[1]);
      g.setAttribute("transform", "translate(" + MOOR[0] + " " + MOOR[1] + ") scale(1.3)");
      g.setAttribute("pointer-events", "none");
      g.setAttribute("aria-hidden", "true");
      var travel = LR.group(g, "boat-travel");
      var bob = LR.group(travel, "boat-bob");
      hull(bob);
      LR.svg("path", { d: "M -30 9 q 6 2 12 0 M 18 10 q 6 2 12 0", "class": "ripple" }, travel);
      var before = svg.querySelector(".labels");
      if (before) svg.insertBefore(g, before);
    }
  };
})();
