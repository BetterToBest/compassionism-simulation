#!/usr/bin/env node
/* How payments should be raised when prices rise (Jan 2, 2027; research-update prereg/2027-01-payment-raises.md). Opt-in design, existing options only. Run in a checkout of the engine:
 *   node runner/jobs/payment-raises.js --match --env=ref|adv|str|his --years=20|40|21 --out=FILE [--procs=K]   (starting payments for equal cost; reads costs only)
 *   node runner/jobs/payment-raises.js --env=... --years=... --seeds=A-B --amounts=FILE --out=FILE [--procs=K]
 *   node runner/jobs/payment-raises.js --selftest --env=... [--years=...]
 * Settings: own, the environment's inflation as in the release; f4, 4% outside inflation with wages following it; w2, 2% with wages following it (Adverse, Stress); half, new money half matched by
 * output; tax, paid for by a contribution (both at the environment's own inflation); us, U.S. prices of 2005 to 2025 with wages following them. FILE is deterministic; seeds are paired. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ENVN = {ref: 'FULL_INTEGRATION', adv: 'ADVERSE_REFERENCE', str: 'STRESS_TEST', his: 'HISTORY_ENV'};
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; }, has = k => process.argv.includes('--' + k);
const KEYS = ['bNAPy', 'fgt0PY', 'fgt1PY', 'pov', 'hhCostKidPY', 'hhWlthKidEnd', 'medWealthReal', 'wtMedE', 'cost', 'cBU', 'cConv', 'cCut', 'emp', 'hrs', 'endoAnn', 'plv_19', 'plv_39', 'paSh', 'paS19', 'paS39', 'giniD', 'tauMean', 'gvDebtY', 'finMoney', 'finTax'];
const PILOT = 20, TOL = 0.003, EVERY = -1;   /* a threshold of -1: every year */
const SETS = (env, years) => env === 'his' ? ['us'] : years === 40 ? ['own', 'f4'] : ['own', 'f4'].concat(env === 'ref' ? [] : ['w2']).concat(['half', 'tax']);
const envOf = (P, s) => s === 'f4' ? Object.assign({}, P, {inflRate: 0.04}) : P;
/* the setting, laid on a row. tax: the financed setting of compare-parts.js (base wages, cap 0.9, the rest borrowed, no weighted tail) */
function set(c, s, kind) { if (['f4', 'w2', 'us'].includes(s)) c.au = {gate: true, sg: true, fbs: true, wOut: true};
  if (s === 'tax') { delete c.wt; c.gv = kind === 'none' ? {} : {sh: 1, base: 'w'}; if (kind !== 'none') { c.o = Object.assign({}, c.o, {a: 0, fin: 'tax', tauMax: 0.9}); c.fx.fin = 'debt'; } }
  else if (kind === 'ubi') { const a = s === 'half' ? 0.5 : 1; delete c.gv; c.o = Object.assign({}, c.o, {fin: 'money', a, aT: a, yc: 'cash'}); }
  else if (kind === 'prog' && s === 'half') c.o = Object.assign({}, c.o, {a: 0.5});
  return c; }
const rule = (c, th, bl) => { c.p = Object.assign({}, c.p, {colaThresh: th}); if (bl) c.o = Object.assign({}, c.o, {bl}); return c; };
const none = (H, P, s) => set(H.r2FreezePair(P, 'c22')[0], s, 'none');
const prog = (th, bl) => (H, P, s, x) => { const c = set(H.r2FreezePair(P, 'rel')[1], s, 'prog'); if (x !== undefined) c.p = Object.assign({}, c.p, {bu: c.p.bu*x}); return rule(c, th, bl); };
const ubi = (th, bl) => (H, P, s, x) => { const c = H.r2FreezePair(P, 'c22')[0]; c.p = Object.assign({}, H.tbPresets(P).ubi(x)); return rule(set(c, s, 'ubi'), th, bl); };
/* m: the row whose cost it is matched to; x: the share of the design's starting payment, or for a basic income dollars a year */
const ROWS = {t5: {f: prog(0.05)}, t3: {f: prog(0.03)}, now: {f: prog(EVERY)}, qtr: {f: prog(EVERY, 0.25)}, yr: {f: prog(EVERY, 1)},
  'yr.low': {m: 't5', f: prog(EVERY, 1)}, 't5.high': {m: 'yr', f: prog(0.05)}, 'ubi.t5': {m: 't5', u: 1, f: ubi(0.05)}, 'ubi.yr': {m: 'yr', u: 1, f: ubi(EVERY, 1)}};
