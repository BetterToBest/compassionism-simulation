#!/usr/bin/env node
/* Conversion fee options on the release engine (Dec 22, 2026; research-update prereg/2026-12-conversion-fee-options.md). Run in a checkout of the
 * release engine (50bc51d) with this runner:
 *   node runner/jobs/fee-options.js --match --env=ref|adv|str --years=20|40 --out=FILE [--procs=K]   (the same-revenue schedules' rates; reads fee revenue only)
 *   node runner/jobs/fee-options.js --env=ref|adv|str --years=20|40 --seeds=A-B --rates=FILE --out=FILE [--procs=K]
 *   node runner/jobs/fee-options.js --selftest
 * Rows are named DESIGN.PAY.SCHEDULE. The fee is the conversion tax: rate(r) = min(cap, base + rise x (conversion rate - 3)); the citizens' portal lowers the
 * base by up to 18% (MODEL_SPEC 6.6). Seeds are paired, so any split joins to the same values. FILE holds deterministic content only; seconds go to stderr. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ENVN = {ref: 'FULL_INTEGRATION', adv: 'ADVERSE_REFERENCE', str: 'STRESS_TEST'};
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const has = k => process.argv.includes('--' + k);
const KEYS = ['bNAPy', 'fgt0PY', 'fgt1PY', 'fgt2PY', 'pov', 'wtMedE', 'endoAnn', 'plv_19', 'plv_39', 'cost', 'cBU', 'cConv', 'cCut', 'srcTax', 'srcPay', 'mfCvG', 'mfTax', 'mfCvN', 'mfTaxSh', 'mfUY',
  'tauMean', 'gvDebtY', 'gvY100', 'emp', 'hrs', 'lfPart', 'giniD', 'dmWt1E', 'jnP5', 'jnP10', 'jnP19', 'lvJm', 'lvU', 'gPartF0', 'gNonF0', 'gPartW', 'gNonW', 'hhCostKidPY', 'hhBleiKidPY', 'hhWlthKidEnd'];
const DESIGNS = ['c22', 'rel'], PAYS = y => y === 40 ? ['a1', 'tax'] : ['a1', 'a0.5', 'a0', 'tax'], PILOT = 20, TOL = 0.005;
/* schedules: base rate t (absent: the design's own, 12%, 18% in Stress), rise pr per 1x above 3x, cap pc, a separate base for business conversions bt */
const FLAT = [0, 4, 8, 12, 16, 20, 30, 40, 60];
const SCHED = Object.assign({main: {}}, ...FLAT.map(x => ({['flat' + x]: {t: x/100, pr: 0}})),
  {rise2: {pr: 0.02}, rise3: {pr: 0.03}, rise8: {pr: 0.08}, start0: {t: 0}, cap20: {pc: 0.20}, cap30: {pc: 0.30}, cap40: {pc: 0.40}});
/* the same revenue as main: x is the rate that is searched for */
const SAME = {eqflat: x => ({t: x, pr: 0}), eqrise8: x => ({t: x, pr: 0.08}), eqcap25: x => ({t: x, pc: 0.25}), eqbiz: x => ({t: 0, pr: 0, bt: x}), eqpeople: x => ({t: x, bt: 0})};
const MAXR = {eqflat: 0.75, eqrise8: 0.75, eqcap25: 0.25, eqbiz: 0.66, eqpeople: 0.75};   /* above about 66% a business would get less than face value */

const pair = (H, P, d) => H.r2FreezePair(P, d);
/* the financed setting, as in compare-parts.js: a contribution (cap 90%), the rest borrowed; base all money income (c22) or wages (rel) */
function taxed(c, prog, d) { delete c.wt; c.gv = prog ? {sh: 1, base: d === 'c22' ? 'all' : 'w'} : {};
  if (prog) { c.o = Object.assign({}, c.o, {a: 0, fin: 'tax', tauMax: 0.9}); c.fx.fin = 'debt'; } return c; }
function none(H, P, pay) { const c = pair(H, P, 'c22')[0]; return pay === 'tax' ? taxed(c, false) : c; }
/* s null: the published row, without the levers option. Otherwise joining sees what joining pays after the fee (jn 'conv'), so a high fee can put people off. */
function row(H, P, d, pay, s, jn) { let c = pair(H, P, d)[1]; if (pay === 'tax') c = taxed(c, true, d); else c.o = Object.assign({}, c.o, {a: +pay.slice(1)});
  if (!s) return c;
  c.p = Object.assign({}, c.p); const lv = {tref: c.p.tax}; if (jn !== false) lv.jn = 'conv'; if (s.t != null) c.p.tax = s.t; ['pr', 'pc', 'bt'].forEach(k => { if (s[k] != null) lv[k] = s[k]; });
  c.o = Object.assign({}, c.o, {lv}); return c; }

