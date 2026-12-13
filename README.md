# Amer Karim — Periodic Table (the course sheet)

Not the whole table: the 31 elements the Thanawiya chemistry course actually
uses, with the atomic masses printed on the sheet, their group and period, and
the particles in the atom or ion.

Live page: <https://amerkarimhm.github.io/Amer-Karim-Periodic-Table/>

## What it does

- search by symbol, name or category, and look up by atomic number;
- the table laid out by group and period, coloured by category, with the gaps the
  course sheet has;
- particles: protons from the atomic number, neutrons from mass minus protons,
  and electrons adjusted for the charge, so Na⁺ comes out with 10 electrons and
  Cl⁻ with 18.

Masses are the school values (Cl 35.5, Cu 63.5), not four-decimal modern ones, so
a mole calculation from this table matches the mark scheme.

## What it does not do

It does not cover the whole periodic table, and it does not show electron
configurations, isotopes, trends or electronegativity. It is a lookup sheet, not
a chemistry engine.

## Why the numbers can be trusted

`lib.js` holds the data and is loaded by both the page and the test suite. The
suite checks that every entry is complete and sane (no repeated atomic numbers, a
group from 1 to 18, a period from 1 to 7, a mass in proportion to the number of
protons), the lookups in both cases, that the masses agree element by element
with the ones the mole calculator uses, the groups and periods (group 1 is
H, Li, Na, K; group 17 is F, Cl, Br, I; period 2 has eight elements), the search,
and the particle counts for a neutral atom, a positive ion and a negative ion.

## Run it

```sh
node --test        # 7 tests, Node 18 or newer
```

Open `index.html` in a browser. No build step, no network calls.

## Files

- `lib.js` — the data and the lookups (UMD: `require("./lib.js")` in Node, `TableLib` in the browser).
- `index.html` — the page.
- `test/table.test.mjs` — data and lookup tests, plus page wiring.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22.

## Licence

MIT. See `LICENSE`.

Built by Amer Karim.

الصفحة عربية بالكامل: العنوان والبطاقات والتلميحات وجداول النتائج وأسماء العناصر والفئات ورسائل الرفض، مع عزل الأرقام في اتجاه من اليسار إلى اليمين.