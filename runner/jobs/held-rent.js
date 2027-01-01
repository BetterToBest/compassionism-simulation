#!/usr/bin/env node
/* Held rents beside held prices, when rents outpace prices and landlords respond (Jan 1, 2027; research-update prereg/2027-01-held-rent.md). Run in a checkout of the engine that has rn:
 *   node runner/jobs/held-rent.js --match --part=M|S|H --env=ref|adv|str|his --years=20|40|21 --out=FILE [--procs=K]   (the cash rows' amounts; reads costs only)
 *   node runner/jobs/held-rent.js --part=M|S|H --env=ref|adv|str|his --years=20|40|21 --seeds=A-B --amounts=FILE --out=FILE [--procs=K]
 *   node runner/jobs/held-rent.js --selftest [--env=ref|adv|str|his]
 * Part M: the main comparison. Part S: the other readings. Part H (env his, 21 years): US prices and rents of 2005 to 2025. Seeds are paired, so any split joins to
 * the same values. FILE is deterministic. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ENVN = {ref: 'FULL_INTEGRATION', adv: 'ADVERSE_REFERENCE', str: 'STRESS_TEST', his: 'HISTORY_ENV'};
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const has = k => process.argv.includes('--' + k);
const KEYS = ['bNAPy', 'fgt0PY', 'fgt1PY', 'fgt2PY', 'pov', 'wtMedE', 'endoAnn', 'plv_10', 'plv_19', 'plv_39', 'cost', 'cBU', 'cConv', 'cCut', 'cCash', 'cPth', 'emp', 'hrs', 'giniD', 'finMoney', 'finTax',
  'hhCostKidPY', 'hhBleiKidPY', 'hhWlthKidEnd', 'poSub', 'phSub', 'phSubE', 'phCut', 'phPx10', 'phPx19', 'phPx39', 'paSh', 'paS19', 'paS39',
  'moF0', 'moF0Y', 'moF0E', 'moB30', 'moB30W', 'moBW', 'moP30W', 'moInt', 'moDr', 'moBo', 'moUn', 'moKF0', 'moKB30W', 'moPay', 'moBen',
  'rnB30', 'rnB50', 'rnKB50', 'rnB50H', 'rnF0H', 'rnP0H', 'rnB50O', 'rnF0O', 'rnP0O', 'rnN', 'rnSub', 'rnFg', 'rnMk', 'rnUp', 'rnUpH', 'rnUpO', 'rnUpM', 'rnHd', 'rnHdH', 'rnHdO', 'pbCover'];
const DESIGNS = ['c22', 'rel'], PILOT = 20, TOL = 0.003;
/* settings. In every one pay is raised once a year and payments each January from August's prices (the lagging-pay study's main case), outside prices rise 4% a year with wages following, and au.wOut is on.
 * base: rents rise like other prices; rise: 1.2% a year faster; land: rise, and landlords outside community housing raise rents by half of what programme money adds to renters' housing
 * budgets, whichever form it takes; rmon: rise with payments adjusted every month (the design's own rule); fast: 1.7% faster; rent: rise with every household renting; susin: land with the
 * largest published response; high: rise with outside prices rising 8% a year; histb and histr (part H): the actual prices, with rents at the average price or on their own actual path */
const RISE = 0.0120, FAST = 0.0169, YR = {w: 0, b: 0}, LAND = c => ({c, all: true, even: true});
const SET = {base: {rn: {g: 0}}, rise: {rn: {g: RISE}}, land: {rn: {g: RISE}, hc: LAND(0.5)}, rmon: {rn: {g: RISE}, mo: {w: 0, b: 'm'}}, fast: {rn: {g: FAST}}, rent: {rn: {g: RISE, own: 0}}, susin: {rn: {g: RISE}, hc: LAND(1.41)}, high: {rn: {g: RISE}, inf: 0.08},
  histb: {rn: {g: 0}, h: 1}, histr: {rn: {g: 'hist'}, h: 1}};
const envOf = (P, s) => SET[s].h ? P : Object.assign({}, P, {inflRate: SET[s].inf || 0.04});
const timed = (c, s) => { c.au = {gate: true, sg: true, fbs: true, wOut: true}; c.mo = Object.assign({}, SET[s].mo || YR); c.rn = Object.assign({}, SET[s].rn); if (SET[s].hc) c.hc = Object.assign({}, SET[s].hc); return c; };
const HELD = {h: 1, t: 'transit', b: 0, fin: 'new'};
const none = (H, P, s) => timed(H.r2FreezePair(P, 'c22')[0], s);
/* the programme row. v: hold (po.hold or null), x (cash per adult a year, new money at the backed share a), pth (the share of adults community housing reaches), parts (null: all five), pa, a (1) */
function row(H, P, d, s, v) { const c = H.r2FreezePair(P, d)[1]; c.o = Object.assign({}, c.o, {a: v.a === undefined ? 1 : v.a, yc: 'cash', cn: true}); if (v.hold) c.po = {hold: Object.assign({}, HELD, v.hold)};
  if (v.pa) c.pa = v.pa; c.p = Object.assign({}, c.p, v.pth ? {pthUptake: v.pth} : {}, v.parts || {}); if (v.x) c.p.tb = {ubi: v.x}; return timed(c, s); }
