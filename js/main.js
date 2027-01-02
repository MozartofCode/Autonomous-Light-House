/*
 * Lanternrest boot: draw the island, then let people into it.
 * Loaded last, after every data/ and js/ script.
 */
window.LR = window.LR || {};

(function () {
  function start() {
    var svg = document.getElementById("island");
    LR.scene.draw(svg);
    if (LR.boat) LR.boat.draw(svg);
    if (LR.people) LR.people.draw(LR.layers.people);
    if (LR.fishing) LR.fishing.draw(LR.layers.people.parentNode);
    if (LR.lostfoundBox) LR.lostfoundBox.draw(LR.layers.people.parentNode);
    if (LR.bookshelf) LR.bookshelf.draw(LR.layers.people.parentNode);
    if (LR.chalkTrail) LR.chalkTrail.draw(LR.layers.people.parentNode);
    if (LR.finds) LR.finds.draw(LR.layers.people.parentNode);
    if (LR.daylight) LR.daylight.draw(svg);
    if (LR.weather) LR.weather.draw(svg);
    if (LR.seasons) LR.seasons.draw(svg);
    if (LR.lanternFest) LR.lanternFest.draw(svg);
    if (LR.panel) LR.panel.init(svg);
    if (LR.paper) LR.paper.init();
    if (LR.sound) LR.sound.init();
    var day = document.getElementById("day");
    if (day) day.textContent = LR.world.day;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
