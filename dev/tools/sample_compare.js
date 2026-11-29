#!/usr/bin/env node
/* Compare a job's output for a sample of seeds with the published shards of the same study, exactly.
 *   node dev/tools/sample_compare.js SAMPLE.json SHARD [SHARD ...]
 * SAMPLE is a job script's output (runner/jobs/*.js) for seeds A-B; each SHARD is a published shard file (plain or .gz) of the folder.
 * Per-seed arrays are matched by seed number (each file's _meta.seeds gives its first seed), so a 5-seed sample can be checked against a
 * 25-seed or 500-seed shard. Every row, key and seed of the sample is compared: equal means identical stored digits (NaN equals NaN,
 * null equals null). Prints one JSON line of counts, then up to 15 rows with differences. Exits 0 when at least one value was compared,
 * none differs, and every row and key of the sample is in the shards; 1 otherwise. */
'use strict';
const fs = require('fs'), z = require('zlib');
const ld = f => JSON.parse((f.endsWith('.gz') ? z.gunzipSync(fs.readFileSync(f)) : fs.readFileSync(f)).toString());
const [mineF, ...pubF] = process.argv.slice(2);
if (!mineF || !pubF.length) { console.error('usage: sample_compare.js SAMPLE.json SHARD [SHARD ...]'); process.exit(2); }
const mine = ld(mineF), m0 = mine._meta.seeds[0], m1 = mine._meta.seeds[1], pubs = pubF.map(ld);
const same = (a, b) => a === b || (typeof a === 'number' && typeof b === 'number' && isNaN(a) && isNaN(b)) || JSON.stringify(a) === JSON.stringify(b);
const rowsOf = d => d.rows || {};
let nv = 0, bad = 0, missRow = 0, missKey = 0, extraKey = 0; const badRows = {};
for (const [rn, row] of Object.entries(rowsOf(mine))) {
  for (let s = m0; s <= m1; s++) {
    const p = pubs.find(d => d._meta.seeds[0] <= s && s <= d._meta.seeds[1] && rowsOf(d)[rn]);
    if (!p) { missRow++; continue; }
    const pr = rowsOf(p)[rn], ip = s - p._meta.seeds[0], im = s - m0;
    for (const [k, v] of Object.entries(row)) {
      if (!(k in pr)) { if (s === m0) missKey++; continue; }
      if (!Array.isArray(v)) { if (s === m0) { nv++; if (!same(v, pr[k])) { bad++; (badRows[rn] = badRows[rn] || []).push(k); } } continue; }
      nv++; if (!same(v[im], pr[k][ip])) { bad++; const b = (badRows[rn] = badRows[rn] || []); if (b.length < 6) b.push(k + '@' + s + ': ' + v[im] + ' against ' + pr[k][ip]); }
    }
    if (s === m0) for (const k of Object.keys(pr)) if (!(k in row)) extraKey++;
  }
}
const pubRows = new Set(pubs.flatMap(d => Object.keys(rowsOf(d)))), myRows = new Set(Object.keys(rowsOf(mine)));
const mf = d => d._meta.manifest && d._meta.manifest.engineSha256;
const res = {values: nv, differ: bad, sampleRows: myRows.size, publishedRows: pubRows.size, publishedRowsNotInSample: [...pubRows].filter(r => !myRows.has(r)).length,
  sampleRowSeedsNotPublished: missRow, sampleKeysNotPublished: missKey, publishedKeysNotInSample: extraKey,
  sameEngineHash: mf(mine) == null || mf(pubs[0]) == null ? null : mf(mine) === mf(pubs[0])};
console.log(JSON.stringify(res));
for (const [r, b] of Object.entries(badRows).slice(0, 15)) console.log('  ' + r + ': ' + b.join('; '));
process.exit(nv > 0 && bad === 0 && missRow === 0 && missKey === 0 ? 0 : 1);
