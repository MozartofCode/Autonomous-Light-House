/*
 * The lost-and-found crate on the dock. Click it to see what Admiral has taken.
 * What it holds lives in data/lostfound.js.
 */
window.LR = window.LR || {};

(function () {
  var S = function (tag, attrs, parent) { return LR.svg(tag, attrs, parent); };

  function who(id) {
    var r = LR.residents.filter(function (x) { return x.id === id; })[0];
    return r ? r : { id: id, name: id };
  }

  LR.panel.kinds.lostfound = function (body, id, h) {
    var lf = LR.lostfound;
    h.el("p", "kicker", "On the dock", body);
    h.el("h2", "", "Lost & Found", body).id = "panel-title";
    h.el("p", "today", lf.note, body);
    var ul = h.el("ul", "lf-list", "", body);
    lf.items.forEach(function (it) {
      var li = h.el("li", "lf-item lf-" + it.status, "", ul);
      h.el("h3", "", it.what, li);
      h.el("p", "paper-dateline", (it.status === "returned" ? "Returned" : "Still taken") + " · belongs to " + who(it.owner).name, li);
      h.el("p", "about", it.text, li);
    });
    h.link("resident", "admiral", "Ask Admiral", h.el("p", "about", "", body));
  };

  LR.lostfoundBox = {
    draw: function (layer) {
      var g = LR.group(layer, "lostfound hit", 369, 598);
      g.setAttribute("data-kind", "lostfound");
      g.setAttribute("data-id", "dock");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", "Lost and found crate: see what Admiral has taken");
      S("title", {}, g).textContent = "Lost & Found";
      S("circle", { cx: 0, cy: -4, r: 14, "class": "hit-area" }, g);
      S("rect", { x: -9, y: -11, width: 18, height: 12, rx: 1, "class": "lf-crate" }, g);
      S("path", { d: "M -9 -6 h 18 M 0 -11 v 12", "class": "lf-slat" }, g);
      S("rect", { x: -4, y: -17, width: 8, height: 5, rx: 0.8, "class": "paper" }, g);
      S("path", { d: "M -2.5 -15 h 5 M -2.5 -13.5 h 3", "class": "paper-fold" }, g);
      S("rect", { x: -11, y: -13, width: 22, height: 16, rx: 3, "class": "focus-ring" }, g);
    }
  };
})();
