#!/usr/bin/env node
/* The programme against other designs at equal cost, and what each part of the design adds, on the release engine (Dec 22, 2026;
 * research-update prereg/2026-12-equal-cost-and-parts.md). Run in a checkout of the release engine (50bc51d) with this runner:
 *   node runner/jobs/compare-parts.js --match --env=ref|adv|str --years=20|40 --out=FILE [--procs=K]   (the comparators' amounts; prints and stores costs only)
 *   node runner/jobs/compare-parts.js --part=C|P --env=ref|adv|str --years=20|40 --seeds=A-B --out=FILE [--procs=K] [--amounts=FILE]   (part C reads the --match output)
 *   node runner/jobs/compare-parts.js --selftest
 * --yc=cash|all (Amendment 2, Dec 24, 2026): the partly backed rows of part C again, with the cash payments (all: and the Basic Units spent) in the income that new money is divided by.
 *   Give it to --match and to --part=C; the engine then needs index.html's o.yc. Under 'cash' the designs' own rows cannot change and are not run again.
 * Part C: equal cost. Part P: the 32 combinations of the five parts, under both designs. Seeds are paired, so any split joins to the same values.
 * FILE holds deterministic content only; seconds go to stderr. */
'use strict';
const fs = require('fs'), path = require('path');
const ENVN = {ref: 'FULL_INTEGRATION', adv: 'ADVERSE_REFERENCE', str: 'STRESS_TEST'};
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const has = k => process.argv.includes('--' + k);
const KEYS = ['bNAPy', 'fgt0PY', 'fgt1PY', 'fgt2PY', 'pov', 'wtMedE', 'endoAnn', 'plv_19', 'plv_39', 'cost', 'cBU', 'cConv', 'cCut', 'cCash', 'cPth', 'tauMean', 'gvDebtY', 'gvY100', 'emp', 'hrs', 'lfPart', 'lpOut', 'giniD', 'dmWt1E', 'dmFdE',
  'hhCostKidPY', 'hhBleiKidPY', 'hhFplKidPY', 'hhCostKidEnd', 'hhBleiKidEnd', 'hhWlthKidEnd'];
const DESIGNS = ['c22', 'rel'], PAY = ['a1', 'a0.5', 'a0', 'tax'], ARMS = ['ubi', 'nit', 'ubiF', 'nitF'];  /* F: sized to the Basic Units alone (the same floor), not to the whole programme's cost */
const PKEY = ['ccoOn', 'ptf', 'pth', 'szh', 'cip'], PLET = ['C', 'F', 'H', 'Z', 'I'];
const YC = arg('yc', ''), PAYR = YC ? ['a0.5', 'a0'] : PAY;
const yc = c => { if (YC) c.o = Object.assign({}, c.o, {yc: YC}); return c; };
const PILOT = 20, TOL = 0.003;

const pair = (H, P, d) => H.r2FreezePair(P, d === 'rel' ? 'rel' : 'c22');
/* the financed setting (the round-2 freeze's financed main rows): no weighted tail, cap 0.9, the rest borrowed; base all money income (c22) or wages (rel) */
function taxed(c, prog, d) { delete c.wt; c.gv = prog ? {sh: 1, base: d === 'c22' ? 'all' : 'w'} : {};
  if (prog) { c.o = Object.assign({}, c.o, {a: 0, fin: 'tax', tauMax: 0.9}); c.fx.fin = 'debt'; } return c; }
function noProg(H, P, pay) { const c = pair(H, P, 'c22')[0]; return pay === 'tax' ? taxed(c, false) : c; }
function compassionism(H, P, d, pay) { const c = pair(H, P, d)[1]; if (pay === 'tax') return taxed(c, true, d); c.o = Object.assign({}, c.o, {a: +pay.slice(1)}); return yc(c); }
/* a comparator: the release's no-programme row with the design's cash, paid for by the same rule. New money: the same backed share. The amount follows prices by
 * the rule of the design it is matched to (c22 every year; rel only when prices rose more than 5%). The government account only reads a contribution, so it is off
 * under new money (reporting only there). */