function units(H, P, env, years, R) { const U = [['none', () => none(H, P, 'a1')], ['none.tax', () => none(H, P, 'tax')]];
  DESIGNS.forEach(d => { U.push([d + '.a1.published', () => row(H, P, d, 'a1', null)]);
    PAYS(years).forEach(y => { Object.keys(SCHED).forEach(k => U.push([[d, y, k].join('.'), () => row(H, P, d, y, SCHED[k])]));
      Object.keys(SAME).forEach(k => { const id = [d, y, k].join('.'), x = R[env + '.' + years + '.' + id]; if (x === undefined) throw new Error('no rate for ' + id); if (x !== null) U.push([id, () => row(H, P, d, y, SAME[k](x))]); }); }); });
  return U; }
const r7 = x => Number.isFinite(x) ? +x.toPrecision(7) : null;
function values(s, T) { const v = {}; KEYS.forEach(k => { if (s[k]) v[k] = Array.from(s[k], r7); });
  if (s.ppov_1) v.ppovA = Array.from(s.ppov_1).map((_, j) => { let a = 0; for (let t = 1; t < T; t++) a += s['ppov_' + t][j]; return r7(a/(T - 1)); }); return v; }
function engine(fn) { const H = require(path.join(process.cwd(), 'harness.js')), n = H.applyNR6(), g = H.tbSetG(H.TB_PROFILE_G); try { return fn(H); } finally { H.resetNR6(n); H.tbSetG(g); } }
const PP = (H, env, years) => Object.assign({}, H[ENVN[env]], {years, nAgents: 500});
const sorted = o => Object.fromEntries(Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1)), [wi, wn] = arg('worker', '0/1').split('/').map(Number);

/* K workers of this script, each taking every K-th unit, then merge(their outputs) */
function split(procs, args, out, merge) { const f = [...Array(procs).keys()].map(i => out + '.w' + i);
  return Promise.all(f.map((x, i) => new Promise((ok, no) => cp.spawn(process.execPath, [__filename, ...args, '--out=' + x, '--worker=' + i + '/' + procs], {stdio: 'inherit'}).on('exit', c => c === 0 ? ok() : no(new Error('worker ' + i + ' exited ' + c))))))
    .then(() => { merge(f.map(x => JSON.parse(fs.readFileSync(x, 'utf8')))); f.forEach(x => fs.unlinkSync(x)); }).catch(e => { console.error(e.message); process.exit(1); }); }

function match(H) { const env = arg('env'), years = +arg('years'), P = PP(H, env, years), rev = c => H.tbStudy([c], PILOT, P, H.r2MainStudy())[0].mfTax, rates = {}, revenue = {}; let n = 0;
  DESIGNS.forEach(d => PAYS(years).forEach(y => { if (n++ % wn !== wi) return; const T = rev(row(H, P, d, y, SCHED.main)), id0 = [env, years, d, y].join('.'); revenue[id0 + '.main'] = r7(T);
    Object.keys(SAME).forEach(k => { const id = id0 + '.' + k, f = x => rev(row(H, P, d, y, SAME[k](x))); let lo = 0, hi = MAXR[k], fl = f(lo), fh = f(hi), x = null, fx = null;
      if (fl > T*(1 + TOL) || fh < T*(1 - TOL)) { rates[id] = null; revenue[id] = [r7(fl), r7(fh)]; console.error(id, 'NOT REACHABLE between', lo, 'and', hi); return; }   /* reported; the row is not run */
      for (let i = 0; i < 14; i++) { x = i % 3 === 2 || fh === fl ? (lo + hi)/2 : Math.min(hi, Math.max(lo, lo + (T - fl)*(hi - lo)/(fh - fl))); fx = f(x); if (Math.abs(fx - T) <= TOL*T) break; if (fx < T) { lo = x; fl = fx; } else { hi = x; fh = fx; } }
      const ok = Math.abs(fx - T) <= TOL*T; rates[id] = ok ? +x.toPrecision(12) : null; revenue[id] = r7(fx); console.error(id, ok ? 'matched' : 'NOT MATCHED'); }); }));
  fs.writeFileSync(arg('out'), JSON.stringify({rates: sorted(rates), revenue: sorted(revenue)})); }

