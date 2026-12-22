#!/usr/bin/env node
/* The 2021 child tax credit test (Dec 22, 2026; research-update prereg/2026-12-history-and-child-credit.md, the rules fixed before any run): the release's
 * no-programme run in the Reference Environment with today's safety net, against the same run with the credit's 2021 rules (row option sn.ctc21), seeds paired.
 * Read in the second year (the first year's credits are paid on the starting wage). A child is poor when the household's resources are below the official
 * poverty line for its size: money income, SNAP and refundable credits, less the 7.65% employee payroll tax on earnings and federal income tax left after the
 * part of today's child credit that cancels it. The data: Census's supplemental measure for 2021. The two measures differ, so the change is compared, not the level.
 * No constant is fitted. Usage: node dev/tools/child_credit_check.js [--seeds=500] [--out=dev/runs/history/child-credit.json] */
'use strict';
const fs = require('fs'), path = require('path'), H = require(path.join(__dirname, '..', '..', 'harness.js'));
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const N = +arg('seeds', 500), OUT = path.resolve(arg('out', path.join(__dirname, '..', 'runs', 'history', 'child-credit.json'))), YR = 1, C = H.CFG, r3 = x => +x.toFixed(3);
/* Census: children under 18 lifted above the supplemental line by the child tax credit in 2021, 2.9 million, of which the 2021 expansion 2.1 million (SEHSD-WP2022-24);
 * the supplemental child rate in 2021, 5.1% (revised). 2.9 million children were 4.0 points of the rate, so 2.1 million are 2.9 points. */
const DATA = {rate2021: 5.1, liftedByExpansionMillions: 2.1, liftedByCreditMillions: 2.9, creditPoints: 4.0}; DATA.fall = DATA.creditPoints*DATA.liftedByExpansionMillions/DATA.liftedByCreditMillions; DATA.share = DATA.fall/(DATA.rate2021 + DATA.fall)*100;
const LINES = {official: 1, higher: 1.2};
function kids(agents, lf){ const seen = new Set(), s = {kids: 0, money: 0}; Object.keys(LINES).forEach(l => { s[l] = 0; });
  agents.forEach(a => { const h = a._hh; if (!h || seen.has(h)) return; seen.add(h); const nK = h.kids.length, nA = h.a.length; if (!nK) return;
    const f = nA > 1 ? 'j' : 'h', money = h.a.reduce((q, b) => q + H.tbCashIncome(b), 0)/lf, earn = h.a.reduce((q, b) => q + (+b.yrWageUSD || 0), 0)/lf, ben = h.a.reduce((q, b) => q + (b._snB || 0), 0)/lf;
    const O = C.SN_CTC, k17 = h.kids.filter(x => x < O.age).length, cr = Math.max(0, O.per*k17 - O.poR*Math.max(0, money - O.po[f])), res = money + ben - 0.0765*earn - Math.max(0, H.snIncTax(f, money) - cr), th = C.HH_FPL[nA + 'a' + Math.min(4, nK) + 'k'];
    s.kids += nK; if (money < th) s.money += nK; Object.keys(LINES).forEach(l => { if (res < th*LINES[l]) s[l] += nK; }); });
  const o = {}; ['money'].concat(Object.keys(LINES)).forEach(k => { o[k] = s[k]/s.kids*100; }); return o; }
const sv = H.applyNR6(), sg = H.tbSetG(H.TB_PROFILE_G), out = {_meta: {what: 'the 2021 child tax credit test on the release no-programme run, Reference, second year; percent of children', seeds: N, manifest: H.runManifest(), command: 'node dev/tools/child_credit_check.js --seeds=' + N}, data: DATA, readings: {}};
try {
  const P = Object.assign({}, H.FULL_INTEGRATION, {years: 3, nAgents: 500});
  const run = sn => { const L = []; H.setRepHook((ag, yr, T, lf) => { if (yr === YR) L.push(kids(ag, lf)); }); let r;
    try { r = H.tbStudy([Object.assign({}, H.r2FreezePair(P, 'c22')[0], {sn: Object.assign({slope: true}, sn)})], N, P, H.r2MainStudy())[0]; } finally { H.setRepHook(null); }
    if (L.length !== N) throw new Error('the reporting hook saw ' + L.length + ' runs, not ' + N); return {L, ctc: r.snCtcM, emp: r.emp, hrs: r.hrs}; };
  /* main: every eligible family gets the credits, as Census's estimate assumes; asClaimed: the engine's own share of families that claim */
  [['main', {taxTake: 1}], ['asClaimed', {}]].forEach(([k, x]) => { const a = run(x), b = run(Object.assign({ctc21: true}, x)), m = f => a.L.reduce((q, _, j) => q + f(j), 0)/N, R = out.readings[k] = {creditPerAdult: [r3(a.ctc), r3(b.ctc)], employment: [r3(a.emp), r3(b.emp)], hours: [r3(a.hrs), r3(b.hrs)]};
    Object.keys(a.L[0]).forEach(l => { const d = a.L.map((v, j) => b.L[j][l] - v[l]), mu = d.reduce((q, v) => q + v, 0)/N, se = Math.sqrt(d.reduce((q, v) => q + (v - mu)**2, 0)/(N - 1)/N), l0 = m(j => a.L[j][l]);
      R[l] = {today: r3(l0), with2021: r3(m(j => b.L[j][l])), change: r3(mu), lo: r3(mu - 1.96*se), hi: r3(mu + 1.96*se), sharePct: l0 ? r3(-mu/l0*100) : null}; }); });
} finally { H.tbSetG(sg); H.resetNR6(sv); }
const M = out.readings.main.official, band = (x, d) => x <= 0 ? 'does not match' : x >= d/2 && x <= 2*d ? 'matches' : 'same direction, different size';
out.comparisons = [{n: 1, what: 'The 2021 credit lowers child poverty', model: M.change, data: r3(-DATA.fall), verdict: M.hi < 0 ? 'matches' : 'does not match'},
  {n: 2, what: 'Size in points, between half and double', model: r3(-M.change), data: r3(DATA.fall), verdict: band(-M.change, DATA.fall)},
  {n: 3, what: 'Size as a share of the rate without the expansion, %, between half and double', model: M.sharePct, data: r3(DATA.share), verdict: band(M.sharePct, DATA.share)}];
fs.mkdirSync(path.dirname(OUT), {recursive: true}); fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
console.log(process.argv.includes('--quiet') ? 'wrote ' + OUT : JSON.stringify({comparisons: out.comparisons, readings: out.readings}, null, 1));