/* a basic income alone: the no-programme row with the cash, paid for by new money at the same share; raised by the setting's rule, like every payment */
function ubi(H, P, d, s, x, v) { v = v || {}; const a = v.a === undefined ? 1 : v.a, c = none(H, P, s); c.p = Object.assign({}, H.tbPresets(P).ubi(x)); delete c.gv;
  c.o = Object.assign({}, c.o, {fin: 'money', a, aT: a, yc: 'cash'}); return c; }
const HOUSED = {ccoOn: false, pth: true, szh: false, cip: false};  /* beside Foundations with held prices and community housing with held rents */
const beside = (H, P, d, s, x) => { const c = row(H, P, d, s, {x, hold: {r: true}, parts: HOUSED, pa: {dem: 0.49, cap: 'none'}}); delete c.c22; return c; };
/* arms: f(H, P, d, s, x) the row; m the arm whose cost its cash is matched to (bu: only what that arm spends on Basic Units and price cuts, leaving out the conversion premium) */
const arm = v => ({f: (H, P, d, s) => row(H, P, d, s, v)}), cash = (m, v) => ({m, f: (H, P, d, s, x) => row(H, P, d, s, Object.assign({x}, v))});
const UBI = {m: 'held', f: ubi}, UBIBU = {m: 'held', bu: true, f: ubi};
const MAIN = {pct: arm({}), heldE: arm({hold: {}}), heldR: arm({hold: {e: false, r: true}}), held: arm({hold: {r: true}}), heldRcash: cash('heldR'), pctcash: cash('held'), ubi: UBI, ubibu: UBIBU, ubiheld: {m: 'held', f: beside}};
const SHORT = {held: MAIN.held, pctcash: MAIN.pctcash, ubi: UBI, ubibu: UBIBU};
const REACH = {reach35: arm({hold: {r: true}, pth: 0.35}), reach35cash: cash('reach35'), reach60: arm({hold: {r: true}, pth: 0.60}), reach60cash: cash('reach60')};
const OTHER = Object.assign({}, REACH, {
  owncost: arm({hold: {r: true, rs: 0.45}}), owncostcash: cash('owncost'),
  allheld: arm({hold: {r: true, x: true}}), allheldcash: cash('allheld'), allheldubi: {m: 'allheld', f: ubi},
  heldb: arm({hold: {r: true, b: 1}}), heldbcash: cash('heldb'),  /* the added subsidy matched by output, as the cash is */
  halfheld: arm({hold: {r: true}, a: 0.5}), halfcash: cash('halfheld', {a: 0.5}), halfubi: {m: 'halfheld', f: (H, P, d, s, x) => ubi(H, P, d, s, x, {a: 0.5})}});
const ALL = {pa: {dem: 1, cap: 'none'}, pth: 0.95}, MATCHED = {r: true, b: 1}, HIGH = Object.assign({pct: MAIN.pct}, SHORT, {  /* wide: Foundations reach every purchase and community housing as many adults as the model allows; wideall: medical care and childcare held too; b: the added subsidy matched by output */
  wide: arm(Object.assign({hold: {r: true}}, ALL)), widecash: cash('wide', ALL), wideall: arm(Object.assign({hold: {r: true, x: true}}, ALL)), wideallcash: cash('wideall', ALL),
  heldb: arm({hold: MATCHED}), wideb: arm(Object.assign({hold: MATCHED}, ALL)), wideallb: arm(Object.assign({hold: Object.assign({x: true}, MATCHED)}, ALL))});
