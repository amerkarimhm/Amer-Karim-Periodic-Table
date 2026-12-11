(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TableLib = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  // The elements the Thanawiya chemistry course actually uses, with the relative
  // atomic masses on the sheet, their group and period, and a short category.
  var ELEMENTS = [
    { z: 1, sym: 'H', name: 'hydrogen', mass: 1, group: 1, period: 1, cat: 'nonmetal' },
    { z: 2, sym: 'He', name: 'helium', mass: 4, group: 18, period: 1, cat: 'noble gas' },
    { z: 3, sym: 'Li', name: 'lithium', mass: 7, group: 1, period: 2, cat: 'alkali metal' },
    { z: 4, sym: 'Be', name: 'beryllium', mass: 9, group: 2, period: 2, cat: 'alkaline earth metal' },
    { z: 5, sym: 'B', name: 'boron', mass: 11, group: 13, period: 2, cat: 'metalloid' },
    { z: 6, sym: 'C', name: 'carbon', mass: 12, group: 14, period: 2, cat: 'nonmetal' },
    { z: 7, sym: 'N', name: 'nitrogen', mass: 14, group: 15, period: 2, cat: 'nonmetal' },
    { z: 8, sym: 'O', name: 'oxygen', mass: 16, group: 16, period: 2, cat: 'nonmetal' },
    { z: 9, sym: 'F', name: 'fluorine', mass: 19, group: 17, period: 2, cat: 'halogen' },
    { z: 10, sym: 'Ne', name: 'neon', mass: 20, group: 18, period: 2, cat: 'noble gas' },
    { z: 11, sym: 'Na', name: 'sodium', mass: 23, group: 1, period: 3, cat: 'alkali metal' },
    { z: 12, sym: 'Mg', name: 'magnesium', mass: 24, group: 2, period: 3, cat: 'alkaline earth metal' },
    { z: 13, sym: 'Al', name: 'aluminium', mass: 27, group: 13, period: 3, cat: 'metal' },
    { z: 14, sym: 'Si', name: 'silicon', mass: 28, group: 14, period: 3, cat: 'metalloid' },
    { z: 15, sym: 'P', name: 'phosphorus', mass: 31, group: 15, period: 3, cat: 'nonmetal' },
    { z: 16, sym: 'S', name: 'sulfur', mass: 32, group: 16, period: 3, cat: 'nonmetal' },
    { z: 17, sym: 'Cl', name: 'chlorine', mass: 35.5, group: 17, period: 3, cat: 'halogen' },
    { z: 18, sym: 'Ar', name: 'argon', mass: 40, group: 18, period: 3, cat: 'noble gas' },
    { z: 19, sym: 'K', name: 'potassium', mass: 39, group: 1, period: 4, cat: 'alkali metal' },
    { z: 20, sym: 'Ca', name: 'calcium', mass: 40, group: 2, period: 4, cat: 'alkaline earth metal' },
    { z: 24, sym: 'Cr', name: 'chromium', mass: 52, group: 6, period: 4, cat: 'transition metal' },
    { z: 25, sym: 'Mn', name: 'manganese', mass: 55, group: 7, period: 4, cat: 'transition metal' },
    { z: 26, sym: 'Fe', name: 'iron', mass: 56, group: 8, period: 4, cat: 'transition metal' },
    { z: 28, sym: 'Ni', name: 'nickel', mass: 59, group: 10, period: 4, cat: 'transition metal' },
    { z: 29, sym: 'Cu', name: 'copper', mass: 63.5, group: 11, period: 4, cat: 'transition metal' },
    { z: 30, sym: 'Zn', name: 'zinc', mass: 65, group: 12, period: 4, cat: 'transition metal' },
    { z: 35, sym: 'Br', name: 'bromine', mass: 80, group: 17, period: 4, cat: 'halogen' },
    { z: 47, sym: 'Ag', name: 'silver', mass: 108, group: 11, period: 5, cat: 'transition metal' },
    { z: 53, sym: 'I', name: 'iodine', mass: 127, group: 17, period: 5, cat: 'halogen' },
    { z: 56, sym: 'Ba', name: 'barium', mass: 137, group: 2, period: 6, cat: 'alkaline earth metal' },
    { z: 82, sym: 'Pb', name: 'lead', mass: 207, group: 14, period: 6, cat: 'metal' }
  ];

  function bySymbol(sym) {
    var s = String(sym).trim();
    for (var i = 0; i < ELEMENTS.length; i++) if (ELEMENTS[i].sym.toLowerCase() === s.toLowerCase()) return { ok: true, element: ELEMENTS[i] };
    return { ok: false, reason: 'There is no element with the symbol ' + s + ' on the course sheet.' };
  }

  function byName(name) {
    var n = String(name).trim().toLowerCase();
    for (var i = 0; i < ELEMENTS.length; i++) if (ELEMENTS[i].name === n) return { ok: true, element: ELEMENTS[i] };
    return { ok: false, reason: 'There is no element called ' + name + ' on the course sheet.' };
  }

  function byNumber(z) {
    for (var i = 0; i < ELEMENTS.length; i++) if (ELEMENTS[i].z === Number(z)) return { ok: true, element: ELEMENTS[i] };
    return { ok: false, reason: 'There is no element with atomic number ' + z + ' on the course sheet.' };
  }

  // Free search over symbol, name and category.
  function search(text) {
    var q = String(text).trim().toLowerCase();
    if (!q) return ELEMENTS.slice();
    return ELEMENTS.filter(function (e) {
      return e.sym.toLowerCase() === q || e.sym.toLowerCase().indexOf(q) === 0 ||
        e.name.indexOf(q) === 0 || e.name.indexOf(q) >= 0 || e.cat.indexOf(q) >= 0;
    });
  }

  function group(g) {
    return ELEMENTS.filter(function (e) { return e.group === Number(g); });
  }

  function period(p) {
    return ELEMENTS.filter(function (e) { return e.period === Number(p); });
  }

  // How many protons, neutrons and electrons the common atom or ion has.
  function particles(sym, charge) {
    var r = bySymbol(sym);
    if (!r.ok) return r;
    var c = charge === undefined ? 0 : Number(charge);
    if (!isFinite(c)) return { ok: false, reason: 'The charge must be a number, 0 for a neutral atom.' };
    var e = r.element;
    var neutrons = Math.round(e.mass) - e.z;
    return { ok: true, element: e, protons: e.z, neutrons: neutrons, electrons: e.z - c, charge: c };
  }

  return { ELEMENTS: ELEMENTS, bySymbol: bySymbol, byName: byName, byNumber: byNumber, search: search, group: group, period: period, particles: particles };
});