const amount = (A, id) => { if (!A || !(A[id] > 0)) throw new Error('no matched amount for ' + id + ' (--match, then --amounts=FILE)'); return A[id]; };
const units = (H, P, env, years, A) => [].concat(...SETS(env, years).map(s => [['none.' + s, s, () => none(H, envOf(P, s), s)]].concat(Object.keys(ROWS).map(k => [k + '.' + s, s, () => ROWS[k].f(H, envOf(P, s), s, ROWS[k].m ? amount(A, [env, years, s, k].join('/')) : undefined)]))));
const r7 = x => Number.isFinite(x) ? +x.toPrecision(7) : null;
function values(s, T) { const v = {}; KEYS.forEach(k => { if (s[k]) v[k] = Array.from(s[k], r7); }); const mean = (k, a, b) => Array.from(s[k + a], (_, j) => { let t = 0; for (let y = a; y <= b; y++) t += s[k + y][j]; return r7(t/(b - a + 1)); });
  v.f0First5 = mean('pf0_', 1, 5); v.f0Last5 = mean('pf0_', T - 5, T - 1); v.povFirst5 = mean('ppov_', 1, 5); v.povLast5 = mean('ppov_', T - 5, T - 1); v.payLast = Array.from(s['pbuR_' + (T - 1)], r7); return v; }
function engine(fn) { const H = require(path.join(process.cwd(), 'harness.js')), S = H.startRelease(); try { return fn(H); } finally { S.restore(); } }
const env = arg('env', 'ref'), years = +arg('years', env === 'his' ? 21 : 20), out = arg('out'), procs = +arg('procs', 1), [wi, wn] = arg('worker', '0/1').split('/').map(Number);
const PP = H => Object.assign({}, H[ENVN[env]], {years, nAgents: 500}), sorted = o => Object.fromEntries(Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1));
if (!ENVN[env] || !(env === 'his' ? [21] : [20, 40]).includes(years)) { console.error('usage: see the top of this file'); process.exit(1); }
function split(merge) { const f = [...Array(procs).keys()].map(i => out + '.w' + i), base = process.argv.slice(2).filter(a => !/^--(procs|out)=/.test(a));
  Promise.all(f.map((x, i) => new Promise((ok, no) => cp.spawn(process.execPath, [__filename, ...base, '--out=' + x, '--worker=' + i + '/' + procs], {stdio: 'inherit'}).on('exit', c => c === 0 ? ok() : no(new Error('worker ' + i + ' exited ' + c))))))
    .then(() => { merge(f.map(x => JSON.parse(fs.readFileSync(x, 'utf8')))); f.forEach(x => fs.unlinkSync(x)); }).catch(e => { console.error(e.message); process.exit(1); }); }
if (has('match') && procs > 1) split(D => fs.writeFileSync(out, JSON.stringify({amounts: sorted(Object.assign({}, ...D.map(d => d.amounts))), cost: sorted(Object.assign({}, ...D.map(d => d.cost))), missed: [].concat(...D.map(d => d.missed))})));
else if (has('match')) engine(H => {   /* costs only: no outcome is read, printed or stored */
  const P = PP(H), R = {amounts: {}, cost: {}, missed: []}; let n = 0;
  SETS(env, years).forEach(s => ['t5', 'yr'].forEach(m => { if (n++ % wn !== wi) return; const Q = envOf(P, s), cost = c => H.tbStudy([c], PILOT, Q, H.r2MainStudy())[0].cost, T = cost(ROWS[m].f(H, Q, s)); R.cost[[env, years, s, m].join('/')] = T;
    Object.keys(ROWS).filter(k => ROWS[k].m === m).forEach(k => { const g = x => cost(ROWS[k].f(H, Q, s, x)) - T, id = [env, years, s, k].join('/'); let x0 = ROWS[k].u ? T : 1, f0 = g(x0), x1 = x0*T/(f0 + T), f1 = g(x1);
      for (let i = 0; i < 8 && Math.abs(f1) > TOL*T; i++) { const x2 = f1 === f0 ? x1*1.05 : x1 - f1*(x1 - x0)/(f1 - f0); x0 = x1; f0 = f1; x1 = Math.max(x1/2, Math.min(2*x1, x2)); f1 = g(x1); }
      R.amounts[id] = +x1.toPrecision(6); R.cost[id] = f1 + T; if (Math.abs(f1) > TOL*T) R.missed.push(id); console.error(id, 'amount', x1.toPrecision(4), 'cost', (f1 + T).toFixed(0), 'target', T.toFixed(0), Math.abs(f1) > TOL*T ? 'NOT MATCHED' : 'ok'); }); }));
  fs.writeFileSync(out, JSON.stringify(R)); });
