#!/usr/bin/env node
/* S93 part 3 (Nov 23, 2026; research-update prereg/2026-11-s90-private-price-at-sale.md, Amendment 2 section D with Amendment 3's D): the checks on
 * every rerun before any figure is read. Prints names and counts only, never a value of any outcome.
 *   node runner/s93-checks.js d1 --engine=SHA40 DIR...      every folder: DONE, run.txt, SHA256SUMS, each shard's engine commit and clean worktree,
 *                                                           seed ranges contiguous from 1 and every per-seed array one value per seed, the shard
 *                                                           count run.txt names (run sha256sum -c beside it: this tool does not hash)
 *   node runner/s93-checks.js d23 --engine7=E7 [CELL...]    D2: part M's no-programme row equals the yardstick study's none.both; D3: part M's c22
 *                                                           and rel equal c22.both and rel.both; per seed, every key both hold (CELL ref-20 etc.)
 *   node runner/s93-checks.js d5 --engine7=E7 [CELL...]     the supply study's check rows (Achk) equal their base rows in every key but the limit's
 *   node runner/s93-checks.js scan --engine7=E7 DIR...      which rows of a study folder equal a part M row of the same cell (per seed, every key
 *                                                           both hold): informational, for D2's "a no-programme row built exactly as part M's"
 * Row names are matched without the environment prefix (and the supply study's three-digit row index).
 * Exits 1 if any check fails or a folder needed is missing. */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const [mode, ...rest] = process.argv.slice(2), pos = rest.filter(x => !x.startsWith('--'));
const CELLS = ['ref-20', 'ref-40', 'adv-20', 'adv-40', 'str-20', 'str-40'];
const ENVP = /^(ref|adv|st|str)\.(\d{3}\.)?/;  /* the environment prefix and, in the supply study, the row's index */
const shardsOf = dir => fs.readdirSync(dir).filter(f => /^shard-\d{4}\.json(\.gz)?$/.test(f)).sort();
const load = f => { const b = fs.readFileSync(f); return JSON.parse((f.endsWith('.gz') ? zlib.gunzipSync(b) : b).toString('utf8')); };
const same = (x, y) => x === y || (typeof x === 'number' && typeof y === 'number' && isNaN(x) && isNaN(y)) || (x !== null && y !== null && typeof x === 'object' && typeof y === 'object' && JSON.stringify(x) === JSON.stringify(y));
let failed = false;
const fail = s => { failed = true; console.log('FAIL ' + s); };

/* one folder's per-seed arrays, shards concatenated in seed order; row names without the environment prefix */
function folder(dir) {
  if (!fs.existsSync(dir)) return null;
  const rows = {}; let next = null, lo = null;
  shardsOf(dir).forEach(f => {
    const d = load(path.join(dir, f)), s = (d._meta || {}).seeds;
    if (next !== null && s[0] !== next) throw new Error(dir + ': seed gap at ' + f);
    if (lo === null) lo = s[0]; next = s[1] + 1;
    Object.keys(d.rows || {}).forEach(r => { const n = r.replace(ENVP, ''); rows[n] = rows[n] || {};
      Object.keys(d.rows[r]).forEach(k => { const v = d.rows[r][k]; if (Array.isArray(v)) rows[n][k] = (rows[n][k] || []).concat(v); }); });
  });
  return {rows, seeds: [lo, next - 1]};
}
/* compare two rows per seed on every key both hold; skip: keys starting with it are left out */
function cmp(a, b, skip) {
  let nv = 0, nk = 0; const bad = [], onlyA = [], onlyB = [];
  Object.keys(a).forEach(k => { if (skip && k.startsWith(skip)) return; if (!(k in b)) { onlyA.push(k); return; }
    const x = a[k], y = b[k]; nk++;
    if (x.length !== y.length) { bad.push(k + ' (lengths differ)'); return; }
    let d = 0; for (let i = 0; i < x.length; i++) { nv++; if (!same(x[i], y[i])) d++; }
    if (d) bad.push(k + ' (' + d + ' seeds)'); });
  Object.keys(b).forEach(k => { if (!(skip && k.startsWith(skip)) && !(k in a)) onlyB.push(k); });
  return {nk, nv, bad, onlyA, onlyB};
}
const say = (label, c) => { const ok = c.nk > 0 && !c.bad.length;
  console.log((ok ? 'PASS ' : 'FAIL ') + label + ': ' + c.nk + ' keys, ' + c.nv + ' values compared' + (c.bad.length ? '; ' + c.bad.length + ' keys differ: ' + c.bad.slice(0, 8).join(', ') : '') +
    (c.onlyA.length || c.onlyB.length ? ' (keys in one only: ' + c.onlyA.length + ' / ' + c.onlyB.length + ')' : ''));
  if (!ok) failed = true; return ok; };

