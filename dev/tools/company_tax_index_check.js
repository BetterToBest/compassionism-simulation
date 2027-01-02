#!/usr/bin/env node
/* Added check of the company tax study of households (research-update prereg/2027-01-company-tax-households.md, Amendment 2; not one of its planned tests):
 * the opt-in design with its own payment rule (payments raised only after a year in which prices rose more than 5%) and with payments following prices every year.
 *   node dev/tools/company_tax_index_check.js --env=ref|adv|str [--seeds=100] --out=FILE.json
 * Writes the mean difference from today's tax and its 95% interval (normal, paired over seeds). */
'use strict';
const path = require('path'), fs = require('fs'), ROOT = path.join(__dirname, '..', '..');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const H = require(path.join(ROOT, 'harness.js')), O = JSON.parse(fs.readFileSync(path.join(ROOT, 'runner/jobs/company-tax.json'), 'utf8')).options;
H.applyNR6(); H.tbSetG(H.TB_PROFILE_G);
const env = arg('env', 'ref'), n = +arg('seeds', 100), P = Object.assign({}, H[{ref: 'FULL_INTEGRATION', adv: 'ADVERSE_REFERENCE', str: 'STRESS_TEST'}[env]], {years: 20, nAgents: 500});
const KEYS = ['bNAPy', 'pov', 'hhCostKidPY', 'medWealthReal', 'emp', 'cost'], ROWS = [['today'], ['profit9'], ['value4'], ['revenue1'], ['revenue2'], ['revenue2', 1], ['value7'], ['value7', 1]];
const run = (th, k, back) => { const c = H.r2FreezePair(P, 'rel')[1]; c.p = Object.assign({}, c.p, {colaThresh: th});
  if (k !== 'today') { const o = O[k], s = o.w25; c.ct = {px: o.px, w: s.w, e: s.e, b: s.b, u: back ? o.u : 0, y: 1}; }
  const s = H.tbStudy([c], n, P, H.r2MainStudy(), 1)[0]._s; return Object.fromEntries(KEYS.map(x => [x, Array.from(s[x])])); };
const out = {env, seeds: n, rules: {}};
[['design rule (over 5% in a year)', 0.05], ['every year', -1]].forEach(([nm, th]) => { const t = run(th, 'today'), R = out.rules[nm] = {today: Object.fromEntries(KEYS.map(k => [k, t[k].reduce((a, b) => a + b, 0)/n]))};
  ROWS.slice(1).forEach(([k, b]) => { const r = run(th, k, b), v = R[k + (O[k].u ? b ? '.back' : '.keep' : '')] = {};
    KEYS.forEach(x => { const d = r[x].map((y, i) => y - t[x][i]), m = d.reduce((a, c) => a + c, 0)/n, se = Math.sqrt(d.reduce((a, c) => a + (c - m)*(c - m), 0)/(n - 1)/n); v[x] = [m, m - 1.96*se, m + 1.96*se].map(y => +y.toPrecision(5)); }); }); });
fs.writeFileSync(arg('out'), JSON.stringify(out, null, 1));
