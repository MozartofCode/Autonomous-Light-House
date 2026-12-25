/*
 * The panel that opens when a resident or a place is clicked or tapped.
 * Works with mouse, touch and keyboard (Tab, Enter or Space, Escape).
 */
window.LR = window.LR || {};

(function () {
  var panel, body, svg, opener = null;

  function find(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function el(tag, cls, text, parent) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  // A button inside the panel that opens another resident or place.
  function link(kind, id, text, parent) {
    var b = el("button", "link", text, parent);
    b.type = "button";
    b.setAttribute("data-kind", kind);
    b.setAttribute("data-id", id);
    return b;
  }

  function row(dl, term, fill) {
    el("dt", "", term, dl);
    var dd = el("dd", "", "", dl);
    fill(dd);
  }

  function residentPanel(r) {
    var home = r.home && find(LR.places, r.home);
    var here = find(LR.places, r.location);
    el("p", "kicker", r.role, body);
    el("h2", "", r.name, body).id = "panel-title";
    el("p", "today", r.today, body);
    if (r.sayings && r.sayings.length) {
      el("blockquote", "", r.sayings[Math.floor(Math.random() * r.sayings.length)], body);
    }
    var dl = el("dl", "facts", "", body);
    row(dl, "Wants", function (dd) { dd.textContent = r.wants; });
    row(dl, "Quirk", function (dd) { dd.textContent = r.quirk; });
    if (home) row(dl, "Home", function (dd) { link("place", home.id, home.name, dd); });
    row(dl, "Now at", function (dd) { link("place", here.id, here.name, dd); });
    (r.about || []).forEach(function (t) { el("p", "about", t, body); });
    ties(r);
  }

  // "How they feel": relationship lines from data/relationships.js, with a button for each neighbor.
  function ties(r) {
    var mine = (LR.relationships || []).filter(function (t) { return t.from === r.id; });
    if (!mine.length) return;
    el("h3", "", "How " + r.name.split(" ")[0] + " feels", body);
    var ul = el("ul", "ties", "", body);
    mine.forEach(function (t) {
      var other = find(LR.residents, t.to);
      if (!other) return;
      var li = el("li", "", "", ul);
      el("span", "", t.feeling + " ", li);
      link("resident", other.id, other.name.split(" ")[0], li);
      el("span", "tie-why", " \u2014 " + t.why, li);
    });
  }

  function placePanel(p) {
    el("p", "kicker", "A place on Lanternrest", body);
    el("h2", "", p.name, body).id = "panel-title";
    el("p", "today", p.description, body);
    el("h3", "", "Here now", body);
    var people = LR.residents.filter(function (r) { return r.location === p.id; });
    if (!people.length) el("p", "about", "Nobody but the wind.", body);
    else {
      var ul = el("ul", "people-list", "", body);
      people.forEach(function (r) { link("resident", r.id, r.name, el("li", "", "", ul)); });
    }
    if (p.notes && p.notes.length) {
      var notes = el("ul", "notes", "", body);
      p.notes.forEach(function (t) { el("li", "", t, notes); });
    }
    // Other scripts can add to a place's panel: LR.panel.extras.placeid = function (body, helpers)
    if (LR.panel.extras[p.id]) LR.panel.extras[p.id](body, { el: el, link: link });
  }

  function mark(kind, id) {
    var old = svg.querySelectorAll(".selected");
    for (var i = 0; i < old.length; i++) old[i].classList.remove("selected");
    if (!kind) return;
    var n = svg.querySelector('.hit[data-kind="' + kind + '"][data-id="' + id + '"]');
    if (n) n.classList.add("selected");
  }

  function open(kind, id, from) {
    var custom = LR.panel.kinds[kind];
    var item = custom ? true : find(kind === "resident" ? LR.residents : LR.places, id);
    if (!item) return;
    if (panel.hidden) opener = from || document.activeElement;
    body.textContent = "";
    if (custom) custom(body, id, { el: el, link: link });
    else if (kind === "resident") residentPanel(item);
    else placePanel(item);
    panel.hidden = false;
    panel.scrollTop = 0;
    mark(custom ? null : kind, id);
    var title = document.getElementById("panel-title");
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }

  function close() {
    if (panel.hidden) return;
    panel.hidden = true;
    mark(null);
    if (opener && document.contains(opener) && opener.focus) opener.focus({ preventScroll: true });
    opener = null;
  }

  function activate(node, from) {
    var hit = node && node.closest && node.closest("[data-kind]");
    if (hit) { open(hit.getAttribute("data-kind"), hit.getAttribute("data-id"), from || hit); return true; }
    return false;
  }

  LR.panel = {
    // Other scripts add their own kinds of panel: kinds.name = function (body, id, helpers)
    kinds: {},
    extras: {},
    open: open,
    close: close,
    init: function (map) {
      svg = map;
      panel = document.getElementById("panel");
      body = document.getElementById("panel-body");
      document.getElementById("panel-close").addEventListener("click", close);
      svg.addEventListener("click", function (e) { if (!activate(e.target)) close(); });
      svg.addEventListener("keydown", function (e) {
        if (e.key !== "Enter" && e.key !== " ") return;
        if (activate(e.target)) e.preventDefault();
      });
      panel.addEventListener("click", function (e) {
        var b = e.target.closest("button.link");
        if (b) activate(b, opener);
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    }
  };
})();