function comparator(H, P, d, pay, arm, x) { const c = pair(H, P, 'c22')[0]; c.p = Object.assign({}, H.tbPresets(P)[arm.slice(0, 3)](x)); if (d === 'c22') c.p.colaThresh = 0;
  if (pay === 'tax') return taxed(c, true, d);
  delete c.gv; c.o = Object.assign({}, c.o, {fin: 'money', a: +pay.slice(1), aT: +pay.slice(1)}); return yc(c); }
function cell(H, P, d, bits) { const c = pair(H, P, d)[1]; c.p = Object.assign({}, c.p); PKEY.forEach((k, i) => { c.p[k] = bits[i]; }); return c; }
const bitsOf = m => [16, 8, 4, 2, 1].map(x => !!(m & x)), nameOf = m => bitsOf(m).map((b, i) => b ? PLET[i] : '-').join('');

/* the rows of one part, as units (each unit is one tbStudy call, so K processes can share them) */
function units(H, P, part, env, years, A) {
  const U = [];
  if (part === 'C') {
    if (!YC) U.push(() => [['none', noProg(H, P, 'a1')]], () => [['none.tax', noProg(H, P, 'tax')]]);
    DESIGNS.forEach(d => PAYR.forEach(y => { if (YC !== 'cash') U.push(() => [[d + '.' + y + '.cco', compassionism(H, P, d, y)]]);
      ARMS.forEach(k => U.push(() => [[d + '.' + y + '.' + k, comparator(H, P, d, y, k, amountOf(A, [env, years, d, y, k].join('.')))]])); }));
  } else { U.push(() => [['none', noProg(H, P, 'a1')]]);
    for (let m = 0; m < 16; m++) U.push(() => [['any.' + nameOf(m), cell(H, P, 'c22', bitsOf(m))]]);   /* without the Basic Unit the two designs are the same row (checked by --selftest) */
    DESIGNS.forEach(d => { for (let m = 16; m < 32; m++) U.push(() => [[d + '.' + nameOf(m), cell(H, P, d, bitsOf(m))]]); }); }
  return U; }
const readAmounts = () => arg('amounts') ? JSON.parse(fs.readFileSync(arg('amounts'), 'utf8')).amounts : null;
function amountOf(A, id) { if (!A || !(A[id] > 0)) throw new Error('no matched amount for ' + id + ' (--match, then --amounts=FILE)'); return A[id]; }
const r7 = x => Number.isFinite(x) ? +x.toPrecision(7) : null;
function values(s, T) { const v = {}; KEYS.forEach(k => { if (s[k]) v[k] = Array.from(s[k], r7); });
  if (s.ppov_1) v.ppovA = Array.from(s.ppov_1).map((_, j) => { let a = 0; for (let t = 1; t < T; t++) a += s['ppov_' + t][j]; return r7(a/(T - 1)); }); return v; }
function engine(fn) { const H = require(path.join(process.cwd(), 'harness.js')), n = H.applyNR6(), g = H.tbSetG(H.TB_PROFILE_G); try { return fn(H); } finally { H.resetNR6(n); H.tbSetG(g); } }
const PP = (H, env, years) => Object.assign({}, H[ENVN[env]], {years, nAgents: 500});

/* K workers of this script, each taking every K-th unit, then merge(list of their parsed outputs) */
function split(procs, args, out, merge) { const cp = require('child_process'), f = [...Array(procs).keys()].map(i => out + '.w' + i);
  return Promise.all(f.map((x, i) => new Promise((ok, no) => cp.spawn(process.execPath, [__filename, ...args, '--out=' + x, '--worker=' + i + '/' + procs], {stdio: 'inherit'}).on('exit', c => c === 0 ? ok() : no(new Error('worker ' + i + ' exited ' + c))))))
    .then(() => { merge(f.map(x => JSON.parse(fs.readFileSync(x, 'utf8')))); f.forEach(x => fs.unlinkSync(x)); }).catch(e => { console.error(e.message); process.exit(1); }); }
