#!/usr/bin/env node
/* Held prices for essentials: what is bought at Public Trust Foundations (PTF) keeps its first-year price, providers are paid the increase, and that cost
 * is new money (Dec 27, 2026; research-update prereg/2026-12-held-prices.md). Run in a checkout of the engine that has po.hold:
 *   node runner/jobs/held-prices.js --match --part=M|S --env=ref|adv|str --years=20|40 --out=FILE [--procs=K]   (the cash rows' amounts; reads costs only)
 *   node runner/jobs/held-prices.js --part=M|S --env=ref|adv|str --years=20|40 --seeds=A-B --amounts=FILE --out=FILE [--procs=K]
 *   node runner/jobs/held-prices.js --selftest [--env=ref|adv|str]
 * Part M: the main comparison. Part S: the other readings. Seeds are paired, so any split joins to the same values. FILE is deterministic. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ENVN = {ref: 'FULL_INTEGRATION', adv: 'ADVERSE_REFERENCE', str: 'STRESS_TEST'};
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const has = k => process.argv.includes('--' + k);
const KEYS = ['bNAPy', 'fgt0PY', 'fgt1PY', 'fgt2PY', 'pov', 'wtMedE', 'endoAnn', 'plv_10', 'plv_19', 'plv_39', 'cost', 'cBU', 'cConv', 'cCut', 'cCash', 'cPth', 'emp', 'hrs', 'giniD', 'finMoney', 'finTax', 'gvUnp',
  'hhCostKidPY', 'hhBleiKidPY', 'hhFplKidPY', 'hhWlthKidEnd', 'poSub', 'phSub', 'phSubE', 'phCut', 'phPx10', 'phPx19', 'phPx39', 'paSh', 'paS5', 'paS10', 'paS19', 'paS39'];
const DESIGNS = ['c22', 'rel'], SETTINGS = ['a1', 'a0.5', 'a0', 'o4', 'o8'], SENS = ['a0.5', 'o4'], PILOT = 20, TOL = 0.003;
/* settings: a<share>: the backed share of the design's new money, prices from outside as in the environment; o<n>: full backing and n% a year of outside
 * inflation in place of the environment's, with wages following it (the engine's wOut reading), in every row of the setting, no programme included */
const envOf = (P, s) => s[0] === 'o' ? Object.assign({}, P, {inflRate: +s.slice(1)/100}) : P;
const share = s => s[0] === 'o' ? 1 : +s.slice(1);
const wages = (c, s) => { if (s[0] === 'o') c.au = {gate: true, sg: true, fbs: true, wOut: true}; return c; };
const HELD = {h: 1, t: 'transit', b: 0, fin: 'new'};
const none = (H, P, s) => wages(H.r2FreezePair(P, 'c22')[0], s);
/* the programme row. v: hold (po.hold or null), pa (open-access options), x (cash per adult a year, new money at the row's share), parts (null: all five; else the five switches), yc */
function row(H, P, d, s, v) { const c = H.r2FreezePair(P, d)[1]; c.o = Object.assign({}, c.o, {a: share(s), yc: v.yc || 'cash', cn: true}); if (v.hold) c.po = {hold: Object.assign({}, HELD, v.hold)};
  if (v.pa) c.pa = v.pa; c.p = Object.assign({}, c.p, v.parts || {}); if (v.x) c.p.tb = {ubi: v.x}; return wages(c, s); }
/* a basic income alone: the no-programme row with the cash, paid for by new money at the same share; the amount follows prices by the rule of the design beside it */
function ubi(H, P, d, s, x) { const c = none(H, P, s); c.p = Object.assign({}, H.tbPresets(P).ubi(x)); if (d === 'c22') c.p.colaThresh = 0; delete c.gv;
  c.o = Object.assign({}, c.o, {fin: 'money', a: share(s), aT: share(s), yc: 'cash'}); return c; }
const ALONE = {ccoOn: false, pth: false, szh: false, cip: false}, wide = d => ({dem: d, cap: 'none'});
/* arms: f(H, P, d, s, x) the row; m the arm whose cost its cash is matched to */
const MAIN = {
  nop: {f: (H, P, d, s) => row(H, P, d, s, {parts: {ptf: false}})},
  pct: {f: (H, P, d, s) => row(H, P, d, s, {})},
  held: {f: (H, P, d, s) => row(H, P, d, s, {hold: {}})},
  pctcash: {m: 'held', f: (H, P, d, s, x) => row(H, P, d, s, {x})},
  ubi: {m: 'held', f: ubi},
  ubiheld: {m: 'held', f: (H, P, d, s, x) => { const c = row(H, P, d, s, {x, hold: {}, parts: ALONE, pa: wide(0.49)}); delete c.c22; if (d === 'c22') c.p.colaThresh = 0; return c; }}};