const CELLS = {M: {base: MAIN, rise: MAIN, land: MAIN, rmon: MAIN}, S: {rise: OTHER, land: REACH, fast: SHORT, rent: SHORT, susin: SHORT, high: HIGH}, H: {histb: MAIN, histr: MAIN}};
function units(H, P, pt, env, years, A) { const U = [], S = Object.keys(CELLS[pt]);
  S.forEach(s => U.push(['none.' + s, s, () => none(H, envOf(P, s), s)]));
  S.forEach(s => DESIGNS.forEach(d => Object.keys(CELLS[pt][s]).forEach(k => { const r = CELLS[pt][s][k], id = [d, s, k].join('.');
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
  Object.keys(CELLS[pt]).forEach(s => DESIGNS.forEach(d => { if (n++ % wn !== wi) return; const Q = envOf(P, s), full = c => H.tbStudy([c], PILOT, Q, H.r2MainStudy())[0], cost = c => full(c).cost, T = {}, arms = CELLS[pt][s];
    Object.keys(arms).filter(k => arms[k].m).forEach(k => { const m = arms[k].m, id = [env, years, d, s, k].join('.'); if (T[m] === undefined){ const z = full(arms[m].f(H, Q, d, s, 0)); T[m] = z.cost; T[m + '.bu'] = z.cBU + z.cCut; R.cost[[env, years, d, s, m].join('.')] = z.cost; R.cost[[env, years, d, s, m, 'bu'].join('.')] = z.cBU + z.cCut; }
      const t = T[arms[k].bu ? m + '.bu' : m], g = x => cost(arms[k].f(H, Q, d, s, x)) - t; let x0 = 0, f0 = arms[k].f === ubi || k === 'halfubi' ? -t : g(0), x1 = Math.max(1, -f0), f1 = g(x1), tol = TOL*Math.min(t, Math.max(-f0, t*0.02));
      for (let i = 0; i < 10 && Math.abs(f1) > tol; i++) { const x2 = f1 === f0 ? x1*1.05 : x1 - f1*(x1 - x0)/(f1 - f0); x0 = x1; f0 = f1; x1 = Math.max(0, Math.max(x1/3, Math.min(3*x1, x2))); f1 = g(x1); }
      R.amounts[id] = +x1.toFixed(2); R.cost[id] = f1 + t; if (Math.abs(f1) > tol) (R.missed = R.missed || []).push(id); console.error(id, 'amount', x1.toFixed(0), 'cost', (f1 + t).toFixed(0), 'target', t.toFixed(0), Math.abs(f1) > tol ? 'NOT MATCHED' : 'ok'); }); }));
  fs.writeFileSync(out, JSON.stringify(R)); });
else if (has('selftest')) engine(H => { let bad = 0; const FLAT = new Proxy({}, {get: () => 1000}); const say = (ok, t) => { if (!ok) bad++; console.log((ok ? 'PASS  ' : 'FAIL  ') + t); };
  const P = PP(H, env, env === 'his' ? 21 : 20), S = H.r2MainStudy(), run = c => H.tbStudy(c, 2, P, S), diff = (a, b) => Object.keys(a._s).filter(k => b._s[k] && !Array.from(a._s[k]).every((v, j) => Object.is(v, b._s[k][j])));
  DESIGNS.forEach(d => { const [M] = run([H.r2FreezePair(P, d)[1]]), c = MAIN.pct.f(H, P, d, env === 'his' ? 'histb' : 'base'); ['mo', 'rn'].forEach(k => delete c[k]); delete c.au.wOut; const [p] = run([c]); say(!diff(M, p).length, d + ': the percentage-discount row without the months and rents is the release main row ' + diff(M, p).slice(0, 5));
    const e = MAIN.heldE.f(H, P, d, env === 'his' ? 'histb' : 'base'), f = MAIN.heldE.f(H, P, d, env === 'his' ? 'histb' : 'base'); delete f.rn; const [x, y] = run([e, f]); say(!diff(x, y).length, d + ': with rents rising like other prices the held-price row is the lagging-pay study\'s ' + diff(x, y).slice(0, 5)); });
  (env === 'his' ? ['H'] : ['M', 'S']).forEach(q => { let n = 0; const f = []; units(H, P, q, env, 20, FLAT).forEach(([nm, s, mk]) => { n++; try { const x = H.acctDrawCheck([mk()], 1, envOf(P, s), S); if (!x.pass) f.push(nm + ' ' + JSON.stringify(x.acct.byId) + ' draws ' + x.draws.bad + ' nonfinite ' + x.nonFinite.slice(0, 4)); } catch (z) { f.push(nm + ' threw ' + z.message); } });
    say(!f.length, 'accounting, draws, finite output: part ' + q + ' ' + env + ', ' + n + ' rows' + (f.length ? '; ' + f.slice(0, 8).join(' | ') : '')); });
  process.exitCode = bad ? 1 : 0; });
else { const m = /^(\d+)-(\d+)$/.exec(arg('seeds', '')); if (!['M', 'S', 'H'].includes(pt) || !ENVN[env] || (pt === 'H') !== (env === 'his') || !(pt === 'H' ? [21] : [20, 40]).includes(years) || !m || !out) { console.error('usage: see the top of this file'); process.exit(1); }
  const lo = +m[1], hi = +m[2], t0 = Date.now();
  const finish = (rows, manifest) => fs.writeFileSync(out, JSON.stringify({_meta: {what: 'held rents beside held prices, per-seed values; research-update prereg/2027-01-held-rent.md', part: pt, env, years, adults: 500, seeds: [lo, hi], digits: 7, manifest,
    command: `node runner/jobs/held-rent.js --part=${pt} --env=${env} --years=${years} --seeds=${lo}-${hi} --amounts=FILE`}, rows: sorted(rows)}));
  if (procs > 1) split(D => { finish(Object.assign({}, ...D.map(d => d.rows)), D[0]._meta.manifest); console.error(pt, env, years, lo + '-' + hi, ((Date.now() - t0)/1000).toFixed(0) + ' s'); });
  else engine(H => { const P = PP(H, env, years), rows = {}, A = JSON.parse(fs.readFileSync(arg('amounts'), 'utf8')).amounts;
    units(H, P, pt, env, years, A).forEach(([nm, s, mk], i) => { if (i % wn !== wi) return; rows[nm] = values(H.tbStudy([mk()], hi, envOf(P, s), H.r2MainStudy(), lo)[0]._s, years); });
    finish(rows, H.runManifest()); }); }