else if (has('selftest')) engine(H => { let bad = 0; const P = PP(H), S = H.r2MainStudy(), say = (ok, t) => { if (!ok) bad++; console.log((ok ? 'PASS  ' : 'FAIL  ') + t); };
  const A = new Proxy({}, {get: (_, k) => /ubi/.test(k) ? 20000 : 0.9}), run = c => H.tbStudy([c], 2, P, S)[0]._s, same = (a, b) => Object.keys(a).every(k => !b[k] || Array.from(a[k]).every((v, j) => Object.is(v, b[k][j])));
  if (env !== 'his') { say(same(run(none(H, P, 'own')), run(H.r2FreezePair(P, 'c22')[0])) && same(run(ROWS.t5.f(H, P, 'own')), run(H.r2FreezePair(P, 'rel')[1])), 'no programme and the standard rule are the release rows');
    say(same(run(ROWS.yr.f(H, P, 'own')), run(ROWS['yr.low'].f(H, P, 'own', 1))) && same(run(ROWS.t5.f(H, P, 'own')), run(ROWS['t5.high'].f(H, P, 'own', 1))), 'a starting payment of 1 times the design\'s changes nothing'); }
  const f = [], U = units(H, P, env, years, A); U.forEach(([nm, s, mk]) => { try { const x = H.acctDrawCheck([mk()], 1, envOf(P, s), S); if (!x.pass) f.push(nm + ' ' + JSON.stringify(x.acct.byId) + ' draws ' + x.draws.bad + ' nonfinite ' + x.nonFinite.slice(0, 4)); } catch (z) { f.push(nm + ' threw ' + z.message); } });
  say(!f.length, 'accounts, draws, finite output: ' + env + ' ' + years + ', ' + U.length + ' rows ' + f.slice(0, 6).join(' | '));
  const v = values(run(ROWS.t5.f(H, P, SETS(env, years)[0])), years), miss = KEYS.filter(k => !v[k] && !(k === 'plv_39' || k === 'paS39')); say(!miss.length, 'every outcome exists ' + miss.join(' ')); process.exitCode = bad ? 1 : 0; });
else { const m = /^(\d+)-(\d+)$/.exec(arg('seeds', '')); if (!m || !out) { console.error('usage: see the top of this file'); process.exit(1); }
  const lo = +m[1], hi = +m[2], t0 = Date.now(), finish = (rows, manifest) => fs.writeFileSync(out, JSON.stringify({_meta: {what: 'how payments are raised, per-seed values; research-update prereg/2027-01-payment-raises.md', env, years, adults: 500, seeds: [lo, hi], digits: 7, manifest,
    command: `node runner/jobs/payment-raises.js --env=${env} --years=${years} --seeds=${lo}-${hi} --amounts=runner/jobs/payment-raises-amounts.json`}, rows: sorted(rows)}));
  if (procs > 1) split(D => { finish(Object.assign({}, ...D.map(d => d.rows)), D[0]._meta.manifest); console.error(env, years, lo + '-' + hi, ((Date.now() - t0)/1000).toFixed(0) + ' s'); });
  else engine(H => { const P = PP(H), rows = {}, A = JSON.parse(fs.readFileSync(arg('amounts'), 'utf8')).amounts;
    units(H, P, env, years, A).forEach(([nm, s, mk], i) => { if (i % wn === wi) rows[nm] = values(H.tbStudy([mk()], hi, envOf(P, s), H.r2MainStudy(), lo)[0]._s, years); }); finish(rows, H.runManifest()); }); }