const OTHER = {
  half: {f: (H, P, d, s) => row(H, P, d, s, {hold: {h: 0.5}})},
  notransit: {f: (H, P, d, s) => row(H, P, d, s, {hold: {t: 'none'}})},
  alltransport: {f: (H, P, d, s) => row(H, P, d, s, {hold: {t: 'all'}})},
  alltransportcash: {m: 'alltransport', f: (H, P, d, s, x) => row(H, P, d, s, {x})},
  reach75: {f: (H, P, d, s) => row(H, P, d, s, {hold: {}, pa: wide(0.75)})},
  reach75cash: {m: 'reach75', f: (H, P, d, s, x) => row(H, P, d, s, {x, pa: wide(0.75)})},
  reach100: {f: (H, P, d, s) => row(H, P, d, s, {hold: {}, pa: wide(1)})},
  reach100cash: {m: 'reach100', f: (H, P, d, s, x) => row(H, P, d, s, {x, pa: wide(1)})},
  backed: {f: (H, P, d, s) => row(H, P, d, s, {hold: {b: 'row'}})},
  taxpaid: {f: (H, P, d, s) => row(H, P, d, s, {hold: {fin: 'tax'}})},
  incheld: {f: (H, P, d, s) => row(H, P, d, s, {hold: {}, yc: 'all'})},
  incpctcash: {m: 'incheld', f: (H, P, d, s, x) => row(H, P, d, s, {x, yc: 'all'})}};
const ARMS = pt => pt === 'M' ? MAIN : OTHER, SET = pt => pt === 'M' ? SETTINGS : SENS;
function units(H, P, pt, env, years, A) { const U = [];
  (pt === 'M' ? ['a1', 'o4', 'o8'] : []).forEach(s => U.push(['none.' + (s === 'a1' ? 'own' : s), s, () => none(H, envOf(P, s), s)]));
  SET(pt).forEach(s => DESIGNS.forEach(d => Object.keys(ARMS(pt)).forEach(k => { const r = ARMS(pt)[k], id = [d, s, k].join('.');
    U.push([id, s, () => r.f(H, envOf(P, s), d, s, r.m ? amount(A, [env, years, id].join('.')) : 0)]); }))); return U; }
function amount(A, id) { if (!A || typeof A[id] !== 'number') throw new Error('no matched amount for ' + id + ' (--match, then --amounts=FILE)'); return A[id]; }
const r7 = x => Number.isFinite(x) ? +x.toPrecision(7) : null;
function values(s, T) { const v = {}; KEYS.forEach(k => { if (s[k]) v[k] = Array.from(s[k], r7); });
  v.ppovA = Array.from(s.ppov_1).map((_, j) => { let a = 0; for (let t = 1; t < T; t++) a += s['ppov_' + t][j]; return r7(a/(T - 1)); }); return v; }
function engine(fn) { const H = require(path.join(process.cwd(), 'harness.js')), n = H.applyNR6(), g = H.tbSetG(H.TB_PROFILE_G); try { return fn(H); } finally { H.resetNR6(n); H.tbSetG(g); } }
const PP = (H, env, years) => Object.assign({}, H[ENVN[env]], {years, nAgents: 500});
const sorted = o => Object.fromEntries(Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1));
const [wi, wn] = arg('worker', '0/1').split('/').map(Number), procs = +arg('procs', 1), out = arg('out'), env = arg('env', 'ref'), years = +arg('years', 20), pt = arg('part', 'M');
function split(merge) { const f = [...Array(procs).keys()].map(i => out + '.w' + i), base = process.argv.slice(2).filter(a => !/^--(procs|out)=/.test(a));
  Promise.all(f.map((x, i) => new Promise((ok, no) => cp.spawn(process.execPath, [__filename, ...base, '--out=' + x, '--worker=' + i + '/' + procs], {stdio: 'inherit'}).on('exit', c => c === 0 ? ok() : no(new Error('worker ' + i + ' exited ' + c))))))
    .then(() => { merge(f.map(x => JSON.parse(fs.readFileSync(x, 'utf8')))); f.forEach(x => fs.unlinkSync(x)); }).catch(e => { console.error(e.message); process.exit(1); }); }

