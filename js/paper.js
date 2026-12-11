/*
 * The Lanternrest Tide, readable on the site.
 * A button in the corner opens every issue, newest first.
 */
window.LR = window.LR || {};

(function () {
  function find(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function render(body, id, h) {
    var paper = LR.newspaper;
    h.el("p", "kicker", "Est. the day the boat came", body);
    h.el("h2", "paper-name", paper.name, body).id = "panel-title";
    var items = paper.items.slice().reverse();
    items.forEach(function (it, n) {
      var art = h.el("article", "paper-item", "", body);
      h.el("p", "paper-dateline", "Issue " + it.run + " \u00b7 Day " + it.day, art);
      h.el("h3", "", it.headline, art);
      h.el("p", "about", it.body, art);
      var tags = [];
      (it.residents || []).forEach(function (r) { var x = find(LR.residents, r); if (x) tags.push(["resident", x]); });
      (it.places || []).forEach(function (p) { var x = find(LR.places, p); if (x) tags.push(["place", x]); });
      if (tags.length) {
        var line = h.el("p", "paper-tags", "In this issue: ", art);
        tags.forEach(function (t, i) {
          if (i) line.appendChild(document.createTextNode(", "));
          h.link(t[0], t[1].id, t[1].name, line);
        });
      }
    });
  }

  LR.panel.kinds.paper = render;

  LR.paper = {
    init: function () {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "paper-button";
      b.textContent = "The Tide";
      b.setAttribute("aria-label", "Read The Lanternrest Tide, the island newspaper");
      b.addEventListener("click", function () { LR.panel.open("paper", "tide", b); });
      document.body.appendChild(b);
    }
  };
})();
