import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const T = require("../lib.js");

test("every entry is complete and sane", () => {
  assert.ok(T.ELEMENTS.length >= 30);
  const zs = new Set();
  for (const e of T.ELEMENTS) {
    assert.ok(e.sym && e.name && e.cat, `incomplete: ${JSON.stringify(e)}`);
    assert.ok(e.z > 0 && e.mass > 0);
    assert.ok(e.group >= 1 && e.group <= 18, `${e.sym} has no real group`);
    assert.ok(e.period >= 1 && e.period <= 7, `${e.sym} has no real period`);
    assert.ok(!zs.has(e.z), `atomic number ${e.z} appears twice`);
    zs.add(e.z);
    assert.ok(Math.abs(e.mass - e.z) < 140, `${e.sym} mass is out of proportion`);
  }
});

test("lookups by symbol, name and number", () => {
  assert.equal(T.bySymbol("Fe").element.name, "iron");
  assert.equal(T.bySymbol("fe").element.z, 26, "the symbol lookup ignores case");
  assert.equal(T.byName("Sodium").element.sym, "Na");
  assert.equal(T.byNumber(8).element.name, "oxygen");
  assert.equal(T.bySymbol("Xx").ok, false);
  assert.equal(T.byName("unobtainium").ok, false);
  assert.equal(T.byNumber(118).ok, false);
});

test("the masses match the ones the mole calculator uses", () => {
  const sheet = { H: 1, C: 12, N: 14, O: 16, Na: 23, S: 32, Cl: 35.5, Ca: 40, Fe: 56, Cu: 63.5, Zn: 65, Br: 80, Ag: 108, I: 127, Ba: 137, Pb: 207, Mn: 55, Cr: 52, Ni: 59, Al: 27, Mg: 24, K: 39 };
  for (const sym of Object.keys(sheet)) {
    assert.equal(T.bySymbol(sym).element.mass, sheet[sym], `${sym} disagrees with the sheet`);
  }
});

test("groups and periods", () => {
  const alkali = T.group(1).map((e) => e.sym);
  assert.deepEqual(alkali.sort(), ["H", "K", "Li", "Na"]);
  const halogens = T.group(17).map((e) => e.sym).sort();
  assert.deepEqual(halogens, ["Br", "Cl", "F", "I"]);
  const p2 = T.period(2).map((e) => e.sym);
  assert.equal(p2.length, 8, "period 2 holds eight elements on the sheet");
});

test("searching", () => {
  assert.equal(T.search("").length, T.ELEMENTS.length, "an empty search lists everything");
  assert.ok(T.search("noble").length >= 3);
  assert.equal(T.search("Na")[0].sym, "Na", "an exact symbol comes first");
  assert.ok(T.search("chlor").some((e) => e.sym === "Cl"));
  assert.deepEqual(T.search("zzz"), []);
});

test("protons, neutrons and electrons", () => {
  const na = T.particles("Na", 0);
  assert.equal(na.protons, 11);
  assert.equal(na.electrons, 11);
  assert.equal(na.neutrons, 12, "23 - 11");
  const ion = T.particles("Na", 1);
  assert.equal(ion.electrons, 10, "a positive ion has lost an electron");
  const anion = T.particles("Cl", -1);
  assert.equal(anion.electrons, 18);
  assert.equal(T.particles("Xx", 0).ok, false);
});

test("the page loads the same library the tests run", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const lib = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  assert.match(html, /<script src="lib\.js"><\/script>/);
  assert.match(lib, /root\.TableLib = api/);
  assert.match(html, /TableLib\.search\(/);
  assert.match(html, /Amer Karim/);
});