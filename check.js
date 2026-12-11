#!/usr/bin/env node
/*
 * Lanternrest health check.  Run with:  node check.js
 *
 * Verifies that:
 *   - every script parses
 *   - index.html only references files that exist, and loads every script
 *   - the tech rules hold (no fetch, no ES module imports)
 *   - every referenced resident and place exists
 *   - no IDs repeat
 * Exits with code 1 if anything is wrong.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = __dirname;
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const exists = (f) => fs.existsSync(path.join(root, f));

function jsFiles(dir) {
  if (!exists(dir)) { err(`missing folder: ${dir}/`); return []; }
  return fs.readdirSync(path.join(root, dir))
    .filter((f) => f.endsWith(".js"))
    .sort()
    .map((f) => `${dir}/${f}`);
}

// ---- 1. Required files -------------------------------------------------
for (const f of ["index.html", "PROJECT.md", "TASKS.md", "TOWN_BIBLE.md",
  "WISHES.md", "CHANGELOG.md", "data/residents.js", "data/places.js",
  "data/events.js", "data/newspaper.js"]) {
  if (!exists(f)) err(`missing file: ${f}`);
}

// ---- 2. Every script parses, follows the tech rules, stays small -------
const engine = jsFiles("js");
const data = jsFiles("data");
for (const f of ["check.js", ...engine, ...data]) {
  const src = read(f);
  try { new vm.Script(src, { filename: f }); }
  catch (e) { err(`${f} does not parse: ${e.message}`); continue; }
  if (f === "check.js") continue;
  if (/\bfetch\s*\(/.test(src)) err(`${f} uses fetch(); load data with <script> tags`);
  if (/^\s*(import|export)\s/m.test(src)) err(`${f} uses ES module syntax`);
}
for (const f of ["check.js", "index.html", ...engine, ...data, ...cssFiles()]) {
  const lines = read(f).split("\n").length;
  if (lines > 300) warn(`${f} has ${lines} lines; split it (about 300 max)`);
}
function cssFiles() {
  return exists("css") ? fs.readdirSync(path.join(root, "css"))
    .filter((f) => f.endsWith(".css")).map((f) => `css/${f}`) : [];
}

// ---- 3. index.html references -------------------------------------------
let scripts = [];
if (exists("index.html")) {
  const html = read("index.html");
  scripts = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
  const links = [...html.matchAll(/<link[^>]*\shref="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of [...scripts, ...links]) {
    if (/^(https?:)?\/\//.test(ref)) err(`index.html loads an outside resource: ${ref}`);
    else if (!ref.startsWith("data:") && !exists(ref)) err(`index.html references missing file: ${ref}`);
  }
  if (/<script[^>]*type="module"/.test(html)) err("index.html uses a module script");
  for (const f of [...data, ...engine]) {
    if (!scripts.includes(f)) err(`index.html does not load ${f}`);
  }
  const firstEngine = scripts.findIndex((s) => s.startsWith("js/"));
  const lastData = scripts.map((s) => s.startsWith("data/")).lastIndexOf(true);
  if (firstEngine !== -1 && lastData > firstEngine) err("load data/ scripts before js/ scripts");
  const htmlIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  dupes(htmlIds, "index.html element id");
}

// ---- 4. Load the data like a browser would ------------------------------
const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const f of data) {
  try { vm.runInContext(read(f), sandbox, { filename: f }); }
  catch (e) { err(`${f} throws when run: ${e.message}`); }
}
const LR = sandbox.LR || {};
const residents = arr(LR.residents, "LR.residents");
const places = arr(LR.places, "LR.places");
const events = arr(LR.events, "LR.events");
const docs = arr(LR.documents, "LR.documents");
const tide = LR.newspaper || {};
const items = arr(tide.items, "LR.newspaper.items");
if (!LR.world || typeof LR.world.run !== "number" || typeof LR.world.day !== "number") {
  err("LR.world needs numeric run and day (data/events.js)");
}

function arr(v, name) {
  if (!Array.isArray(v)) { err(`${name} must be an array`); return []; }
  return v;
}
function dupes(list, label) {
  const seen = new Set();
  for (const id of list) {
    if (seen.has(id)) err(`duplicate ${label}: "${id}"`);
    seen.add(id);
  }
}

// ---- 5. IDs are unique and well formed ----------------------------------
const idOk = /^[a-z0-9][a-z0-9-]*$/;
for (const [list, label] of [[residents, "resident"], [places, "place"],
  [events, "event"], [items, "newspaper item"], [docs, "document"]]) {
  for (const x of list) {
    if (!x || typeof x.id !== "string" || !idOk.test(x.id)) err(`${label} with bad id: ${JSON.stringify(x && x.id)}`);
  }
  dupes(list.map((x) => x && x.id), `${label} id`);
}
// Residents and places share click targets, so their ids must not collide.
dupes([...residents, ...places].map((x) => x && x.id), "resident/place id");

const residentIds = new Set(residents.map((r) => r.id));
const placeIds = new Set(places.map((p) => p.id));
const needResident = (id, where) => { if (!residentIds.has(id)) err(`${where} names unknown resident "${id}"`); };
const needPlace = (id, where) => { if (!placeIds.has(id)) err(`${where} names unknown place "${id}"`); };

// ---- 6. References point at things that exist ---------------------------
for (const r of residents) {
  const where = `resident ${r.id}`;
  for (const k of ["name", "role", "wants", "quirk"]) {
    if (typeof r[k] !== "string" || !r[k]) err(`${where} needs a ${k}`);
  }
  if (r.home) needPlace(r.home, `${where}.home`);
  needPlace(r.location, `${where}.location`);
  (r.friends || []).forEach((id) => needResident(id, `${where}.friends`));
  for (const [ph, step] of Object.entries(r.routine || {})) {
    if (!["dawn", "day", "dusk", "night"].includes(ph)) err(`${where}.routine has unknown phase "${ph}"`);
    else if (!Array.isArray(step) || typeof step[1] !== "string") err(`${where}.routine.${ph} must be [placeId, text]`);
    else needPlace(step[0], `${where}.routine.${ph}`);
  }
}
for (const ph of ["dawn", "day", "dusk", "night"]) {
  const c = {};
  for (const r of residents) { const at = (r.routine && r.routine[ph] && r.routine[ph][0]) || r.location; c[at] = (c[at] || 0) + 1; }
  for (const p of places) if ((c[p.id] || 0) > (p.spots || []).length) err(`at ${ph}, place ${p.id} has more residents than spots`);
}
for (const p of places) {
  const where = `place ${p.id}`;
  if (typeof p.name !== "string" || !p.name) err(`${where} needs a name`);
  if (typeof p.description !== "string" || !p.description) err(`${where} needs a description`);
  if (!Array.isArray(p.spots) || !p.spots.length) err(`${where} needs at least one spot`);
}
const crowd = {};
for (const r of residents) crowd[r.location] = (crowd[r.location] || 0) + 1;
for (const p of places) {
  if ((crowd[p.id] || 0) > (p.spots || []).length) err(`place ${p.id} has more residents than spots`);
}
for (const x of [...events, ...items]) {
  const where = `${events.includes(x) ? "event" : "newspaper item"} ${x.id}`;
  if (typeof x.run !== "number") err(`${where} needs a run number`);
  (x.residents || []).forEach((id) => needResident(id, where));
  (x.places || []).forEach((id) => needPlace(id, where));
}

for (const d of docs) {
  const where = `document ${d.id}`;
  needPlace(d.place, where);
  if (!Array.isArray(d.at) || d.at.length !== 2) err(`${where} needs at: [x, y]`);
  if (!Array.isArray(d.text) || !d.text.length) err(`${where} needs text`);
}

// Every run leaves a changelog line and a newspaper item (this catches forgotten bookkeeping).
if (exists("CHANGELOG.md")) {
  const log = read("CHANGELOG.md");
  const itemRuns = new Set(items.map((i) => i.run));
  for (let r = 1; r <= LR.world.run; r++) {
    if (!new RegExp(`\\*\\*Run ${r}\\*\\*`).test(log)) err(`CHANGELOG.md has no line for Run ${r}`);
    if (!itemRuns.has(r)) err(`no newspaper item for run ${r}`);
  }
}

// ---- Report --------------------------------------------------------------
for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`FAIL  ${e}`);
if (errors.length) {
  console.log(`\n${errors.length} problem(s). Fix them before committing.`);
  process.exit(1);
}
console.log(`ok    ${engine.length + data.length + 1} scripts parse; ` +
  `${residents.length} residents, ${places.length} places, ${events.length} events, ` +
  `${items.length} newspaper items, ${docs.length} documents all check out.`);