const sorted = o => Object.fromEntries(Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1)), mine = () => (arg('worker', '0/1')).split('/').map(Number);

if (has('match') && +arg('procs', 1) > 1) split(+arg('procs'), ['--match', '--env=' + arg('env'), '--years=' + arg('years')].concat(YC ? ['--yc=' + YC] : []), arg('out'), D =>
  fs.writeFileSync(arg('out'), JSON.stringify({amounts: sorted(Object.assign({}, ...D.map(d => d.amounts))), cost: sorted(Object.assign({}, ...D.map(d => d.cost)))})));
else if (has('match')) engine(H => {   /* costs only: no outcome is read, printed or stored */
  const env = arg('env'), years = +arg('years'), P = PP(H, env, years), res = c => H.tbStudy([c], PILOT, P, H.r2MainStudy())[0], cost = c => res(c).cost, R = {amounts: {}, cost: {}}, [wi, wn] = mine(); let bad = 0;
  DESIGNS.forEach((d, i) => PAYR.forEach((y, j) => { if ((4*i + j) % wn !== wi) return; const B = res(compassionism(H, P, d, y)); R.cost[[env, years, d, y, 'cco'].join('.')] = {all: B.cost, bu: B.cBU, conv: B.cConv, cuts: B.cCut, pth: B.cPth};
    ARMS.forEach(k => { const T = k.endsWith('F') ? B.cBU : B.cost; let x0 = T, f0 = cost(comparator(H, P, d, y, k, x0)) - T, x1 = x0*(k.startsWith('nit') ? 1.3 : T/(f0 + T)), f1 = cost(comparator(H, P, d, y, k, x1)) - T;
      for (let i = 0; i < 8 && Math.abs(f1) > TOL*T; i++) { const x2 = f1 === f0 ? x1*1.05 : x1 - f1*(x1 - x0)/(f1 - f0); x0 = x1; f0 = f1; x1 = Math.max(x1/3, Math.min(3*x1, x2)); f1 = cost(comparator(H, P, d, y, k, x1)) - T; }
      const id = [env, years, d, y, k].join('.'); R.amounts[id] = +x1.toFixed(2); R.cost[id] = f1 + T; if (Math.abs(f1) > TOL*T) bad++; console.error(id, 'amount', x1.toFixed(0), 'cost', (f1 + T).toFixed(0), 'target', T.toFixed(0), Math.abs(f1) > TOL*T ? 'NOT MATCHED' : 'ok'); }); }));
  fs.writeFileSync(arg('out'), JSON.stringify(R)); if (bad) console.error(bad + ' not matched: the run goes on, and the tables give those cells no verdict'); });