if (mode === 'd1') {
  const E = arg('engine', '');
  if (!/^[0-9a-f]{40}$/.test(E)) { console.error('--engine=SHA40 needed'); process.exit(2); }
  pos.forEach(dir => {
    const nm = path.basename(dir), probs = [];
    ['DONE', 'run.txt', 'SHA256SUMS'].forEach(f => { if (!fs.existsSync(path.join(dir, f))) probs.push('no ' + f); });
    const run = fs.existsSync(path.join(dir, 'run.txt')) ? fs.readFileSync(path.join(dir, 'run.txt'), 'utf8') : '';
    const want = +((/(\d+) shard\(s\)/.exec(run) || [])[1] || NaN), range = /seeds (\d+)-(\d+) cut/.exec(run);
    if (run && run.indexOf('engine ' + E) < 0) probs.push('run.txt does not name the engine');
    const sh = shardsOf(dir); let next = 1, nArr = 0;
    if (sh.length !== want) probs.push(sh.length + ' shards, run.txt names ' + want);
    sh.forEach(f => {
      let d; try { d = load(path.join(dir, f)); } catch (e) { probs.push(f + ' not valid JSON'); return; }
      const m = d._meta || {}, s = m.seeds || [], man = m.manifest || {};
      if (s[0] !== next) probs.push(f + ' starts at seed ' + s[0] + ', expected ' + next);
      next = s[1] + 1;
      if (man.commit !== E) probs.push(f + ' engine ' + man.commit);
      if (man.dirty !== false) probs.push(f + ' worktree not recorded clean');
      const n = s[1] - s[0] + 1;
      Object.keys(d.rows || {}).forEach(r => Object.keys(d.rows[r]).forEach(k => { const v = d.rows[r][k]; if (Array.isArray(v)) { nArr++; if (v.length !== n) probs.push(f + ' ' + r + '.' + k + ' has ' + v.length + ' values'); } }));
    });
    const last = range ? +range[2] : 500;
    if (next - 1 !== last) probs.push('seeds end at ' + (next - 1) + ', expected ' + last);
    if (!nArr) probs.push('no per-seed arrays');
    if (probs.length) fail(nm + ': ' + probs.slice(0, 6).join('; ')); else console.log('PASS ' + nm + ': ' + sh.length + ' shards, seeds 1-' + (next - 1) + ', ' + nArr + ' arrays, engine and clean worktree in every shard');
  });
} else if (mode === 'd23' || mode === 'd5' || mode === 'scan') {
  const E7 = arg('engine7', '');
  if (!/^[0-9a-f]{7}$/.test(E7)) { console.error('--engine7=E7 needed'); process.exit(2); }
  const cells = mode === 'scan' ? [] : (pos.length ? pos : CELLS);
  cells.forEach(c => {
    if (mode === 'd23') {
      const M = folder(path.join(ROOT, 'r2-m-' + c + '-' + E7)), Y = folder(path.join(ROOT, 's100-' + c + '-' + E7));
      if (!M || !Y) { fail(c + ': folder missing (' + (!M ? 'part M' : 'yardstick') + ')'); return; }
      if (M.seeds.join() !== Y.seeds.join()) { fail(c + ': seeds differ'); return; }
      say(c + ' D2 part M none = yardstick none.both', cmp(M.rows.none, Y.rows['none.both']));
      say(c + ' D3 part M c22 = yardstick c22.both', cmp(M.rows.c22, Y.rows['c22.both']));
      say(c + ' D3 part M rel = yardstick rel.both', cmp(M.rows.rel, Y.rows['rel.both']));
    } else {
      const S = folder(path.join(ROOT, 's82-v6-' + c + '-' + E7));
      if (!S) { fail(c + ': supply folder missing'); return; }
      say(c + ' D5 Achk.full.a0 = base.a0 but the limit\'s keys', cmp(S.rows['Achk.full.a0'], S.rows['base.a0'], 'sl'));
      ['pay', 'even', 'bu'].forEach(sh => { const n = 'Achk.strict.' + sh + '.a1';
        if (!S.rows[n]) { fail(c + ': no row ' + n); return; }
        say(c + ' D5 ' + n + ' = base.a1 but the limit\'s keys', cmp(S.rows[n], S.rows['base.a1'], 'sl')); });
    }
  });
  if (mode === 'scan') pos.forEach(dir => {
    const nm = path.basename(dir), cell = (/-(ref|adv|str)-(20|40)-/.exec(nm) || []).slice(1).join('-');
    const M = folder(path.join(ROOT, 'r2-m-' + cell + '-' + E7)), S = folder(dir);
    if (!M || !S) { fail(nm + ': folder missing'); return; }
    Object.keys(S.rows).sort().forEach(r => Object.keys(M.rows).forEach(m => { const x = cmp(S.rows[r], M.rows[m]);
      if (x.nk && !x.bad.length) console.log('EQUAL ' + nm + ' ' + r + ' = part M ' + m + ' (' + x.nk + ' keys, ' + x.nv + ' values)'); }));
  });
} else { console.error('usage: s93-checks.js d1|d23|d5|scan ...'); process.exit(2); }
process.exit(failed ? 1 : 0);
