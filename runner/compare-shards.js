#!/usr/bin/env node
/* S93 (Nov 21, 2026; research-update prereg/2026-11-s90-private-price-at-sale.md, Amendment 2 sections D and E): compare the per-seed values of two
 * shard files (plain or .gz) under rows: every row, every key, every seed, exactly (the stored digits; NaN equals NaN, null equals null).
 * _meta, .timing.json and .log are not compared.
 *   node runner/compare-shards.js A B [--keys=REGEX] [--rows=REGEX] [--map=FROM:TO]
 * --map renames A's row names before matching (a regular expression and its replacement, e.g. --map=^ref\.:ref. for a prefix), --rows and --keys
 * restrict the comparison. Prints the counts and the first differences; exits 0 when every compared value is equal and at least one was compared,
 * 1 otherwise. Rows or keys present in only one file are listed and count as differences unless --common is given. */
'use strict';
const fs = require('fs'), zlib = require('zlib');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const files = process.argv.slice(2).filter(x => !x.startsWith('--'));
if (files.length !== 2) { console.error('usage: compare-shards.js A B [--keys=REGEX] [--rows=REGEX] [--map=FROM:TO] [--common]'); process.exit(2); }
const load = f => { const b = fs.readFileSync(f); return JSON.parse((f.endsWith('.gz') ? zlib.gunzipSync(b) : b).toString('utf8')); };
const [A, B] = files.map(load), KR = arg('keys', '') ? new RegExp(arg('keys', '')) : null, RR = arg('rows', '') ? new RegExp(arg('rows', '')) : null;
const common = process.argv.includes('--common'), mp = arg('map', '') ? arg('map', '').split(':') : null;
const ra = {}; Object.keys(A.rows || {}).forEach(r => { ra[mp ? r.replace(new RegExp(mp[0]), mp[1]) : r] = A.rows[r]; });
const rb = B.rows || {}, names = new Set(Object.keys(ra).concat(Object.keys(rb)));
const same = (x, y) => x === y || (typeof x === 'number' && typeof y === 'number' && isNaN(x) && isNaN(y));
let nv = 0, nd = 0, only = [], first = [];
[...names].sort().filter(r => !RR || RR.test(r)).forEach(r => {
  if (!ra[r] || !rb[r]) { only.push((ra[r] ? 'A' : 'B') + ' only: row ' + r); return; }
  const ks = new Set(Object.keys(ra[r]).concat(Object.keys(rb[r])));
  [...ks].filter(k => !KR || KR.test(k)).forEach(k => {
    const x = ra[r][k], y = rb[r][k];
    if (x === undefined || y === undefined) { only.push((x !== undefined ? 'A' : 'B') + ' only: ' + r + '.' + k); return; }
    const xa = Array.isArray(x) ? x : [x], ya = Array.isArray(y) ? y : [y];
    if (xa.length !== ya.length) { nd++; if (first.length < 10) first.push(r + '.' + k + ': ' + xa.length + ' values against ' + ya.length); return; }
    xa.forEach((v, j) => { nv++; if (!same(v, ya[j])) { nd++; if (first.length < 10) first.push(r + '.' + k + '[' + j + ']: ' + v + ' against ' + ya[j]); } });
  });
});
const ok = nv > 0 && nd === 0 && (common || only.length === 0);
console.log((ok ? 'EQUAL' : 'DIFFER') + '  ' + nv + ' values compared, ' + nd + ' differ; ' + only.length + ' rows or keys in one file only' + (common ? ' (ignored)' : ''));
first.forEach(s => console.log('  ' + s)); only.slice(0, 10).forEach(s => console.log('  ' + s));
process.exit(ok ? 0 : 1);