else if (has('selftest')) engine(H => { let bad = 0; const FLAT = new Proxy({}, {get: () => 20000}); const say = (ok, t) => { if (!ok) bad++; console.log((ok ? 'PASS  ' : 'FAIL  ') + t); };
  const P = PP(H, 'ref', 20), S = H.r2MainStudy(), run = c => H.tbStudy(c, 2, P, S), same = (a, b) => Object.keys(a._s).every(k => !b._s[k] || Array.from(a._s[k]).every((v, j) => Object.is(v, b._s[k][j])));
  const M = pair(H, P, 'c22'), L = pair(H, P, 'rel')[1], A = run([M[0], M[1], L]);
  say(same(A[1], run([compassionism(H, P, 'c22', 'a1')])[0]) && same(A[2], run([compassionism(H, P, 'rel', 'a1')])[0]), 'part C at full backing is the release main row, both designs');
  say(same(A[1], run([cell(H, P, 'c22', bitsOf(31))])[0]) && same(A[2], run([cell(H, P, 'rel', bitsOf(31))])[0]), 'part P with every part on is the release main row, both designs');
  say([0, 15].every(m => { const r = run([cell(H, P, 'c22', bitsOf(m)), cell(H, P, 'rel', bitsOf(m))]); return KEYS.every(k => !r[0]._s[k] || Array.from(r[0]._s[k]).every((v, j) => Object.is(v, r[1]._s[k][j]))); }), 'without the Basic Unit the two designs give the same values');
  const zero = run([comparator(H, P, 'c22', 'a1', 'ubi', 0)])[0]; say(['bNAPy', 'fgt0PY', 'pov', 'wtMedE', 'cost', 'emp'].every(k => Array.from(A[0]._s[k]).every((v, j) => Object.is(v, zero._s[k][j]))), 'a basic income of $0 is the no-programme run');
  ['ref', 'adv', 'str'].forEach(e => { const Q = PP(H, e, 20); ['C', 'P'].forEach(pt => { let n = 0, f = []; units(H, Q, pt, e, 20, FLAT).forEach(u => u().forEach(([nm, c]) => { n++; try { const x = H.acctDrawCheck([c], 1, Q, S); if (!x.pass) f.push(nm + ' ' + JSON.stringify(x.acct.byId) + ' draws ' + x.draws.bad + ' nonfinite ' + x.nonFinite.slice(0, 4)); } catch (z) { f.push(nm + ' threw ' + z.message); } }));
    say(!f.length, 'accounting, draws, finite output: part ' + pt + ' ' + e + ', ' + n + ' rows' + (f.length ? '; ' + f.slice(0, 6).join(' | ') : '')); }); });
  process.exitCode = bad ? 1 : 0; });
else {
  const part = arg('part'), env = arg('env'), years = +arg('years'), m = /^(\d+)-(\d+)$/.exec(arg('seeds', '')), out = arg('out'), procs = +arg('procs', 1), [wi, wn] = mine();
  if (!['C', 'P'].includes(part) || !ENVN[env] || ![20, 40].includes(years) || !m || !out) { console.error('usage: see the top of this file'); process.exit(1); }
  const t0 = Date.now(), lo = +m[1], hi = +m[2];
  const finish = (rows, manifest) => { const o = {_meta: {what: 'equal cost (C) and parts (P), per-seed values; research-update prereg/2026-12-equal-cost-and-parts.md', part, env, years, adults: 500, seeds: [lo, hi], digits: 7, manifest,
      command: 'node runner/jobs/compare-parts.js --part=' + part + ' --env=' + env + ' --years=' + years + ' --seeds=' + lo + '-' + hi + (YC ? ' --yc=' + YC : '')}, rows: {}};
    Object.keys(rows).sort().forEach(k => { o.rows[k] = rows[k]; }); fs.writeFileSync(out, JSON.stringify(o)); };
  if (procs > 1) split(procs, ['--part=' + part, '--env=' + env, '--years=' + years, '--seeds=' + lo + '-' + hi].concat(arg('amounts') ? ['--amounts=' + arg('amounts')] : []).concat(YC ? ['--yc=' + YC] : []), out, D => {
    finish(Object.assign({}, ...D.map(d => d.rows)), D[0]._meta.manifest); console.error(part, env, years, lo + '-' + hi, ((Date.now() - t0)/1000).toFixed(0) + ' s'); });
  else engine(H => { const P = PP(H, env, years), rows = {}, A = part === 'C' ? readAmounts() : null;
    units(H, P, part, env, years, A).forEach((u, i) => { if (i % wn !== wi) return; const r = u(), R = H.tbStudy(r.map(x => x[1]), hi, P, H.r2MainStudy(), lo); r.forEach((x, j) => { rows[x[0]] = values(R[j]._s, years); }); });
    finish(rows, H.runManifest()); });
}
