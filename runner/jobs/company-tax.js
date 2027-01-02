#!/usr/bin/env node
/* A company tax as households meet it (Jan 2, 2027; research-update prereg/2027-01-company-tax-households.md). Run in a checkout of the engine that has ct:
 *   node runner/jobs/company-tax.js --part=M|S --env=ref|adv|str --seeds=A-B --out=FILE [--procs=K]
 *   node runner/jobs/company-tax.js --selftest [--env=ref|adv|str]
 * Part M: every option at a quarter of the tax borne by pay, tax money beyond today's kept or returned equally. Part S: none or half borne by pay (run in all three environments
 * for the options that raise today's amount). Inputs: runner/jobs/company-tax.json, a copy of research-hub data/company-tax-households.json. Seeds are paired, so any split joins
 * to the same values. FILE is deterministic. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ENVN = {ref: 'FULL_INTEGRATION', adv: 'ADVERSE_REFERENCE', str: 'STRESS_TEST'}, YEARS = 20;
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const KEYS = ['bNAPy', 'fgt1PY', 'fgt2PY', 'pov', 'wtMedE', 'medWealthReal', 'hhCostPY', 'hhCostKidPY', 'hhWlthPY', 'hhWlthKidEnd', 'emp', 'hrs', 'giniD', 'wtT1E', 'wtT10E', 'wtB50E', 'plv_19', 'cost', 'finTax', 'rtYkE',
  'rtE1', 'rtE2', 'rtE3', 'rtE4', 'rtE5', 'rtV1', 'rtV2', 'rtV3', 'rtV4', 'rtV5', 'rtS1', 'rtS2', 'rtS3', 'rtS4', 'rtS5'];
const OPT = JSON.parse(fs.readFileSync(path.join(__dirname, 'company-tax.json'), 'utf8')).options;
const DESIGNS = ['none', 'c22', 'rel'], SAME = ['profit9', 'value4', 'revenue1'], MORE = ['profit17', 'value7', 'revenue2', 'revenue10'];
const ct = (k, w, back) => { const o = OPT[k], s = o[w]; return {px: o.px, w: s.w, e: s.e, b: s.b, u: back ? o.u : 0, y: 1}; };
const row = (H, P, d, v) => { const c = H.r2FreezePair(P, d === 'rel' ? 'rel' : 'c22')[d === 'none' ? 0 : 1]; if (v) c.ct = v; return c; };
function cells(part) { const V = {};
  if (part === 'M') { V.today = null; SAME.forEach(k => { V[k] = ct(k, 'w25'); }); MORE.forEach(k => { V[k + '.keep'] = ct(k, 'w25'); V[k + '.back'] = ct(k, 'w25', true); }); }
  else ['w0', 'w50'].forEach(w => { SAME.forEach(k => { V[k + '.' + w] = ct(k, w); }); ['profit17', 'value7'].forEach(k => { V[k + '.back.' + w] = ct(k, w, true); }); });
  return V; }
const units = (H, P, part) => { const V = cells(part), U = []; DESIGNS.forEach(d => Object.keys(V).forEach(k => U.push([d + '.' + k, () => row(H, P, d, V[k])]))); return U; };
const r7 = x => Number.isFinite(x) ? +x.toPrecision(7) : null;
function engine(fn) { const H = require(path.join(process.cwd(), 'harness.js')), n = H.applyNR6(), g = H.tbSetG(H.TB_PROFILE_G); try { return fn(H); } finally { H.resetNR6(n); H.tbSetG(g); } }
const sorted = o => Object.fromEntries(Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1));
const env = arg('env', 'ref'), part = arg('part', 'M'), out = arg('out'), procs = +arg('procs', 1), [wi, wn] = arg('worker', '0/1').split('/').map(Number), PP = H => Object.assign({}, H[ENVN[env]], {years: YEARS, nAgents: 500});
if (process.argv.includes('--selftest')) engine(H => { const P = PP(H), S = H.r2MainStudy(); let bad = 0; const say = (ok, t) => { if (!ok) bad++; console.log((ok ? 'PASS  ' : 'FAIL  ') + t); };
  ['M', 'S'].forEach(q => { const f = [], U = units(H, P, q); U.forEach(([nm, mk]) => { const x = H.acctDrawCheck([mk()], 1, P, S); if (!x.pass) f.push(nm); }); say(!f.length, 'accounts, draws, finite output: part ' + q + ' ' + env + ', ' + U.length + ' rows ' + f.join(' ')); });
  const R = H.tbStudy([row(H, P, 'c22', null)], 1, P, S)[0]._s, miss = KEYS.filter(k => !R[k]); say(!miss.length, 'every outcome exists ' + miss.join(' ')); process.exitCode = bad ? 1 : 0; });
else { const m = /^(\d+)-(\d+)$/.exec(arg('seeds', '')); if (!['M', 'S'].includes(part) || !ENVN[env] || !m || !out) { console.error('usage: see the top of this file'); process.exit(1); }
  const lo = +m[1], hi = +m[2], t0 = Date.now(), finish = (rows, manifest) => fs.writeFileSync(out, JSON.stringify({_meta: {what: 'a company tax as households meet it, per-seed values; research-update prereg/2027-01-company-tax-households.md', part, env, years: YEARS, adults: 500, seeds: [lo, hi], digits: 7, manifest,
    command: `node runner/jobs/company-tax.js --part=${part} --env=${env} --seeds=${lo}-${hi}`}, rows: sorted(rows)}));
  if (procs > 1) { const f = [...Array(procs).keys()].map(i => out + '.w' + i), base = process.argv.slice(2).filter(a => !/^--(procs|out)=/.test(a));
    Promise.all(f.map((x, i) => new Promise((ok, no) => cp.spawn(process.execPath, [__filename, ...base, '--out=' + x, '--worker=' + i + '/' + procs], {stdio: 'inherit'}).on('exit', c => c === 0 ? ok() : no(new Error('worker ' + i + ' exited ' + c))))))
      .then(() => { const D = f.map(x => JSON.parse(fs.readFileSync(x, 'utf8'))); finish(Object.assign({}, ...D.map(d => d.rows)), D[0]._meta.manifest); f.forEach(x => fs.unlinkSync(x)); console.error(part, env, lo + '-' + hi, ((Date.now() - t0)/1000).toFixed(0) + ' s'); }).catch(e => { console.error(e.message); process.exit(1); }); }
  else engine(H => { const P = PP(H), rows = {}; units(H, P, part).forEach(([nm, mk], i) => { if (i % wn !== wi) return; const s = H.tbStudy([mk()], hi, P, H.r2MainStudy(), lo)[0]._s, v = {}; KEYS.forEach(k => { v[k] = Array.from(s[k], r7); }); rows[nm] = v; }); finish(rows, H.runManifest()); }); }