function selftest(H) { let bad = 0; const say = (ok, t) => { if (!ok) bad++; console.log((ok ? 'PASS  ' : 'FAIL  ') + t); };
  const S = H.r2MainStudy(), same = (a, b) => Object.keys(a._s).filter(k => !/^lv/.test(k)).every(k => !b._s[k] || Array.from(a._s[k]).every((v, j) => Object.is(v, b._s[k][j])));
  const FAKE = new Proxy({}, {get: () => 0.2}), env = arg('env', 'ref'), years = +arg('years', 20), Q = PP(H, env, years), run = c => H.tbStudy(c, 2, Q, S);
  DESIGNS.forEach(d => PAYS(years).forEach(y => { const a = run([row(H, Q, d, y, null), row(H, Q, d, y, {}, false), row(H, Q, d, y, {}), row(H, Q, d, y, {t: Q.tax, pr: 0.04, pc: 0.75, bt: Q.tax})]), id = [env, years, d, y].join('.');
    say(same(a[0], a[1]), id + ': the main schedule through the levers option equals the published row (today\'s joining rule)');
    say(same(a[2], a[3]), id + ': the main schedule written out equals the main schedule');
    say(KEYS.every(k => a[2]._s[k] || /^plv_39$|^gv/.test(k)) , id + ': every key present' + KEYS.filter(k => !a[2]._s[k]).map(k => ' -' + k).join('')); }));
  const U = units(H, Q, env, years, FAKE), f = []; U.forEach(([nm, mk]) => { try { const x = H.acctDrawCheck([mk()], 1, Q, S); if (!x.pass) f.push(nm + ' ' + JSON.stringify(x.acct.byId) + ' draws ' + x.draws.bad + ' nonfinite ' + x.nonFinite.slice(0, 4)); } catch (z) { f.push(nm + ' threw ' + z.message); } });
  say(!f.length, 'accounting, draws, finite output: ' + env + ' ' + years + ', ' + U.length + ' rows' + (f.length ? '; ' + f.slice(0, 6).join(' | ') : ''));
  process.exitCode = bad ? 1 : 0; }

const procs = +arg('procs', 1), out = arg('out'), base = ['--env=' + arg('env'), '--years=' + arg('years')];
if (has('selftest')) engine(selftest);
else if (has('match')) { if (procs > 1) split(procs, ['--match', ...base], out, D => fs.writeFileSync(out, JSON.stringify({rates: sorted(Object.assign({}, ...D.map(d => d.rates))), revenue: sorted(Object.assign({}, ...D.map(d => d.revenue)))}))); else engine(match); }
else {
  const env = arg('env'), years = +arg('years'), m = /^(\d+)-(\d+)$/.exec(arg('seeds', '')), t0 = Date.now();
  if (!ENVN[env] || ![20, 40].includes(years) || !m || !out || !arg('rates')) { console.error('usage: see the top of this file'); process.exit(1); }
  const lo = +m[1], hi = +m[2], finish = (rows, manifest) => fs.writeFileSync(out, JSON.stringify({_meta: {what: 'conversion fee options, per-seed values; research-update prereg/2026-12-conversion-fee-options.md', env, years, adults: 500, seeds: [lo, hi], digits: 7, manifest,
    rates: JSON.parse(fs.readFileSync(arg('rates'), 'utf8')).rates, command: 'node runner/jobs/fee-options.js --env=' + env + ' --years=' + years + ' --seeds=' + lo + '-' + hi + ' --rates=FILE'}, rows: sorted(rows)}));
  if (procs > 1) split(procs, [...base, '--seeds=' + lo + '-' + hi, '--rates=' + arg('rates')], out, D => { finish(Object.assign({}, ...D.map(d => d.rows)), D[0]._meta.manifest); console.error(env, years, lo + '-' + hi, ((Date.now() - t0)/1000).toFixed(0) + ' s'); });
  else engine(H => { const P = PP(H, env, years), rows = {}, R = JSON.parse(fs.readFileSync(arg('rates'), 'utf8')).rates;
    units(H, P, env, years, R).forEach(([nm, mk], i) => { if (i % wn === wi) rows[nm] = values(H.tbStudy([mk()], hi, P, H.r2MainStudy(), lo)[0]._s, years); }); finish(rows, H.runManifest()); });
}