if (has('match') && procs > 1) split(D => fs.writeFileSync(out, JSON.stringify({amounts: sorted(Object.assign({}, ...D.map(d => d.amounts))), cost: sorted(Object.assign({}, ...D.map(d => d.cost))), missed: [].concat(...D.map(d => d.missed || []))})));
else if (has('match')) engine(H => { /* costs only: no outcome is read, printed or stored. the tolerance is 0.3% of the cash looked for, or of 2% of the target where that is larger; a cell that misses it is listed in missed */
  const P = PP(H, env, years), R = {amounts: {}, cost: {}}; let n = 0;
  SET(pt).forEach(s => DESIGNS.forEach(d => { if (n++ % wn !== wi) return; const Q = envOf(P, s), cost = c => H.tbStudy([c], PILOT, Q, H.r2MainStudy())[0].cost, T = {}, arms = ARMS(pt);
    Object.keys(arms).filter(k => arms[k].m).forEach(k => { const m = arms[k].m, id = [env, years, d, s, k].join('.'); if (T[m] === undefined){ T[m] = cost(arms[m].f(H, Q, d, s, 0)); R.cost[[env, years, d, s, m].join('.')] = T[m]; }
      const t = T[m], g = x => cost(arms[k].f(H, Q, d, s, x)) - t; let x0 = 0, f0 = k === 'ubi' ? -t : g(0), x1 = Math.max(1, -f0), f1 = g(x1), tol = TOL*Math.min(t, Math.max(-f0, t*0.02));
      for (let i = 0; i < 10 && Math.abs(f1) > tol; i++) { const x2 = f1 === f0 ? x1*1.05 : x1 - f1*(x1 - x0)/(f1 - f0); x0 = x1; f0 = f1; x1 = Math.max(0, Math.max(x1/3, Math.min(3*x1, x2))); f1 = g(x1); }
      R.amounts[id] = +x1.toFixed(2); R.cost[id] = f1 + t; if (Math.abs(f1) > tol) (R.missed = R.missed || []).push(id); console.error(id, 'amount', x1.toFixed(0), 'cost', (f1 + t).toFixed(0), 'target', t.toFixed(0), Math.abs(f1) > tol ? 'NOT MATCHED' : 'ok'); }); }));
  fs.writeFileSync(out, JSON.stringify(R)); });
else if (has('selftest')) engine(H => { let bad = 0; const FLAT = new Proxy({}, {get: () => 1000}); const say = (ok, t) => { if (!ok) bad++; console.log((ok ? 'PASS  ' : 'FAIL  ') + t); };
  const P = PP(H, env, 20), S = H.r2MainStudy(), run = c => H.tbStudy(c, 2, P, S), diff = (a, b) => Object.keys(a._s).filter(k => b._s[k] && !Array.from(a._s[k]).every((v, j) => Object.is(v, b._s[k][j])));
  DESIGNS.forEach(d => { const [M] = run([H.r2FreezePair(P, d)[1]]), [p] = run([MAIN.pct.f(H, P, d, 'a1')]); say(!diff(M, p).length, d + ': the percentage-discount row at full backing is the release main row ' + diff(M, p).slice(0, 5)); });
  ['M', 'S'].forEach(q => { let n = 0; const f = []; units(H, P, q, env, 20, FLAT).forEach(([nm, s, mk]) => { n++; try { const x = H.acctDrawCheck([mk()], 1, envOf(P, s), S); if (!x.pass) f.push(nm + ' ' + JSON.stringify(x.acct.byId) + ' draws ' + x.draws.bad + ' nonfinite ' + x.nonFinite.slice(0, 4)); } catch (z) { f.push(nm + ' threw ' + z.message); } });
    say(!f.length, 'accounting, draws, finite output: part ' + q + ' ' + env + ', ' + n + ' rows' + (f.length ? '; ' + f.slice(0, 8).join(' | ') : '')); });
  process.exitCode = bad ? 1 : 0; });
else { const m = /^(\d+)-(\d+)$/.exec(arg('seeds', '')); if (!['M', 'S'].includes(pt) || !ENVN[env] || ![20, 40].includes(years) || !m || !out) { console.error('usage: see the top of this file'); process.exit(1); }
  const lo = +m[1], hi = +m[2], t0 = Date.now();
  const finish = (rows, manifest) => fs.writeFileSync(out, JSON.stringify({_meta: {what: 'held prices for essentials, per-seed values; research-update prereg/2026-12-held-prices.md', part: pt, env, years, adults: 500, seeds: [lo, hi], digits: 7, manifest,
    command: `node runner/jobs/held-prices.js --part=${pt} --env=${env} --years=${years} --seeds=${lo}-${hi} --amounts=FILE`}, rows: sorted(rows)}));
  if (procs > 1) split(D => { finish(Object.assign({}, ...D.map(d => d.rows)), D[0]._meta.manifest); console.error(pt, env, years, lo + '-' + hi, ((Date.now() - t0)/1000).toFixed(0) + ' s'); });
  else engine(H => { const P = PP(H, env, years), rows = {}, A = JSON.parse(fs.readFileSync(arg('amounts'), 'utf8')).amounts;
    units(H, P, pt, env, years, A).forEach(([nm, s, mk], i) => { if (i % wn !== wi) return; rows[nm] = values(H.tbStudy([mk()], hi, envOf(P, s), H.r2MainStudy(), lo)[0]._s, years); });
    finish(rows, H.runManifest()); }); }
