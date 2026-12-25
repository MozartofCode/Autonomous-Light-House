/*
 * The lemon seedling in Dot's greenhouse. It grows as runs go by.
 * The newest stage whose `from` run has passed is the one shown.
 *
 *   from    first run at which this stage is true
 *   name    short name of the stage
 *   height  how tall it is drawn, 0 to 4
 *   text    what Dot would tell you
 */
window.LR = window.LR || {};

LR.lemon = [
  { from: 28, name: "A pip in soil", height: 0,
    text: "Nothing is showing yet. Dot says that is the plan. She has put a small flag in the pot that reads: PATIENCE (HERS)." },
  { from: 30, name: "One green loop", height: 1,
    text: "A single curled shoot has pushed up, like a question mark. Dot has been told not to name it. She has named it anyway, but will not say what." },
  { from: 34, name: "Two leaves", height: 2,
    text: "Two glossy leaves, each the size of a thumbnail. Dot turns the pot a quarter turn every morning so it does not lean on the wind." },
  { from: 40, name: "A proper seedling", height: 3,
    text: "Four leaves and a stem as thick as a pencil lead. Pip measures it with chalk on the shelf and says it has grown the width of a gull feather." },
  { from: 50, name: "Taller than the pot is wide", height: 4,
    text: "Eight leaves. It smells faintly of lemon when you brush it, which Dot says is showing off." }
];
