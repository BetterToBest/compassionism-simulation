'use strict';
/* ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
 * harness.js: the Compassionism Simulation's engine in Node, for the 500-seed studies, the unit suites and the command line.
 *
 * v5.3 (Oct 2026; plan item B1, dashboard decision d166): ONE ENGINE COPY. The engine lives in index.html (the page stays one file). Until v5.2.2 this
 * file carried its own copy: the release engine was copied from here into the page by dev/tools/port_engine.py, and 42 functions of the earlier engine's
 * core were kept equal by hand (domtest compared them). Now this file reads the engine out of index.html when it loads: every top-level declaration
 * between the page's RELEASE ENGINE markers, and the earlier engine's shared core listed in PAGE_CORE below, in page order. It compiles them together
 * with this file's own code (everything below the HARNESS-ONLY CODE marker: the study modes, the unit suites, the comparators, the legacy switches and
 * the command line) as one script in one scope, the way Node wraps a module, so every name means what it meant before. The page's engine is edited in
 * index.html; dev/tools/port_engine.py is retired. Proof that nothing moved (dev/DECISIONS.md, Session 38): `validate`, `unit`, `domtest`, and full-output
 * diffs of the 12-seed release panels in all three environments at 20 and 40 years against the v5.2.2 harness.
 * Errors inside the engine are reported against the built script (engine first, then this file's own code); `builtSource()` returns it.
 * ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════ */
var PAGE_CORE = ["AUTOMATION_SAMPLER_LEGACY", "CFG", "RNG", "TIERS", "addShockAcc", "agentBLEI", "agentEDC", "beta", "bleiMetrics", "buildRecessionPath", "calcBLEIComponents", "calcMedianBLEI", "calcMetrics", "coeffVar", "drawAutomationRisk", "extremePovertyOf", "gamma", "getTier", "housingDistressOf", "housingDistressYear0", "incomeBasketMetrics", "incomeBasketYear0", "instantiateAgent", "interpP", "lognormal", "makeLatentAgent", "makeLatentPopulation", "medianOf", "mulberry32", "newShockAcc", "pthLiquidShare", "shockArmFixed", "shockArmHub", "shockArmNone", "shockNextM", "shockRun", "shockSummary", "stabRuleText", "standardNormal", "structuralStability", "szhTheta", "updateRecession", "wellnessZoneReach"];
var PAGE_ENGINE_MARKS = ['/* ==== RELEASE ENGINE:', '/* ==== END RELEASE ENGINE ==== */'];
function csEngineSource(html){
  var i = html.lastIndexOf('<script>\n'), j = html.indexOf('</script>', i), S = html.slice(i + 9, j), b = S.indexOf(PAGE_ENGINE_MARKS[0]), e = S.indexOf(PAGE_ENGINE_MARKS[1]);
  if (i < 0 || j < 0 || b < 0 || e < b) throw new Error('harness.js: the engine markers were not found in index.html');
  var starts = new RegExp("^(function |var |CFG\\.[A-Z_]+ *=|Object\\.assign\\(module\\.exports|/\\*|if *\\(|window\\.|document\\.|REL_HUB\\.|[A-Za-z_$][\\w$]*\\.[\\w$.]+ *=[^=]|[A-Za-z_$][\\w$]*\\()"), core = {}; PAGE_CORE.forEach(function(n){ core[n] = true; });
  function chunks(src){ var out = [], cur = []; src.split('\n').forEach(function(ln){ if (starts.test(ln) && cur.length){ out.push(cur.join('\n')); cur = []; } cur.push(ln); }); if (cur.length) out.push(cur.join('\n')); return out; }
  function declared(c){ var t = c.replace(/^(\s*\/\*[\s\S]*?\*\/\s*\n)*/, ''), m = /^function ([A-Za-z_$][\w$]*)/.exec(t); if (m) return [m[1]];
    if (t.indexOf('var ') === 0){ var r = /(?:^var |, *)([A-Za-z_$][\w$]*) *=/g, first = t.split('\n')[0], x, names = []; while ((x = r.exec(first))) names.push(x[1]); return names; }
    m = /^(CFG\.[A-Z_]+) *=/.exec(t); return m ? [m[1]] : []; }
  var before = chunks(S.slice(0, b)).filter(function(c){ var d = declared(c); return d.length && d.every(function(n){ return core[n]; }); }), after = chunks(S.slice(e)).filter(function(c){ var d = declared(c); return d.length && d.every(function(n){ return core[n]; }); });
  var found = {}; before.concat(after).forEach(function(c){ declared(c).forEach(function(n){ found[n] = true; }); });
  var lost = PAGE_CORE.filter(function(n){ return !found[n]; }); if (lost.length) throw new Error('harness.js: not found in index.html: ' + lost.join(', '));
  return before.join('\n') + '\n' + S.slice(b, e) + '\n' + after.join('\n');
}
function builtSource(){
  var fs = require('fs'), path = require('path'), self = fs.readFileSync(__filename, 'utf8'), mark = '/* ==== HARNESS' + '-ONLY CODE ==== */', k = self.indexOf(mark);
  if (k < 0) throw new Error('harness.js: the HARNESS-ONLY CODE marker is missing');
  return "'use strict';\n" + csEngineSource(fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')) + '\n' + self.slice(k);
}
require('vm').runInThisContext('(function (require, module, exports, __dirname, __filename, builtSource, csEngineSource) {' + builtSource() + '\n})', {filename: __filename})(require, module, exports, __dirname, __filename, builtSource, csEngineSource);
return;  /* the rest of this file runs inside the built script, after the engine */

/* ==== HARNESS-ONLY CODE ==== */
/* v5.3 (B1): builtSource() returns the script this file runs (the page's engine, then the code below; domtest reads it); csEngineSource(html) cuts the engine
 * out of a page's text (runManifest fingerprints it). Both come from the loader above; the guards let domtest evaluate this script on its own. */
Object.assign(module.exports, { builtSource: typeof builtSource === 'function' ? builtSource : null, csEngineSource: typeof csEngineSource === 'function' ? csEngineSource : null });
'use strict';
function newLedger(){ return {tot:{}, real:{}, idx:1, y:[], tiers:[0,1,2,3,4].map(function(){ return {bu:0, gross:0, tax:0, net:0, n:0}; })}; }
/* v5.2 round (Oct 3, 2026): the study-level options the v5.2 release panel adds to every row, the no-programme row included (step 2: the Year 7 and poverty-line reporting
 * and the n/(n - 1) Gini correction; reporting only). The testbed's release section uses them unless run with --v51. */
var REL_V52_STUDY = {rep52:true, giniNN1:true};
function runScenarioWithComponents(p, seed){
  RNG = mulberry32(seed + 700003);
  var latentPop = makeLatentPopulation(p.nAgents);
  var agents = latentPop.map(function(lat){ return instantiateAgent(lat, p); });
  RNG = mulberry32(seed);
  var rows = [];
  for (var yr = 0; yr < p.years; yr++){
    runYear(agents, yr, p, {active:false, incomeMultiplier:1.0, yearsLeft:0});
    var comp = calcBLEIComponents(agents, p);
    var partFrac = agents.filter(function(a){return a.inCCO;}).length/agents.length;
    rows.push({yr:yr+1, cash:+comp.cash.toFixed(2), inc:+comp.inc.toFixed(2), ben:+comp.ben.toFixed(2), partFrac:+partFrac.toFixed(3)});
  }
  return rows;
}
module.exports.calcBLEIComponents = calcBLEIComponents;
module.exports.runScenarioWithComponents = runScenarioWithComponents;

/* ─── Scenario runner ────────────────────────────────────────────────────
 * Mirrors simulate()'s MAIN-trajectory RNG discipline exactly: population
 * drawn on mulberry32(seed+700003), trajectory run on a *fresh, unoffset*
 * mulberry32(seed) closure — these are two independent streams in the
 * shipped code (see the comment block above the baseline trajectory loop
 * in simulate()), so reproducing the Main run does not require also
 * running the baseline/CCO-only comparisons. */
function runScenario(p, seed){
  RNG = mulberry32(seed + 700003);
  var latentPop = makeLatentPopulation(p.nAgents);
  var agents = latentPop.map(function(lat){ return instantiateAgent(lat, p); });
  /* v4.17: year-0 reference (before any year runs; draws no RNG). Wealth poverty and the
   * income measures are policy-neutral (same latent population in every scenario); BLEI is
   * not — agentBLEI() credits BU, γ=0.20 and reduced daily cost to participants — so the
   * policy-neutral BLEI figure evaluates the same agents under Baseline rules. */
  var m0 = calcMetrics(agents);
  var bN0 = bleiMetrics(agents, 0, false, false, false, 0, false), bY0 = bleiMetrics(agents, p.bu, p.ccoOn, p.pth, p.szh, p.szhCoh, p.ptf);
  var ib0 = incomeBasketYear0(agents);
  var d0 = housingDistressYear0(agents);  /* v4.18 */
  var yearZero = {pov:+(m0.pov*100).toFixed(1), bleiPovNeutral:+((bN0.tc[0]+bN0.tc[1])/bN0.n*100).toFixed(1),
    bleiPovScenario:+((bY0.tc[0]+bY0.tc[1])/bY0.n*100).toFixed(1), incPov:+ib0.incPov.toFixed(1), incPovExt:+ib0.incPovExt.toFixed(1), basketPov:+ib0.basketPov.toFixed(1), basketPovGross:+ib0.basketPovGross.toFixed(1),
    distress:d0*100, ep:extremePovertyOf(d0,d0,'year0').total};  /* v4.18: unrounded, for the overlay's parity checks */
  /* v4.17: recessions (NEEC note 5). p.shock was silently ignored before this release. */
  var recPath = p.shock ? buildRecessionPath(p.years, seed) : null;
  RNG = mulberry32(seed);
  var aWealth = [], aBlei = [];
  for (var yr = 0; yr < p.years; yr++){
    runYear(agents, yr, p, recPath ? recPath[yr] : {active:false, incomeMultiplier:1.0, yearsLeft:0});
    var m = calcMetrics(agents, p.ccoOn, p.pth);
    var bMed = calcMedianBLEI(agents, p);
    aWealth.push(Math.round(m.med));
    aBlei.push(Math.round(bMed));
  }
  var finalM = calcMetrics(agents, p.ccoOn, p.pth);
  var stab = structuralStability(aWealth, aBlei);
  var top = (p.ccoOn && p.ptf) ? 'Flourishing' : 'Comfortable';
  var bMain = bleiMetrics(agents, p.bu, p.ccoOn, p.pth, p.szh, p.szhCoh, p.ptf, top);
  var floor = CFG.WEALTH_FLOOR;
  var atFloor = agents.filter(function(a){ return a.wealth <= floor + 1e-6; }).length;
  var ib = incomeBasketMetrics(agents);
  var dEnd = housingDistressOf(agents), ep = extremePovertyOf(dEnd, d0, p);  /* v4.18 */
  function dShare(ag){ return ag.length ? housingDistressOf(ag)*100 : null; }
  return {
    pov: +(finalM.pov*100).toFixed(1),
    gini: +finalM.gini.toFixed(3),
    wealth: Math.round(finalM.med),
    p10: Math.round(finalM.p10),
    p90: Math.round(finalM.p90),
    bleiMed: Math.round(bMain.med),
    bleiPovPct: +((bMain.tc[0]+bMain.tc[1])/bMain.n*100).toFixed(1),
    pctFlourishing: +bMain.pctF.toFixed(1),
    avgEDC: +(bMain.avgEDC*100).toFixed(1),
    stab: +(stab*100).toFixed(1),
    fracAtFloor: atFloor/agents.length,
    medianPinned: Math.round(finalM.med) === floor,
    incPov: +ib.incPov.toFixed(1),            /* v4.17 */
    incPovExt: +ib.incPovExt.toFixed(1),
    basketPov: +ib.basketPov.toFixed(1),      /* v4.17 */
    basketPovGross: +ib.basketPovGross.toFixed(1),
    yearZero: yearZero,                       /* v4.17 */
    epTotal: ep.total, epEcon: ep.econ, epSmi: ep.smi, epVol: ep.vol,   /* v4.18: percentages, unrounded */
    distress: dEnd*100, distressY0: d0*100, wz: ep.wz,
    distressPart: dShare(agents.filter(function(a){ return a.inCCO; })), distressNonPart: dShare(agents.filter(function(a){ return !a.inCCO; })),
    recessionYears: recPath ? recPath.filter(function(r){ return r.active; }).length : 0
  };
}

/* v4.20: index.html's PRESETS.hiAI — Full Integration over 25 years with AI automation. */
var HIGH_AUTOMATION = Object.assign({}, FULL_INTEGRATION, {years:25, automation:true});
/* v4.20: this file's functions, in the shape unitSuite() expects. */
function unitTargets(){
  return {CFG:CFG, mulberry32:mulberry32, gamma:gamma, beta:beta, lognormal:lognormal, drawAutomationRisk:drawAutomationRisk,
    szhTheta:szhTheta, pthLiquidShare:pthLiquidShare, getTier:getTier, medianOf:medianOf, coeffVar:coeffVar, structuralStability:structuralStability,
    getRNG:function(){ return RNG; }, setRNG:function(r){ RNG = r; }};
}
var CCO_ONLY = ccoOnlyFor(FULL_INTEGRATION);
/* v4.17: per-year trajectory including year 0 and the participant split (NEEC note 4). */
function trajectory(p, seed, marks){
  RNG = mulberry32(seed + 700003);
  var agents = makeLatentPopulation(p.nAgents).map(function(lat){ return instantiateAgent(lat, p); });
  var recPath = p.shock ? buildRecessionPath(p.years, seed) : null;
  RNG = mulberry32(seed);
  function bp(ag){ if(!ag.length) return null; var b = bleiMetrics(ag, p.bu, p.ccoOn, p.pth, p.szh, p.szhCoh, p.ptf); return (b.tc[0]+b.tc[1])/b.n*100; }
  var out = {};
  function rec(y){
    var part = agents.filter(function(a){ return a.inCCO; }), np = agents.filter(function(a){ return !a.inCCO; });
    var ib = y === 0 ? incomeBasketYear0(agents) : incomeBasketMetrics(agents);
    out[y] = {pov: calcMetrics(agents).pov*100, bleiPov: bp(agents), bleiPovPart: bp(part), bleiPovNonPart: bp(np), basketPov: ib.basketPov, incPov: ib.incPov};
  }
  rec(0);
  for (var yr = 0; yr < p.years; yr++){
    runYear(agents, yr, p, recPath ? recPath[yr] : {active:false, incomeMultiplier:1.0, yearsLeft:0});
    if (marks.indexOf(yr+1) >= 0) rec(yr+1);
  }
  return out;
}

/* ─── v4.20: PURE-FUNCTION AND PROPERTY TESTS ─────────────────────────────
 * One suite, two targets. `node harness.js unit` runs it against this file's functions;
 * domtest.js Phase 8 runs the SAME suite against index.html's own functions inside the page.
 * This is the "pure-function tests" layer of CONTRIBUTING.md's v4.12 good-first-issue (a).
 *
 * F supplies the functions under test plus CFG and an RNG getter/setter (the samplers read a
 * global RNG). Functions F lacks are reported as skipped: povertyCDF, buildPrefixSum,
 * povertyGapAvg, checkDominance and tCritical95 exist only in index.html. Every sampler test
 * seeds its own mulberry32 stream and restores the caller's RNG before returning (the v4.16
 * rule for anything that reassigns the global). Tolerances are several standard errors wide;
 * the seeds are fixed, so the suite is deterministic. Returns [{name, pass, skipped, detail}].
 */
function unitSuite(F){
  var out = [], C = F.CFG, saved = F.getRNG();
  function t(name, needs, fn){
    for (var i = 0; i < needs.length; i++) if (typeof F[needs[i]] !== 'function'){ out.push({name:name, pass:true, skipped:true, detail:'skipped: ' + needs[i] + ' not supplied'}); return; }
    try { var r = fn(); out.push({name:name, pass:!!r.pass, skipped:false, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, skipped:false, detail:'threw: ' + e.message}); }
    finally { F.setRNG(saved); }
  }
  function seeded(s){ F.setRNG(F.mulberry32(s)); }
  function sample(fn, n){ var a = new Array(n); for (var i = 0; i < n; i++) a[i] = fn(); return a; }
  function mean(a){ var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s/a.length; }
  function vari(a){ var m = mean(a), s = 0; for (var i = 0; i < a.length; i++) s += (a[i]-m)*(a[i]-m); return s/(a.length-1); }
  function near(x, y, tol){ return Math.abs(x - y) <= tol; }
  function r4(x){ return (+x).toFixed(4); }
  var N = 20000;

  t('mulberry32: golden values, reproducible, seed-dependent, in [0,1)', ['mulberry32'], function(){
    var a = F.mulberry32(42), b = F.mulberry32(42), c = F.mulberry32(43), gold = [0.6011037519201636, 0.44829055899754167, 0.8524657934904099];
    var g = [a(), a(), a()], same = true, diff = false, inRange = true, sum = 0;
    b(); b(); b();
    for (var i = 0; i < 100000; i++){ var x = a(), y = b(), z = c(); if (x !== y) same = false; if (x !== z) diff = true; if (!(x >= 0 && x < 1)) inRange = false; sum += x; }
    var goldOk = g[0] === gold[0] && g[1] === gold[1] && g[2] === gold[2];
    return {pass: goldOk && same && diff && inRange && near(sum/100000, 0.5, 0.005), detail:'first three (seed 42) ' + g.map(r4).join(', ') + '; mean of 100,000 ' + r4(sum/100000)};
  });
  t('gamma(1) is Exponential(1): mean and variance 1, not a constant (the v4.4 bug)', ['gamma','mulberry32'], function(){
    seeded(101); var a = sample(function(){ return F.gamma(1); }, N), m = mean(a), v = vari(a), distinct = {}, k = 0;
    for (var i = 0; i < 1000; i++){ if (!distinct[a[i]]){ distinct[a[i]] = 1; k++; } }
    return {pass: near(m, 1, 0.03) && near(v, 1, 0.06) && k > 990, detail:'mean ' + r4(m) + ', variance ' + r4(v) + ', distinct values in first 1,000: ' + k};
  });
  t('gamma(a): mean and variance a, for a = 6 and 0.5', ['gamma','mulberry32'], function(){
    seeded(102); var a6 = sample(function(){ return F.gamma(6); }, N); seeded(103); var ah = sample(function(){ return F.gamma(0.5); }, N);
    return {pass: near(mean(a6), 6, 0.12) && near(vari(a6), 6, 0.36) && near(mean(ah), 0.5, 0.02) && near(vari(ah), 0.5, 0.04),
      detail:'a=6: mean ' + r4(mean(a6)) + ' var ' + r4(vari(a6)) + '; a=0.5: mean ' + r4(mean(ah)) + ' var ' + r4(vari(ah))};
  });
  t('beta(a,b): mean a/(a+b) and support (0,1), for (2,5), (6,1), (1,6)', ['beta','mulberry32'], function(){
    var ok = true, d = [];
    [[2,5],[6,1],[1,6]].forEach(function(ab, j){
      seeded(110 + j); var s = sample(function(){ return F.beta(ab[0], ab[1]); }, N), m = mean(s), inS = s.every(function(x){ return x > 0 && x < 1; });
      if (!near(m, ab[0]/(ab[0]+ab[1]), 0.006) || !inS) ok = false; d.push('(' + ab + ') ' + r4(m));
    });
    return {pass: ok, detail: d.join('; ')};
  });
  t('lognormal(mu, sigma): median e^mu (wealth and wage draws)', ['lognormal','mulberry32'], function(){
    seeded(120); var w = sample(function(){ return F.lognormal(C.WEALTH_INIT_MU, C.WEALTH_INIT_SIGMA); }, N).sort(function(x,y){ return x-y; });
    seeded(121); var g = sample(function(){ return F.lognormal(3.5, 0.5); }, N).sort(function(x,y){ return x-y; });
    var mw = w[N/2], mg = g[N/2], ew = Math.exp(C.WEALTH_INIT_MU), eg = Math.exp(3.5);
    return {pass: Math.abs(mw/ew - 1) < 0.04 && Math.abs(mg/eg - 1) < 0.02, detail:'wealth median $' + Math.round(mw).toLocaleString() + ' (e^mu $' + Math.round(ew).toLocaleString() + '); wage median ' + mg.toFixed(2) + ' SIU (e^3.5 ' + eg.toFixed(2) + ')'};
  });
  t('drawAutomationRisk: two RNG draws per call (v4.20), in [0,1], mixture mean and share as CFG specifies', ['drawAutomationRisk','mulberry32'], function(){
    var calls = 0, base = F.mulberry32(130); F.setRNG(function(){ calls++; return base(); });
    var counts = {}, s = [];
    for (var i = 0; i < N; i++){ var before = calls; s.push(F.drawAutomationRisk()); counts[calls - before] = (counts[calls - before] || 0) + 1; }
    var pi = C.AUTO_HIGH_SHARE, a = C.AUTO_HIGH_A, b = C.AUTO_LOW_B;
    var mExp = pi*a/(a+1) + (1-pi)/(b+1), hiExp = pi*(1 - Math.pow(0.5, a)) + (1-pi)*Math.pow(0.5, b);
    var m = mean(s), hi = s.filter(function(x){ return x >= 0.5; }).length/N, inR = s.every(function(x){ return x >= 0 && x <= 1; });
    var two = Object.keys(counts).length === 1 && counts[2] === N;
    return {pass: two && inR && near(m, mExp, 0.008) && near(hi, hiExp, 0.012),
      detail:'draws per call ' + JSON.stringify(counts) + '; mean ' + r4(m) + ' (expected ' + r4(mExp) + '); share >= 0.5 ' + r4(hi) + ' (expected ' + r4(hiExp) + ')'};
  });
  t('szhTheta: zero below the threshold, linear to the cap, capped, monotone, NaN-safe', ['szhTheta'], function(){
    var mono = true, prev = -1;
    for (var c = 0; c <= 1.0001; c += 0.01){ var v = F.szhTheta(c); if (v < prev - 1e-12 || v < 0 || v > C.SZH_THETA_MAX + 1e-12) mono = false; prev = v; }
    var ok = F.szhTheta(NaN) === 0 && F.szhTheta(C.SZH_THETA_THRESHOLD - 0.01) === 0 && F.szhTheta(C.SZH_THETA_THRESHOLD) === 0 &&
      near(F.szhTheta(C.SZH_THETA_MAX_COH), C.SZH_THETA_MAX, 1e-12) && F.szhTheta(0.99) === C.SZH_THETA_MAX &&
      near(F.szhTheta((C.SZH_THETA_THRESHOLD + C.SZH_THETA_MAX_COH)/2), C.SZH_THETA_MAX/2, 1e-12);
    return {pass: ok && mono, detail:'theta(0.72) ' + r4(F.szhTheta(0.72)) + ', theta(0.90) ' + r4(F.szhTheta(0.90))};
  });
  t('pthLiquidShare: year-1 and mature endpoints, linear between, clamped, NaN-safe', ['pthLiquidShare'], function(){
    var Y = C.PTH_LIQUID_SHARE_MATURE_YR, mono = true, prev = -1;
    for (var k = 0; k <= 12; k += 0.5){ var v = F.pthLiquidShare(k); if (v < prev - 1e-12) mono = false; prev = v; }
    var ok = F.pthLiquidShare(1) === C.PTH_LIQUID_SHARE_YEAR1 && near(F.pthLiquidShare(Y), C.PTH_LIQUID_SHARE_YEAR5PLUS, 1e-12) && near(F.pthLiquidShare(40), C.PTH_LIQUID_SHARE_YEAR5PLUS, 1e-12) &&
      F.pthLiquidShare(0) === C.PTH_LIQUID_SHARE_YEAR1 && F.pthLiquidShare(NaN) === C.PTH_LIQUID_SHARE_YEAR1 &&
      near(F.pthLiquidShare((1 + Y)/2), (C.PTH_LIQUID_SHARE_YEAR1 + C.PTH_LIQUID_SHARE_YEAR5PLUS)/2, 1e-12);
    return {pass: ok && mono, detail:'1y ' + F.pthLiquidShare(1) + ', 3y ' + r4(F.pthLiquidShare(3)) + ', 5y+ ' + F.pthLiquidShare(5)};
  });
  t('getTier: every BLEI tier boundary is inclusive at its lower edge', ['getTier'], function(){
    var edges = [[0,'Crisis'],[C.BLEI_CRISIS_MAX - 1e-9,'Crisis'],[C.BLEI_CRISIS_MAX,'Precarious'],[C.BLEI_PRECARIOUS_MAX,'Threshold'],[C.BLEI_THRESHOLD_MAX,'Stable'],[C.BLEI_STABLE_MAX,'Secure'],[C.BLEI_SECURE_MAX,'Flourishing'],[1e6,'Flourishing']];
    var bad = edges.filter(function(e){ return F.getTier(e[0]).name !== e[1]; });
    return {pass: bad.length === 0 && F.getTier(1e6, 'Comfortable').name === 'Comfortable', detail: bad.length ? 'wrong at ' + bad.map(function(e){ return e[0]; }).join(', ') : edges.length + ' boundaries checked'};
  });
  t('medianOf: empty, odd, even, and the input left unsorted', ['medianOf'], function(){
    var arr = [4, 1, 3, 2], copy = arr.slice();
    return {pass: F.medianOf([]) === 0 && F.medianOf([3, 1, 2]) === 2 && F.medianOf(arr) === 2.5 && arr.join() === copy.join(), detail:'[] 0, [3,1,2] 2, [4,1,3,2] 2.5'};
  });
  t('coeffVar and structuralStability: degenerate cases, bounds, and ordering', ['coeffVar','structuralStability'], function(){
    var flat = [5,5,5,5,5,5,5,5], steady = [100,101,102,103,104,105,106,107], wild = [100,300,50,400,20,500,10,600];
    var sFlat = F.structuralStability(flat, flat), sSteady = F.structuralStability(steady, steady), sWild = F.structuralStability(wild, wild);
    var ok = F.coeffVar([7]) === 0 && F.coeffVar([-1, 1]) === 0 && F.coeffVar(flat) === 0 && sFlat === 0.99 && sWild >= 0 && sWild < sSteady && sSteady <= 0.99;
    return {pass: ok, detail:'flat ' + sFlat + ', steady ' + r4(sSteady) + ', volatile ' + r4(sWild)};
  });
  t('povertyCDF: strict "below" count, empty and out-of-range thresholds', ['povertyCDF'], function(){
    var s = [1, 2, 3, 4];
    return {pass: F.povertyCDF([], 5) === 0 && F.povertyCDF(s, 3) === 50 && F.povertyCDF(s, 0) === 0 && F.povertyCDF(s, 99) === 100 && F.povertyCDF([2,2,2,2], 2) === 0, detail:'[1,2,3,4] below 3 = 50%'};
  });
  t('povertyGapAvg: equals a brute-force mean shortfall on 400 random arrays (duplicates, negative lines)', ['buildPrefixSum','povertyGapAvg','mulberry32'], function(){
    var R = F.mulberry32(140), worst = 0;
    for (var k = 0; k < 400; k++){
      var n = 1 + Math.floor(R()*60), a = [];
      for (var i = 0; i < n; i++) a.push(R() < 0.3 ? -10000 : Math.round((R() - 0.2)*100000));
      a.sort(function(x,y){ return x-y; });
      var P = F.buildPrefixSum(a);
      [-20000, -10000, 0, 25000, 60000, R()*80000 - 20000].forEach(function(th){
        var brute = 0; for (var j = 0; j < n; j++) brute += Math.max(0, th - a[j]); brute /= n;
        worst = Math.max(worst, Math.abs(brute - F.povertyGapAvg(a, P, th)));
      });
    }
    return {pass: worst < 1e-6 && F.povertyGapAvg([], [0], 5) === 0, detail:'largest absolute difference ' + worst.toExponential(2)};
  });
  t('checkDominance: identical, each direction, a crossing, and sub-epsilon noise', ['checkDominance'], function(){
    var L = ['a','b','c','d'];
    var cases = [[[1,2,3,4],[1,2,3,4],'identical'],[[1,1,2,3],[1,2,3,4],'a_dominates'],[[2,3,4,5],[1,2,3,4],'b_dominates'],[[1,3,2,5],[2,2,3,4],'cross'],[[1,2,3,4+1e-12],[1,2,3,4],'identical']];
    var bad = cases.filter(function(c){ return F.checkDominance(L, c[0], c[1]).relation !== c[2]; });
    var cross = F.checkDominance(L, [1,3,2,5], [2,2,3,4]);
    return {pass: bad.length === 0 && cross.crossLabel === 'b', detail: bad.length ? bad.length + ' wrong' : '5 cases; crossing found at "' + cross.crossLabel + '"'};
  });
  t('tCritical95: table values, interpolation, the 1.96 limit, non-increasing in df', ['tCritical95'], function(){
    var mono = true, prev = Infinity;
    for (var df = 1; df <= 200; df++){ var v = F.tCritical95(df); if (v > prev + 1e-12) mono = false; prev = v; }
    return {pass: F.tCritical95(1) === 12.706 && F.tCritical95(9) === 2.262 && near(F.tCritical95(49), 2.021 + (2.009 - 2.021)*0.9, 1e-9) && F.tCritical95(500) === 1.96 && F.tCritical95(0) === 12.706 && mono,
      detail:'df 9 (Run 10x) ' + F.tCritical95(9) + ', df 49 (Run 50x) ' + r4(F.tCritical95(49)) + ', df 500 ' + F.tCritical95(500)};
  });
  F.setRNG(saved);
  return out;
}

Object.assign(module.exports, { runYear, makeLatentPopulation, instantiateAgent, agentBLEI, housingDistressOf, housingDistressYear0, buildRecessionPath, calcMetrics, bleiMetrics, setRNG:function(r){RNG=r;}, getRNG:function(){return RNG;}, unitSuite, unitTargets, HIGH_AUTOMATION, setAutomationSampler:function(legacy){AUTOMATION_SAMPLER_LEGACY=!!legacy;}, setReliefPriceLegacy:function(v){RELIEF_PRICE_LEGACY=!!v;}, shockRun, shockStudy, stabRuleText, setStabSwitches:function(n,flat){BU_ALLOCATIONS_PER_YEAR=n;CCO_RELIEF_FLAT=flat;}, CFG, mulberry32, runScenario, trajectory, baselineFor, ccoOnlyFor, extremePovertyOf, FULL_INTEGRATION, BASELINE, CCO_ONLY, STRESS_TEST, ADVERSE_REFERENCE });

/* Synchronous twin of index.html's runShockStudy(): same arms, same seeds, same search. */
function shockStudy(P,N){
  var calm=[],acc={none:newShockAcc(),hub:newShockAcc(),yours:P.stab?newShockAcc():null},S={pts:[]},s;
  for(s=1;s<=N;s++){
    var c=shockRun(Object.assign({},P,{shock:false}),s);calm[s]=c;
    addShockAcc(acc.none,c,shockRun(shockArmNone(P),s));
    addShockAcc(acc.hub,c,shockRun(shockArmHub(P),s));
    if(acc.yours)addShockAcc(acc.yours,c,shockRun(P,s));
  }
  S.pts.push({m:1,f:shockSummary(acc.none).partPP});
  for(var m=shockNextM(S);m!==null;m=shockNextM(S)){
    var accm=newShockAcc();
    for(s=1;s<=N;s++)addShockAcc(accm,calm[s],shockRun(shockArmFixed(P,m),s));
    S.pts.push({m:m,f:shockSummary(accm).partPP});
  }
  return{N:N,rule:stabRuleText(P),none:shockSummary(acc.none),hub:shockSummary(acc.hub),yours:acc.yours?shockSummary(acc.yours):null,
    neutral:S.result,points:S.pts.map(function(q){return{m:q.m,partPP:q.f};})};
}
/* Study-only rules the engine does not ship (timing variants, a matched-budget permanent
 * raise): p.bu is multiplied outside runYear(), which the engine's declared rule reproduces
 * exactly (checked in the stabilizer mode). */
function shockRunWith(p,seed,multFor){
  RNG=mulberry32(seed+700003);
  var ag=makeLatentPopulation(p.nAgents).map(function(l){return instantiateAgent(l,p);});
  var d0=housingDistressYear0(ag),rp=p.shock?buildRecessionPath(p.years,seed):null;
  RNG=mulberry32(seed);
  var part=ag.filter(function(a){return a.inCCO;}),non=ag.filter(function(a){return !a.inCCO;});
  var o={dPart:[],dNon:[],dAll:[],rec:[],d0:d0,base:0,extra:0};
  for(var y=0;y<p.years;y++){
    var rs=rp?rp[y]:{active:false,incomeMultiplier:1.0,yearsLeft:0},m=multFor(y,rp);
    runYear(ag,y,m===1?p:Object.assign({},p,{bu:p.bu*m}),rs);
    o.rec.push(!!rs.active);o.dPart.push(housingDistressOf(part));o.dNon.push(housingDistressOf(non));o.dAll.push(housingDistressOf(ag));
    o.base+=p.bu*part.length;o.extra+=p.bu*(m-1)*part.length;
  }
  return o;
}

/* Paired study: for each seed, the matched Baseline under the same rule gives the supply path; the scenario is then run at
 * every option set in `grid` against that path. Returns the per-option mean of each metric. */
function priceStudy(p, N, grid, base){
  var bp = baselineFor(p, true), out = grid.map(function(){ return {}; });
  for (var sd = 1; sd <= N; sd++){
    var S = priceRun(bp, sd, base || {}, null).D;
    grid.forEach(function(g, i){ var r = priceRun(p, sd, Object.assign({}, base || {}, g), S).res;
      Object.keys(r).forEach(function(k){ out[i][k] = (out[i][k] || 0) + r[k]/N; }); });
  }
  return out;
}
/* Breakeven additionality: the smallest a on the grid's linear interpolation at which mean endogenous inflation is at or
 * below tol. null if even a = 1 exceeds it (the essentials channel or other unmatched flows alone do). */
function breakevenA(as, infl, tol){
  if (infl[infl.length-1] > tol) return null;
  if (infl[0] <= tol) return as[0];
  for (var i = 1; i < as.length; i++) if (infl[i] <= tol){ var f = (infl[i-1] - tol)/(infl[i-1] - infl[i]); return as[i-1] + f*(as[i] - as[i-1]); }
  return null;
}
/* The unit tests the plan requires for the price rule, plus accounting checks on the framework model. Harness-only (the
 * page has none of these functions), so `unit` runs this suite after unitSuite(). Each test restores every switch. */
function priceUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pm:PTF_MODE, r:applyRule(NEXT_ROUND)};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PTF_MODE = sv.pm; applyRule(sv.r); PRICE = null; LEDGER = null; } }
  function plainAgents(p, seed){ RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(p.nAgents).map(function(l){ return instantiateAgent(l, p); });
    var rp = p.shock ? buildRecessionPath(p.years, seed) : null; RNG = mulberry32(seed);
    for (var y = 0; y < p.years; y++) runYear(ag, y, p, rp ? rp[y] : {active:false, incomeMultiplier:1.0, yearsLeft:0}); return ag; }
  function sameAgents(x, y){ return x.every(function(a, i){ return a.wealth === y[i].wealth && a.wage === y[i].wage && a.yrCostUSD === y[i].yrCostUSD; }); }
  var FI = nextRoundPreset(FULL_INTEGRATION), BA = baselineFor(FULL_INTEGRATION, true);
  t('pure rules: no gap and no new money leave prices unchanged; both rise with the gap and with unmatched money', function(){
    var ok = pmEssLevel(0.9, 0.9, 0, 0.6) === 1 && pmEssLevel(0.75, 0.5, 0.5, 0.6) === 1 && pmGenStep(1.2, 0, 1e6, 1) === 1.2 && pmGenStep(1, 5, 0, 1) === 1;
    var prevE = 0, prevG = 0, mono = true;
    for (var x = 0; x <= 20; x++){ var e = pmEssLevel(0.8 + x*0.01, 0.9, 0, 0.6), g = pmGenStep(1, x*1000, 1e6, 1); if (e < prevE || g < prevG) mono = false; prevE = e; prevG = g; }
    return {pass: ok && mono, detail: 'P_E at a 10% gap, theta 0.6: ' + pmEssLevel(0.99, 0.9, 0, 0.6).toFixed(4) + '; P_G step at U/Y = 2%: ' + pmGenStep(1, 2e4, 1e6, 1).toFixed(4)};
  });
  t('zero issuance: the Baseline through the price module never moves the index and is bit-identical to the run without it (seeds 1-3)', function(){
    var ok = true, d = [];
    for (var s = 1; s <= 3; s++){ var r = priceRun(BA, s, {}, null), still = r.path.every(function(x){ return x.bIdx === 1 && x.PG === 1; });
      if (!still || !sameAgents(r.agents, plainAgents(BA, s))) ok = false; d.push(r.res.endoIdx); }
    return {pass: ok, detail: 'final endogenous index ' + d.join(', ')};
  });
  t('fully matched (a = 1, PTH appreciation matched, essentials supply matched): Full Integration never moves the index and is bit-identical to the run without it, in both conversion models', function(){
    var ok = true, d = [];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm;
      var r = priceRun(FI, 1, {a:1, pthUnmatched:false, essMatched:true}, null), still = r.path.every(function(x){ return x.bIdx === 1; });
      if (!still || !sameAgents(r.agents, plainAgents(FI, 1))) ok = false; d.push(cm + ' ' + r.res.endoIdx + ' (conversion ' + (r.res.convShare*100).toFixed(1) + '% of income)'); });
    return {pass: ok, detail: d.join('; ')};
  });
  t('monotone: endogenous inflation falls as additionality rises, a = 0 to 1 (Full Integration, seed 1, both models)', function(){
    var ok = true, d = [];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; var S = priceRun(BA, 1, {}, null).D, prev = Infinity, v = [];
      [0, 0.25, 0.5, 0.75, 1].forEach(function(a){ var e = priceRun(FI, 1, {a:a}, S).res.endoAnn; if (e > prev + 1e-15) ok = false; prev = e; v.push((e*100).toFixed(3)); });
      if (!(+v[0] > +v[4])) ok = false; d.push(cm + ': ' + v.join(' > ') + ' % a year'); });
    return {pass: ok, detail: d.join('; ')};
  });
  t('framework accounting: every BU of the budget is spent or expires; directed = expired x share; each year\'s business premium is paid out in full the next year', function(){
    CONVERSION_MODEL = 'framework'; LEDGER = newLedger(); RNG = mulberry32(700004);
    var ag = makeLatentPopulation(FI.nAgents).map(function(l){ return instantiateAgent(l, FI); }); RNG = mulberry32(1);
    for (var y = 0; y < FI.years; y++) runYear(ag, y, FI, {active:false, incomeMultiplier:1.0, yearsLeft:0});
    var Y = LEDGER.y, g = function(o, k){ return o[k] || 0; }, e1 = 0, e2 = 0, e3 = 0;
    for (y = 0; y < FI.years; y++){ e1 = Math.max(e1, Math.abs(g(Y[y],'fwBUSpent') + g(Y[y],'fwBUExpired') - g(Y[y],'fwBudget'))/g(Y[y],'fwBudget'));
      e2 = Math.max(e2, Math.abs(g(Y[y],'fwBUDirected') - FW.directedShare*g(Y[y],'fwBUExpired'))/Math.max(1, g(Y[y],'fwBUExpired')));
      if (y > 0) e3 = Math.max(e3, Math.abs(g(Y[y],'fwBizPayout') - g(Y[y-1],'fwBizPremium'))/Math.max(1, Math.abs(g(Y[y-1],'fwBizPremium')))); }
    return {pass: e1 < 1e-12 && e2 < 1e-12 && e3 < 1e-9, detail: 'max relative errors ' + [e1, e2, e3].map(function(x){ return x.toExponential(1); }).join(', ')};
  });
  t('switches inert at their defaults: PTF_MODE shipped, CONVERSION_MODEL engine, PRICE null give index.html\'s seed-42 Full Integration figures', function(){
    applyRule({SURPLUS_CONSUMPTION_SHARE:0, SURPLUS_CONSUMPTION_BASE:'wage'}); var r = runScenario(FULL_INTEGRATION, 42);
    return {pass: r.pov === 15.8 && r.wealth === 570661 && r.bleiMed === 1975, detail: r.pov + ' / ' + r.wealth + ' / ' + r.bleiMed};
  });
  /* Session 3: the sweep machinery. */
  t('breakeven search (session 3): finds the root of a known monotone curve, handles the none and any-a cases, and its interval covers the root', function(){
    function synth(f){ return function(a){ var n = 200, s = new Float64Array(n), m = 0, R = mulberry32(4242);
      for (var i = 0; i < n; i++){ s[i] = f(a) + (R() - 0.5)*0.002; m += s[i]; } return {a:a, n:n, s:{endoAnn:s}, m:{endoAnn:m/n}}; }; }
    var f1 = function(a){ return 0.05*(1 - a)*(1 - a) + 0.002; }, want = [1 - Math.sqrt(0.003/0.05), 1 - Math.sqrt(0.008/0.05)];
    var pts = {}, b5 = s3Breakeven(pts, 0.005, synth(f1)), b10 = s3Breakeven(pts, 0.010, synth(f1));
    var none = s3Breakeven({}, 0.005, synth(function(a){ return 0.006 + 0.01*(1 - a); })), any = s3Breakeven({}, 0.005, synth(function(a){ return 0.004*(1 - a); }));
    var ok = Math.abs(b5.be - want[0]) < 1e-3 && Math.abs(b10.be - want[1]) < 1e-3 && none.be === null && any.be === 0 && b5.ci[0] <= want[0] + 1e-3 && b5.ci[1] >= want[0] - 1e-3;
    return {pass: ok, detail: 'found ' + b5.be.toFixed(4) + ' and ' + b10.be.toFixed(4) + ' (true ' + want[0].toFixed(4) + ', ' + want[1].toFixed(4) + ') in ' + Object.keys(pts).length + ' points'};
  });
  t('sweep points (session 3): s3Point reproduces priceStudy exactly, and the cached Baseline supply path equals a fresh one (Full Integration, seeds 1-3, a = 0.9, both models)', function(){
    var ok = true, d = [];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm;
      var q = s3Point(FI, {}, 0.9, 3), r = priceStudy(FI, 3, [{a:0.9}], {})[0];
      ['endoAnn','pov','bleiPov','basketPov','unmetShare'].forEach(function(k){ if (Math.abs(q.m[k] - r[k]) > 1e-12*Math.max(1, Math.abs(r[k]))) ok = false; });
      for (var s = 1; s <= 3; s++){ var A = s3BaseS(FI, s), B = priceRun(baselineFor(FI, true), s, {}, null).D; if (A.length !== B.length || A.some(function(x, i){ return x !== B[i]; })) ok = false; }
      d.push(cm + ' ' + (q.m.endoAnn*100).toFixed(4) + ' = ' + (r.endoAnn*100).toFixed(4) + ' pt/yr'); });
    return {pass: ok, detail: d.join('; ')};
  });
  return out;
}

/* Session 2 exports, for scripts that drive the next round's modules (domtest.js does not use them). */
Object.assign(module.exports, { priceRun, priceStudy, breakevenA, priceUnitSuite, nextRoundPreset, applyRule, NEXT_ROUND, PM_DEFAULTS, FW, newLedger,
  setConversionModel:function(m){ CONVERSION_MODEL = m; }, setPtfMode:function(m){ PTF_MODE = m; }, setLedger:function(L){ LEDGER = L; } });

var S3_KEYS = ['endoAnn','endoMax','pov','bleiPov','basketPov','unmetShare','unmetYears','convShare','buReal','PG','medWealthReal','dE','labE'];
function s3Set(sw){ var sv = {cm:CONVERSION_MODEL, pm:PTF_MODE, fw:Object.assign({}, FW)};
  if (sw){ if (sw.cm) CONVERSION_MODEL = sw.cm; if (sw.ptfMode) PTF_MODE = sw.ptfMode; if (sw.fw) Object.assign(FW, sw.fw); }
  return sv; }
function s3Reset(sv){ CONVERSION_MODEL = sv.cm; PTF_MODE = sv.pm; Object.assign(FW, sv.fw); }
/* Per-seed results at one a. With wantRec and a shock preset, also pools the endogenous year-on-year rate by whether the
 * previous year was a recession year (prices respond to last year's flows, so a recession in year t shows in year t+1). */
function s3Point(P, opts, a, N, wantRec, noFeedback){
  var o = {a:a, n:N, s:{}, m:{}, rec:null};
  S3_KEYS.forEach(function(k){ o.s[k] = new Float64Array(N); });
  if (wantRec) o.rec = {post:0, postN:0, calm:0, calmN:0};
  for (var sd = 1; sd <= N; sd++){
    var r = priceRun(P, sd, Object.assign({}, opts, {a:a}), noFeedback ? null : s3BaseS(P, sd));
    S3_KEYS.forEach(function(k){ o.s[k][sd-1] = r.res[k]; });
    if (wantRec && P.shock){ var rp = buildRecessionPath(P.years, sd);
      for (var t = 1; t < P.years; t++){ var g = r.path[t].bIdx/r.path[t-1].bIdx - 1;
        if (rp[t-1].active){ o.rec.post += g; o.rec.postN++; } else { o.rec.calm += g; o.rec.calmN++; } } }
  }
  S3_KEYS.forEach(function(k){ var t = 0; for (var i = 0; i < N; i++) t += o.s[k][i]; o.m[k] = t/N; });
  return o;
}
function s3Boot(lo, hi, tol, B){
  var R = mulberry32(987654321), n = lo.n, v = [];
  for (var b = 0; b < B; b++){ var sl = 0, sh = 0;
    for (var i = 0; i < n; i++){ var j = Math.floor(R()*n); sl += lo.s.endoAnn[j]; sh += hi.s.endoAnn[j]; }
    sl /= n; sh /= n; var d = sl - sh;
    v.push(Math.min(1, Math.max(0, lo.a + (d > 0 ? (sl - tol)/d : 0.5)*(hi.a - lo.a)))); }
  v.sort(function(x, y){ return x - y; });
  return [v[Math.floor(0.025*B)], v[Math.min(B - 1, Math.floor(0.975*B))]];
}
function s3Breakeven(pts, tol, evalAt){
  function P(a){ var k = a.toFixed(4); if (!pts[k]) pts[k] = evalAt(+k); return pts[k]; }
  function I(q){ return q.m.endoAnn; }
  if (I(P(1)) > tol) return {be:null};
  if (I(P(0)) <= tol) return {be:0};
  P(0.9);
  var lo, hi, it;
  for (it = 0; it < 14; it++){
    lo = null; hi = null;
    Object.keys(pts).forEach(function(k){ var q = pts[k]; if (I(q) > tol && (!lo || q.a > lo.a)) lo = q; });
    Object.keys(pts).forEach(function(k){ var q = pts[k]; if (q.a > lo.a && I(q) <= tol && (!hi || q.a < hi.a)) hi = q; });
    var w = hi.a - lo.a;
    if (w <= 0.002 || Math.min(I(lo) - tol, tol - I(hi)) < 1e-4) break;
    var x = lo.a + (I(lo) - tol)/(I(lo) - I(hi))*w;
    x = Math.min(hi.a - 0.02*w, Math.max(lo.a + 0.02*w, x));
    if (pts[x.toFixed(4)]) x = lo.a + w/2;
    P(x);
  }
  var f = (I(lo) - tol)/(I(lo) - I(hi)), be = lo.a + f*(hi.a - lo.a), above = 0;
  for (var i = 0; i < lo.n; i++) if (lo.s.endoAnn[i] + f*(hi.s.endoAnn[i] - lo.s.endoAnn[i]) > tol) above++;
  /* a90: the a at which 90% of seeds are within tol, from each seed's own curve (linear between evaluated points). */
  var ks = Object.keys(pts).map(function(k){ return pts[k]; }).sort(function(x, y){ return x.a - y.a; }), cr = [];
  for (i = 0; i < lo.n; i++){ var c = Infinity;
    for (var j = 0; j < ks.length; j++) if (ks[j].s.endoAnn[i] <= tol){ c = j === 0 ? 0 : ks[j-1].a + (ks[j-1].s.endoAnn[i] - tol)/(ks[j-1].s.endoAnn[i] - ks[j].s.endoAnn[i])*(ks[j].a - ks[j-1].a); break; }
    cr.push(c); }
  cr.sort(function(x, y){ return x - y; });
  var a90 = cr[Math.min(cr.length - 1, Math.ceil(0.9*cr.length) - 1)];
  return {be:be, ci:s3Boot(lo, hi, tol, 2000), above:above/lo.n, a90:a90, lo:lo.a, hi:hi.a};
}
var S3_TOLS = [0.005, 0.010];
function s3Config(P0, row, N, extra){
  extra = extra || {};
  var sv = s3Set(row.sw), P = Object.assign({}, P0, row.preset || {}), opts = Object.assign({}, row.opts || {}), pts = extra.pts || {};
  try {
    var evalAt = function(a){ return s3Point(P, opts, a, N, !!extra.rec); };
    var out = {row:row, b:S3_TOLS.map(function(t){ return s3Breakeven(pts, t, evalAt); })};
    ['0.0000','0.9000','1.0000'].forEach(function(k){ if (!pts[k]) pts[k] = evalAt(+k); });
    out.p0 = pts['0.0000']; out.p09 = pts['0.9000']; out.p1 = pts['1.0000']; out.nEval = Object.keys(pts).length; out.pts = pts;
    if (extra.at !== undefined && extra.at !== null){ var k = (+extra.at).toFixed(4); if (!pts[k]) pts[k] = evalAt(+k); out.pAt = pts[k]; }
    return out;
  } finally { s3Reset(sv); }
}
/* The one-at-a-time sweep (session 3). `grp`: 'parameter' (a sourced range or a logged placeholder), 'structural' (an
 * adopted decision's alternative) or 'design' (a framework setting). Rows marked fwOnly apply to the framework model. */
var S3_REF = {id:'ref', grp:'reference', lbl:'Reference: lamG 1; theta food 0, housing 0.6, medical 0.5; ptfCap 0; capacity supply; wIdx 0; COLA ratchet at 5%; PTF shipped'};
var S3_ROWS = [S3_REF,
  {id:'lam25', grp:'parameter', lbl:'lamG 0.25', opts:{lamG:0.25}},
  {id:'lam50', grp:'parameter', lbl:'lamG 0.5', opts:{lamG:0.5}},
  {id:'lam141', grp:'parameter', lbl:'lamG 1.41 (quantity theory at US M2 velocity, FRED M2V Q1 2026; session 5)', opts:{lamG:1.41}},
  {id:'widx1', grp:'parameter', lbl:'Wages indexed to P_G (wIdx 1)', opts:{wIdx:1}},
  {id:'aw0', grp:'parameter', lbl:'Program-induced raises unmatched, level shift (aw 0; N7 alternative, S3-1 reading)', opts:{aw:0}},
  {id:'aw0lvl', grp:'structural', lbl:'  ... session 2 reading: the whole premium re-created as money every year (awLevel)', opts:{aw:0, awLevel:true}},
  {id:'biz2', grp:'parameter', lbl:'Business rate 2x (FW.bizRate)', sw:{fw:{bizRate:2}}, fwOnly:true},
  {id:'biz4', grp:'parameter', lbl:'Business rate 4x (FW.bizRate)', sw:{fw:{bizRate:4}}, fwOnly:true},
  {id:'supB', grp:'structural', lbl:'Supply = the Baseline\'s same-year demand (N11 alternative; upper bound)', opts:{supply:'baseline'}},
  {id:'supBhi', grp:'parameter', lbl:'  ... with theta high: food 0.2*, housing 0.78, medical 1.0* (*placeholder)', opts:{supply:'baseline', theta:{food:0.2, housing:0.78, medical:1.0}}},
  {id:'supBcap', grp:'parameter', lbl:'  ... with ptfCap 1 (all of PTF\'s cut is new capacity)', opts:{supply:'baseline', ptfCap:1}},
  {id:'colaOff', grp:'structural', lbl:'COLA off (D6 alternative)', preset:{cola:false}},
  {id:'colaCont', grp:'structural', lbl:'COLA continuous: BU indexed every year (D6 alternative)', preset:{cola:true, colaThresh:-1}},
  {id:'pthM', grp:'structural', lbl:'PTH liquid appreciation matched (N13 alternative)', opts:{pthUnmatched:false}},
  {id:'floorU', grp:'structural', lbl:'Floor write-offs as unmatched money (N5 alternative)', opts:{floorUnmatched:true}},
  {id:'food30', grp:'design', lbl:'PTF: 30% off food only (NYC pilot\'s promise; D4)', sw:{ptfMode:'food30'}},
  {id:'food62', grp:'design', lbl:'PTF: 62% off food only (hub eps_food 2.64; D4)', sw:{ptfMode:'food62'}}];
/* Recession stabilizer arms (v4.19 rules; the page ships all off). */
function s3StabArms(){
  return [{id:'none', lbl:'No stabilizer', preset:{stab:false}},
    {id:'hub', lbl:'Hub protocol: x1.20 when income falls >=2%', preset:{stab:true, stabSev:false, stabMult:CFG.STAB_HUB_MULT, stabThresh:CFG.STAB_HUB_THRESH, stabSusp:false, emerg:false}},
    {id:'n135', lbl:'Shock-neutral fixed: x1.35', preset:{stab:true, stabSev:false, stabMult:CFG.STAB_NEUTRAL_MULT, stabThresh:CFG.STAB_HUB_THRESH, stabSusp:false, emerg:false}},
    {id:'nk', lbl:'Shock-neutral scaled: +2.8% BU per 1% income loss', preset:{stab:true, stabSev:true, stabK:CFG.STAB_NEUTRAL_K, stabThresh:CFG.STAB_HUB_THRESH, stabSusp:false, emerg:false}},
    {id:'pkg', lbl:'Scaled + expiry suspended + emergency enrollment (50%)', preset:{stab:true, stabSev:true, stabK:CFG.STAB_NEUTRAL_K, stabThresh:CFG.STAB_HUB_THRESH, stabSusp:true, emerg:true, emergTakeup:CFG.STAB_EMERG_TAKEUP}}];
}
Object.assign(module.exports, { s3BaseS, tbBaseS, s3Point, s3Breakeven, s3Config, S3_ROWS, s3StabArms });

/* ─── Session 5 (Sep 27 2026; Duke assigns the version): the price-neutral point (d18) and the large-N restudy ──────────
 * Harness-only; nothing here changes a run at its defaults.
 *  s5Neutral  d18: the output per dollar of conversion reward, a, at which the program's endogenous inflation is zero, so
 *             the currency keeps its value. a may exceed 1: then the conversion term of the unmatched flow U is negative
 *             (output beyond the reward), offsetting the program's other unmatched flows (PTH appreciation credited as
 *             cash, the essentials channel, any unmatched raises). Bracketed secant on the exact seed mean (CRN) over
 *             [0, aMax]; 95% interval from 2,000 bootstrap resamples of the seeds at the final bracket (not clamped at 1).
 *             null = still inflationary at aMax.
 *  S5_ROWS    the restudy rows (dashboard s17): R0 is session 3's reference (labor off); R1 adds the A3 labor response at
 *             its central values (the joint run); R2-R6 each change one thing on top of R1; R7 applies the three
 *             text-versus-engine corrections together.
 *  s5Config   one scenario under one row: breakeven at 0.5 point (D3) and the price-neutral point, plus a = 0, a = 1 and
 *             the run with no price feedback. */
function s5Neutral(pts, evalAt, aMax){
  aMax = aMax || 5;
  function P(a){ var k = a.toFixed(4); if (!pts[k]) pts[k] = evalAt(+k); return pts[k]; }
  function I(q){ return q.m.endoAnn; }
  var lo, hi = null, i, q;
  if (I(P(1)) <= 0){ if (I(P(0)) <= 0) return {an:0, ci:[0, 0]}; lo = P(0); hi = P(1); }
  else { lo = P(1); var cand = [2, 3, aMax];
    for (i = 0; i < cand.length; i++){ q = P(cand[i]); if (I(q) <= 0){ hi = q; break; } lo = q; }
    if (!hi) return {an:null, ci:null, aMax:aMax}; }
  for (var it = 0; it < 20; it++){
    var w = hi.a - lo.a; if (w <= 0.002 || Math.min(I(lo), -I(hi)) < 1e-5) break;
    var x = lo.a + I(lo)/(I(lo) - I(hi))*w; x = Math.min(hi.a - 0.02*w, Math.max(lo.a + 0.02*w, x));
    if (pts[x.toFixed(4)]) x = lo.a + w/2;
    q = P(x); if (I(q) > 0) lo = q; else hi = q;
  }
  var f = I(lo)/(I(lo) - I(hi)), an = lo.a + f*(hi.a - lo.a), R = mulberry32(987654321), n = lo.n, v = [];
  for (var b = 0; b < 2000; b++){ var sl = 0, sh = 0;
    for (i = 0; i < n; i++){ var j = Math.floor(R()*n); sl += lo.s.endoAnn[j]; sh += hi.s.endoAnn[j]; }
    sl /= n; sh /= n; var d = sl - sh; v.push(lo.a + (d > 0 ? sl/d : 0.5)*(hi.a - lo.a)); }
  v.sort(function(x, y){ return x - y; });
  return {an:an, ci:[v[50], v[1949]], lo:lo.a, hi:hi.a};
}
function s5Set(row){ var sv = {s3:s3Set(row.sw), rs:setRestudy(row.rs), pw:Object.assign({}, PATHWAY_OFF)}; if (row.pw) Object.assign(PATHWAY_OFF, row.pw); return sv; }
function s5Reset(sv){ s3Reset(sv.s3); setRestudy(sv.rs); Object.assign(PATHWAY_OFF, sv.pw); }
var S5_JOINT = {labor:LABOR_DEFAULTS};
var S5_ROWS = [
  {id:'R0', lbl:'R0 Session 3 reference (labor off; lamG 1)', opts:{}},
  {id:'R1', lbl:'R1 Joint run: R0 + A3 labor response at central values', opts:S5_JOINT},
  {id:'R2', lbl:'R2 R1 + theta gated on realised PTF density (C08, d12)', opts:S5_JOINT, rs:{THETA_GATE:'density'}},
  {id:'R3', lbl:'R3 R1 + PTH cuts housing only, 35% of it (d4)', opts:S5_JOINT, rs:{PTH_MODE:'housing'}},
  {id:'R4', lbl:'R4 R1 + discounts skip the basket\'s tax share (d5)', opts:S5_JOINT, rs:{DISC_BASE:'pretax'}},
  {id:'R5', lbl:'R5 R1 + wages indexed to P_G, with COLA (d6)', opts:Object.assign({wIdx:1}, S5_JOINT)},
  {id:'R6', lbl:'R6 R1 + octave wage bonus off (d19)', opts:S5_JOINT, pw:{octaveWage:true}},
  {id:'R7', lbl:'R7 R1 + R2, R3 and R4 together (the three text-versus-engine corrections)', opts:S5_JOINT, rs:{THETA_GATE:'density', PTH_MODE:'housing', DISC_BASE:'pretax'}}];
function s5Config(P0, row, N, tols){
  var sv = s5Set(row), P = Object.assign({}, P0, row.preset || {}), opts = Object.assign({}, row.opts || {}), pts = {};
  try {
    var evalAt = function(a){ return s3Point(P, opts, a, N); };
    var out = {row:row, b:(tols || [0.005]).map(function(t){ return s3Breakeven(pts, t, evalAt); }), n:s5Neutral(pts, evalAt)};
    ['0.0000','1.0000'].forEach(function(k){ if (!pts[k]) pts[k] = evalAt(+k); });
    out.p0 = pts['0.0000']; out.p1 = pts['1.0000'];
    if (out.b[0].be !== null){ var k = out.b[0].be.toFixed(4); if (!pts[k]) pts[k] = evalAt(+k); out.pBE = pts[k]; }
    out.pNF = s3Point(P, Object.assign({}, opts, {pthUnmatched:false}), 1, N, false, true);
    out.nEval = Object.keys(pts).length;
    return out;
  } finally { s5Reset(sv); }
}
/* Tests for the session 5 switches and search (harness-only; run by `unit`). */
function s5UnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, r:applyRule(NEXT_ROUND), rs:setRestudy({THETA_GATE:'szh', PTH_MODE:'basket', DISC_BASE:'basket'})};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; applyRule(sv.r); setRestudy(sv.rs); LABOR = null; PRICE = null; THETA_DENS = null; } }
  function agentsAfter(p, seed){ RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(p.nAgents).map(function(l){ return instantiateAgent(l, p); });
    var rp = p.shock ? buildRecessionPath(p.years, seed) : null; RNG = mulberry32(seed); THETA_DENS = null;
    for (var y = 0; y < p.years; y++) runYear(ag, y, p, rp ? rp[y] : {active:false, incomeMultiplier:1.0, yearsLeft:0}); return ag; }
  function same(x, y){ return x.every(function(a, i){ return a.wealth === y[i].wealth && a.wage === y[i].wage && a.yrCostUSD === y[i].yrCostUSD && a.acreEquity === y[i].acreEquity && a.octave === y[i].octave; }); }
  var FI = nextRoundPreset(FULL_INTEGRATION);
  t('switches inert at their defaults: index.html\'s seed-42 Full Integration figures, with THETA_GATE, PTH_MODE and DISC_BASE set explicitly to their defaults', function(){
    applyRule({SURPLUS_CONSUMPTION_SHARE:0, SURPLUS_CONSUMPTION_BASE:'wage'}); var r = runScenario(FULL_INTEGRATION, 42);
    return {pass: r.pov === 15.8 && r.wealth === 570661 && r.bleiMed === 1975, detail: r.pov + ' / ' + r.wealth + ' / ' + r.bleiMed};
  });
  t('d4/d5 algebra: with PTH_MODE housing at a cut equal to the whole-basket rate over the housing share, and DISC_BASE basket, every agent matches the shipped run (engine, seed 1)', function(){
    var sv = PTH_HOUSING_CUT; PTH_HOUSING_CUT = 0.35/CFG.BASKET.housing; setRestudy({PTH_MODE:'housing'});
    var ok = true, A = agentsAfter(ccoOnlyFor(FI), 1); setRestudy({PTH_MODE:'basket'}); var B = agentsAfter(ccoOnlyFor(FI), 1); if (!same(A, B)) ok = false;
    /* with PTF off and PTH on, 0.35/h x h = 0.35 of the basket, the shipped cut: wealth must agree to rounding */
    var Pn = Object.assign({}, FI, {ptf:false, ptfShare:0}); setRestudy({PTH_MODE:'housing'}); var C = agentsAfter(Pn, 1); setRestudy({PTH_MODE:'basket'}); var Dd = agentsAfter(Pn, 1);
    var md = 0; C.forEach(function(a, i){ md = Math.max(md, Math.abs(a.wealth - Dd[i].wealth)/Math.max(1, Math.abs(Dd[i].wealth))); });
    PTH_HOUSING_CUT = sv;
    return {pass: ok && md < 1e-9, detail: 'CCO alone identical: ' + ok + '; PTF off, PTH on: max relative wealth gap ' + md.toExponential(1)};
  });
  t('d5 direction: skipping the tax share raises every discounted agent\'s cost and leaves undiscounted agents unchanged (Full Integration, seed 1, year 1)', function(){
    function yr1(){ RNG = mulberry32(700004); var ag = makeLatentPopulation(FI.nAgents).map(function(l){ return instantiateAgent(l, FI); }); RNG = mulberry32(1);
      runYear(ag, 0, FI, {active:false, incomeMultiplier:1.0, yearsLeft:0}); return ag; }
    var A = yr1(); setRestudy({DISC_BASE:'pretax'}); var B = yr1(); setRestudy({DISC_BASE:'basket'});
    var up = 0, eq = 0, bad = 0; A.forEach(function(a, i){ var disc = a.inCCO || a.inPTF || a.inPTH; if (disc){ if (B[i].yrCostUSD > a.yrCostUSD) up++; else bad++; } else { if (B[i].yrCostUSD === a.yrCostUSD) eq++; else bad++; } });
    return {pass: bad === 0 && up > 0, detail: up + ' discounted agents cost more, ' + eq + ' undiscounted unchanged, ' + bad + ' exceptions'};
  });
  t('theta density gate: below 55% realised PTF share theta is 0 (conversion bonus 1.30 for PTF members); the reference run\'s realised share stays below it', function(){
    setRestudy({THETA_GATE:'density'}); var ag = agentsAfter(FI, 1), sh = THETA_DENS; setRestudy({THETA_GATE:'szh'});
    return {pass: sh !== null && sh < CFG.SZH_THETA_THRESHOLD && szhTheta(sh) === 0 && szhTheta(0.72) > 0, detail: 'realised PTF share in year 20: ' + (sh*100).toFixed(1) + '%; theta there ' + szhTheta(sh) + ' vs ' + szhTheta(0.72).toFixed(3) + ' on the slider'};
  });
  t('joint run: labor coefficients at zero in priceRun are bit-identical to priceRun without labor, and central coefficients move earnings and inflation (Full Integration, seed 1, a = 0.9, both models)', function(){
    var ok = true, d = [];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; var S = s3BaseS(FI, 1);
      var r0 = priceRun(FI, 1, {a:0.9}, S), r1 = priceRun(FI, 1, {a:0.9, labor:LAB_ZERO}, S), r2 = priceRun(FI, 1, {a:0.9, labor:LABOR_DEFAULTS}, S);
      if (!same(r0.agents, r1.agents) || r0.res.endoAnn !== r1.res.endoAnn || r1.res.dE !== 0) ok = false; if (r2.res.dE === 0 || r2.res.endoAnn === r0.res.endoAnn) ok = false;
      d.push(cm + ': dE at central ' + (r2.res.dE*100).toFixed(2) + '%'); });
    return {pass: ok, detail: d.join('; ')};
  });
  t('price-neutral search (d18): finds a known root above 1 on a synthetic linear curve, and returns 0 when a = 0 is already non-inflationary', function(){
    function synth(f){ return function(a){ var n = 100, s = new Float64Array(n), m = 0, R = mulberry32(99);
      for (var i = 0; i < n; i++){ s[i] = f(a) + (R() - 0.5)*0.001; m += s[i]; } return {a:a, n:n, s:{endoAnn:s}, m:{endoAnn:m/n}}; }; }
    var r = s5Neutral({}, synth(function(a){ return 0.04*(1 - a) + 0.006; })), z = s5Neutral({}, synth(function(a){ return -0.001 - 0.01*a; }));
    var want = 1 + 0.006/0.04;
    return {pass: Math.abs(r.an - want) < 2e-3 && r.ci[0] <= want + 2e-3 && r.ci[1] >= want - 2e-3 && z.an === 0, detail: 'found ' + r.an.toFixed(4) + ' [' + r.ci[0].toFixed(4) + '-' + r.ci[1].toFixed(4) + '] (true ' + want.toFixed(4) + ')'};
  });
  return out;
}
Object.assign(module.exports, { s5Neutral, s5Config, S5_ROWS, s5UnitSuite, setRestudy });


function laborRun(p, seed, L, wantBound){
  var CALM0 = {active:false, incomeMultiplier:1.0, yearsLeft:0};
  RNG = mulberry32(seed + 700003);
  var agents = makeLatentPopulation(p.nAgents).map(function(l){ return instantiateAgent(l, p); });
  var recPath = p.shock ? buildRecessionPath(p.years, seed) : null;
  RNG = mulberry32(seed);
  var acc = newLabAcc();
  THETA_DENS = null;  // session 5
  LABOR = L ? Object.assign({}, L, {acc:acc}) : null;
  if (wantBound) LEDGER = newLedger();
  try { for (var yr = 0; yr < p.years; yr++) runYear(agents, yr, p, recPath ? recPath[yr] : CALM0); }
  finally { LABOR = null; }
  var bound = null;
  if (wantBound){ var T = LEDGER.tot; bound = {expired: CONVERSION_MODEL === 'framework' ? (T.fwProjLost || 0) : (T.buExpired || 0), conv: T.convNet || T.fwProjNet || 0, convBU: T.buSpent || T.fwProjBU || 0}; LEDGER = null; }
  var n = agents.length, pov = 0, bpov = 0;
  agents.forEach(function(a){ if (a.wealth < CFG.POVERTY_LINE) pov++; if (agentBLEI(a, p.bu, p.ccoOn, p.pth, p.szh, p.szhCoh, p.ptf) < CFG.BLEI_PRECARIOUS_MAX) bpov++; });
  var ib = incomeBasketMetrics(agents), N = Math.max(1, acc.n), ubiTot = (p.ubi || 0)*acc.n;
  return {pov:pov/n*100, bleiPov:bpov/n*100, basketPov:ib.basketPov, medWealth:medianOf(agents.map(function(a){ return a.wealth; })),
    E0:acc.E0/N, E:acc.E/N, dE:(acc.E - acc.E0)/Math.max(1, acc.E0), raise:acc.raise/N, cash:acc.cash/N, bu:acc.bu/N, buR:acc.buR/N,
    rent:acc.rent/N, disp:acc.disp/N, C:acc.C/N, zero:acc.zero/N, projH:acc.projH/N, partShare:acc.nP/N,
    cost:(acc.U + acc.conv)/N, costU:acc.U/N, costConv:acc.conv/N, ubiPer:ubiTot/N, bound:bound};
}
var LAB_KEYS = ['pov','bleiPov','basketPov','medWealth','E0','E','dE','raise','cash','bu','buR','rent','disp','C','zero','projH','partShare','cost','costU','costConv'];
function laborStudy(p, N, L, wantBound){
  var old = applyRule(NEXT_ROUND), P = nextRoundPreset(p), m = {}, b = {expired:0, conv:0, convBU:0};
  LAB_KEYS.forEach(function(k){ m[k] = 0; });
  try {
    for (var sd = 1; sd <= N; sd++){ var r = laborRun(P, sd, L, wantBound);
      LAB_KEYS.forEach(function(k){ m[k] += r[k]/N; });
      if (r.bound){ b.expired += r.bound.expired/N; b.conv += r.bound.conv/N; b.convBU += r.bound.convBU/N; } }
  } finally { applyRule(old); }
  if (wantBound) m.bound = b;
  return m;
}
function laborOpts(o){ return Object.assign({}, LABOR_DEFAULTS, o || {}); }
var LAB_ZERO = {rho:0, rhoBU:0, rhoR:0, eps:0, delta:0};
function ubiFor(p, cost){ return Object.assign({}, baselineFor(p, true), {ubi:cost}); }
/* Tests for the labor module (harness-only; run by `unit` after the price suite). */
function laborUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, r:applyRule(NEXT_ROUND)};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; applyRule(sv.r); LABOR = null; LEDGER = null; } }
  function agentsAfter(p, seed, L){ RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(p.nAgents).map(function(l){ return instantiateAgent(l, p); });
    var rp = p.shock ? buildRecessionPath(p.years, seed) : null; RNG = mulberry32(seed); LABOR = L;
    try { for (var y = 0; y < p.years; y++) runYear(ag, y, p, rp ? rp[y] : {active:false, incomeMultiplier:1.0, yearsLeft:0}); } finally { LABOR = null; } return ag; }
  function same(x, y){ return x.every(function(a, i){ return a.wealth === y[i].wealth && a.wage === y[i].wage && a.yrWageUSD === y[i].yrWageUSD && a.octave === y[i].octave; }); }
  var FI = nextRoundPreset(FULL_INTEGRATION), ADV = nextRoundPreset(ADVERSE_REFERENCE);
  t('inert: LABOR with every coefficient 0, and p.ubi = 0, are bit-identical to LABOR off (Full Integration and Adverse, seeds 1-2, both models)', function(){
    var ok = true;
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; [FI, ADV].forEach(function(P){ for (var s = 1; s <= 2; s++){
      if (!same(agentsAfter(P, s, Object.assign({}, LAB_ZERO)), agentsAfter(P, s, null))) ok = false;
      if (!same(agentsAfter(Object.assign({}, P, {ubi:0}), s, null), agentsAfter(P, s, null))) ok = false; } }); });
    return {pass: ok, detail: 'every agent\'s wealth, wage, earnings and octave identical'};
  });
  t('income effect: in the UBI arm with eps 0, earnings fall by exactly rho x UBI wherever the zero floor does not bind (seed 1)', function(){
    var U = ubiFor(FULL_INTEGRATION, 6000), r = laborRun(U, 1, {rho:0.16, rhoBU:0.16, rhoR:0, eps:0, delta:0}), gap = Math.abs((r.E0 - r.E) - 0.16*6000);
    return {pass: r.zero === 0 && gap < 1e-6, detail: 'mean fall $' + (r.E0 - r.E).toFixed(4) + ' vs $' + (0.16*6000).toFixed(4) + '; floor binds in ' + (r.zero*100).toFixed(2) + '% of agent-years'};
  });
  t('monotone: earnings fall as rho rises (UBI arm) and as delta rises (Full Integration, framework), seed 1', function(){
    var U = ubiFor(FULL_INTEGRATION, 6000), prev = Infinity, ok = true, v = [];
    [0, 0.1, 0.16, 0.28].forEach(function(rho){ var e = laborRun(U, 1, {rho:rho, rhoBU:rho, rhoR:0, eps:0, delta:0}).E; if (e > prev) ok = false; prev = e; v.push(e.toFixed(0)); });
    CONVERSION_MODEL = 'framework'; prev = Infinity; var w = [];
    [0, 0.5, 1].forEach(function(d){ var e = laborRun(FI, 1, laborOpts({delta:d})).E; if (e > prev) ok = false; prev = e; w.push(e.toFixed(0)); });
    return {pass: ok, detail: 'UBI earnings by rho: ' + v.join(' > ') + '; framework earnings by delta: ' + w.join(' > ')};
  });
  t('return to work: with no unconditional support (rho 0), a positive eps raises Full Integration earnings and leaves the Baseline unchanged (seed 1)', function(){
    var f0 = laborRun(FI, 1, LAB_ZERO).E, f1 = laborRun(FI, 1, {rho:0, rhoBU:0, rhoR:0, eps:0.33, delta:0}).E;
    var B = nextRoundPreset(baselineFor(FULL_INTEGRATION, true)), b0 = laborRun(B, 1, LAB_ZERO).E, b1 = laborRun(B, 1, {rho:0.16, rhoBU:0.16, rhoR:0, eps:0.33, delta:1}).E;
    return {pass: f1 > f0 && b0 === b1, detail: 'Full Integration $' + f0.toFixed(0) + ' to $' + f1.toFixed(0) + '; Baseline $' + b0.toFixed(0) + ' = $' + b1.toFixed(0)};
  });
  return out;
}
Object.assign(module.exports, { laborRun, laborStudy, laborUnitSuite, laborOpts, LABOR_DEFAULTS, LAB_ZERO, ubiFor, setLabor:function(L){ LABOR = L; } });
/* Session 8 (d33; dashboard s24): every Compassionism-versus-comparator result is shown with the PTF/PTH inflation damping on and
 * off. The damping scales the exogenous inflation rate only, so where that rate is 0 the damping-off rows equal the rows shown
 * (checked by `unit`) and are not rerun. */
var D33_NOTE = '  (d33: the PTF/PTH inflation damping acts only on exogenous inflation, which is 0 here, so the damping-off rows equal the rows shown; checked by `unit`.)';
/* Matching a comparator to a target gross cost per adult-year (year-0 dollars) on pilot seeds 1..Np. UBI: one proportional
 * correction (COLA and deflation make real cost differ slightly from the nominal amount). NIT: secant on G. Endowment: exact
 * (paid in year 0, so cost = W x eligible share / years). */
function tbMatch(kind, target, P, Np, o, x){
  var PR = tbPresets(P);
  function cost(q){ return tbStudy([{p:q}], Np, P, o)[0].cost; }
  if (kind === 'ubi'){ var c = cost(PR.ubi(target)); return target*target/Math.max(1, c); }
  if (kind === 'endow'){ var c1 = cost(PR.endow(100000)); return 100000*target/Math.max(1e-9, c1); }
  if (kind === 'nit'){ var x0 = target, x1 = 2*target, f0 = cost(PR.nit(x0)) - target, f1 = cost(PR.nit(x1)) - target;
    for (var it = 0; it < 6 && Math.abs(f1) > 0.002*target; it++){ var x2 = x1 - f1*(x1 - x0)/(f1 - f0); x0 = x1; f0 = f1; x1 = Math.max(100, x2); f1 = cost(PR.nit(x1)) - target; }
    return x1; }
  if (kind === 'ccoTop'){  /* session 11 (d39/N3): the top-up's guarantee G that brings Compassionism with a smaller flat BU back to the target */
    var xs = typeof x === 'object' ? x : {s:x}, g0 = 0.25*target, g1 = target, h0 = cost(PR.ccoTop(g0, xs.s, xs.t)) - target, h1 = cost(PR.ccoTop(g1, xs.s, xs.t)) - target;
    for (var jt = 0; jt < 8 && Math.abs(h1) > 0.002*target; jt++){ var g2 = g1 - h1*(g1 - g0)/(h1 - h0); g0 = g1; h0 = h1; g1 = Math.max(0, g2); h1 = cost(PR.ccoTop(g1, xs.s, xs.t)) - target; }
    return g1; }
  throw new Error('tbMatch: unknown kind ' + kind);
}
/* Tests (harness-only; run by `unit`). Each restores every switch. */
function tbUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, nr:applyNR6()};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; } }
  var FI = FULL_INTEGRATION, PR = tbPresets(FI), S1 = function(P, sd){ return s3BaseS(P, sd); };
  function same(r1, r2, keys){ return keys.every(function(k){ return r1[k] === r2[k]; }); }
  t('inert: TB off, and TB on with no p.tb, leave priceRun bit-identical (Full Integration, seed 1, labor on, both models)', function(){
    var ok = true, ks = ['endoAnn','pov','bleiPov','basketPov','medWealthReal','dE'];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; var P = nextRoundPreset(FI), S = S1(P, 1);
      var r0 = priceRun(P, 1, {a:0.9, labor:LABOR_DEFAULTS, wIdx:1}, S).res; TB = {tau:0, X:0, inkindRho:true}; var r1 = priceRun(P, 1, {a:0.9, labor:LABOR_DEFAULTS, wIdx:1}, S).res; TB = null;
      if (!same(r0, r1, ks)) ok = false; });
    return {pass:ok, detail:'endogenous inflation, wealth, BLEI and basket poverty, median wealth and earnings identical'};
  });
  t("plumbing: tbRun with fin 'none', inkindRho and neutralGate off and no comparator reproduces priceRun exactly (Full Integration and Adverse, seeds 1-2, labor on, both models)", function(){
    var ok = true, v = [];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; [FI, ADVERSE_REFERENCE].forEach(function(E){ for (var sd = 1; sd <= 2; sd++){
      var P = nextRoundPreset(E), S = S1(P, sd), o = {a:0.7, labor:LABOR_DEFAULTS, wIdx:1};
      var r0 = priceRun(P, sd, o, S).res, r1 = tbRun(Object.assign({}, P, {tb:{}}), sd, Object.assign({fin:'none', inkindRho:false, neutralGate:false}, o), S).res;
      if (r0.endoAnn !== r1.endoAnn || r0.pov !== r1.pov || r0.bleiPov !== r1.bleiPov || r0.dE !== r1.dE || Math.abs(r0.basketPov - r1.fgt0) > 1e-9) ok = false;
      if (sd === 1) v.push(cm + ' ' + (r1.endoAnn*100).toFixed(3) + '%'); } }); });
    return {pass:ok, detail:'inflation, wealth and BLEI poverty, earnings identical; testbed FGT0 equals basket poverty; ' + v.join(', ')};
  });
  t('fairness: an NIT with t = 0 is a UBI of G, and X-Cents with delta 0 is a UBI of $3,613.50 (seed 1, tax and money financing)', function(){
    var ok = true, v = [];
    ['tax','money'].forEach(function(fin){ var S = S1(FI, 1), o = {fin:fin, grp:{part:FI.partRate, pth:FI.pthUptake}};
      var u = tbRun(PR.ubi(8000), 1, o, S).res, n = tbRun(PR.nit(8000, 0), 1, o, S).res, u2 = tbRun(PR.ubi(TB_XC_AMT), 1, o, S).res, x = tbRun(PR.xc(0), 1, o, S).res;
      if (!same(u, n, TB_KEYS) || !same(u2, x, TB_KEYS)) ok = false; v.push(fin + ': UBI $8,000 FGT2 ' + u.fgt2.toFixed(3) + ' = NIT ' + n.fgt2.toFixed(3)); });
    return {pass:ok, detail:v.join('; ')};
  });
  t('income effect and phase-out: with eps 0, a UBI cuts earnings by exactly rho x UBI (floor not binding); an NIT phase-out lowers earnings in its range and not above it (seed 1, fin none)', function(){
    var S = S1(FI, 1), L0 = {rho:0.16, rhoBU:0.16, rhoR:0, eps:0, delta:0}, o = {fin:'none', labor:L0};
    var u = tbRun(PR.ubi(6000), 1, o, S).res, gap = Math.abs((u.E0 - u.E) - 0.16*6000);
    var L1 = {rho:0, rhoBU:0, rhoR:0, eps:0.33, delta:0}, b1 = tbRun(PR.baseline(), 1, {fin:'none', labor:L1}, S).res, n1 = tbRun(PR.nit(10000, 0.5), 1, {fin:'none', labor:L1}, S).res;
    return {pass:u.zero === 0 && gap < 1e-6 && n1.E < b1.E, detail:'UBI: earnings fall $' + (u.E0 - u.E).toFixed(4) + ' vs $' + (0.16*6000).toFixed(4) + ' against the same run with no response (floor binds in ' + (u.zero*100).toFixed(2) + '% of adult-years); NIT (rho 0, eps 0.33): $' + b1.E.toFixed(0) + ' to $' + n1.E.toFixed(0)};
  });
  t('tax financing: the treasury funds the program to within 5% of its cost over 20 years, and the contribution reduces earnings (UBI $6,000, Full Integration engine; seeds 1-3)', function(){
    var ok = true, v = [];
    for (var sd = 1; sd <= 3; sd++){ var S = S1(FI, sd), g = {grp:{part:FI.partRate, pth:FI.pthUptake}};
      [PR.ubi(6000), PR.cco()].forEach(function(q, j){ var r = tbRun(q, sd, Object.assign({fin:'tax'}, g), S).res, rn = tbRun(q, sd, Object.assign({fin:'none'}, g), S).res;
        if (Math.abs(r.treas) > 0.05*r.need || !(r.E < rn.E)) ok = false; if (sd === 1) v.push((j ? 'Full Integration' : 'UBI') + ': tau ' + (r.tauMean*100).toFixed(1) + '%, treasury ' + (r.treas/r.need*100).toFixed(2) + '% of cost'); }); }
    return {pass:ok, detail:v.join('; ')};
  });
  t("money financing: with aT = 1 and essentials supply matched, a UBI adds no endogenous inflation; inflation rises as aT falls (UBI $6,000, seed 1)", function(){
    var S = S1(FI, 1), o = {fin:'money', essMatched:true, grp:{part:FI.partRate, pth:FI.pthUptake}}, r1 = tbRun(PR.ubi(6000), 1, Object.assign({aT:1}, o), S).res, r5 = tbRun(PR.ubi(6000), 1, Object.assign({aT:0.5}, o), S).res, r0 = tbRun(PR.ubi(6000), 1, Object.assign({aT:0}, o), S).res;
    var b = tbRun(PR.baseline(), 1, o, S).res;
    return {pass:Math.abs(r1.endoAnn - b.endoAnn) < 1e-12 && r0.endoAnn > r5.endoAnn && r5.endoAnn > r1.endoAnn, detail:'endogenous inflation at aT 1 / 0.5 / 0: ' + [r1, r5, r0].map(function(r){ return (r.endoAnn*100).toFixed(2); }).join(' / ') + ' pt/yr (Baseline ' + (b.endoAnn*100).toFixed(2) + ')'};
  });
  t("the income new money is divided by (yc, Dec 24, 2026): unset as released; 'cash' adds the design's cash, so year 1's price step is U/(Y + cash) by hand and inflation is lower; a run without cash and a fully backed one do not change; 'all' also adds the Basic Units spent; any other value is refused (seed 1)", function(){
    var S = S1(FI, 1), g = {part:FI.partRate, pth:FI.pthUptake}, run = function(p, o){ return tbRun(p, 1, Object.assign({grp:g, aT:0}, o), S); }, m = {fin:'money', essMatched:true}, u = PR.ubi(6000), src = {fin:'source'}, bad = [];
    var a = run(u, m), b = run(u, Object.assign({yc:'cash'}, m)), n = pyIncome('all', 100, {cash:10, bu:5}) === 115 && pyIncome('cash', 100, {cash:10, bu:5}) === 110 && pyIncome(undefined, 100, {cash:10, bu:5}) === 100;
    if (!n) bad.push('the sum'); var p0 = a.path[0], q0 = b.path[0]; if (!(Math.abs(q0.Y - p0.Y - q0.U) < 1e-6*q0.Y)) bad.push('year 1 income: ' + p0.Y + ', ' + q0.Y + ', new money ' + q0.U);
    if (!(Math.abs(b.path[1].PG - (1 + q0.U/q0.Y)) < 1e-12)) bad.push('the price step'); if (!(b.res.endoAnn < a.res.endoAnn)) bad.push('inflation');
    if (run(u, Object.assign({}, m, {aT:1})).res.endoAnn !== run(u, Object.assign({}, m, {aT:1, yc:'cash'})).res.endoAnn) bad.push('fully backed');
    var c = run(PR.cco(), src).res, d = run(PR.cco(), Object.assign({yc:'cash'}, src)).res, e = run(PR.cco(), Object.assign({yc:'all'}, src)).res; if (c.endoAnn !== d.endoAnn || c.f0 !== d.f0) bad.push('the design'); if (!(e.endoAnn < c.endoAnn)) bad.push("'all'");
    var r = false; try { pyIncome('x', 1, {cash:0, bu:0}); } catch (x){ r = true; } if (!r) bad.push('refusal');
    return {pass:!bad.length, detail:bad.join('; ') || 'UBI $6,000, not backed: ' + (a.res.endoAnn*100).toFixed(2) + ' points a year as released, ' + (b.res.endoAnn*100).toFixed(2) + ' with the cash counted'};
  });
  t('cost ledger: a UBI costs its amount; an endowment costs W x eligible share / years; grocery at zero cover costs nothing and equals the Baseline (seed 1, fin none)', function(){
    var S = S1(FI, 1), o = {fin:'none', essMatched:true}, u = tbRun(PR.ubi(5000), 1, o, S).res, e = tbRun(PR.endow(20000), 1, o, S).res, g = tbRun(PR.groc(0, 0), 1, o, S).res, b = tbRun(PR.baseline(), 1, o, S).res;
    RNG = mulberry32(1 + 700003); var el = makeLatentPopulation(FI.nAgents).filter(function(l){ return l.wealth < TB_ENDOW_THRESH; }).length/FI.nAgents;
    return {pass:Math.abs(u.cost - 5000) < 1e-6 && Math.abs(e.cost - 20000*el/FI.years) < 1e-6 && g.cost === 0 && same(g, b, TB_KEYS),
      detail:'UBI $' + u.cost.toFixed(2) + '; endowment $' + e.cost.toFixed(2) + ' (eligible ' + (el*100).toFixed(1) + '%); grocery at zero cover identical to the Baseline'};
  });
  t('d26 threshold: with X above every earner, no one contributes and the treasury runs the full deficit; at X = 0 the contribution matches the tax-financed default (UBI $6,000, seed 1)', function(){
    var S = S1(FI, 1), g = {grp:{part:FI.partRate, pth:FI.pthUptake}}, r0 = tbRun(PR.ubi(6000), 1, Object.assign({fin:'tax'}, g), S).res, rX = tbRun(PR.ubi(6000), 1, Object.assign({fin:'tax', X:1e9}, g), S).res;
    var rD = tbRun(PR.ubi(6000), 1, Object.assign({fin:'tax', X:0}, g), S).res;
    return {pass:rX.tax === 0 && Math.abs(rX.treas + rX.need) < 1e-6 && same(r0, rD, TB_KEYS), detail:'contribution at X = 1e9: $' + rX.tax.toFixed(2) + '; treasury ' + rX.treas.toFixed(0) + ' = -need'};
  });
  t('session 7: hybrid financing equals tax financing for a design with no conversion (UBI $6,000), and d24 (b) equals the default at a = 0 (Full Integration, seed 1)', function(){
    var ks = ['cost','tauMean','fgt2','pov','dE','endoAnn'], u = PR.ubi(6000), c = PR.cco();
    var rT = tbRun(u, 1, {fin:'tax'}, S1(FI, 1)).res, rH = tbRun(u, 1, {fin:'hybrid', a:0.5}, S1(FI, 1)).res;
    var rM = tbRun(c, 1, {fin:'money', a:0}, S1(FI, 1)).res, rB = tbRun(c, 1, {fin:'money', a:0, buAtA:true}, S1(FI, 1)).res;
    return {pass:same(rT, rH, ks) && same(rM, rB, ks), detail:'UBI tax/hybrid FGT2 ' + rT.fgt2.toFixed(4) + ' / ' + rH.fgt2.toFixed(4) + '; money (a)/(b) at a = 0 inflation ' + (rM.endoAnn*100).toFixed(3) + ' / ' + (rB.endoAnn*100).toFixed(3)};
  });
  t('session 7: the i3 switches (FBS_BU_ONCE, PTH_APPR_CONSERVE) are restored after a per-row study, and FBS_BU_ONCE changes only the engine model (seed 1)', function(){
    var q = PR.cco(), base = tbStudy([{p:q}], 1, FI, {fin:'tax'})[0], fix = tbStudy([{p:q, g:{FBS_BU_ONCE:true, PTH_APPR_CONSERVE:true}}], 1, FI, {fin:'tax'})[0];
    var restored = FBS_BU_ONCE === false && PTH_APPR_CONSERVE === false;
    CONVERSION_MODEL = 'framework'; var f0 = tbStudy([{p:q}], 1, FI, {fin:'tax'})[0], f1 = tbStudy([{p:q, g:{FBS_BU_ONCE:true}}], 1, FI, {fin:'tax'})[0];
    return {pass:restored && base.fgt2 !== fix.fgt2 && f0.fgt2 === f1.fgt2, detail:'engine FGT2 ' + base.fgt2.toFixed(3) + ' -> ' + fix.fgt2.toFixed(3) + '; framework ' + f0.fgt2.toFixed(3) + ' = ' + f1.fgt2.toFixed(3) + '; restored: ' + restored};
  });
  t('session 8 (d33): with no exogenous inflation the PTF/PTH damping switch changes nothing (Full Integration, seed 1, tax and money, both models); in the Adverse Environment it lowers the price level', function(){
    var ok = true, v = [];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; ['tax','money'].forEach(function(fin){
      var R = tbStudy([{p:PR.cco()}, {p:PR.cco(), o:{noDamp:true}}], 1, FI, {fin:fin});
      if (!same(R[0], R[1], TB_KEYS)) ok = false; }); });
    CONVERSION_MODEL = 'engine'; var PA = tbPresets(ADVERSE_REFERENCE), RA = tbStudy([{p:PA.cco()}, {p:PA.cco(), o:{noDamp:true}}], 1, ADVERSE_REFERENCE, {fin:'tax'});
    return {pass:ok && RA[0].pLev20 < RA[1].pLev20, detail:'reference: identical on every key; Adverse price level at year 20 ' + RA[0].pLev20.toFixed(4) + ' (damped) vs ' + RA[1].pLev20.toFixed(4)};
  });
  t('session 8 (A5): person-years poor per adult = person-year FGT0 x 20 / 100; ever poor >= year-20 FGT0 and >= chronic; spells 1-20 years; Gini of known vectors; with no labor response hours are unchanged (seeds 1-2)', function(){
    var R = tbStudy([{p:PR.baseline()}, {p:PR.cco()}, {p:PR.ubi(8000)}], 2, FI, {fin:'tax'}), ok = true, v = [];
    R.forEach(function(r){ for (var i = 0; i < 2; i++){ var py = r._s.pyPoor[i], f = r._s.fgt0PY[i]*FI.years/100;
      if (Math.abs(py - f) > 1e-9 || r._s.everPoor[i] < r._s.fgt0[i] - 1e-9 || r._s.everPoor[i] < r._s.chronic[i] - 1e-9 || r._s.spellMean[i] < 1 || r._s.spellMean[i] > FI.years) ok = false; } });
    var g1 = giniOfArr([1,1,1,1]), g2 = giniOfArr([0,0,0,1]), g3 = giniOfArr([1,2,3,4]);
    var L0 = {rho:0, rhoBU:0, rhoR:0, eps:0, delta:0}, z = tbStudy([{p:PR.cco()}], 1, FI, {fin:'none', labor:L0})[0];
    var gOk = Math.abs(g1) < 1e-12 && Math.abs(g2 - 0.75) < 1e-12 && Math.abs(g3 - 0.25) < 1e-12;
    return {pass:ok && gOk && Math.abs(z.hrs) < 1e-12 && z.emp === 100, detail:'Gini [1,1,1,1] ' + g1.toFixed(3) + ', [0,0,0,1] ' + g2.toFixed(3) + ', [1,2,3,4] ' + g3.toFixed(3) + '; Compassionism years poor per adult ' + R[1].pyPoor.toFixed(3) + ' = ' + (R[1].fgt0PY*FI.years/100).toFixed(3) + '; no-response hours ' + (z.hrs*100).toFixed(4) + '%'};
  });
  t('session 8 (A5): the price path. Tax-financed Adverse Baseline: price level at year 20 = 1.02^19 (no program, no damping); a UBI below the 5% COLA trigger is worth 1/price level; at reference every level is 1 (seed 1)', function(){
    var PA = tbPresets(ADVERSE_REFERENCE), R = tbStudy([{p:PA.baseline()}, {p:PA.ubi(6000)}], 1, ADVERSE_REFERENCE, {fin:'tax'}), r0 = tbStudy([{p:PR.ubi(6000)}], 1, FI, {fin:'tax'})[0];
    var want = Math.pow(1 + ADVERSE_REFERENCE.inflRate, FI.years - 1);
    return {pass:Math.abs(R[0].pLev20 - want) < 1e-9 && Math.abs(R[1].realT - 1/R[1].pLev20) < 1e-12 && r0.pLev20 === 1 && r0.realT === 1,
      detail:'Adverse Baseline price level ' + R[0].pLev20.toFixed(6) + ' vs 1.02^19 = ' + want.toFixed(6) + '; UBI real value $' + R[1].realT.toFixed(4)};
  });
  t('session 9 (i3-2): N7_BLEI moves attribution only. With no labor response and every raise matched (aw 1) every figure is identical; on the Baseline it changes nothing; program-carried BLEI raises are a subset of BLEI raises; the switch is restored (seeds 1-2)', function(){
    var o = {fin:'tax', labor:null}, R = tbStudy([{p:PR.cco(), o:o}, {p:PR.cco(), o:o, g:{N7_BLEI:true}}, {p:PR.baseline()}, {p:PR.baseline(), g:{N7_BLEI:true}}, {p:PR.cco()}, {p:PR.cco(), g:{N7_BLEI:true}}], 2, FI, {fin:'tax'});
    var sub = R.every(function(r){ for (var i = 0; i < 2; i++) if (r._s.bleiP[i] > r._s.bleiR[i] + 1e-12) return false; return true; });
    return {pass:same(R[0], R[1], TB_KEYS) && same(R[2], R[3], TB_KEYS) && R[2].bleiP === 0 && sub && N7_BLEI === false && R[5].hrs !== R[4].hrs,
      detail:'no response: identical; Baseline: identical, program-carried share ' + R[2].bleiP.toFixed(2) + '%; Full Integration with the response: hours ' + (R[4].hrs*100).toFixed(3) + '% -> ' + (R[5].hrs*100).toFixed(3) + '% (' + R[4].bleiP.toFixed(2) + '% of adult-years carried over the gate)'};
  });
  t('session 10 (d40): the testbed profile turns N7_BLEI on for rows that do not set it, a row\'s own setting still wins, and the global default is restored to false (seeds 1-2)', function(){
    var sv = tbSetG(TB_PROFILE_G), R, on;
    try { on = N7_BLEI; R = tbStudy([{p:PR.cco()}, {p:PR.cco(), g:{N7_BLEI:true}}, {p:PR.cco(), g:{N7_BLEI:false}}], 2, FI, {fin:'tax'}); } finally { tbSetG(sv); }
    return {pass:TB_PROFILE_G.N7_BLEI === true && on === true && same(R[0], R[1], TB_KEYS) && R[2].hrs !== R[0].hrs && N7_BLEI === false,
      detail:'profile row = explicit on: ' + same(R[0], R[1], TB_KEYS) + '; hours ' + (R[0].hrs*100).toFixed(3) + '% (profile) vs ' + (R[2].hrs*100).toFixed(3) + '% (row sets it off); global after: ' + N7_BLEI};
  });
  t('d19 row switch: a per-row PATHWAY_OFF entry is restored after each row, leaves a comparator unchanged, and lowers Full Integration earnings (seeds 1-2)', function(){
    var R = tbStudy([{p:PR.ubi(6000)}, {p:PR.ubi(6000), pw:{octaveWage:true}}, {p:PR.cco()}, {p:PR.cco(), pw:{octaveWage:true}}], 2, FI, {fin:'tax'});
    var restored = Object.keys(PATHWAY_OFF).every(function(k){ return PATHWAY_OFF[k] === false; });
    return {pass:restored && same(R[0], R[1], TB_KEYS) && R[3].E < R[2].E,
      detail:'UBI rows identical; Full Integration earnings $' + R[2].E.toFixed(0) + ' on, $' + R[3].E.toFixed(0) + ' off; switches restored: ' + restored};
  });
  /* Session 11 */
  t('session 11 top-up (d39, d44): with G = 0 Compassionism with a top-up equals Compassionism at the smaller BU; with G > 0 it pays participants only, and costs more (seed 1, tax)', function(){
    var q0 = tbCCO(FI, FI.bu*0.9), R = tbStudy([{p:q0}, {p:PR.ccoTop(0, 0.1)}, {p:PR.ccoTop(8000, 0.1)}], 1, FI, {fin:'tax'});
    var S = S1(FI, 1), got = {part:0, non:0}; TB = Object.assign({}, TB_DEFAULTS, {tau:0, X:0});
    var P2 = PR.ccoTop(8000, 0.1), y = tbYear(P2, 1), ag = [{inCCO:true}, {inCCO:false}].map(function(a){ return tbCashFlow(a, y, 0, 1), a._tbNit; }); TB = null;
    return {pass:same(R[0], R[1], TB_KEYS) && ag[0] === 8000 && ag[1] === 0 && R[2].cost > R[1].cost,
      detail:'G 0 identical to BU x 0.9: ' + same(R[0], R[1], TB_KEYS) + '; with no earnings a participant gets $' + ag[0] + ', a non-participant $' + ag[1] + '; cost $' + R[1].cost.toFixed(0) + ' to $' + R[2].cost.toFixed(0)};
  });
  t('session 11 X-Cents and grocery: Power of 1 with f = 0 equals the flat exchange; five stores cost a small fraction of the full network (under 3% on 2 seeds; 0.5% at 500); adding housing raises the cut (seeds 1-2, tax)', function(){
    var R = tbStudy([{p:PR.xc(0)}, {p:PR.xcFull(0)}, {p:PR.xcFull(1)}, {p:PR.xcFull(1, true)}, {p:PR.groc(1)}, {p:PR.grocPilot()}], 2, FI, {fin:'tax'});
    var ratio = R[5].cost/R[4].cost;
    return {pass:same(R[0], R[1], TB_KEYS) && R[3].cost > R[2].cost && R[2].cost > R[0].cost && ratio > 0 && ratio < 0.03,
      detail:'f 0 identical to the flat exchange: ' + same(R[0], R[1], TB_KEYS) + '; costs $' + R[0].cost.toFixed(0) + ' / $' + R[2].cost.toFixed(0) + ' (food) / $' + R[3].cost.toFixed(0) + ' (food and housing); five stores ' + (ratio*100).toFixed(2) + '% of the full network\'s cost (2 seeds)'};
  });
  return out;
}
Object.assign(module.exports, { tbRun, tbStudy, tbDiff, tbPresets, tbMatch, tbUnitSuite, applyNR6, resetNR6, NR6, TB_PROFILE_G, TB_KEYS, TB_XC_AMT, TB_GROC, giniOfArr, setTB:function(x){ TB = x; } });

/* N1, session 15 (s33): project hiring's tests (harness-only). Each restores PROJ, FW and the conversion model. */
function projUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, cap:FW.octaveCapBase, ds:FW.directedShare, nr:applyNR6()};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; FW.octaveCapBase = sv.cap; FW.directedShare = sv.ds; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; } }
  var FI = FULL_INTEGRATION, PR = tbPresets(FI);
  function pj(o){ return Object.assign({}, PROJ_DEFAULTS, o || {}); }
  function same(r1, r2, ks){ return ks.every(function(k){ return r1[k] === r2[k]; }); }
  var KS = TB_KEYS.filter(function(k){ return k.indexOf('pj') !== 0; });
  /* one plain engine run (no price module, no inflation), returning the agents and the project tallies */
  function plain(P, seed){ RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    RNG = mulberry32(seed); for (var y = 0; y < P.years; y++) runYear(ag, y, P, {active:false, incomeMultiplier:1.0, yearsLeft:0});
    return {ag:ag, acc:PJS ? PJS.acc : null, fin:PJS && PJS.prev ? PJS.prev.pool + PJS.prev.gpool : 0}; }
  t('inert: an empty pool (share 0, no gift) is bit-identical to PROJ off on every testbed measure (engine; framework with N2 unfunded), seeds 1-2, labor on', function(){
    var ok = true, P = nextRoundPreset(FI), S;
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; for (var sd = 1; sd <= 2; sd++){ S = s3BaseS(P, sd);
      if (cm === 'framework') FW.directedShare = 0;
      PROJ = null; var r0 = tbRun(PR.cco(), sd, {fin:'tax', grp:{part:FI.partRate, pth:FI.pthUptake}}, S).res;
      PROJ = pj({share:0, gift:0}); var r1 = tbRun(PR.cco(), sd, {fin:'tax', grp:{part:FI.partRate, pth:FI.pthUptake}}, S).res;
      if (!same(r0, r1, KS)) ok = false; FW.directedShare = 1; } });
    return {pass:ok, detail:KS.length + ' measures identical in both models'};
  });
  t('conservation: BU into the pool = BU allocated + the pool left at the end; BU allocated = BU converted + BU saved (Full Integration, seed 1, both models)', function(){
    var ok = true, v = [];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; PROJ = pj(); var r = plain(FI, 1), sv = 0;
      r.ag.forEach(function(a){ sv += a._pjSaved || 0; });
      var e1 = Math.abs(r.acc.pool - r.acc.alloc - r.fin), e2 = Math.abs(r.acc.alloc - r.acc.conv - sv);
      if (e1 > 1e-6*r.acc.pool || e2 > 1e-6*r.acc.pool) ok = false;
      v.push(cm + ': in ' + Math.round(r.acc.pool) + ' = allocated ' + Math.round(r.acc.alloc) + ' + left ' + Math.round(r.fin) + '; converted ' + Math.round(r.acc.conv) + ' + saved ' + Math.round(sv)); });
    return {pass:ok, detail:v.join('; ')};
  });
  t('capacity (cap on): project BU never exceed the capacity left after the own-spending conversion (12 x base x 2^octave a year), and with a tiny base they are saved, not lost (Full Integration, seed 1, engine)', function(){
    PROJ = pj({cap:true}); var r = plain(FI, 1), a0 = r.acc.overCap;
    FW.octaveCapBase = 1; var r2 = plain(FI, 1), sv = 0; r2.ag.forEach(function(a){ sv += a._pjSaved || 0; });
    var cons = Math.abs(r2.acc.alloc - r2.acc.conv - sv) < 1e-6*Math.max(1, r2.acc.alloc);
    return {pass:a0 === 0 && r2.acc.overCap === 0 && sv > 0 && cons, detail:'over-capacity agent-years ' + a0 + ' (base 1,000) and ' + r2.acc.overCap + ' (base 1); saved at base 1: ' + Math.round(sv) + ' BU; conservation ' + cons};
  });
  t("rate: the contract rate lies within participants' own rates, and 'max' pays at least 'own' per BU (Full Integration, seed 1, engine)", function(){
    PROJ = pj(); var r = plain(FI, 1), gM = r.acc.gross/Math.max(1e-9, r.acc.conv), rc = r.acc.rc/r.acc.rcN;
    var lo = Infinity, hi = 0; r.ag.forEach(function(a){ if (a.inCCO){ lo = Math.min(lo, a._pjR); hi = Math.max(hi, a._pjR); } });
    PROJ = pj({rate:'own'}); var r2 = plain(FI, 1), gO = r2.acc.gross/Math.max(1e-9, r2.acc.conv);
    return {pass:rc >= 1 && rc <= FI.maxMult*CFG.PHI_RATIO && gM >= gO, detail:'mean contract rate ' + rc.toFixed(3) + 'x (last year own rates ' + lo.toFixed(2) + '-' + hi.toFixed(2) + 'x); gross per BU ' + gM.toFixed(3) + ' (max) vs ' + gO.toFixed(3) + ' (own)'};
  });
  t("willingness: under 'capq' no one is allocated project BU at pay per hour at or below their own wage; 'capqAll' may be (Full Integration, seed 1, engine)", function(){
    PROJ = pj(); var r = plain(FI, 1); PROJ = pj({alloc:'capqAll'}); var r2 = plain(FI, 1);
    return {pass:r.acc.unwilling === 0, detail:'unwilling allocations: ' + r.acc.unwilling + ' (capq), ' + r2.acc.unwilling + ' (capqAll)'};
  });
  t('random numbers: project hiring adds no draw (8 per agent-year, Full Integration, 20 years, both models)', function(){
    var ok = true, v = [];
    ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm; var n = [];
      [null, pj()].forEach(function(q){ PROJ = q; RNG = mulberry32(700004); var ag = makeLatentPopulation(FI.nAgents).map(function(l){ return instantiateAgent(l, FI); });
        var base = mulberry32(1), k = 0; RNG = function(){ k++; return base(); };
        for (var y = 0; y < FI.years; y++) runYear(ag, y, FI, {active:false, incomeMultiplier:1.0, yearsLeft:0}); n.push(k); });
      if (n[0] !== n[1] || n[0] !== 8*FI.nAgents*FI.years) ok = false; v.push(cm + ' ' + n.join(' / ')); });
    return {pass:ok, detail:v.join('; ') + ' (off / on)'};
  });
  t("gift: 'forward' puts 1,000 BU per participant into year 1's pool and, with share 0, all of it is allocated; 'holder' gives each participant their own (Full Integration, seed 1, engine)", function(){
    PROJ = pj({share:0}); var r = plain(FI, 1), nP = r.ag.filter(function(a){ return a.inCCO; }).length;
    PROJ = pj({share:0, giftMode:'holder'}); var r2 = plain(FI, 1), sv = 0; r2.ag.forEach(function(a){ sv += a._pjGiftH || 0; });
    var ok = Math.abs(r.acc.gift - 1000*nP) < 1e-6 && Math.abs(r.acc.alloc - 1000*nP) < 1e-6 && r2.acc.alloc === 0 && Math.abs(r2.acc.gift - r2.acc.giftConv - sv) < 1e-6;
    return {pass:ok, detail:nP + ' participants; forward: gift ' + r.acc.gift + ', allocated ' + Math.round(r.acc.alloc) + '; holder: gift ' + r2.acc.gift + ' = converted ' + Math.round(r2.acc.giftConv) + ' + held ' + Math.round(sv)};
  });
  t("hours: 'displace' takes project hours out of wage earnings and 'side' does not (Full Integration, seed 1, engine)", function(){
    PROJ = pj({hours:'displace'}); var r = plain(FI, 1); PROJ = pj({hours:'side'}); var r2 = plain(FI, 1);
    return {pass:r.acc.disp > 0 && r2.acc.disp === 0 && r.acc.hrs > 0 && Math.abs(r.acc.hrs - r2.acc.hrs) < 1e-9*r.acc.hrs, detail:'wage earnings displaced $' + Math.round(r.acc.disp) + ' (displace) vs $' + r2.acc.disp + ' (side); project hours ' + Math.round(r.acc.hrs) + ' in both'};
  });
  t("financing (d66, i7): 'payg' pays for the launch gift in the year it is converted, so the year-2 contribution rises; 'run' spreads it over the run, like the endowment, so each year carries a small share; the program costs more than with no gift either way (seed 1, engine, tax)", function(){
    var P = nextRoundPreset(FI), S = s3BaseS(P, 1), o = tbOpts({fin:'tax', grp:{part:FI.partRate, pth:FI.pthUptake}});
    PROJ = pj({share:0, gift:0}); var tau0 = tbRunCore(PR.cco(), 1, o, S, 0, 1).tau0, y = tbRunCore(PR.cco(), 1, o, S, tau0, P.years);
    PROJ = pj({share:0, giftFin:'payg'}); var x = tbRunCore(PR.cco(), 1, o, S, tau0, P.years);
    PROJ = pj({share:0, giftFin:'run'}); var z = tbRunCore(PR.cco(), 1, o, S, tau0, P.years);
    var jP = x.path[2].tau - y.path[2].tau, jR = z.path[2].tau - y.path[2].tau, tail = z.path[10].tau - y.path[10].tau;
    return {pass:jP > 0.02 && jR >= 0 && jR < jP/5 && tail > 0 && x.res.cost > y.res.cost && z.res.cost > y.res.cost && Math.abs(x.res.cost - z.res.cost) < 0.01*x.res.cost,
      detail:'year-2 contribution ' + (x.path[2].tau*100).toFixed(2) + '% (as you go) and ' + (z.path[2].tau*100).toFixed(2) + '% (over the run) vs ' + (y.path[2].tau*100).toFixed(2) + '% with no gift; year 10 +' + (tail*100).toFixed(2) + ' pt over the run; cost $' + Math.round(x.res.cost) + ' / $' + Math.round(z.res.cost) + ' vs $' + Math.round(y.res.cost) + ' per adult-year'};
  });
  return out;
}
Object.assign(module.exports, { projUnitSuite, PROJ_DEFAULTS, tbSetG, setProj:function(x){ PROJ = x; }, getPJS:function(){ return PJS; } });
Object.assign(module.exports, { setRecScript:function(x){ var o = REC_SCRIPT; REC_SCRIPT = x || null; return o; } });  /* session 9 (s146): the history check's scripted recession path (index.html, REC_SCRIPT) */

/* N1, session 19 (s38): ESP payroll's tests (harness-only; N1-design-esp-payroll.md, Section 8). Each restores ESP, ESS, PROJ, FW,
 * LABOR, LEDGER and the conversion model. Bit-identity of ESP = null to the harness before ESP existed (b1bc475) was checked in
 * session 19 by diffing full outputs (testbed projcore, proj and a5, ledger, price framework); test 1 checks that ESP null leaves no
 * ESP state, and test 2 that lam 0 reproduces ESP off exactly. */
function espUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, cap:FW.octaveCapBase, nr:applyNR6()};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; ESS = null; FW.octaveCapBase = sv.cap; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; } }
  var FI = FULL_INTEGRATION, PR = tbPresets(FI), CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0};
  function es(o){ return Object.assign({}, ESP_DEFAULTS, o || {}); }
  function pj(o){ return Object.assign({}, PROJ_DEFAULTS, o || {}); }
  function same(r1, r2, ks){ return ks.every(function(k){ return r1[k] === r2[k]; }); }
  /* a plain framework run (no price module), with a callback after each year */
  function plain(P, seed, each){ CONVERSION_MODEL = 'framework'; RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    RNG = mulberry32(seed); for (var y = 0; y < P.years; y++){ runYear(ag, y, P, CALM); if (each) each(ag, y); } return ag; }
  var ESK = ['esPrem','esPremW','esBUW','esShare','esRate','esCapB','esConv','esRet'];
  t('off: with ESP null no ESP state is created and no agent carries a payroll field (Full Integration, seed 1, framework, project hiring on)', function(){
    ESP = null; ESS = null; PROJ = pj(); var ag = plain(FI, 1), n = 0;
    ag.forEach(function(a){ if (a._esWk !== undefined || a._esC !== undefined || a._esPrY !== undefined || a._esSv !== undefined) n++; });
    return {pass:ESS === null && n === 0, detail:'ESS ' + (ESS === null ? 'null' : 'set') + '; agents with an ESP field: ' + n};
  });
  t('lam 0 reproduces ESP off exactly on every testbed measure but the payroll ones (framework, project hiring on, labor on; Full Integration seeds 1-2 and Adverse seed 1)', function(){
    var ok = true, v = [], KS = TB_KEYS.filter(function(k){ return ESK.indexOf(k) < 0; });
    [[FI, 1], [FI, 2], [ADVERSE_REFERENCE, 1]].forEach(function(c){ var P = nextRoundPreset(c[0]), S = s3BaseS(P, c[1]), R = tbPresets(c[0]);
      CONVERSION_MODEL = 'framework'; PROJ = pj(); PATHWAY_OFF.octaveWage = true;
      try { ESP = null; var r0 = tbRun(R.cco(), c[1], {fin:'tax', grp:{part:c[0].partRate, pth:c[0].pthUptake}}, S).res;
        ESP = es({lam:0}); var r1 = tbRun(R.cco(), c[1], {fin:'tax', grp:{part:c[0].partRate, pth:c[0].pthUptake}}, S).res; }
      finally { PATHWAY_OFF.octaveWage = false; }
      if (!same(r0, r1, KS) || r1.esPrem !== 0) ok = false; v.push(Math.round(r0.bzPay) + '/' + Math.round(r1.bzPay)); });
    return {pass:ok, detail:KS.length + ' measures identical; business premium per adult-yr (off/lam 0): ' + v.join(', ')};
  });
  t('conservation, every year: BU accepted = the ESP\'s own share + next year\'s payroll pool; each pool = BU converted by workers + BU returned to the ESP + the change in saved BU (defaults; and cap \'save\' at a tiny capacity; Full Integration, seed 1)', function(){
    var ok = true, v = [];
    [[es(), 1000], [es({cap:'save'}), 1]].forEach(function(c){ ESP = c[0]; FW.octaveCapBase = c[1]; PROJ = pj(); plain(FI, 1); var Y = ESS.y, e = 0, tot = 0;
      for (var y = 0; y < Y.length; y++){ e = Math.max(e, Math.abs(Y[y].acc - Y[y].own - Y[y].poolNext)); tot += Y[y].acc;
        if (y > 0) e = Math.max(e, Math.abs(Y[y].pool - Y[y - 1].poolNext), Math.abs(Y[y].pool - Y[y].conv - Y[y].ret - (Y[y].sv - Y[y - 1].sv))); }
      if (e > 1e-6*tot/Y.length) ok = false; v.push(c[0].cap + ' (base ' + c[1] + '): largest gap $' + e.toExponential(1) + ', saved at the end $' + Math.round(Y[Y.length - 1].sv)); });
    return {pass:ok, detail:v.join('; ')};
  });
  t('wage cap: no ESP worker is allocated more BU than last year\'s wage; with every BU paid to a 5% workforce the cap binds and the excess returns to the ESP, conserved (Full Integration, seed 1)', function(){
    ESP = es(); plain(FI, 1); var m0 = ESS.acc.maxShare, r0 = ESS.acc.retWage;
    ESP = es({lam:1, work:0.05}); plain(FI, 1); var m1 = ESS.acc.maxShare, r1 = ESS.acc.retWage, A = ESS.acc, cons = Math.abs(A.poolPaid - A.conv - A.ret) < 1e-6*A.poolPaid;
    return {pass:m0 <= 1 + 1e-12 && m1 <= 1 + 1e-12 && Math.abs(m1 - 1) < 1e-12 && r1 > 0 && cons, detail:'largest BU / wage ' + m0.toFixed(3) + ' (defaults), ' + m1.toFixed(3) + ' (lam 1, work 0.05); returned above the wage $' + Math.round(r0) + ' / $' + Math.round(r1) + ' (year-0 $); conserved ' + cons};
  });
  t('capacity (cap \'dollars\'): no one converts payroll BU above 12 x base x 2^octave net of project BU, and at a tiny base the excess is paid in dollars; \'none\' never binds (Full Integration, seed 1, project hiring on)', function(){
    var over = 0, n = 0; ESP = es(); PROJ = pj(); FW.octaveCapBase = 1;
    plain(FI, 1, function(ag){ ag.forEach(function(a){ if (a._esC > 0){ n++; var k = 12*FW.octaveCapBase*Math.pow(2, a.octave); if (a._esC > a._esK + 1e-9 || a._esK > k + 1e-9) over++; } }); });
    var rc = ESS.acc.retCap, cb = ESS.acc.capBind; ESP = es({cap:'none'}); plain(FI, 1); var cbN = ESS.acc.capBind;
    return {pass:over === 0 && n > 0 && rc > 0 && cb > 0 && cbN === 0, detail:n + ' payroll conversions, ' + over + ' above capacity; paid in dollars over the cap $' + Math.round(rc) + ' (' + cb + ' worker-years); cap \'none\' binds ' + cbN};
  });
  t('non-participants never convert payroll BU; their share is paid in dollars and the ESP converts it (Full Integration, seed 1)', function(){
    var bad = 0, nonWk = 0; ESP = es();
    plain(FI, 1, function(ag){ ag.forEach(function(a){ if (!a.inCCO){ if (a._esC > 0 || a._esPrY !== 0) bad++; if (a._esWk) nonWk++; } }); });
    return {pass:bad === 0 && nonWk > 0 && ESS.acc.retNon > 0, detail:'non-participant ESP worker-years ' + nonWk + ', payroll conversions by non-participants ' + bad + ', returned to the ESP $' + Math.round(ESS.acc.retNon)};
  });
  t('random numbers: ESP adds no draw (8 per agent-year, Full Integration, 20 years); ESP workers are the same adults in every design and seed, 23.0% of 500', function(){
    var n = [], sets = [];
    [null, es()].forEach(function(q){ ESP = q; CONVERSION_MODEL = 'framework'; RNG = mulberry32(700004); var ag = makeLatentPopulation(FI.nAgents).map(function(l){ return instantiateAgent(l, FI); });
      var base = mulberry32(1), k = 0; RNG = function(){ k++; return base(); };
      for (var y = 0; y < FI.years; y++) runYear(ag, y, FI, CALM); n.push(k); });
    ESP = es(); [[FI, 1], [STRESS_TEST, 2], [BASELINE, 3]].forEach(function(c){ var ag = plain(Object.assign({}, c[0], {years:2}), c[1]); sets.push(ag.map(function(a){ return a._esWk ? 1 : 0; }).join('')); });
    var cnt = sets[0].split('1').length - 1;
    return {pass:n[0] === n[1] && n[0] === 8*FI.nAgents*FI.years && sets[1] === sets[0] && sets[2] === sets[0] && Math.abs(cnt - 0.23*FI.nAgents) <= 3,
      detail:'draws ' + n.join(' / ') + ' (off / on); ESP workers ' + cnt + ' of ' + FI.nAgents + ', identical in Full Integration seed 1, Stress Test seed 2 and Baseline seed 3: ' + (sets[1] === sets[0] && sets[2] === sets[0])};
  });
  t('the engine model is unaffected when ESP is set (engine, project hiring on, labor on; Full Integration seeds 1-2)', function(){
    var ok = true, P = nextRoundPreset(FI);
    for (var sd = 1; sd <= 2; sd++){ var S = s3BaseS(P, sd); CONVERSION_MODEL = 'engine'; PROJ = pj();
      ESP = null; var r0 = tbRun(PR.cco(), sd, {fin:'tax', grp:{part:FI.partRate, pth:FI.pthUptake}}, S).res;
      ESP = es(); var r1 = tbRun(PR.cco(), sd, {fin:'tax', grp:{part:FI.partRate, pth:FI.pthUptake}}, S).res;
      if (!same(r0, r1, TB_KEYS)) ok = false; }
    return {pass:ok, detail:TB_KEYS.length + ' measures identical'};
  });
  t('ledger rows add up, and each payroll premium = BU x (rate x (1 - tax) x CIP bonus x income shock - 1) (Full Integration, seed 1)', function(){
    ESP = es(); LEDGER = newLedger(); var cipB = FI.cip ? 1 + FI.cipDemo*0.12 : 1, worst = 0, n = 0;
    plain(FI, 1, function(ag){ ag.forEach(function(a){ if (a._esC > 0){ n++; var x = a._esC*(a._esR*(1 - pjTax(FI, a._esR))*cipB*a._esShk - 1); worst = Math.max(worst, Math.abs(x - a._esPrY)/Math.max(1, Math.abs(x))); } }); });
    var T = LEDGER.tot, Y = LEDGER.y, e1 = Math.abs(T.espGross - T.espTax - T.espConvBU - T.espPremium), e2 = Math.abs(T.espPoolPaid - T.espConvBU - T.espRetBU), acc = 0, own = 0, paid = 0;
    for (var y = 0; y < Y.length; y++){ if (y < Y.length - 1){ acc += Y[y].fwBUSpent || 0; own += Y[y].espOwnBU || 0; } if (y > 0) paid += Y[y].espPoolPaid || 0; }
    var e3 = Math.abs(acc - own - paid), sc = Math.max(1, T.espGross);
    return {pass:n > 0 && worst < 1e-12 && e1 < 1e-6*sc && e2 < 1e-6*sc && e3 < 1e-6*Math.max(1, acc),
      detail:n + ' payroll conversions, largest relative gap from the formula ' + worst.toExponential(1) + '; gross - tax - BU = premium: gap $' + e1.toExponential(1) + '; pools paid = converted + returned: $' + e2.toExponential(1) + '; accepted (yrs 0-18) = ESP share + pools paid: $' + e3.toExponential(1)};
  });
  t('labor: the payroll raise is positive exactly for the workers who take BU pay, and it lifts their earnings response (Full Integration, seed 1, labor at central values)', function(){
    var bad = 0, tk = 0, ratio = {};
    [null, es()].forEach(function(q){ ESP = q; LABOR = Object.assign({}, LABOR_DEFAULTS, {acc:null}); var s = 0, m = 0, who = {};
      ESP = es(); plain(Object.assign({}, FI, {years:6}), 1, function(ag, y){ if (y === 5) ag.forEach(function(a, i){ if (a._esC > 0) who[i] = 1; }); });
      ESP = q; var ag = plain(Object.assign({}, FI, {years:6}), 1, function(ag, y){ if (q) ag.forEach(function(a){ if ((a._esX > 0) !== (a._esC > 0)) bad++; if (a._esC > 0) tk++; }); });
      ag.forEach(function(a, i){ if (who[i] && a._lbE0 > 0){ s += a.yrWageUSD/a._lbE0; m++; } }); ratio[q ? 'on' : 'off'] = s/Math.max(1, m); });
    return {pass:bad === 0 && tk > 0 && ratio.on > ratio.off, detail:tk + ' taker-years, ' + bad + ' mismatches; year-5 takers\' earnings / earnings with no response: ' + ratio.off.toFixed(4) + ' (off) vs ' + ratio.on.toFixed(4) + ' (on)'};
  });
  t("rest 'esp' (d75 alternative): the ESP's own premium reaches its own workers only; 'biz' (d73 alternative): every taker's own rate beats the ESP's rate (Full Integration, seed 1)", function(){
    var leak = 0, got = 0, low = 0, tk = 0;
    ESP = es({rest:'esp'}); plain(FI, 1, function(ag, y){ if (y > 0) ag.forEach(function(a){ if (!a._esWk && a._fwPayY !== 0) leak++; if (a._esWk && a._fwPayY > 0) got++; }); });
    ESP = es({take:'biz'}); plain(FI, 1, function(ag){ ag.forEach(function(a){ if (a._esC > 0){ tk++; if (!(a._esR > FW.bizRate)) low++; } }); });
    return {pass:leak === 0 && got > 0 && low === 0 && tk > 0, detail:'non-workers paid: ' + leak + ', workers paid ' + got + ' worker-years; takers under \'biz\' ' + tk + ', at or below ' + FW.bizRate + 'x: ' + low};
  });
  return out;
}
/* Session 21 (s41; i10-1): tests for BLEI by group (tbBleiYear, tbBleiRes) and FGT2 by group. Reporting only: bit-identity of every
 * earlier testbed measure to the harness before s41 (f961adc) was checked in session 21 by diffing full outputs (testbed esp, projcore,
 * a5 and match); test 4 checks that the accumulation changes no agent and draws no random number. */
function bleiUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, nr:applyNR6(), g:tbSetG(TB_PROFILE_G), ow:PATHWAY_OFF.octaveWage};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; ESS = null; resetNR6(sv.nr); tbSetG(sv.g); PATHWAY_OFF.octaveWage = sv.ow; TB = null; LABOR = null; PRICE = null; LEDGER = null; } }
  var FI = FULL_INTEGRATION, AD = ADVERSE_REFERENCE;
  function run(P0, seed, row){ var P = nextRoundPreset(P0), R = tbPresets(P0), S = s3BaseS(P, seed), p = row.p(R);
    CONVERSION_MODEL = row.cm || 'engine'; PROJ = row.pj ? Object.assign({}, PROJ_DEFAULTS, row.pj) : null; ESP = row.es ? Object.assign({}, ESP_DEFAULTS, row.es) : null;
    PATHWAY_OFF.octaveWage = !!row.ow;
    try { return tbRun(p, seed, {grp:{part:P.partRate, pth:P.pthUptake}}, S).res; } finally { PROJ = null; ESP = null; ESS = null; PATHWAY_OFF.octaveWage = false; CONVERSION_MODEL = 'engine'; } }
  var ROWS = [{l:'Baseline', p:function(R){ return R.baseline(); }}, {l:'Compassionism, engine', p:function(R){ return R.cco(); }},
    {l:'Compassionism, Hub spec, project hiring and ESP payroll, raise off', p:function(R){ return R.cco(); }, cm:'framework', pj:{}, es:{}, ow:true},
    {l:'UBI $12,000', p:function(R){ return R.ubi(12000); }}];
  var CASES = [[FI, 1], [FI, 2], [AD, 1]], RES = [];
  CASES.forEach(function(c){ ROWS.forEach(function(r){ RES.push({c:c, r:r, x:run(c[0], c[1], r)}); }); });
  function tag(q){ return (q.c[0] === FI ? 'FI' : 'Adverse') + ' seed ' + q.c[1] + ', ' + q.r.l; }
  t('S47: in a 20-year run the year-20 keys equal the last year\'s (bNAy20 = bNA20, bOAy20 = bOA20, exactly; 4 designs x FI seeds 1-2, Adverse seed 1)', function(){
    var bad = RES.filter(function(q){ return q.x.bNAy20 !== q.x.bNA20 || q.x.bOAy20 !== q.x.bOA20; });
    return {pass:bad.length === 0, detail:bad.length ? bad.map(tag).join('; ') : RES.length + ' runs equal'}; });
  t('year 20, all adults: the design-neutral (N) and own (O) readings equal the testbed\'s nbleiPov and bleiPov exactly (4 designs x FI seeds 1-2, Adverse seed 1)', function(){
    var bad = RES.filter(function(q){ return q.x.bNA20 !== q.x.nbleiPov || q.x.bOA20 !== q.x.bleiPov; });
    return {pass:bad.length === 0, detail:bad.length ? bad.map(tag).join('; ') : RES.length + ' runs; e.g. FI seed 1 Baseline N ' + RES[0].x.bNA20.toFixed(1) + '%, O ' + RES[0].x.bOA20.toFixed(1) + '%'};
  });
  t('groups partition the population: participants + non-participants = all adults, and every BLEI share (3 readings x person-year, Crisis, year 20) and person-year FGT2 is the size-weighted mean of the two groups (tolerance 1e-9)', function(){
    var worst = 0, n0 = 0;
    RES.forEach(function(q){ var x = q.x, kP = x.gPartK, kN = x.gNonK, n = kP + kN; if (n !== 500) n0++;
      ['N', 'O', 'X'].forEach(function(d){ ['Py', 'Cr', '20'].forEach(function(m){ worst = Math.max(worst, Math.abs((x['b' + d + 'P' + m]*kP + x['b' + d + 'N' + m]*kN)/n - x['b' + d + 'A' + m])); }); });
      worst = Math.max(worst, Math.abs((x.gPartF2*kP + x.gNonF2*kN)/n - x.fgt2PY)); });
    return {pass:n0 === 0 && worst < 1e-9, detail:'group sizes off in ' + n0 + ' runs; largest gap ' + worst.toExponential(2)};
  });
  t('reading X: raising one adult\'s contribution by $1,200 a year lowers X by 0.12 x $100 / the daily cost and leaves N unchanged; and in every run of a financed design here, X puts at least as many adults of each group in Crisis and below 30 days as N does', function(){
    var bad = [];
    RES.forEach(function(q){ var x = q.x; if (q.r.l === 'Baseline') return;
      ['A', 'P', 'N'].forEach(function(g){ ['Cr', 'Py'].forEach(function(m){ if (x['bX' + g + m] + 1e-9 < x['bN' + g + m]) bad.push(tag(q) + ' ' + g + ' ' + m + ': X < N'); }); }); });
    /* direct check on one agent: raising the contribution by $1,200 a year lowers X by gamma x $100 / the daily cost and leaves N alone */
    var a = {wealth:20000, wage:40, yrWageUSD:48000, yrTax:6000, inCCO:false}, n1 = agentBLEI(a, 0, false, false, false, 0, false), x1 = agentBLEI(tbBleiNet(a), 0, false, false, false, 0, false);
    a.yrTax += 1200; var n2 = agentBLEI(a, 0, false, false, false, 0, false), x2 = agentBLEI(tbBleiNet(a), 0, false, false, false, 0, false), want = 0.12*100/CFG.BASE_DAILY_COST;
    var ok1 = n1 === n2 && Math.abs((x1 - x2) - want) < 1e-9, xNet = (0.2*20000 + 0.12*(48000 - 6000)/12)/CFG.BASE_DAILY_COST, ok2 = Math.abs(x1 - xNet) < 1e-9;
    return {pass:bad.length === 0 && ok1 && ok2, detail:(bad.length ? bad.slice(0, 3).join('; ') + '; ' : '') + 'one agent: N ' + n1.toFixed(3) + ' -> ' + n2.toFixed(3) + ' d, X ' + x1.toFixed(3) + ' -> ' + x2.toFixed(3) + ' d (expected drop ' + want.toFixed(3) + '; X = (0.2 x wealth + 0.12 x net monthly earnings)/daily cost: ' + (ok2 ? 'yes' : 'no') + ')'};
  });
  t('reporting only: tbBleiYear changes no agent field and draws no random number (Full Integration, seed 1, after 5 years)', function(){
    var P = nextRoundPreset(FI), CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0}; RNG = mulberry32(700004); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    RNG = mulberry32(1); for (var y = 0; y < 5; y++) runYear(ag, y, P, CALM);
    ag.forEach(function(a, i){ a._tbPart = i % 3 !== 0; a.yrTax = 1000; });
    var snap = JSON.stringify(ag), BG = tbBleiAcc();
    RNG = mulberry32(99); tbBleiYear(BG, ag, P, {lines:'deflated'}, true); var r1 = RNG();
    RNG = mulberry32(99); var r2 = RNG(), same = JSON.stringify(ag) === snap;
    return {pass:same && r1 === r2 && BG.py[0] === P.nAgents, detail:'agents unchanged: ' + same + '; RNG untouched: ' + (r1 === r2) + '; person-years counted ' + BG.py[0]};
  });
  t('an adult with no support, no wealth and no earnings is in Crisis on every reading; one month of BU at $1,200 ($990 credit, 14.5 days) keeps a participant out of Crisis on N (why participants\' Crisis share is 0 on N)', function(){
    var a = {wealth:-10000, wage:0.1, yrWageUSD:0, yrTax:0, inCCO:false, _tbM:0}, bn = agentBLEI(a, 0, false, false, false, 0, false), bm = bn + 990/CFG.BASE_DAILY_COST;
    return {pass:bn < CFG.BLEI_CRISIS_MAX && bm >= CFG.BLEI_CRISIS_MAX, detail:'no support ' + bn.toFixed(2) + ' d; with one month of BU ' + bm.toFixed(2) + ' d'};
  });
  return out;
}
/* Session 23 (s34; N1-design-damping-theta.md, Section 7): the damping off by default in the rebuilt testbed sections (d86), the
 * capacity term at 0 (d87), the N1 rows in match (d90). Test 1 of the design (with --damp=on, projcore, esp, a5 and match print
 * session 21's output exactly) is a diff of full outputs, done in session 23 and recorded in the hand-off; s34-1 checks the same at
 * the level of a run. Adverse unless stated: the damping acts only on exogenous inflation. */
function s34UnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, nr:applyNR6(), g:tbSetG(TB_PROFILE_G)};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; tbSetG(sv.g); resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; PROJ = null; ESP = null; } }
  var AD = ADVERSE_REFERENCE, FI = FULL_INTEGRATION, PA = tbPresets(AD), PF = tbPresets(FI), OT = {fin:'tax', aT:0, a:0, X:0};
  function run(P, cfgs, N, o){ return tbStudy(cfgs, N || 1, P, o || OT); }
  function sameAll(x, y){ var bad = TB_KEYS.filter(function(k){ return x[k] !== y[k]; }); return {ok:!bad.length, bad:bad}; }
  t('s34-1: n1Row with the damping kept on is exactly the row sessions 16-21 ran (project hiring, raise off, gift as you go; ESP payroll or today\'s rule in the Hub-spec model), every key (Adverse, seed 1)', function(){
    var R1 = run(AD, [n1Row(PA, 'engine', {damp:true}), {p:PA.cco(), cm:'engine', pw:{octaveWage:true}, pj:{}},
      n1Row(PA, 'framework', {damp:true}), {p:PA.cco(), cm:'framework', pw:{octaveWage:true}, pj:{}, es:{}},
      n1Row(PA, 'framework', {damp:true, esp:false}), {p:PA.cco(), cm:'framework', pw:{octaveWage:true}, pj:{}}]);
    var a = sameAll(R1[0], R1[1]), b = sameAll(R1[2], R1[3]), c = sameAll(R1[4], R1[5]);
    return {pass:a.ok && b.ok && c.ok, detail:'engine ' + a.ok + ', Hub spec with ESP payroll ' + b.ok + ', Hub spec with today\'s rule ' + c.ok + (a.ok && b.ok && c.ok ? '' : '; keys differ: ' + a.bad.concat(b.bad, c.bad).slice(0, 6).join(', '))};
  });
  t('s34-2: with no exogenous inflation the damping switch changes nothing on the N1 rows (reference, seed 1, both models, every key); in Adverse the damping-off main row ends at a higher price level', function(){
    var ok = true; ['engine', 'framework'].forEach(function(cm){ var R = run(FI, [n1Row(PF, cm), n1Row(PF, cm, {damp:true}), n1Row(PF, cm, {raise:true}), n1Row(PF, cm, {raise:true, damp:true})]);
      if (!sameAll(R[0], R[1]).ok || !sameAll(R[2], R[3]).ok) ok = false; });
    var RA = run(AD, [n1Row(PA, 'engine'), n1Row(PA, 'engine', {damp:true})]);
    return {pass:ok && RA[0].pLev20 > RA[1].pLev20, detail:'reference identical: ' + ok + '; Adverse price level at year 20 ' + RA[0].pLev20.toFixed(4) + ' (off) vs ' + RA[1].pLev20.toFixed(4) + ' (on)'};
  });
  t('s34-3: the damping switch leaves every comparator row unchanged (Baseline, UBI, NIT, endowment, X-Cents both ways, grocery; Adverse, seed 1, tax and money, every key)', function(){
    var cs = [PA.baseline(), PA.ubi(8000), PA.nit(12000), PA.endow(50000), PA.xc(0), PA.xc(1), PA.groc(1)], ok = true, n = 0;
    ['tax', 'money'].forEach(function(fin){ var R = run(AD, cs.map(function(p){ return {p:p, o:{noDamp:false}}; }).concat(cs.map(function(p){ return {p:p, o:{noDamp:true}}; })), 1, {fin:fin, aT:0, a:0, X:0});
      cs.forEach(function(p, i){ n++; if (!sameAll(R[i], R[i + cs.length]).ok) ok = false; }); });
    return {pass:ok, detail:n + ' comparator runs identical on every key: ' + ok};
  });
  t('s34-4: under tax financing match\'s N1 rows equal projcore\'s and esp\'s seed by seed: match sets CONVERSION_MODEL to the row\'s model, projcore and esp leave it at the engine and rely on the row (Adverse, seeds 1-2, both models, every key)', function(){
    var ok = true; ['engine', 'framework'].forEach(function(cm){ CONVERSION_MODEL = 'engine'; var Rp = run(AD, [n1Row(PA, cm)], 2);
      CONVERSION_MODEL = cm; var Rm = run(AD, [n1Row(PA, cm)], 2); CONVERSION_MODEL = 'engine';
      TB_KEYS.forEach(function(k){ for (var s = 0; s < 2; s++) if (Rp[0]._s[k][s] !== Rm[0]._s[k][s]) ok = false; }); });
    return {pass:ok, detail:'identical per seed on every key: ' + ok};
  });
  t('s34-5: with the capacity term at 0, every result equals the damping-off run exactly; at 1 the year-20 price level is lower (Adverse, seed 1, both models)', function(){
    var ok = true, lv = []; ['engine', 'framework'].forEach(function(cm){ var z = n1Row(PA, cm); z.o.ptfCap = 0;
      var R = run(AD, [n1Row(PA, cm), z, n1Row(PA, cm, {cap:1})]); if (!sameAll(R[0], R[1]).ok || !(R[2].pLev20 < R[0].pLev20)) ok = false; lv.push(cm + ' ' + R[0].pLev20.toFixed(4) + ' / ' + R[2].pLev20.toFixed(4)); });
    return {pass:ok, detail:'price level at year 20, term 0 / term 1: ' + lv.join('; ')};
  });
  t('s34-6: random numbers: the damping switch adds no draw; a full testbed run makes the same number of draws with the damping on and off (Adverse, seed 1, both models; runYear\'s 8 per agent-year are checked by the ESP and project suites)', function(){
    var m0 = mulberry32, k = 0, n = [];
    mulberry32 = function(sd){ var g = m0(sd); return function(){ k++; return g(); }; };
    try { ['engine', 'framework'].forEach(function(cm){ [{}, {damp:true}].forEach(function(v){ k = 0; run(AD, [n1Row(PA, cm, v)]); n.push(k); }); }); }
    finally { mulberry32 = m0; }
    return {pass:n[0] === n[1] && n[2] === n[3] && n[0] > 0, detail:'draws, damping off / on: engine ' + n[0] + ' / ' + n[1] + ', Hub spec ' + n[2] + ' / ' + n[3]};
  });
  return out;
}
Object.assign(module.exports, { espUnitSuite, ESP_DEFAULTS, setEsp:function(x){ ESP = x; }, getESS:function(){ return ESS; } });
/* Plan step 2 (Oct 1, 2026): tests for the production side (PROD). Harness-only; run by `unit`. Bit-identity of every earlier output with PROD
 * null was checked by diffing full outputs of testbed projcore, esp, match and a5 (3 seeds, three environments) and validate. */
/* S51 (Nov 2, 2026): backing as a mechanism (index.html bkmStep, the row option o.bkm). */
function bkmUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); TB = null; LABOR = null; PRICE = null; } }
  function rows(P, extra){ var PR = tbPresets(P), c = relMainCfgs(PR).map(function(x){ return Object.assign(x, {sc:SPEND_SOURCED, sn:{abawd:true, slope:true}}); });
    return extra.map(function(f){ var m = JSON.parse(JSON.stringify(c[1])); m.p = c[1].p; m.o = Object.assign({}, c[1].o); f(m.o); return m; }); }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500});
  t('S51: the mechanism with nothing funded (f = 0) changes no figure of the release row (every testbed output, seed 1, Reference, compared as raw numbers)', function(){
    var R = tbStudy(rows(P, [function(){}, function(o){ o.bkm = {f:0, rho:0.2, lag:2, dep:0.05, acct:'growth'}; }]), 1, P, SO, 1), bad = TB_KEYS.filter(function(k){ return R[0]._s[k][0] !== R[1]._s[k][0]; });
    return {pass:bad.length === 0, detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : ''}; });
  t('S51: bkmStep by hand (growth): funding 100 a year at rho 0.1, lag 1, no wear, prices flat: added output 10 a year backs 10 of each year from year 1; output beyond the new money carries to the next year', function(){
    var L = {}, BM = {f:1, rho:0.1, lag:1, dep:0, acct:'growth'}, u = [], ok = true;
    for (var y = 0; y < 4; y++) u.push(bkmStep(L, BM, 100, y === 2 ? 4 : 50, 1, y, 1000));
    /* year 0: no output; year 1: +10 backs 10 of 50; year 2: +10 backs the 4 owed, 6 carried; year 3: +10 and 6 carried back 16 of 50 */
    ok = u[0] === 50 && u[1] === 40 && u[2] === 0 && Math.abs(u[3] - 34) < 1e-12 && Math.abs(L.bkm.O - 30) < 1e-12;
    return {pass:ok, detail:'unbacked by year: ' + u.join(', ')}; });
  t('S51: bkmStep by hand (retire, ceiling): the whole output backs the year\'s new money, never more than it, and output stops at the ceiling (cap x earned income); with wear the output falls', function(){
    var L = {}, BM = {f:1, rho:0.5, lag:1, dep:0, acct:'retire', cap:0.08}, u = [];
    for (var y = 0; y < 3; y++) u.push(bkmStep(L, BM, 100, 100, 2, y, 1000));
    /* real funding 50 a year; output in year 1 is 25 real, capped at 0.08 x 1000 / 2 = 40 real; in year 2, 50 real, capped at 40: backs 80 of 100 nominal */
    var L2 = {}, BM2 = {f:1, rho:0.1, lag:1, dep:0.5, acct:'growth'}, v = [bkmStep(L2, BM2, 100, 100, 1, 0, 1e6), bkmStep(L2, BM2, 0, 100, 1, 1, 1e6), bkmStep(L2, BM2, 0, 100, 1, 2, 1e6)];
    var ok = u[0] === 100 && u[1] === 50 && u[2] === 20 && v[1] === 90 && Math.abs(v[2] - 105) < 1e-12;
    return {pass:ok, detail:'retire: ' + u.join(', ') + '; growth with wear: ' + v.join(', ')}; });
  t('S51: with the mechanism on and no backing assumed (a = 0), the backed share the run reports (bkA) is the mechanism\'s (bkmA), between 0 and 100, and more funding backs more (seed 1, Reference)', function(){
    var R = tbStudy(rows(P, [function(o){ o.bkm = {f:0.25, rho:0.2, lag:2, dep:0.05, acct:'retire'}; }, function(o){ o.bkm = {f:1, rho:0.2, lag:2, dep:0.05, acct:'retire'}; }]), 1, P, SO, 1);
    var a = R[0]._s.bkA[0], b = R[0]._s.bkmA[0], c = R[1]._s.bkmA[0];
    return {pass:Math.abs(a - b) < 1e-9 && b > 0 && c > b && c <= 100, detail:'bkA ' + a.toFixed(3) + ', bkmA ' + b.toFixed(3) + ' (f 0.25), ' + c.toFixed(3) + ' (f 1)'}; });
  return out;
}
/* S47 (Nov 5, 2026): the second implementation's fixes (index.html FX, row option fx). */
function fxUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); TB = null; LABOR = null; PRICE = null; FX = null; } }
  function rows(P, i, extra){ var PR = tbPresets(P), c = relMainCfgs(PR).map(function(x){ return Object.assign(x, {sc:SPEND_SOURCED, sn:{abawd:true, slope:true}}); });
    return extra.map(function(f){ var m = JSON.parse(JSON.stringify(c[i])); m.p = c[i].p; m.o = Object.assign({}, c[i].o); f(m); return m; }); }
  function moved(R){ return TB_KEYS.filter(function(k){ return R[0]._s[k][0] !== R[1]._s[k][0]; }); }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500});
  t('S47: fx with no part on ({}) changes no figure of the release row (every testbed output, seed 1, Reference, raw numbers)', function(){
    var b = moved(tbStudy(rows(P, 1, [function(){}, function(m){ m.fx = {}; }]), 1, P, SO, 1));
    return {pass:b.length === 0, detail:b.length ? 'moved: ' + b.slice(0, 8).join(', ') : ''}; });
  t('S47: fx.pthb and fx.hb change no figure of the no-programme row (it has no PTH), and do change the release row', function(){
    var b0 = moved(tbStudy(rows(P, 0, [function(){}, function(m){ m.fx = {pthb:true, hb:true}; }]), 1, P, SO, 1)),
        b1 = moved(tbStudy(rows(P, 1, [function(){}, function(m){ m.fx = {pthb:true, hb:true}; }]), 1, P, SO, 1));
    return {pass:b0.length === 0 && b1.length > 0, detail:'no programme moved: ' + (b0.join(', ') || 'none') + '; release row moved ' + b1.length + ' keys'}; });
  t('S47: fx.ab is reporting only: at most snAbN moves (release row and no-programme row, seed 1, Reference)', function(){
    var b = moved(tbStudy(rows(P, 1, [function(){}, function(m){ m.fx = {ab:true}; }]), 1, P, SO, 1)).concat(moved(tbStudy(rows(P, 0, [function(){}, function(m){ m.fx = {ab:true}; }]), 1, P, SO, 1)));
    return {pass:b.every(function(k){ return k === 'snAbN'; }), detail:'moved: ' + (b.join(', ') || 'none')}; });
  t('S47: fx.sp holds the no-programme row\'s essentials prices still (endoAnn and endoMax exactly 0, seed 1, all three environments); without it Reference drifts', function(){
    var bad = [], drift = 0;
    [FULL_INTEGRATION, ADVERSE_REFERENCE, STRESS_TEST].forEach(function(E, e){ var Q = Object.assign({}, E, {years:20, nAgents:500});
      var R = tbStudy(rows(Q, 0, [function(){}, function(m){ m.fx = {sp:true}; }]), 1, Q, SO, 1);
      if (R[1]._s.endoAnn[0] !== 0 || R[1]._s.endoMax[0] !== 0) bad.push(e + ': ' + R[1]._s.endoAnn[0]); if (e === 0) drift = R[0]._s.endoAnn[0]; });
    return {pass:!bad.length && drift !== 0, detail:(bad.length ? 'moved: ' + bad.join('; ') + '; ' : '') + 'Reference without sp: endoAnn ' + drift.toExponential(3)}; });
  t('S47: fx.sp gives a row the same supply path whatever the order of rows and the row\'s programme options (release row, seed 1, Reference)', function(){
    var c = rows(P, 0, [function(m){ m.fx = {sp:true}; }]).concat(rows(P, 1, [function(m){ m.fx = {sp:true}; }]));
    var A = tbStudy([c[0], c[1]], 1, P, SO, 1), B = tbStudy([c[1], c[0]], 1, P, SO, 1), d = TB_KEYS.filter(function(k){ return A[1]._s[k][0] !== B[0]._s[k][0]; });
    FX = {sp:true}; var s1 = tbBaseS(P, 1, SO), s2 = tbBaseS(P, 1, Object.assign({}, SO, {fin:'source', lv:{}, sec:true})); FX = null;
    return {pass:d.length === 0 && s1 === s2 && s1.length === P.years, detail:(d.length ? 'moved with order: ' + d.slice(0, 8).join(', ') : '') + (s1 === s2 ? '' : ' path differs with programme options')}; });
  /* S63 (Nov 14, 2026; S69 GAPS items 22 and 24): fx.ez and fx.rk on the round-2 main pair (r2MainPair, full backing). */
  function r2keys(R0, R1, j){ return Object.keys(R0._s).filter(function(k){ var a = R0._s[k], b = R1._s[k]; return a && b && a[j] !== b[j] && !(isNaN(a[j]) && isNaN(b[j])); }); }
  function r2pair(Q, fx){ var cf = r2MainPair(Q, 'c22'); cf[1].o = Object.assign({}, cf[1].o, {a:1}); cf[1].sp = Object.assign({}, cf[1].sp, {vAt:'lag'}); cf.forEach(function(c){ Object.assign(c.fx, fx); }); return cf; }  /* S93: the v5.9 rule (lagged), where S69 found fx.ez acts in seed 246 */
  t('S63: fx.rk is ranking only: on the round-2 main pair (no programme and C2.2, seeds 1-3, Reference) only the weighted distribution measures (dm..., and the tail\'s measures wt..., which share the ranking) move', function(){
    var A = tbStudy(r2pair(P, {}), 3, P, r2MainStudy(), 1), B = tbStudy(r2pair(P, {rk:true}), 3, P, r2MainStudy(), 1), mv = {};
    [0, 1].forEach(function(i){ [0, 1, 2].forEach(function(j){ r2keys(A[i], B[i], j).forEach(function(k){ mv[k] = 1; }); }); });
    var k = Object.keys(mv), bad = k.filter(function(x){ return !/^(dm|wt)/.test(x); });
    return {pass:bad.length === 0, detail:'moved: ' + (k.length ? k.length + ' keys (' + k.slice(0, 6).join(', ') + ')' : 'none') + (bad.length ? '; not dm: ' + bad.slice(0, 8).join(', ') : '')}; });
  t('S63: fx.ez moves no headline by more than 1e-5 (relative) on the round-2 main pair (Reference seeds 1-3 and 246, where S69 found it acts) and acts in seed 246', function(){
    var worst = 0, wk = '', acts = 0, H5 = ['bNAPy', 'fgt0PY', 'pov', 'ppov_19', 'wtMedE', 'endoAnn', 'cost', 'pLev20'];
    [[1, 3], [246, 246]].forEach(function(sd){ var A = tbStudy(r2pair(P, {}), sd[1], P, r2MainStudy(), sd[0]), B = tbStudy(r2pair(P, {ez:true}), sd[1], P, r2MainStudy(), sd[0]);
      [0, 1].forEach(function(i){ for (var j = 0; j <= sd[1] - sd[0]; j++){ if (sd[0] === 246) acts += r2keys(A[i], B[i], j).length;
        H5.forEach(function(k){ var a = A[i]._s[k], b = B[i]._s[k]; if (!a || !b) return; var d = Math.abs(a[j] - b[j])/Math.max(1, Math.abs(a[j])); if (d > worst){ worst = d; wk = k + ' seed ' + (sd[0] + j); } }); } }); });
    return {pass:worst <= 1e-5 && acts > 0, detail:'largest headline change ' + worst.toExponential(2) + (wk ? ' (' + wk + ')' : '') + '; keys moved in seed 246: ' + acts}; });
  return out;
}
/* S68 (Nov 14, 2026): the financing identity and fx.fin (index.html finStep, FIN_KEYS), costs at the within-year price level (o.wy, WY_KEYS) and the
 * per-run reset of module state (research-update prereg/2026-11-s68-financing-identity.md). */
function s68UnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), A0 = ACCT;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); ACCT = A0; TB = null; LABOR = null; PRICE = null; FX = null; WYS = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500});
  function pair(){ return relMainCfgs(tbPresets(P)).map(function(c){ c.sc = SPEND_SOURCED; c.sn = {abawd:true, slope:true}; c.lt = {s:'all', m:'all'}; return frozenRow(c); }); }
  function row(d, fin, f){ var c = d === 'c22' ? c22Design(pair()[1]) : d === 'none' ? pair()[0] : pair()[1];
    c.o = Object.assign({}, c.o, fin === 'prog' ? {fin:'tax', taxBase:'prog'} : fin === 'land' ? {fin:'tax', taxBase:'land'} : fin ? {fin:fin} : {});
    if (f) c.fx = {pthb:true, hb:true, ab:true, sp:true, fin:f}; return c; }
  function moved(A, B, keys){ return keys.filter(function(k){ return A._s[k][0] !== B._s[k][0]; }); }
  var FINS = ['source', 'tax', 'prog', 'land', 'hybrid', 'money', 'none'];
  t('S68: fx.fin \'report\' changes no testbed output (C2.2 with the flat contribution, and the release design under the Source; seed 1, Reference)', function(){
    var R = tbStudy([row('c22', 'tax'), row('c22', 'tax', 'report'), row('rel', 'source'), row('rel', 'source', 'report')], 1, P, SO, 1), b = moved(R[0], R[1], TB_KEYS).concat(moved(R[2], R[3], TB_KEYS));
    return {pass:!b.length && R[1].finPay > 0, detail:b.length ? 'moved: ' + b.slice(0, 8).join(', ') : ''}; });
  t('S68: the financing identity holds every year for every reading, with fx.fin \'report\' and \'money\' (release design and C2.2, seed 1, Reference)', function(){
    var rs = []; ['rel', 'c22'].forEach(function(d){ FINS.forEach(function(fn){ rs.push(row(d, fn, 'report')); rs.push(row(d, fn, 'money')); }); });
    ACCT = acctNew(); tbStudy(rs, 1, P, SO, 1); var A = ACCT; ACCT = null;
    return {pass:A.n.fin >= rs.length*P.years && !A.nFail.fin, detail:'checks ' + A.n.fin + ', failed ' + (A.nFail.fin || 0) + ', worst ' + (A.worst.fin || 0).toExponential(2)}; });
  t('S68: the runtime check changes no figure (C2.2 with the flat contribution, fx.fin \'money\', ACCT on and off, seed 1)', function(){
    var A = tbStudy([row('c22', 'tax', 'money')], 1, P, SO, 1); ACCT = acctNew(); var B = tbStudy([row('c22', 'tax', 'money')], 1, P, SO, 1); ACCT = null;
    var b = moved(A[0], B[0], TB_KEYS.concat(FIN_KEYS)); return {pass:!b.length, detail:b.join(', ')}; });
  t('S68: fx.fin \'money\' makes the whole gap new money for the flat contribution, hybrid and the Source, and leaves the progressive and land taxes, money and none unchanged', function(){
    var bad = [], rs = []; FINS.forEach(function(fn){ rs.push(row('c22', fn, 'report')); rs.push(row('c22', fn, 'money')); });
    var R = tbStudy(rs, 1, P, SO, 1);
    FINS.forEach(function(fn, i){ var a = R[2*i], b = R[2*i + 1];
      if (['tax', 'hybrid', 'source'].indexOf(fn) >= 0){ if (Math.abs(b.finGap - b.finGapM) > 1e-9*Math.max(1, b.finPay) || b.finGapSh !== 0) bad.push(fn + ': gap left ' + (b.finGap - b.finGapM)); }
      else { var m = moved(a, b, TB_KEYS.concat(FIN_KEYS)); if (m.length) bad.push(fn + ' moved ' + m.slice(0, 4).join(', ')); } });
    var flat = R[2]; return {pass:!bad.length && flat.finGapSh > 10, detail:(bad.join('; ') || '') + ' (C2.2 flat contribution: ' + flat.finGapSh.toFixed(1) + '% of payout unpaid without fx.fin)'}; });
  t('S68: fx.fin refuses \'debt\' without the government account (S72: gv) and an unknown reading', function(){
    var e = []; ['debt', 'loan'].forEach(function(f){ try { tbStudy([row('rel', 'tax', f)], 1, Object.assign({}, P, {years:2}), SO, 1); e.push(f + ' ran'); } catch (x){} });
    return {pass:!e.length, detail:e.join(', ')}; });
  t('S68: o.wy is reporting only and equals the published measure when the year is not split (no-programme run and release design, seed 1)', function(){
    var a = row('none'), b = row('none'), c = row('rel'), d = row('rel'); b.o = Object.assign({}, b.o, {wy:true}); d.o = Object.assign({}, d.o, {wy:true});
    var R = tbStudy([a, b, c, d], 1, P, SO, 1), m = moved(R[0], R[1], TB_KEYS).concat(moved(R[2], R[3], TB_KEYS)), bad = [];
    [1, 3].forEach(function(i){ ['F0', 'F1', 'F2'].forEach(function(k){ if (R[i]['wy' + k + 'PY'] !== R[i]['fgt' + k.slice(1) + 'PY'] && Math.abs(R[i]['wy' + k + 'PY'] - R[i]['fgt' + k.slice(1) + 'PY']) > 1e-9) bad.push(i + ' ' + k); }); if (R[i].wyAvg !== 1) bad.push(i + ' wyAvg ' + R[i].wyAvg); });
    return {pass:!m.length && !bad.length, detail:(m.length ? 'moved: ' + m.join(', ') + '; ' : '') + bad.join(', ')}; });
  t('S68: on the quarterly count o.wy raises the release design\'s cost of living by the year\'s within-year level (wyAvg = prAvg > 1, wyF0PY >= fgt0PY)', function(){
    var c = row('rel'); c.pr = {q:4, k:1, a:0, r:0, h:0, rs:false}; c.o = Object.assign({}, c.o, {wy:true}); var R = tbStudy([c], 1, P, SO, 1)[0];
    return {pass:R.wyAvg > 1 && Math.abs(R.wyAvg - R.prAvg) < 1e-12 && R.wyF0PY >= R.fgt0PY, detail:'wyAvg ' + R.wyAvg.toFixed(4) + ', fgt0PY ' + R.fgt0PY.toFixed(2) + ' -> ' + R.wyF0PY.toFixed(2)}; });
  t('S68: run order: a no-programme row gives every output identically whether it runs first or after the release design, C2.2, every row with the production side on (seed 1)', function(){
    var pd = function(c){ c.pd = true; return c; }, A = tbStudy([pd(row('none'))], 1, P, SO, 1), B = tbStudy([pd(row('rel')), pd(row('c22')), pd(row('none'))], 1, P, SO, 1), C = tbStudy([pd(row('c22')), pd(row('none')), pd(row('rel'))], 1, P, SO, 1);
    var ks = Object.keys(A[0]._s), b = moved(A[0], B[2], ks).concat(moved(A[0], C[1], ks)), d = moved(B[0], C[2], Object.keys(B[0]._s));
    return {pass:!b.length && !d.length, detail:(b.length ? 'no programme moved: ' + b.slice(0, 8).join(', ') : '') + (d.length ? ' release moved: ' + d.slice(0, 8).join(', ') : '')}; });
  /* S68 part 2: the hazards the on-together tests met, as tests. */
  t('S68 part 2: a normal-years slack in the price rule (pr.h) with the spending layer\'s normal-times slack (ml.nt) is refused, since both would use the same slack', function(){
    var c = frozenRow(relMainCfgs(tbPresets(P))[1]); c.pr = {h:0.02}; c.ml = {nt:{m:CFG.MULT_NORMAL, s:CFG.US_UNDERUSE}}; var msg = '';
    try { tbStudy([c], 1, P, SO); } catch (e){ msg = e.message; }
    var c2 = frozenRow(relMainCfgs(tbPresets(P))[1]); c2.pr = {h:0.02}; var ok2 = true; try { tbStudy([c2], 1, P, SO); } catch (e){ ok2 = false; }
    return {pass:/pr\.h and ml\.nt/.test(msg) && ok2, detail:'refusal: ' + (msg || 'none') + '; pr.h alone runs: ' + ok2}; });
  t('S68 part 2: adults outside the labour force with no conversion (lf conv \'none\') under the C2.2 design give finite outputs (an adult with no project rate gave 0 x undefined = NaN before)', function(){
    var cf = r2MainPair(P, 'c22'); cf.forEach(function(c){ c.lf = {conv:'none'}; }); var R = tbStudy(cf, 1, P, r2MainStudy()), bad = [];
    R.forEach(function(r, i){ Object.keys(r._s).forEach(function(k){ if (!isFinite(r._s[k][0])) bad.push(i + ':' + k); }); });
    return {pass:bad.length === 0 && R[1].lfShare > 0, detail:'non-finite outputs: ' + (bad.slice(0, 5).join(', ') || 'none') + '; outside the labour force ' + (+R[1].lfShare).toFixed(1) + '%'}; });
  t('S68 part 2: fx.pe, the PTH trust\'s books when a member dies: with ageing the PTH books hold every year with it and miss without it; without ageing it moves no figure', function(){
    var P6 = Object.assign({}, P, {years:6}), n = [], sg = [];
    [false, true].forEach(function(pe){ var c = frozenRow(relMainCfgs(tbPresets(P6))[1]); c.sc = SPEND_SOURCED; frozenRow(c); c.ag = {}; c.fx = {pthb:true, hb:true, ab:true, sp:true, pe:pe};
      ACCT = acctNew(); tbStudy([c], 2, P6, SO); n.push(ACCT.nFail['pth-books'] || 0); ACCT = null; });
    [false, true].forEach(function(pe){ var c = frozenRow(relMainCfgs(tbPresets(P6))[1]); c.fx = {pthb:true, hb:true, ab:true, sp:true, pe:pe}; var r = tbStudy([c], 1, P6, SO)[0];
      sg.push(Object.keys(r._s).sort().map(function(k){ return k + ':' + Array.prototype.join.call(r._s[k], ','); }).join(';')); });
    return {pass:n[0] > 0 && n[1] === 0 && sg[0] === sg[1], detail:'PTH-books misses with ageing: ' + n[0] + ' without pe, ' + n[1] + ' with; without ageing identical: ' + (sg[0] === sg[1])}; });
  t('S68 part 2: the outside-the-labour-force flag reuses the retiree flag (a._ret): the engine reads a._ret in 47 places (39 at S68 part 2; S73 added 5, all its own handling of adults outside the labour force: lfOut, lfFlow, lfAcc, the margin\'s call; S75 added 1, hx.T\'s income base, which takes a._ssY as yrCashSurplus does: a retiree\'s benefit or the own income of an adult outside the labour force; S85 added 2, oh\'s adults in paid work at the start (ohNew: an adult outside the labour force at the start is not among them) and its wage step (skipped for an adult outside the labour force, who earns no wage that year)) (dev/PITFALLS.md, S61); a new read fails this count until it is checked for adults outside the labour force and the count is raised', function(){
    var S = builtSource(), k = S.indexOf('/* ==== HARNESS' + '-ONLY CODE ==== */'), n = (S.slice(0, k).match(/\._ret\b/g) || []).length;
    return {pass:n === 47, detail:'reads of a._ret in the engine: ' + n + ' (expected 47)'}; });
  t('S68 part 2: the on-together check (r2PairCheck) passes on the candidate main row and with the price rule counted in quarters, and the run-order test holds (Reference, seed 1)', function(){
    var R = r2PairCheck('ref', 1, {only:['q']}), f = R.rows.filter(function(x){ return !x.pass; });
    return {pass:f.length === 0 && R.runOrder.mainSame && R.runOrder.noneSame, detail:R.rows.length + ' rows, failed: ' + (f.map(function(x){ return x.id + (x.threw ? ' (' + x.threw + ')' : ''); }).join(', ') || 'none') + '; run order ' + JSON.stringify(R.runOrder)}; });
  return out;
}
/* S52 (Nov 2, 2026): the outside supply shock (index.html sxOpts, sxEnergy, sxYear, sxPtf, the preset key p.sx). */
function sxUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); TB = null; LABOR = null; PRICE = null; SXS = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY);
  function run(sx){ var P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500}); if (sx) P.sx = sx;
    var c = relMainCfgs(tbPresets(P)).map(function(x){ Object.assign(x, {sc:SPEND_SOURCED, sn:{abawd:true, slope:true}}); if (sx) x.p = Object.assign({}, x.p, {sx:sx}); return x; });
    return tbStudy(c, 1, P, SO, 1); }
  t('S52: a shock of size 0 changes no figure of the release row or its no-programme run (every testbed output, seed 1, Reference, raw numbers)', function(){
    var A = run(null), B = run({E:0}), bad = [];
    [0, 1].forEach(function(i){ TB_KEYS.forEach(function(k){ if (A[i]._s[k][0] !== B[i]._s[k][0]) bad.push(i + ':' + k); }); });
    return {pass:bad.length === 0, detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : ''}; });
  t('S52: the energy path by hand (rise 0.328 from year 5, peak in year 6, 88% kept from year 8) and the factors (1 + e)^beta', function(){
    var X = sxOpts({}), v = [4, 5, 6, 7, 8, 15].map(function(y){ return sxEnergy(X, y); }), F = sxFac(X, 6);
    var ok = v[0] === 0 && Math.abs(v[1] - 0.164) < 1e-12 && Math.abs(v[2] - 0.328) < 1e-12 && Math.abs(v[3] - 0.328*0.94) < 1e-12 && Math.abs(v[4] - 0.328*0.88) < 1e-12 && v[5] === v[4]
      && Math.abs(F.f - Math.pow(1.328, 0.101)) < 1e-12 && Math.abs(F.h - (1 + CFG.PTFS_UTIL*(Math.pow(1.328, 0.488) - 1))) < 1e-12 && sxYear(X, 4) === null && [0, 1, 1, 1, 2].join() === [4, 5, 8, 8, 9].map(function(y){ return sxWin(X, y); }).join();
    return {pass:ok, detail:v.map(function(x){ return x.toFixed(4); }).join(', ')}; });
  t('S52: PTF\'s cut by hand: with no markup and no local sourcing a member pays the whole dollar rise of food and utilities (the cut is the cut on the prices before the shock); with every rise markup, none of it; pooling over 3 years spreads the rise and keeps its total', function(){
    var X = sxOpts({m:0}), F = sxYear(X, 6), sf = 0.0901*F.f, sh = 0.2761*F.h, b0 = 0.0901*(1 - 1/2.64) + 0.2761*CFG.PTFS_UTIL*(1 - 1/CFG.PTFS_EPS_UTIL);
    PRICE = {sxF:F}; var c0 = sxPtf(sf, sh, 2.64); F.k = 0; var c1 = sxPtf(sf, sh, 2.64), rise = 0.0901*(F.f - 1) + 0.2761*CFG.PTFS_UTIL*(F.u - 1); PRICE = null;
    var Y = sxOpts({keep:0, pool:3}), a = 0, q = 0; for (var y = 0; y < 30; y++){ var G = sxYear(Y, y); if (G){ a += G.f - 1; q += G.pf - 1; } }
    var ok = Math.abs(c0 - b0) < 1e-12 && Math.abs(c1 - b0 - rise) < 1e-12 && Math.abs(a - q) < 1e-12 && a > 0;
    return {pass:ok, detail:'cut ' + c0.toFixed(6) + ' vs ' + b0.toFixed(6) + '; all markup ' + c1.toFixed(6) + '; pooled total ' + q.toFixed(6) + ' vs ' + a.toFixed(6)}; });
  t('S52: before the shock nothing moves (seed 1: every own cost and market basket of the window before it equals the unshocked run\'s); in the no-programme run the whole shock reaches everyone (rise in own cost over rise in the market basket, during the shock, within 0.5%)', function(){
    var Z = run({E:0}), S = run({}), bad = SX_KEYS.filter(function(k){ return /^sx[CMP]B/.test(k) && Z[1]._s[k][0] !== S[1]._s[k][0]; });
    var r = (S[0].sxCDA - Z[0].sxCDA)/(S[0].sxMDA - Z[0].sxMDA);
    return {pass:bad.length === 0 && Math.abs(r - 1) < 0.005 && S[0].sxMDA > Z[0].sxMDA, detail:(bad.length ? 'moved: ' + bad.slice(0, 6).join(', ') + '; ' : '') + 'reach ' + r.toFixed(4)}; });
  t('S47: S52\'s added outputs (seed 1, the main shock): the five payers add up to the essentials at market prices in every group and window; with no programme no BU, PTF or PTH dollar is paid and the Source pays nothing; the release row\'s Source pays every year, its backed and unbacked parts add up to the year-0 totals of BU issued and the payout (srcIss, bkA)', function(){
    var S = run({}), d = 0, z = true; [0, 1].forEach(function(i){ SX_GRPS.forEach(function(g){ SX_WINS.forEach(function(w){ var R = S[i]; d = Math.max(d, Math.abs(R['sxEb' + w + g] + R['sxEf' + w + g] + R['sxEh' + w + g] + R['sxEm' + w + g] + R['sxEo' + w + g] - R['sxE' + w + g])); }); }); });
    var N = S[0], P = S[1]; SX_WINS.forEach(function(w){ if (N['sxEb' + w + 'A'] !== 0 || N['sxEf' + w + 'A'] !== 0 || N['sxEh' + w + 'A'] !== 0) z = false; });
    var qi = 0, qb = 0, qu = 0, n0 = 0; for (var t = 0; t < 20; t++){ if (N['sxQi_' + t] !== 0 || N['sxQu_' + t] !== 0) z = false; qi += P['sxQi_' + t]; qb += P['sxQb_' + t]; qu += P['sxQu_' + t]; if (P['sxQu_' + t] > 0) n0++; }
    var bk = qb + qu > 0 ? qb/(qb + qu)*100 : 0, e1 = Math.abs(qi/20 - P.srcIss)/Math.max(1, P.srcIss), e2 = Math.abs(bk - P.bkA);
    return {pass:d < 1e-6 && z && n0 >= 19 && e1 < 0.02 && e2 < 0.5 && isFinite(P.sxVdA) && P.sxVdA > 0, detail:'largest gap ' + d.toExponential(2) + '; BU issued ' + (qi/20).toFixed(1) + ' vs srcIss ' + P.srcIss.toFixed(1) + '; backed ' + bk.toFixed(2) + '% vs bkA ' + P.bkA.toFixed(2) + '%; sxVd ' + P.sxVdA.toFixed(3)}; });
  return out;
}
/* S53 (Nov 2, 2026): security outcomes beyond wealth and the S19 series (index.html SEC_DEFAULTS, secNew, secAcc, secYear, secRes; study option o.sec). */
function secUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); TB = null; LABOR = null; PRICE = null; SECS = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500});
  function run(on){ var c = relMainCfgs(tbPresets(P)).map(function(x){ return Object.assign(x, {sc:SPEND_SOURCED, sn:{abawd:true, slope:true}}); });
    return tbStudy(c, 1, P, on ? Object.assign({sec:true}, SO) : SO, 1); }
  var A = null, B = null; function both(){ if (!A){ A = run(false); B = run(true); } }
  t('S53: the security measures are reporting only: with o.sec on, no testbed output of the release row or its no-programme run moves (seed 1, Reference, raw numbers), and off adds no key', function(){
    both(); var bad = []; [0, 1].forEach(function(i){ TB_KEYS.forEach(function(k){ if (A[i]._s[k][0] !== B[i]._s[k][0]) bad.push(i + ':' + k); }); });
    return {pass:bad.length === 0 && A[1].secU25A === undefined && B[1].secU25A !== undefined && SEC_KEYS.concat(S19_KEYS).every(function(k){ return isFinite(B[1][k]); }), detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : ''}; });
  t('S53: the S19 series add up to the run\'s person-year figures (adult-weighted basket poverty = fgt0PY, FGT1 = fgt1PY) and are 0 past the run', function(){
    both(); var d = 0, z = true; [0, 1].forEach(function(i){ var R = B[i], f0 = 0, f1 = 0, n = 0; for (var y = 0; y < 20; y++){ var m = R['s19n_' + y]; n += m; f0 += R['s19f0_' + y]*m; f1 += R['s19f1_' + y]*m; }
      d = Math.max(d, Math.abs(f0/n - R.fgt0PY), Math.abs(f1/n - R.fgt1PY)); for (var u = 20; u < S19_N; u++) S19_M.forEach(function(k){ if (R['s19' + k + '_' + u] !== 0) z = false; }); });
    return {pass:d < 1e-9 && z, detail:'largest difference ' + d.toExponential(2)}; });
  t('S53: by construction: with no programme every essential is paid in money at market prices (Xe = 100) and no PTH tenancy ends; in both runs U50 <= U25 <= D25, M1 <= M3, M3 on all savings <= M3 on liquid savings, hours with conversion <= hours without', function(){
    both(); var N = B[0], ok = Math.abs(N.secXeA - 100) < 1e-6 && N.secPxA === 0, bad = [];
    [0, 1].forEach(function(i){ SEC_GRPS.forEach(function(g){ var R = B[i]; if (!(R['secU50' + g] <= R['secU25' + g] && R['secU25' + g] <= R['secD25' + g] && R['secM1' + g] <= R['secM3' + g] && R['secM3w' + g] <= R['secM3' + g] && R['secHrc' + g] <= R['secHr' + g] + 1e-12)) bad.push(i + g); }); });
    return {pass:ok && bad.length === 0, detail:'Xe ' + N.secXeA.toFixed(6) + ', Px ' + N.secPxA + (bad.length ? '; order fails: ' + bad.join(', ') : '')}; });
  t('S53: one adult by hand (two years): a 33% fall in resources with 20% of savings below the fall is an uncovered drop; 0.5 months of need covered; 47.7 hours a week at its wage; the exposure shares', function(){
    PRICE = {comp:{}}; CFG.BASKET_KEYS.forEach(function(k){ PRICE.comp[k] = 1; }); SECS = secNew(true, 2);
    var a = {_tbPart:true, yrWealthStartUSD:10000, wealth:6000, yrUbiUSD:0, yrSSUSD:0, yrTbCash:1200, yrConvUSD:0, wage:20, _ret:false};
    SECS.y = 0; secAcc(a, 40000, 50000, 30000, 1, 0); SECS.y = 1; secAcc(a, 20000, 50000, 30000, 1, 0);
    var r = secRes({}), wh = 20*12*CFG.WAGE_TO_USD/2080, h = 28800/(wh*52), eS = buEss().reduce(function(x, k){ return x + CFG.BASKET[k]; }, 0), oe = 30000 - 50000*(1 - eS);
    var ok = r.secD25A === 100 && r.secU25A === 100 && r.secU50A === 0 && r.secM1A === 100 && Math.abs(r.secMdA - 0.5) < 1e-12 && Math.abs(r.secHrA - h) < 1e-9 && r.secH40A === 100
      && Math.abs(r.secXbA - oe/50000*100) < 1e-9 && Math.abs(r.secXeA - oe/(50000*eS)*100) < 1e-9 && r.secD25X === 0 && r.secD25P === 100;
    return {pass:ok, detail:'hours ' + r.secHrA.toFixed(3) + ' (by hand ' + h.toFixed(3) + '), Xb ' + r.secXbA.toFixed(3) + ', months ' + r.secMdA}; });
  t('S47: the two descriptive measures: the three causes add up to every 25% fall in money income, the uncovered money falls are among them, and the uncovered falls below own cost are among the uncovered falls (release row and its no-programme run, every group); by hand: a wage that halves is a fall caused by wages', function(){
    both(); var bad = []; [0, 1].forEach(function(i){ SEC_GRPS.forEach(function(g){ var R = B[i]; if (!(Math.abs(R['secF25w' + g] + R['secF25c' + g] + R['secF25o' + g] - R['secF25' + g]) < 1e-9 && R['secU25m' + g] <= R['secF25' + g] + 1e-12 && R['secU25b' + g] <= R['secU25' + g] + 1e-12)) bad.push(i + g); }); });
    PRICE = {comp:{}}; CFG.BASKET_KEYS.forEach(function(k){ PRICE.comp[k] = 1; }); SECS = secNew(true, 2);
    var a = {_tbPart:false, yrWealthStartUSD:0, wealth:0, yrUbiUSD:0, yrSSUSD:0, yrTbCash:2000, yrConvUSD:0, wage:20, _ret:false};
    a._seE = 40000; a._seC = 0; SECS.y = 0; secAcc(a, 42000, 50000, 30000, 1, 0); a._seE = 20000; SECS.y = 1; secAcc(a, 22000, 50000, 30000, 1, 0.1);
    var r = secRes({}), ok = r.secF25A === 100 && r.secF25wA === 100 && r.secF25oA === 0 && r.secU25bA === 100 && r.secF25X === 100 && r.secF25P === 0;
    return {pass:bad.length === 0 && ok && B[1].secF25A > 0, detail:(bad.length ? 'fails: ' + bad.join(', ') + '; ' : '') + 'release F25 ' + B[1].secF25A.toFixed(3) + ' (wages ' + B[1].secF25wA.toFixed(3) + ', conversion ' + B[1].secF25cA.toFixed(3) + ', other ' + B[1].secF25oA.toFixed(3) + '), U25b ' + B[1].secU25bA.toFixed(3) + ' of U25 ' + B[1].secU25A.toFixed(3)}; });
  return out;
}
/* S57 (Nov 9, 2026): distribution measures (index.html DM_GRID, dmQuantiles, dmTail, dmMeasure, dmFifths, dmYear, dmRes; study option o.dm). */
function dmUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), hs = HHS;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); TB = null; LABOR = null; PRICE = null; DMS = null; HHS = hs; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:200});
  function run(on, years){ var Q = Object.assign({}, P, {years:years || 20}), c = relMainCfgs(tbPresets(Q)).map(function(x){ return Object.assign(x, {sc:SPEND_SOURCED, sn:{abawd:true, slope:true}}); });
    return tbStudy(c, 1, Q, on ? Object.assign({dm:true}, SO) : SO, 1); }
  var A = null, B = null; function both(){ if (!A){ A = run(false); B = run(true); } }
  var rg = mulberry32(57), rnd = function(n){ var v = []; for (var i = 0; i < n; i++) v.push(Math.exp(2*rg())*(rg() < 0.1 ? -1 : 1)); return v; };
  function fake(w, d, wage, conv, ubi){ return {wealth:w, _tbDisp:d, yrWageUSD:wage || 0, yrConvUSD:conv || 0, yrUbiUSD:ubi || 0, yrBasketUSD:CFG.LIVING_WAGE_ANNUAL, _hhF:1}; }
  t('S57: the distribution measures are reporting only: with o.dm on, no testbed output of the release row or its no-programme run moves (seed 1, Reference, raw numbers), off adds no key, and every dm key is finite', function(){
    both(); var bad = []; [0, 1].forEach(function(i){ TB_KEYS.forEach(function(k){ if (A[i]._s[k][0] !== B[i]._s[k][0]) bad.push(i + ':' + k); }); });
    return {pass:bad.length === 0 && A[1].dmWt1E === undefined && B[1].dmWt1E !== undefined && B[0].dmWt1E !== undefined && DM_KEYS.every(function(k){ return isFinite(B[1][k]) && isFinite(B[0][k]); }), detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : ''}; });
  t('S57: at weight 1 the weighted percentiles equal the plain ones (quantileOf), and doubling an adult\'s weight equals listing the adult twice', function(){
    var v = rnd(137), w = v.map(function(){ return 1; }), qs = DM_GRID.map(function(q){ return q/100; }), a = dmQuantiles(v, w, qs), d = 0;
    qs.forEach(function(q, j){ d = Math.max(d, Math.abs(a[j] - quantileOf(v, q))); });
    var w2 = w.slice(); w2[5] = 2; var v2 = v.concat([v[5]]), a2 = dmQuantiles(v, w2, qs), a3 = dmQuantiles(v2, v2.map(function(){ return 1; }), qs), d2 = 0;
    var T1 = dmTail(v, w2, 0.1, true), T2 = dmTail(v2, v2.map(function(){ return 1; }), 0.1, true);
    return {pass:d < 1e-9 && Math.abs(T1 - T2) < 1e-9, detail:'unit-weight gap ' + d.toExponential(2) + '; duplicated-adult top-10% sum gap ' + Math.abs(T1 - T2).toExponential(2) + '; (percentile gap with a doubled weight ' + (function(){ var m = 0; a2.forEach(function(x, j){ m = Math.max(m, Math.abs(x - a3[j])); }); return m.toExponential(2); })() + ', not required to be zero: the interpolation points differ)'}; });
  t('S57: shares and ratios: an equal population gives top 1% 1, top 10% 10, bottom 50% 50 and Palma 0.25; top 10% >= top 1%; the bottom 50% and the top 50% add to 100', function(){
    var e = [], o = {}; for (var i = 0; i < 200; i++) e.push(5); dmMeasure(e, e.map(function(){ return 1; }), o, 'W', 'S');
    var v = rnd(300).map(Math.abs), w = v.map(function(){ return 1; }), r = {}; dmMeasure(v, w, r, 'Y', 'S');
    var tot = dmTot(v, w), top50 = dmTail(v, w, 0.5, true)/tot*100;
    var okE = Math.abs(o.dmWt10S - 10) < 1e-9 && Math.abs(o.dmWt1S - 1) < 1e-9 && Math.abs(o.dmWb50S - 50) < 1e-9 && Math.abs(o.dmWrS - 0.25) < 1e-9 && o.dmWrOkS === 1;
    return {pass:okE && r.dmYt10S >= r.dmYt1S && Math.abs(r.dmYb50S + top50 - 100) < 1e-9, detail:'equal: ' + [o.dmWt1S, o.dmWt10S, o.dmWb50S, o.dmWrS].join(', ') + '; random top 1/10 ' + r.dmYt1S.toFixed(2) + '/' + r.dmYt10S.toFixed(2)}; });
  t('S57: the wealth ratio is reported only where the bottom 40% hold positive wealth (flag 0 and ratio 0 otherwise)', function(){
    var v = []; for (var i = 0; i < 100; i++) v.push(i < 60 ? -10 : 100); var o = {}; dmMeasure(v, v.map(function(){ return 1; }), o, 'W', 'S');
    return {pass:o.dmWrOkS === 0 && o.dmWrS === 0, detail:'flag ' + o.dmWrOkS + ', ratio ' + o.dmWrS}; });
  t('S57: mobility: the same wealth gives the identity matrix, each row sums to 100, and a reversed order gives the anti-diagonal; adults not present at Year 0 are not followed', function(){
    HHS = null; var S = dmNew(true), ag = []; for (var i = 0; i < 100; i++) ag.push(fake(i*10, 100, 50));
    dmYear(S, ag, {}, {}, 0, 2); dmYear(S, ag, {}, {}, 1, 2); var r = dmRes({}, S), id = true, sums = true;
    var S3 = dmNew(true), ag3 = ag.slice(); dmYear(S3, ag3, {}, {}, 0, 2); ag3.push(fake(5, 100, 50)); dmYear(S3, ag3, {}, {}, 1, 2); var followed = dmRes({}, S3).dmMobN;
    for (var a = 0; a < 5; a++){ var s = 0; for (var b = 0; b < 5; b++){ s += r['dmMob' + a + b]; if (Math.abs(r['dmMob' + a + b] - (a === b ? 100 : 0)) > 1e-9) id = false; } if (Math.abs(s - 100) > 1e-9) sums = false; }
    var S2 = dmNew(true), ag2 = []; for (var j = 0; j < 100; j++) ag2.push(fake(j*10, 100, 50)); dmYear(S2, ag2, {}, {}, 0, 2); ag2.forEach(function(x, j2){ x.wealth = (99 - j2)*10; }); dmYear(S2, ag2, {}, {}, 1, 2);
    var r2 = dmRes({}, S2), anti = true; for (var a2 = 0; a2 < 5; a2++) for (var b2 = 0; b2 < 5; b2++) if (Math.abs(r2['dmMob' + a2 + b2] - (b2 === 4 - a2 ? 100 : 0)) > 1e-9) anti = false;
    return {pass:id && sums && anti && r.dmMobN === 100 && followed === 100, detail:'identity ' + id + ', rows ' + sums + ', anti-diagonal ' + anti + ', followed ' + r.dmMobN + ', with one newcomer ' + followed}; });
  t('S57: labour\'s share: wages 60 and a transfer 40 give 60%; wages plus conversion proceeds 80 of 100 give 80% on the second reading; the run-average ratio is of real sums', function(){
    HHS = null; var S = dmNew(true), ag = [fake(10, 90, 60, 0, 40), fake(10, 90, 60, 0, 40)]; dmYear(S, ag, {}, {}, 0, 1); var r = dmRes({}, S);
    var S2 = dmNew(true), a2 = [fake(10, 90, 60, 20, 20)]; dmYear(S2, a2, {}, {}, 0, 1); var r2 = dmRes({}, S2);
    return {pass:Math.abs(r.dmLsS - 60) < 1e-9 && Math.abs(r.dmLsPY - 60) < 1e-9 && Math.abs(r2.dmLsS - 60) < 1e-9 && Math.abs(r2.dmLcS - 80) < 1e-9, detail:'Ls ' + r.dmLsS + ', ' + r2.dmLsS + ', Lc ' + r2.dmLcS}; });
  t('S57: debt keys on hand-made families: shares, median debt and debt against income', function(){
    var a = [fake(-100, 50, 50), fake(30, 50, 50), fake(-300, 100, 100), fake(500, 100, 100), fake(-200, 60, 60)]; HHS = {list:[{a:[a[0], a[1]]}, {a:[a[2]]}, {a:[a[3]]}, {a:[a[4]]}]};
    var S = dmNew(true); dmYear(S, a, {}, {}, 0, 1); var r = dmRes({}, S);
    /* families: (-100+30)=-70 debt 70 income 100; -300 debt 300 income 100; +500; -200 debt 200 income 60: 3 of 4 in debt, median debt 200, (70+300+200)/(100+100+60) */
    return {pass:Math.abs(r.dmFdS - 75) < 1e-9 && Math.abs(r.dmDmS - 200) < 1e-9 && Math.abs(r.dmDiS - 570/260) < 1e-9, detail:r.dmFdS + ', ' + r.dmDmS + ', ' + r.dmDiS}; });
  t('S57: in a run, families in debt in the last year equal the engine\'s own hhDebt20, shares and ratios are in range, and the no-programme row has a Gini of wealth with debts kept (eGiniWN) beside the one with debts at zero (eGiniW)', function(){
    both(); var R = B[1], N = B[0], ok = true; [R, N].forEach(function(x){ if (!(x.dmWt10E >= x.dmWt1E && x.dmWt1E > 0 && x.dmLsE >= 0 && x.dmLsE <= x.dmLcE && x.dmLcE <= 100)) ok = false; });
    var d = Math.max(Math.abs(R.dmFdE - R.hhDebt20), Math.abs(N.dmFdE - N.hhDebt20)), rows = true; for (var i = 0; i < 5; i++){ var s = 0; for (var j = 0; j < 5; j++) s += R['dmMob' + i + j]; if (Math.abs(s - 100) > 1e-6) rows = false; }
    return {pass:ok && d < 1e-9 && rows && isFinite(N.eGiniWN) && isFinite(N.eGiniW), detail:'debt share gap ' + d.toExponential(2) + '; top 10% wealth share, no programme, last year ' + N.dmWt10E.toFixed(1) + '%'}; });
  return out;
}
function lvUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); TB = null; LABOR = null; PRICE = null; LVS = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500});
  function row(f){ var c = relMainCfgs(tbPresets(P)).map(function(x){ return Object.assign(x, {sc:SPEND_SOURCED, sn:{abawd:true, slope:true}}); })[1]; c.o = Object.assign({}, c.o || {}); if (f) f(c); return c; }
  function lv(o, f){ return row(function(c){ c.o.lv = Object.assign({tref:0.12}, o); if (f) f(c); }); }
  var R = null; function all(){ if (R) return R;
    R = tbStudy([row(), lv({}), lv({jn:'conv'}), lv({jn:'conv'}, function(c){ c.p = Object.assign({}, c.p, {tax:0}); }), lv({jn:'conv'}, function(c){ c.p = Object.assign({}, c.p, {tax:0.40}); }),
      lv({br:1}), lv({bt:0.75}), lv({keep:0.5}), lv({cap:0.04}), lv({ph:10}), lv({sv:true, svc:10000}, function(c){ c.sv = true; }), lv({rc:true}), lv({oc:0.25})], 1, P, SO, 1); return R; }
  t('S54: the policy levers are behind a switch: o.lv = {} (every lever at the design\'s value) moves no testbed output of the release row (seed 1, Reference, raw numbers); off adds no key', function(){
    var A = all(), bad = TB_KEYS.filter(function(k){ return A[0]._s[k][0] !== A[1]._s[k][0]; });
    return {pass:bad.length === 0 && A[0].lvU === undefined && LV_KEYS.every(function(k){ return isFinite(A[1][k]); }), detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : 'new money ' + A[1].lvU.toFixed(2) + '% of earned income'}; });
  t('S54: joining that sees what joining pays: year 1 as today (no project pool yet); mean participation falls as the tax rises (0% >= 12% >= 40%)', function(){
    var A = all(), j0 = A[3].lvJm, j12 = A[2].lvJm, j40 = A[4].lvJm;
    return {pass:A[2].lvJ1 === A[1].lvJ1 && j0 >= j12 && j12 >= j40 && j0 > j40, detail:'participation ' + j0.toFixed(2) + ' / ' + j12.toFixed(2) + ' / ' + j40.toFixed(2)}; });
  t('S54: the money levers act in the expected direction: a 1x business rate, a 75% business tax, a 40% tax, keeping half the project sales and a 4% cap each lower the new money; the cap and the phase-in ration (factor < 1); the capped protected account pays interest', function(){
    var A = all(), b = A[1].lvU, ok = A[5].lvU < b && A[6].lvU < b && A[4].lvU < A[2].lvU && A[7].lvU < b && A[7].lvKp > 0 && A[8].lvU < b && A[8].lvQ < 1 && A[9].lvQ < 1 && A[10].lvSv > 0 && A[11].lvU !== b && A[12].pov !== A[1].pov;
    return {pass:ok, detail:'new money: base ' + b.toFixed(1) + ', br1 ' + A[5].lvU.toFixed(1) + ', bt75 ' + A[6].lvU.toFixed(1) + ', keep50 ' + A[7].lvU.toFixed(1) + ', cap4 ' + A[8].lvU.toFixed(1) + ' (q ' + A[8].lvQ.toFixed(2) + '), sv ' + A[10].lvSv.toFixed(2)}; });
  t('S54: by hand: progression 8 points above 3x capped at 50% (rate 5: 28%; rate 9: 50%); a 30% business base rate; the phase-in factor (0.2 in year 0 of 5, 1 from year 4); a rate of 9 at half premium is 5', function(){
    LVS = lvNew({pr:0.08, pc:0.5, bt:0.3, ph:5}, {tax:0.12}); var p = {tax:0.12, cip:false, maxOct:6, maxMult:9, phi:false, ptf:false}, a = {octave:6, quality:9, inPTF:false};
    var t5 = pjTax(p, 5), t9 = pjTax(p, 9), bb = lvBizBase(p, 0.12), f0 = lvPhase(LVS, 0), f4 = lvPhase(LVS, 4); LVS.m = 0.5; var r = pjOwnRate(a, p, 1);
    lvEnd(); LVS = null; var r1 = pjOwnRate(a, p, 1);
    return {pass:Math.abs(t5 - 0.28) < 1e-12 && t9 === 0.5 && bb === 0.3 && Math.abs(f0 - 0.2) < 1e-12 && f4 === 1 && r === 5 && r1 === 9, detail:'taxes ' + t5 + ', ' + t9 + '; rate ' + r + ' (off ' + r1 + ')'}; });
  return out;
}
/* S55, part 1 (Nov 8, 2026; dev/DECISIONS.md S55): open PTF access (PTF_ACCESS, row option pa). Off is the engine as it was; under 'open' every adult in a
 * zone buys the zone's share s of the PTF sectors at PTF prices, the density tests read s, and the no-programme run is untouched. */
/* S61 (Nov 9, 2026; research-update prereg/2026-11-s61-baseline-scope.md): unit tests of the debt reading's new parts (lim moved with prices, liq, fl) and
 * of LF_SCOPE (adults outside the labour force), each mechanism alone. */
function lfUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), wf0 = CFG.WEALTH_FLOOR, dr0 = DEBT_READ, pl0 = DR_PL; CFG.WEALTH_FLOOR = -10000;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CFG.WEALTH_FLOOR = wf0; DEBT_READ = dr0; DR_PL = pl0; DR_ACC = null; LF_SCOPE = null; LFS = null; TB = null; LABOR = null; PRICE = null; REP_HOOK = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), Y = {sn:{abawd:true, slope:true}, lt:{s:'all', m:'all'}};
  function rows(P, x, prog){ var M = relMainCfgs(tbPresets(P)), c = frozenRow(Object.assign(M[prog ? 1 : 0], JSON.parse(JSON.stringify(Y)), JSON.parse(JSON.stringify(x || {})))); return prog ? c22Design(c) : c; }
  t('debt reading: lim 0 and liq 1 give S35\'s formula exactly; the limit moves with the price level; liq scales positive savings only', function(){
    var r = mulberry32(61), bad = 0, i;
    for (i = 0; i < 2000; i++){ var inc = r()*40000 - 2000, cost = r()*60000, cut = r()*cost*0.5, w0 = r()*40000 - 15000, ex = cost - cut - Math.max(0, inc), ok = Math.max(0, w0), old = ex > ok ? ex - ok : 0;
      DEBT_READ = {lim:0}; DR_PL = 1 + r()*3; if (drExtra(inc, cost, cut, w0) !== old) bad++;
      DEBT_READ = {lim:0, liq:1}; if (drExtra(inc, cost, cut, w0) !== old) bad++;
      DEBT_READ = {lim:2500}; var okL = Math.max(0, w0 + 2500*DR_PL); if (Math.abs(drExtra(inc, cost, cut, w0) - (ex > okL ? ex - okL : 0)) > 1e-9) bad++;
      DEBT_READ = {lim:0, liq:0.5}; var okQ = Math.max(0, w0 > 0 ? 0.5*w0 : w0); if (Math.abs(drExtra(inc, cost, cut, w0) - (ex > okQ ? ex - okQ : 0)) > 1e-9) bad++; }
    return {pass:bad === 0, detail:bad + ' mismatches in 8,000 checks'}; });
  t('floor rule: no cut at or above the cost; spending is the floor below it; continuous at the floor and the cost; between them more than income and less than the cost', function(){
    var bad = [], eps = CFG.CE_SPEND_ELAST, cost = 50000, f = 0.34, F = cost*f;
    if (drFloorCut(cost, cost, eps, f) !== 0 || drFloorCut(cost*2, cost, eps, f) !== 0) bad.push('cut at or above the cost');
    if (Math.abs(drFloorCut(F*0.5, cost, eps, f) - (cost - F)) > 1e-9 || Math.abs(drFloorCut(0, cost, eps, f) - (cost - F)) > 1e-9) bad.push('below the floor');
    if (Math.abs(drFloorCut(F + 1e-6, cost, eps, f) - (cost - F)) > 0.1) bad.push('jump at the floor');  /* continuous, but steep: (x)^0.557 near 0 */
    if (Math.abs(drFloorCut(cost - 1e-6, cost, eps, f)) > 1e-3) bad.push('jump at the cost');
    for (var inc = F + 500; inc < cost; inc += 500){ var sp = cost - drFloorCut(inc, cost, eps, f); if (!(sp > inc && sp < cost)) bad.push('spending ' + sp.toFixed(0) + ' at income ' + inc); }
    var H = {a:[{}, {}], kids:[1, 2], need0:80000}; if (Math.abs(drFloorShare(H) - CFG.HH_FPL['2a2k']/80000) > 1e-12 || drFloorShare(null) !== CFG.HH_FPL['1a0k']/CFG.LIVING_WAGE_ANNUAL) bad.push('floor share');
    return {pass:!bad.length, detail:bad.slice(0, 4).join('; ')}; });
  t('cap reading in a run: every graded decision leaves spending above income within savings x liq plus the limit at the year\'s prices; the tally counts the cuts', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:120, years:8}), d0 = drExtra, n = 0, bad = 0;
    drExtra = function(inc, cost, cut, w0){ var x = d0(inc, cost, cut, w0), ex = cost - cut - x - Math.max(0, inc), ok = Math.max(0, (DEBT_READ.liq !== undefined && w0 > 0 ? w0*DEBT_READ.liq : w0) + DEBT_READ.lim*DR_PL);
      n++; if (ex > ok + 1e-6 && ex > 1e-6) bad++; return x; };
    try { var R = tbStudy([rows(P, {dr:{lim:2500, liq:0.5}})], 2, P, SO)[0]; } finally { drExtra = d0; }
    return {pass:n > 0 && bad === 0 && R.drHit > 0 && R.drHit <= 100, detail:n + ' decisions, ' + bad + ' over the limit, drHit ' + (R.drHit || 0).toFixed(1) + '%'}; });
  t('LF_SCOPE: the drawn shares by reason match the CPS shares for the model\'s household types (40 seeds x 500 adults, within 1 point)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:500, years:1}), R = tbStudy([rows(P, {lf:{}})], 40, P, SO)[0], bad = [];
    var C = CFG.HH_COMP, w = {single:C.single !== undefined ? C.single : 1 - C.coupleKids - C.coupleNoKids - C.singleParent, singleParent:C.singleParent, coupleNoKids:C.coupleNoKids, coupleKids:C.coupleKids};
    ['dis', 'ret', 'care', 'sch'].forEach(function(k){ var e = 0; Object.keys(w).forEach(function(t){ e += w[t]*CFG.LF_SHARES[t][k]*100; });
      var m = R['lf' + k.charAt(0).toUpperCase() + k.slice(1)]; if (!(Math.abs(m - e) < 1)) bad.push(k + ' ' + m.toFixed(2) + ' against ' + e.toFixed(2)); });
    var mI = 0, m2 = 0, mS = 0; ['dis', 'ret', 'care', 'sch'].forEach(function(k){ var Q = CFG.LF_INCOME[k], v = 0, v2 = 0; for (var i = 0; i < 20000; i++){ var y = lfIncome(Q, (i + 0.5)/20000); v += y/20000; v2 += y*y/20000; } var e = 0; Object.keys(w).forEach(function(t){ e += w[t]*CFG.LF_SHARES[t][k]; }); mI += e*v; m2 += e*v2; mS += e; });
    var mR = mI/mS, se = Math.sqrt(m2/mS - mR*mR)/Math.sqrt(R.lfShare/100*500*40); if (!(Math.abs(R.lfInc0 - mR) < 4*se)) bad.push('mean own income ' + R.lfInc0.toFixed(0) + ' against the table\'s ' + mR.toFixed(0) + ' (4 SE = ' + (4*se).toFixed(0) + ')');  /* S61 Amendment 2: the table's mean is within 7% of the survey's for every reason (sources/lf_scope.json) */
    return {pass:!bad.length && R.lfShare > 14 && R.lfShare < 21, detail:'share ' + (R.lfShare || 0).toFixed(2) + '%, mean own income $' + (R.lfInc0 || 0).toFixed(0) + ' (table ' + mR.toFixed(0) + ', SE ' + se.toFixed(0) + '); ' + bad.join('; ')}; });
  t('LF_SCOPE: adults outside the labour force earn no wages in any year; their own income is the drawn year-0 income at the year\'s price level; the others are untouched', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:200, years:6}), n = 0, bad = [], seen = 0;
    REP_HOOK = function(agents, yr){ agents.forEach(function(a){ if (!a._lf){ if (a._ret) bad.push('a retiree without ageing'); return; } n++;
      if (a.yrWageUSD !== 0) bad.push('wage ' + a.yrWageUSD + ' in year ' + yr); if (Math.abs(a._ssY - a._ssB0*DR_PL) > 1e-6*Math.max(1, a._ssY)) bad.push('income not at the price level in year ' + yr); }); seen++; };
    try { tbStudy([rows(P, {lf:{}}), rows(P, {lf:{}}, true)], 1, P, SO); } finally { REP_HOOK = null; }
    return {pass:n > 0 && !bad.length && seen >= 12, detail:n + ' adult-years outside the labour force over ' + seen + ' run-years; ' + bad.slice(0, 3).join('; ')}; });
  t('LF_SCOPE and the debt reading: no draw on the main stream (the same count as off), and the same adults are out of the labour force in the programme and no-programme runs', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60, years:5}), mb0 = mulberry32, cnt = [0, 0], which = 0, ids = [[], []], k = 0;
    tbStudy([rows(P, {}), rows(P, {}, true)], 3, P, SO, 3); tbStudy([rows(P, {lf:{}, dr:{lim:2500, fl:'fpl'}}), rows(P, {lf:{}, dr:{lim:2500, fl:'fpl'}}, true)], 3, P, SO, 3);  /* uncounted first: the cached supply paths */
    mulberry32 = function(sd){ var g = mb0(sd); return sd === 3 ? function(){ cnt[which]++; return g(); } : g; };
    try { tbStudy([rows(P, {}), rows(P, {}, true)], 3, P, SO, 3); which = 1;
      REP_HOOK = function(agents, yr){ if (yr === 0){ ids[k].push(agents.map(function(a){ return a._lf || '-'; }).join(',')); k = 1 - k; } };
      tbStudy([rows(P, {lf:{}, dr:{lim:2500, fl:'fpl'}}), rows(P, {lf:{}, dr:{lim:2500, fl:'fpl'}}, true)], 3, P, SO, 3); }
    finally { mulberry32 = mb0; REP_HOOK = null; }
    return {pass:cnt[0] > 0 && cnt[0] === cnt[1] && ids[0][0] === ids[1][0] && ids[0][0].indexOf('-') >= 0 && /dis|ret|care|sch/.test(ids[0][0]), detail:'main-stream draws ' + cnt[0] + ' off, ' + cnt[1] + ' on'}; });
  t('LF_SCOPE conv none: adults outside the labour force get no project conversion in the programme run; conv keep lets them convert as a retiree does', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:200, years:6}), z = {none:0, keep:0};
    ['none', 'keep'].forEach(function(cv){ REP_HOOK = function(agents){ agents.forEach(function(a){ if (a._lf && a._pjBU > 0) z[cv]++; }); };
      try { tbStudy([rows(P, {lf:{conv:cv}}, true)], 1, P, SO); } finally { REP_HOOK = null; } });
    return {pass:z.none === 0, detail:'adult-years with project conversion: none ' + z.none + ', keep ' + z.keep}; });
  return out;
}
Object.assign(module.exports, { LF_KEYS, LF_DEFAULTS, lfInit, LF_FLOW_KEYS, lfPM: function(){ return lfPM.apply(null, arguments); }, lfCell: function(){ return lfCell.apply(null, arguments); }, lfState: function(){ return LFS; }, drExtra: function(){ return drExtra.apply(null, arguments); }, drFloorCut, lfUnitSuite });  /* S61 */

/* S59 (Nov 10, 2026; research-update prereg/2026-11-s59-asset-classes.md, unit tests a-e): RETURNS, wealth held by asset class. */
function rtUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), wf0 = CFG.WEALTH_FLOOR, A0 = ACCT; CFG.WEALTH_FLOOR = -10000;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CFG.WEALTH_FLOOR = wf0; ACCT = A0; RETURNS = null; RTR = null; TB = null; LABOR = null; PRICE = null; REP_HOOK = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), Y = {sn:{abawd:true, slope:true}, lt:{s:'all', m:'all'}};
  function rows(P, x, prog){ var M = relMainCfgs(tbPresets(P)), c = frozenRow(Object.assign(M[prog ? 1 : 0], JSON.parse(JSON.stringify(Y)), JSON.parse(JSON.stringify(x || {})))); return prog ? c22Design(c) : c; }
  function same(A, B, skip){ var bad = []; Object.keys(A).forEach(function(k){ if (k === '_s' || k === 'cfg' || k === 'label' || (skip && skip(k))) return; if (typeof A[k] === 'number' && !(A[k] === B[k] || (A[k] !== A[k] && B[k] !== B[k]))) bad.push(k); });
    Object.keys(A._s || {}).forEach(function(k){ if (skip && skip(k)) return; var x = A._s[k], y = (B._s || {})[k]; if (!y){ bad.push('_s.' + k); return; } for (var i = 0; i < x.length; i++) if (!(x[i] === y[i] || (x[i] !== x[i] && y[i] !== y[i]))){ bad.push('_s.' + k); break; } }); return bad; }
  var isRt = function(k){ return /^rt/.test(k); };
  t('the table: seven groups; shares between 0 and 1 and summing to at most 1; debts above assets only below zero; rising edges', function(){
    var bad = []; if (RT_GROUPS.length !== 7 || RT_EDGES.length !== 6) bad.push('sizes');
    RT_GROUPS.forEach(function(q, g){ var s = q[1] + q[2] + q[3] + q[4] + q[5]; if (q.length !== 7 || q.some(function(v){ return !(v >= 0); }) || s > 1 || q[6] > 1 || (g === 0) !== (q[0] > 1)) bad.push('group ' + g); });
    for (var i = 1; i < RT_EDGES.length; i++) if (!(RT_EDGES[i] > RT_EDGES[i - 1])) bad.push('edge ' + i);
    if (rtGroup(-1) !== 0 || rtGroup(0) !== 1 || rtGroup(37072) !== 1 || rtGroup(37073) !== 2 || rtGroup(1e9) !== 6) bad.push('rtGroup');  /* the edges as corrected Nov 12, 2026 (S59 part 2) */
    return {pass:!bad.length, detail:bad.join('; ')}; });
  t('the opening split: the parts add up to the adult\'s net worth in every group; a couple\'s members take the household\'s group; the same net worth gives the same split', function(){
    var R = rtOpts(true), bad = [], r = mulberry32(59), i;
    for (i = 0; i < 4000; i++){ var w = i % 9 === 0 ? -r()*9000 : Math.exp(r()*18) - 1, b = rtOpen(w, w, R, 1), tot = b.r.reduce(function(x, y){ return x + y; }, 0) + b.n - b.dv - b.df;
      if (Math.abs(tot - w) > 1e-9*Math.max(1, Math.abs(w)) || b.r.some(function(v){ return v < 0; }) || b.n < 0 || b.dv < 0 || b.df < 0 || b.g !== rtGroup(w) || Math.abs(b.e0 + b.v0 - w) > 1e-9*Math.max(1, Math.abs(w))) bad.push(w.toFixed(0)); }
    var h = rtOpen(300000, 600000, R, 1), k = rtOpen(300000, 300000, R, 1), h2 = rtOpen(300000, 600000, R, 1); if (h.g !== 3 || k.g !== 3 || rtOpen(100000, 190000, R, 1).g !== 2 || rtOpen(100000, 800000, R, 1).g !== 4) bad.push('household group');
    if (JSON.stringify(h) !== JSON.stringify(h2)) bad.push('not deterministic');
    var p3 = rtOpen(3000, 3000, R, 3); if (p3.g !== 1 || p3.p0 !== 3) bad.push('price level');
    return {pass:!bad.length, detail:bad.slice(0, 5).join('; ')}; });
  t('one year\'s step against hand arithmetic (prereg test d): saving repays floating debt first, then nominal assets; a shortfall draws nominal assets, then borrows; each class at its own rate; fixed debt unchanged', function(){
    var R = rtOpts(true), bad = [], pi = 0.10, q = RT_GROUPS[2], G = 100000/(1 - q[0]), n0 = G*(1 - q[1] - q[2] - q[3] - q[4] - q[5]), dv0 = G*q[0]*(1 - q[6]), df0 = G*q[0]*q[6];
    function near(x, y){ return Math.abs(x - y) <= 1e-9*Math.max(1, Math.abs(y)); }
    var b = rtOpen(100000, 100000, R, 1), w0 = 100000, I = rtStep(b, 10000, pi, R);
    var dvE = Math.max(0, dv0 - 10000)*1.10, nE = (n0 + Math.max(0, 10000 - dv0))*(1 + 0.46*pi), hE = G*q[1]*(1.10*1.0094), eE = G*q[3]*(1.10*1.0402), oE = G*q[5]*1.10;
    if (!near(b.dv, dvE) || !near(b.n, nE) || !near(b.r[0], hE) || !near(b.r[2], eE) || !near(b.r[4], oE) || !near(b.df, df0)) bad.push('saving year');
    var tot = b.r.reduce(function(x, y){ return x + y; }, 0) + b.n - b.dv - b.df; if (!near(tot, w0 + 10000 + I)) bad.push('revaluation returned ' + I + ' against ' + (tot - w0 - 10000));
    if (!near(b.en, n0*(1 + 0.46*pi)) || !near(b.ed, dv0*1.10) || !near(b.v[0], hE)) bad.push('untouched opening balances');
    var c = rtOpen(100000, 100000, R, 1); rtStep(c, -50000, pi, R); if (!near(c.n, 0) || !near(c.dv, (dv0 + 50000 - n0)*1.10) || !near(c.r[0], hE)) bad.push('shortfall year');
    var P = rtOpts({ns:'port'}), d = rtOpen(100000, 100000, P, 1), fl = 30000 - dv0; rtStep(d, 30000, 0, P); if (!near(d.dv, 0) || !near(d.r[0], (G*q[1] + fl*q[1])*1.0094) || !near(d.n, n0 + fl*d.al[5]) || !near(d.al.reduce(function(x, y){ return x + y; }, 0), 1)) bad.push('saving by the group\'s shares');
    var x1 = rtOpts({chi:1}), e = rtOpen(100000, 100000, x1, 1), Ie = rtStep(e, 0, pi, x1), e0 = rtOpen(100000, 100000, R, 1), I0 = rtStep(e0, 0, pi, R); if (!near(e.df, df0*1.10) || !near(I0 - Ie, df0*0.10)) bad.push('fixed debt repricing (chi)');
    var z = rtOpts({rho:0}); if (RT_CLASSES.some(function(k){ return z.rho[k] !== 0; }) || rtOpts({rho:{eq:0.05}}).rho.home !== 0.0094) bad.push('rho option');
    return {pass:!bad.length, detail:bad.join('; ')}; });
  t('every asset real, no return, no debt: an untouched balance keeps its real value under any inflation (prereg test b); every asset nominal with no pass-through keeps its dollars', function(){
    var R = rtOpts({all:'real', rho:0}), N = rtOpts({all:'nom', phi:0, psi:0}), r = mulberry32(5901), bad = 0, i, y;
    for (i = 0; i < 200; i++){ var w = r()*1e6, b = rtOpen(w, w, R, 1), c = rtOpen(w, w, N, 1), P = 1;
      for (y = 0; y < 20; y++){ var pi = r()*0.8 - 0.05; P *= 1 + pi; if (rtStep(c, 0, pi, N) !== 0) bad++; rtStep(b, 0, pi, R); }
      if (Math.abs(b.r[4]/P - w) > 1e-9*w || c.n !== w || b.df !== 0 || b.dv !== 0) bad++; }
    return {pass:bad === 0, detail:bad + ' mismatches'}; });
  t('in a run, every asset nominal with no pass-through is today\'s path exactly, with and without the programme (prereg test a); rt adds its keys and no others', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:8}), x = {rt:{all:'nom', phi:0, psi:0}};
    tbStudy([rows(P, {}, false), rows(P, {}, true)], 3, P, SO);  /* warm-up, same seeds: a no-programme row's pd* keys read the previous run's PTF state (a known reporting quirk), so both studies must follow the same run */
    var A = tbStudy([rows(P, {}, false), rows(P, {}, true)], 3, P, SO), B = tbStudy([rows(P, x, false), rows(P, x, true)], 3, P, SO), bad = same(A[0], B[0], isRt).concat(same(A[1], B[1], isRt));
    var extra = Object.keys(B[1]).filter(function(k){ return A[1][k] === undefined && RT_KEYS.indexOf(k) < 0; });
    return {pass:!bad.length && !extra.length && A[1].rtE === undefined && RT_KEYS.every(function(k){ return isFinite(B[0][k]) && isFinite(B[1][k]); }), detail:(bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : '') + (extra.length ? ' extra keys: ' + extra.slice(0, 5).join(', ') : '')}; });
  t('in a run with the main reading: the three parts sum to real wealth, overall and by fifth; the opening parts sum to starting wealth; both runs of a pair hold the same opening split (prereg tests c, e); the accounting identities hold', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:8}), x = {rt:true}, bad = [], open = [], endW = [], w0 = [];
    var cur = null;  /* the hook also sees short helper runs: keep a start only when its run reaches the last year */
    REP_HOOK = function(agents, yr, T, lf){ if (yr === 0) cur = [agents.map(function(a){ return [a._rt.g, a._rt.e0, a._rt.v0, a._rt.df].join(','); }).join('|'), agents.reduce(function(s, a){ return s + a._rt.w0; }, 0)/agents.length];
      if (yr === T - 1 && T > 1){ open.push(cur[0]); w0.push(cur[1]); }
      if (yr === T - 1 && T > 1) endW.push(agents.reduce(function(s, a){ return s + a.wealth; }, 0)/agents.length/lf); };
    ACCT = acctNew(); var B = tbStudy([rows(P, x, false), rows(P, x, true)], 2, P, SO), AC = ACCT, nf = Object.keys(AC.nFail).length; ACCT = null; REP_HOOK = null;
    if (open.length !== 4 || open[0] !== open[1] || open[2] !== open[3] || open[0] === open[2]) bad.push('opening split differs within a pair (or not across seeds)');
    [0, 1].forEach(function(i){ for (var sd = 0; sd < 2; sd++){ var g = function(k){ return B[i]._s[k][sd]; }, W = endW[sd*2 + i], tot = g('rtE') + g('rtV') + g('rtS'), q5 = 0, o5 = 0;
        for (var q = 1; q <= 5; q++){ q5 += (g('rtE' + q) + g('rtV' + q) + g('rtS' + q))/5; o5 += (g('rtE0' + q) + g('rtV0' + q))/5; }
        if (Math.abs(tot - W) > 1e-6*Math.max(1, Math.abs(W))) bad.push('parts ' + tot.toFixed(2) + ' against real wealth ' + W.toFixed(2));
        if (Math.abs(q5 - W) > 1e-6*Math.max(1, Math.abs(W))) bad.push('fifths ' + q5.toFixed(2) + ' against ' + W.toFixed(2));
        if (Math.abs(g('rtE0') + g('rtV0') - w0[sd*2 + i]) > 1e-6*Math.abs(w0[sd*2 + i]) || Math.abs(o5 - w0[sd*2 + i]) > 1e-6*Math.abs(w0[sd*2 + i])) bad.push('opening parts against starting wealth');
        if (Math.abs(g('rtRE') + g('rtNE') - g('rtDvE') - g('rtDfE') - W) > 1e-6*Math.max(1, Math.abs(W))) bad.push('classes against real wealth');
        if (!(g('rtBt1S') > 0 && g('rtBt1S') <= 100 && g('rtBt1E') > 0 && g('rtBt1E') <= 100)) bad.push('business share'); } });
    if (B[0]._s.rtE0[0] !== B[1]._s.rtE0[0] || B[0]._s.rtV03[1] !== B[1]._s.rtV03[1]) bad.push('opening keys differ within a pair');
    if (nf) bad.push('accounting identities failed: ' + JSON.stringify(AC.nFail) + ' ' + JSON.stringify(AC.fails.slice(0, 2)));
    return {pass:!bad.length, detail:bad.slice(0, 5).join('; ')}; });
  t('rt and sv together are refused (both would revalue wealth)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:2}), th = false; try { tbStudy([rows(P, {rt:true, sv:true}, false)], 1, P, SO); } catch (e){ th = /revalue wealth twice/.test(e.message); }
    return {pass:th, detail:''}; });
  return out;
}
Object.assign(module.exports, { RT_KEYS, RT_DEFAULTS, RT_GROUPS, RT_EDGES, RT_CLASSES, rtOpts, rtOpen, rtStep, rtGroup, rtUnitSuite });  /* S59 */

/* S59, part 2 (Nov 12, 2026; research-update prereg/2026-11-s59-tail-returns.md, unit tests a-h): WEALTH_TAIL, the weighted top tail, and the options of rt
 * (business owners, the income wealth pays), and the owners rule by equity held. */
function wtUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), wf0 = CFG.WEALTH_FLOOR, A0 = ACCT; CFG.WEALTH_FLOOR = -10000;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CFG.WEALTH_FLOOR = wf0; ACCT = A0; RETURNS = null; RTR = null; RTO = null; WEALTH_TAIL = null; WTS = null; TB = null; LABOR = null; PRICE = null; REP_HOOK = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY, {dm:true, wtm:true}), Y = {sn:{abawd:true, slope:true}, lt:{s:'all', m:'all'}};
  function rows(P, x, prog){ var M = relMainCfgs(tbPresets(P)), c = frozenRow(Object.assign(M[prog ? 1 : 0], JSON.parse(JSON.stringify(Y)), JSON.parse(JSON.stringify(x || {})))); return prog ? c22Design(c) : c; }
  function same(A, B, skip){ var bad = []; Object.keys(A).forEach(function(k){ if (k === '_s' || k === 'cfg' || k === 'label' || (skip && skip(k))) return; if (typeof A[k] === 'number' && !(A[k] === B[k] || (A[k] !== A[k] && B[k] !== B[k]))) bad.push(k); });
    Object.keys(A._s || {}).forEach(function(k){ if (skip && skip(k)) return; var x = A._s[k], y = (B._s || {})[k]; if (!y){ bad.push('_s.' + k); return; } for (var i = 0; i < x.length; i++) if (!(x[i] === y[i] || (x[i] !== x[i] && y[i] !== y[i]))){ bad.push('_s.' + k); break; } }); return bad; }
  var TYPES = ['coupleKids', 'coupleNoKids', 'singleParent', 'single'], MAIN = {bo:true, ci:true, ng:'base'};
  function fake(t, n){ var L = [], p = []; for (var i = 0; i < n; i++){ L.push({a:t.indexOf('couple') === 0 ? [{}, {}] : [{}]}); p.push((i + 0.5)/n); } return {L:L, p:p, Q:t === 'single' ? CFG.SCF_NETWORTH_PCTL : CFG.HH_SCF_PCTL[t]}; }
  t('the tables: three cutoffs with rising dollars; shares above the cutoff between 0 and 1 and smaller at a higher cutoff; owners\' shares rise with wealth at the top; owners\' and others\' holdings sum to at most 1 and the others hold no business', function(){
    var bad = [], C = WT_CUTS; if (!(C.p90.u < C.main.u && C.main.u < C.p99.u)) bad.push('cutoffs');
    TYPES.forEach(function(t){ if (!(C.p99.pi[t] < C.main.pi[t] && C.main.pi[t] < C.p90.pi[t] && C.p99.pi[t] > 0 && C.p90.pi[t] < 1)) bad.push('pi ' + t); });
    if (RT_OWN.length !== 7 || !(RT_OWN[4] < RT_OWN[5] && RT_OWN[5] < RT_OWN[6] && RT_OWN[6] < 1 && RT_OWN[0] > 0)) bad.push('owners');
    [RT_GROUPS_O, RT_GROUPS_N].forEach(function(G, k){ G.forEach(function(q, g){ var s = q[1] + q[2] + q[3] + q[4] + q[5]; if (q.length !== 7 || s > 1 + 1e-9 || (k === 1 && q[4] !== 0) || (k === 0 && !(q[4] > 0)) || ((q[0] > 1) !== (g === 0))) bad.push('holdings ' + k + '.' + g); }); });
    if (RT_YLD.length !== 7 || RT_SOLE.length !== 7 || RT_EDGES[5] !== 12803724) bad.push('rates or edges');
    return {pass:!bad.length, detail:bad.join('; ')}; });
  t('weights (prereg test b): in every household type they sum to the type\'s adults, the tail adults\' weight is the SCF share above the cutoff, tail net worths lie above the cutoff and rise with the layer, the others lie at or below it; an adult\'s place in the population runs from 0 to 1 in the order of wealth', function(){
    var bad = [], det = []; WEALTH_TAIL = wtOpts(true);
    TYPES.forEach(function(t){ var f = fake(t, 60), r = mulberry32(7), u = [r(), r(), r()], W = 0, tw = 0, ad = 0, C = WT_CUTS.main, last = C.u; wtAssign(f.L, t, f.Q, f.p, u);
      f.L.forEach(function(H){ H.a.forEach(function(a){ W += a._w; ad++; if (a._wtJ > 0) tw += a._w; }); if (H._wtJ > 0){ var w = H.a[0].wealth*H.a.length; if (!(w >= last)) bad.push(t + ' layer ' + H._wtJ + ' not above the one below'); last = w; } else if (H.a[0].wealth*H.a.length > C.u*(1 + 1e-12)) bad.push(t + ' a household outside the tail above the cutoff'); });
      if (Math.abs(W - ad) > 1e-9*ad) bad.push(t + ' weights ' + W + ' against ' + ad + ' adults'); if (Math.abs(tw/W - C.pi[t]) > 1e-12) bad.push(t + ' tail weight ' + tw/W);
      wtRank(f.L); var A = []; f.L.forEach(function(H){ H.a.forEach(function(a){ A.push(a); }); }); A.sort(function(x, y){ return x.wealth - y.wealth; });
      for (var i = 1; i < A.length; i++) if (A[i]._wtP < A[i - 1]._wtP && A[i].wealth > A[i - 1].wealth) bad.push(t + ' place out of order'); if (!(A[0]._wtP > 0 && A[A.length - 1]._wtP < 1)) bad.push(t + ' place out of range');
      det.push(t + ' ' + (tw/W*100).toFixed(3) + '%'); });
    return {pass:!bad.length, detail:bad.length ? bad.slice(0, 4).join('; ') : 'tail weight ' + det.join(', ')}; });
  t('the tail\'s net worth (prereg test c): over 20,000 draws the weighted mean net worth of a type\'s tail matches the fitted Pareto\'s mean up to the one-family cap within four standard errors, for 1, 3 and 6 layers; the generalised Pareto set to its Pareto case gives the same net worths', function(){
    var bad = [], det = [], C = WT_CUTS.main, t = 'coupleKids', pi = C.pi[t], B = 1/(C.N[t]*pi), a = C.a, exact = C.u*a/(a - 1)*(1 - Math.pow(B, 1 - 1/a))/(1 - B);
    [1, 3, 6].forEach(function(m){ WEALTH_TAIL = wtOpts({m:m}); var r = mulberry32(11), s = 0, s2 = 0, N = 20000;
      for (var k = 0; k < N; k++){ var f = fake(t, 40), u = []; for (var j = 0; j < m; j++) u.push(r()); wtAssign(f.L, t, f.Q, f.p, u); var x = 0, w = 0; f.L.forEach(function(H){ if (H._wtJ > 0){ x += H.a[0]._w*H.a[0].wealth*2; w += H.a[0]._w; } }); x /= w; s += x; s2 += x*x; }
      var mean = s/N, se = Math.sqrt((s2/N - mean*mean)/N); det.push(m + ': ' + (mean/exact).toFixed(4) + ' of the fitted mean (se ' + (se/exact).toFixed(4) + ')'); if (Math.abs(mean - exact) > 4*se) bad.push('m ' + m); });
    WEALTH_TAIL = wtOpts(true); var g = wtOpts({form:'gpd', xi:1/a, sg:1/a}), worst = 0; [1, 0.5, 0.1, 1e-3, 1e-6].forEach(function(s){ worst = Math.max(worst, Math.abs(wtTailQ(s, C, g)/wtTailQ(s, C, WEALTH_TAIL) - 1)); }); if (worst > 1e-9) bad.push('forms differ by ' + worst);
    return {pass:!bad.length, detail:det.join('; ') + (bad.length ? ' FAILED ' + bad.join(', ') : '')}; });
  t('in a run (prereg tests a, f): the tail with every weight 1 and no change of wealth is the run without it on every shared key, with and without the programme; and without the tail the weighted measures are the plain ones (wealth poverty, both Ginis after the engine\'s n/(n - 1), the top 1% share)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:8}), isWt = function(k){ return /^wt/.test(k); };
    tbStudy([rows(P, {rt:true}, false), rows(P, {rt:true}, true)], 3, P, SO);
    var A = tbStudy([rows(P, {rt:true}, false), rows(P, {rt:true}, true)], 3, P, SO), B = tbStudy([rows(P, {rt:true, wt:{flat:true}}, false), rows(P, {rt:true, wt:{flat:true}}, true)], 3, P, SO), bad = same(A[0], B[0]).concat(same(A[1], B[1])), n = P.nAgents;
    [0, 1].forEach(function(i){ for (var sd = 0; sd < 3; sd++){ var g = function(k){ return A[i]._s[k][sd]; };
      if (Math.abs(g('wtPovE') - g('pov')) > 1e-9) bad.push('wealth poverty ' + g('wtPovE') + ' against ' + g('pov'));
      if (Math.abs(g('wtGnE')*n/(n - 1) - g('eGiniWN')) > 1e-9 || Math.abs(g('wtGzE')*n/(n - 1) - g('eGiniW')) > 1e-9) bad.push('Gini ' + g('wtGnE')*n/(n - 1) + ' against ' + g('eGiniWN'));
      if (Math.abs(g('wtT1E') - g('dmWt1E')) > 1e-9 || Math.abs(g('wtB50S') - g('dmWb50S')) > 1e-9 || g('wtW') !== n || g('wtN') !== 0) bad.push('shares or weights'); } });
    return {pass:!bad.length, detail:bad.slice(0, 6).join('; ')}; });
  t('pairing and the draws (prereg tests d, e): with the tail, business owners and capital income the main stream takes the same number of draws as without them, and both runs of a pair start with the same tail, weights, owners and holdings (and not the same across seeds)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:200, years:5}), x = {rt:MAIN, wt:true}, mb0 = mulberry32, cnt = [0, 0], which = 0, st = [], cur = null;
    tbStudy([rows(P, {}), rows(P, {}, true)], 3, P, SO, 3); tbStudy([rows(P, x), rows(P, x, true)], 3, P, SO, 3);  /* uncounted first: the cached supply paths */
    mulberry32 = function(sd){ var g = mb0(sd); return sd === 3 ? function(){ cnt[which]++; return g(); } : g; };
    try { tbStudy([rows(P, {}), rows(P, {}, true)], 3, P, SO, 3); which = 1; }
    finally { mulberry32 = mb0; }
    REP_HOOK = function(agents, yr, T){ if (yr === 0) cur = agents.map(function(a){ return [a._w, a._wtJ, a._wtP, a._rt.own ? 1 : 0, a._rt.w0, a._rt.g].join(','); }).join('|'); if (yr === T - 1 && T > 1) st.push(cur); };
    mulberry32 = function(sd){ var g = mb0(sd); return sd === 3 ? function(){ cnt[which]++; return g(); } : g; };
    try { tbStudy([rows(P, x), rows(P, x, true)], 3, P, SO, 3); } finally { mulberry32 = mb0; REP_HOOK = null; }
    var B = tbStudy([rows(P, x), rows(P, x, true)], 2, P, SO), ok = st.length === 2 && st[0] === st[1] && /,1,/.test(st[0]) && B[0]._s.wtN[0] === B[1]._s.wtN[0] && B[0]._s.wtN[0] > 0 && B[0]._s.rtOwnS[0] === B[1]._s.rtOwnS[0] && B[0]._s.rtE0[0] === B[1]._s.rtE0[0] && B[0]._s.rtV0[0] !== B[0]._s.rtV0[1];
    return {pass:cnt[0] > 0 && cnt[0] === cnt[1] && ok, detail:'main-stream draws ' + cnt[0] + ' off, ' + cnt[1] + ' on; tail adults ' + B[0]._s.wtN[0] + '; owners ' + B[0]._s.rtOwnS[0].toFixed(1) + '% of adults'}; });
  t('the income wealth pays (prereg test g): each adult\'s capital income is the SCF rates times the year\'s holdings by hand; it enters disposable income once (Year 0, against the same run without it); the three parts still sum to real wealth and the accounting identities hold', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:6}), bad = [], d0 = [], d1 = [], ck = [], endW = [], nk = 0, x0 = {rt:{bo:true}}, x1 = {rt:{bo:true, ci:true}};
    tbStudy([rows(P, x0, false)], 1, P, SO);
    REP_HOOK = function(agents, yr, T){ if (yr === 0 && T > 1 && !d0.length) d0 = agents.map(function(a){ return a._tbDisp; }); }; tbStudy([rows(P, x0, false)], 1, P, SO);
    REP_HOOK = function(agents, yr, T, lf){ if (T <= 1) return; if (yr === 0 && !d1.length){ d1 = agents.map(function(a){ return a._tbDisp; }); ck = agents.map(function(a){ return a.yrCapUSD; }); }
      agents.forEach(function(a){ var b = a._rt, y = RT_YLD[b.g], h = b.g < 0 ? 0 : y[0]*b.n + y[1]*b.r[2] + y[2]*(b.r[1] + b.r[3]); nk++; if (Math.abs(h - a.yrCapUSD) > 1e-9*Math.max(1, Math.abs(h))) bad.push('by hand ' + h + ' against ' + a.yrCapUSD); });
      if (yr === T - 1) endW.push(agents.reduce(function(s, a){ return s + a.wealth; }, 0)/agents.length/lf); };
    ACCT = acctNew(); var B = tbStudy([rows(P, x1, false), rows(P, x1, true)], 1, P, SO), AC = ACCT, nf = Object.keys(AC.nFail).length; ACCT = null; REP_HOOK = null;
    if (d0.length !== d1.length || !d0.length) bad.push('no Year 0'); else d0.forEach(function(v, i){ if (Math.abs(d1[i] - v - ck[i]) > 1e-6*Math.max(1, Math.abs(v))) bad.push('disposable income moved by ' + (d1[i] - v) + ', capital income ' + ck[i]); });
    [0, 1].forEach(function(i){ var g = function(k){ return B[i]._s[k][0]; }, W = endW[i], tot = g('rtE') + g('rtV') + g('rtS'); if (Math.abs(tot - W) > 1e-6*Math.max(1, Math.abs(W))) bad.push('parts ' + tot + ' against real wealth ' + W); if (!(g('rtYkE') > 0 && g('rtYkShE') > 0 && g('rtYkShE') < 100)) bad.push('capital income keys'); });
    if (nf) bad.push('accounting identities failed: ' + JSON.stringify(AC.nFail));
    return {pass:!bad.length && nk > 0, detail:bad.length ? bad.slice(0, 4).join('; ') : nk + ' adult-years checked; capital income ' + B[0]._s.rtYkShE[0].toFixed(1) + '% of money income without the programme'}; });
  t('the owners rule by equity held (prereg test h): under priv \'owners\' with own \'eq\' each year\'s owners\' dollars are paid out exactly, in proportion to shares plus private-business equity (an adult with none gets nothing); without own the split is by positive wealth as before', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:5}), bad = [], n = 0, paid = 0;
    function run(own){ var c = rows(P, {rt:{bo:true}}, true); c.sp = Object.assign({}, c.sp, own ? {priv:'owners', own:'eq'} : {priv:'owners'});
      REP_HOOK = function(agents, yr, T){ if (T <= 1 || !SPS || !SPS.y[yr] || !(SPS.y[yr].own > 0)) return; var s = 0, base = 0; n++;
        agents.forEach(function(a){ s += a._spOwn; var e = Math.max(0, a._rt.r[2] + a._rt.r[3]); if (own && e === 0 && a._spOwn !== 0) bad.push('paid without equity'); if (!own && a.yrWealthStartUSD <= 0 && a._spOwn !== 0) bad.push('paid without wealth'); });
        paid += s; if (Math.abs(s - SPS.y[yr].own) > 1e-6*SPS.y[yr].own) bad.push('paid ' + s + ' against the pool ' + SPS.y[yr].own); };
      tbStudy([c], 1, P, SO); REP_HOOK = null; }
    run(true); var n1 = n; run(false);
    return {pass:!bad.length && n1 > 0 && n > n1 && paid > 0, detail:bad.length ? bad.slice(0, 3).join('; ') : n + ' run-years with owners\' dollars'}; });
  t('the tail is refused without SCF household wealth, and the interest gradient acts only where an adult\'s place in the population is known', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:2}), th = false, c = rows(P, {wt:true}, false); c.hh = Object.assign({}, c.hh, {wealth:'model'});
    try { tbStudy([c], 1, P, SO); } catch (e){ th = /needs households with SCF wealth/.test(e.message); }
    var A = tbStudy([rows(P, {rt:{bo:true, ci:true}}, false)], 1, P, SO), B = tbStudy([rows(P, {rt:{bo:true, ci:true, ng:'base'}}, false)], 1, P, SO), bad = same(A[0], B[0]);
    return {pass:th && !bad.length, detail:(th ? '' : 'not refused; ') + bad.slice(0, 4).join(', ')}; });
  return out;
}
Object.assign(module.exports, { WT_KEYS, WT_DEFAULTS, WT_CUTS, RT2_KEYS, RT_OWN, RT_YLD, wtOpts, wtAssign, wtTailQ, wtUnitSuite });  /* S59 part 2 */

/* S71 (Nov 13, 2026; research-update prereg/2026-11-s71-creditor-side.md): unit tests of the creditor side (option cr of rt). */
function crUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), wf0 = CFG.WEALTH_FLOOR, A0 = ACCT; CFG.WEALTH_FLOOR = -10000;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CFG.WEALTH_FLOOR = wf0; ACCT = A0; RETURNS = null; RTR = null; CRS = null; CRY = null; CRP = null; WEALTH_TAIL = null; WTS = null; TB = null; LABOR = null; PRICE = null; REP_HOOK = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), Y = {sn:{abawd:true, slope:true}, lt:{s:'all', m:'all'}};
  function rows(P, x, prog){ var M = relMainCfgs(tbPresets(P)), c = frozenRow(Object.assign(M[prog ? 1 : 0], JSON.parse(JSON.stringify(Y)), JSON.parse(JSON.stringify(x || {})))); return prog ? c22Design(c) : c; }
  var near = function(a, b, tol){ return Math.abs(a - b) <= (tol || 1e-9)*Math.max(1, Math.abs(a), Math.abs(b)); };
  /* a built population: net worth and weight per adult, across every wealth group; the year's totals taken as crYear takes them */
  var POP = [[-20000, 1.3], [5000, 1.3], [30000, 1.3], [120000, 1.3], [400000, 1.3], [400000, 1.3], [1200000, 1.3], [5000000, 1.3], [20000000, 0.4], [90000000, 0.05]];
  function build(R, flows){ return POP.map(function(q, i){ var b = rtOpen(q[0], q[0], R, 1), k = {r:b.r.slice(), n:b.n, dv:b.dv, al:b.al}, f = flows ? flows[i] : 0; rtPlace(k, f, R); return {b:b, w:q[1], f:f, k:k}; }); }
  function totals(L, wOn){ var T = {D:0, NB:0, ND:0, EQ:0}; L.forEach(function(x){ var w = wOn ? x.w : 1, tt = crT(x.b); T.D += w*x.b.df; T.NB += w*tt*x.k.n; T.ND += w*(1 - tt)*x.k.n; T.EQ += w*x.k.r[2]; }); return T; }
  function year(R, pi, flows, wOn){  /* one year with and without cr on the same balances: the measured new charges, weighted */
    var L = build(R, flows), T = totals(L, wOn), y = crRates(T.D, T.NB, T.ND, T.EQ, pi, R), nom = 0, eq = 0, rel = 0, R0 = Object.assign({}, R, {cr:false});
    L.forEach(function(x){ var w = wOn ? x.w : 1, c = JSON.parse(JSON.stringify(x.b)), d0 = x.b.df, I1 = rtStep(x.b, x.f, pi, R, y), I0 = rtStep(c, x.f, pi, R0); nom += w*((c.n - x.b.n)); eq += w*(c.r[2] - x.b.r[2]); rel += w*(1 - R.chi)*pi*d0;
      x.d = I0 - I1; x.dn = c.n - x.b.n; x.de = c.r[2] - x.b.r[2]; x.other = Math.abs(c.r[0] - x.b.r[0]) + Math.abs(c.r[1] - x.b.r[1]) + Math.abs(c.r[3] - x.b.r[3]) + Math.abs(c.r[4] - x.b.r[4]) + Math.abs(c.dv - x.b.dv) + Math.abs(c.df - x.b.df); });
    return {L:L, T:T, y:y, nom:nom, eq:eq, rel:rel}; }
  t('the table: the seven places of a dollar of debt sum to 1, the owners of shares sum to 1, every share is between 0 and 1; cr is off by default and off returns the same dollars', function(){
    var L = RT_CR.led, s = L.dHH + L.bHH + L.BUS + L.GOV + L.ROW + L.dGOV + L.dROW, o = RT_CR.own.eH + RT_CR.own.eG + RT_CR.own.eR, ok = near(s, 1) && near(o, 1);
    Object.keys(L).forEach(function(k){ if (!(L[k] >= 0 && L[k] <= 1)) ok = false; }); RT_CR.t.concat([RT_CR.tAll, RT_CR.w.wD, RT_CR.w.wB, RT_CR.w.wE]).forEach(function(x){ if (!(x > 0 && x <= 1)) ok = false; });
    var R = rtOpts(true), a = rtOpen(300000, 300000, R, 1), b = rtOpen(300000, 300000, R, 1), Ia = rtStep(a, 5000, 0.3, R), Ib = rtStep(b, 5000, 0.3, R, null);
    return {pass:ok && RT_CR.t.length === 7 && R.cr === false && rtOpts({cr:false}).cr === false && Ia === Ib && JSON.stringify(a) === JSON.stringify(b), detail:'sum ' + s + ', owners ' + o}; });
  t('conservation (the step\'s test): debt inflated away equals the creditors\' losses, measured from the balances, plus the part on the books, plus the stated outside parts; under each incidence and scope reading, chi 0 and 0.5, weighted and unweighted totals, with saving and dissaving', function(){
    var bad = [], n = 0, fl = [0, -3000, 2000, 10000, -60000, 25000, 0, 100000, -400000, 1e6];
    ['pass', 'hold', 'hedge'].forEach(function(inc){ [{}, {pop:1}, {out:0}].forEach(function(sc){ [0, 0.5].forEach(function(chi){ [true, false].forEach(function(wOn){ [null, fl].forEach(function(f){ [0.35, -0.04].forEach(function(pi){
      var R = rtOpts({chi:chi, cr:Object.assign({inc:inc, w:wOn ? 1 : 0}, sc)}), q = year(R, pi, f, wOn), y = q.y, sum = y.book + q.nom + q.eq + y.outG + y.outF + y.outH + y.outS + y.un; n++;
      if (!near(q.rel, y.rel, 1e-10) || !near(sum, q.rel, 1e-10) || !(Math.abs(q.rel) > 0)) bad.push(inc + JSON.stringify(sc) + chi + wOn + (f ? 'f' : '') + pi + ': ' + q.rel + ' against ' + sum);
      if (sc.out === 0 && (y.outG !== 0 || y.outF !== 0 || y.outH !== 0)) bad.push('out 0 leaves something outside');
      if (inc === 'hedge' ? !(q.eq === 0 && y.outS !== 0) : y.outS !== 0) bad.push(inc + ': shareholders'); }); }); }); }); }); });
    return {pass:bad.length === 0 && n === 144, detail:bad.slice(0, 3).join('; ')}; });
  t('with no inflation nothing moves: every charge is zero and every balance equals the run without cr; with chi equal to phi the nominal charge is zero; only nominal assets and shares are ever charged', function(){
    var bad = [];
    ['pass', 'hold', 'hedge'].forEach(function(inc){ var q = year(rtOpts({cr:{inc:inc}}), 0, null, true); if (q.nom !== 0 || q.eq !== 0 || q.y.rel !== 0 || q.L.some(function(x){ return x.d !== 0 || x.other !== 0; })) bad.push(inc + ' moved at zero inflation');
      var e = year(rtOpts({chi:0.46, cr:{inc:inc}}), 0.3, null, true); if (!near(e.nom, 0, 1e-12)) bad.push(inc + ': nominal charge at chi = phi ' + e.nom);
      var g = year(rtOpts({cr:{inc:inc}}), 0.3, null, true); if (g.L.some(function(x){ return x.other !== 0; })) bad.push(inc + ' touched another class'); if (!(g.nom > 0)) bad.push(inc + ': no nominal charge'); });
    return {pass:bad.length === 0, detail:bad.join('; ')}; });
  t('in proportion to claims: two adults of one wealth group, one with twice the wealth, twice the charge on nominal assets and on shares; debtors keep their relief (fixed-rate debt is untouched)', function(){
    var R = rtOpts({cr:true}), q = year(R, 0.3, null, true), a = q.L[4], b5 = q.L[5], bad = [];
    if (a.dn !== b5.dn || a.de !== b5.de) bad.push('equal adults charged differently');
    var S2 = rtOpts({cr:true}), x1 = rtOpen(300000, 300000, S2, 1), x2 = rtOpen(600000, 600000, S2, 1); if (x1.g !== x2.g) bad.push('groups differ');
    var y = q.y, c1 = JSON.parse(JSON.stringify(x1)), c2 = JSON.parse(JSON.stringify(x2)); rtStep(x1, 0, 0.3, S2, y); rtStep(x2, 0, 0.3, S2, y); rtStep(c1, 0, 0.3, S2); rtStep(c2, 0, 0.3, S2);
    if (!near((c2.n - x2.n), 2*(c1.n - x1.n), 1e-12) || !near(c2.r[2] - x2.r[2], 2*(c1.r[2] - x1.r[2]), 1e-12) || !(c1.n - x1.n > 0) || !(c1.r[2] - x1.r[2] > 0)) bad.push('not proportional');
    if (x1.df !== c1.df || x1.df <= 0) bad.push('fixed debt moved');
    return {pass:bad.length === 0, detail:bad.join('; ')}; });
  t('claims above holdings are capped and the excess reported: with almost no bond-like assets or shares in the population the charge stops at the holdings, the rest is unplaced, and the ledger still balances', function(){
    var R = rtOpts({cr:{inc:'hold', out:0}}), bad = [], D = 1e6, pi = 0.3, y = crRates(D, 1000, 2000, 500, pi, R), L = R.cr.led;
    var nom = (R.phi - R.chi)*pi*(1000 + 2000), eq = pi*500, sum = y.book + nom + eq + y.outG + y.outF + y.outH + y.outS + y.un;
    if (!near(y.rb*1000 + y.rd*2000, nom, 1e-12) || !near(y.re*500, eq, 1e-12)) bad.push('charges not at the cap'); if (!(y.un > 0)) bad.push('nothing unplaced'); if (!near(sum, y.rel, 1e-12)) bad.push('ledger ' + sum + ' against ' + y.rel);
    var z = crRates(D, 0, 0, 0, pi, R); if (z.rb !== 0 || z.rd !== 0 || z.re !== 0 || !near(z.un + z.book, z.rel, 1e-12)) bad.push('no holdings: ' + JSON.stringify(z));
    var u = crRates(D, 1e9, 1e9, 1e9, pi, rtOpts({cr:true})); if (u.un !== 0) bad.push('unplaced with ample holdings');
    return {pass:bad.length === 0, detail:bad.join('; ')}; });
  t('the option: readings parse, a wrong incidence throws; pop 1 and out 0 set every population factor to 1; out 0 spreads the outside parts over households\' claims', function(){
    var thr = false; try { rtOpts({cr:{inc:'x'}}); } catch (e){ thr = true; }
    var a = rtOpts({cr:true}).cr, p = rtOpts({cr:{pop:1}}).cr, o = rtOpts({cr:{out:0}}).cr, L = o.led;
    return {pass:thr && a.inc === 'pass' && a.w === 1 && a.wf.wB === RT_CR.w.wB && p.wf.wD === 1 && p.wf.wB === 1 && p.wf.wE === 1 && p.led.GOV === RT_CR.led.GOV && o.wf.wE === 1 && o.own.eH === 1 && L.GOV === 0 && L.ROW === 0 && L.dGOV === 0 && near(L.dHH + L.bHH + L.BUS, 1), detail:''}; });
  t('in a full run, with the tail, owners and capital income: the ledger gap is zero to rounding in both runs of a pair and under each reading; relief is positive with the programme; the keys appear with cr only; without cr the run is the run before this option', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:6}), MN = {bo:true, ci:true, ng:'base'}, bad = [], X = function(c){ return {rt:Object.assign({}, MN, c ? {cr:c} : {}), wt:true}; };
    var A = tbStudy([rows(P, X(null), false), rows(P, X(null), true)], 2, P, SO);
    [true, {inc:'hold'}, {inc:'hedge'}, {pop:1}, {out:0}, {w:0}].forEach(function(c){ var B = tbStudy([rows(P, X(c), false), rows(P, X(c), true)], 2, P, SO);
      [0, 1].forEach(function(i){ var g = Array.from(B[i]._s.crGap), r = Array.from(B[i]._s.crRel); g.forEach(function(v, j){ if (!(Math.abs(v) <= 1e-6*Math.max(1, Math.abs(r[j])))) bad.push(JSON.stringify(c) + ' row ' + i + ': gap ' + v + ' of relief ' + r[j]); });
        if (!CR_KEYS.every(function(k){ return isFinite(B[i][k]); })) bad.push('a key is missing'); });
      if (!(B[1].crRel > 0)) bad.push('no relief with the programme'); if (c === true && !(B[1].crNom > 0 && B[1].crEq > 0 && B[1].crBook > 0)) bad.push('no charge under the main reading'); });
    if (A[1].crRel !== undefined || A[0].crGap !== undefined) bad.push('keys without cr');
    return {pass:bad.length === 0, detail:bad.slice(0, 3).join('; ')}; });
  return out;
}
Object.assign(module.exports, { RT_CR, CR_KEYS, CR_DEFAULTS, crOpts, crRates, crT, crUnitSuite });  /* S71 */
/* S60 (Nov 13, 2026; research-update prereg/2026-11-s60-bargaining-power.md): unit tests of BARGAIN (row option bg), a worker's outside option and an
 * employer markdown, each part alone. The rows are S71's (frozen row, today's safety net, CPS earnings) with adults outside the labour force. */
function bgUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CFG.WEALTH_FLOOR = wf0; BARGAIN = null; BGS = null; LF_SCOPE = null; LFS = null; TB = null; LABOR = null; PRICE = null; REP_HOOK = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), SON = Object.assign({}, SO, {fin:'none'}), Y = {sn:{abawd:true, slope:true}, lt:{s:'all', m:'all'}, lf:{}};
  function rows(P, x, prog, c22){ var M = relMainCfgs(tbPresets(P)), c = frozenRow(Object.assign(M[prog ? 1 : 0], JSON.parse(JSON.stringify(Y)), JSON.parse(JSON.stringify(x || {})))); return c22 ? c22Design(c) : c; }
  function three(P, x){ return [rows(P, x), rows(P, x, true), rows(P, x, true, true)]; }
  var P20 = Object.assign({}, FULL_INTEGRATION, {nAgents:500, years:20}), P3 = Object.assign({}, FULL_INTEGRATION, {nAgents:500, years:3});
  /* A no-programme row's production-side keys (pd*) are not compared: PDS is reset only in runs where the production side acts, so a no-programme row
   * reports what the previous programme run left there (a reporting leak older than S60, found by this test inside the full suite; listed for S68). */
  function same(A, B){ var bad = []; A.forEach(function(r, i){ Object.keys(r._s).forEach(function(k){ if (BG_KEYS.indexOf(k) >= 0 || (i === 0 && /^pd/.test(k))) return; var x = r._s[k], y = B[i]._s[k];
    for (var s = 0; s < x.length; s++) if (!(x[s] === y[s] || (isNaN(x[s]) && isNaN(y[s])))){ if (bad.length < 4) bad.push('row ' + i + ' ' + k + ': ' + x[s] + ' against ' + y[s]); break; } }); }); return bad; }
  t('off, pi 0 and m 1 (no markdown) give results identical to the switch absent on every key in the no-programme, release and C2.2 rows (Reference, 2 seeds, 20 years; a no-programme row\'s production-side keys are stale state from the previous run and not compared); with pi 0.48 the no-programme row is identical too (no programme, no outside option)', function(){
    tbStudy(three(P20), 2, P20, SO);  /* uncounted first: the cached supply paths (an earlier suite can leave them for other rows) */
    var A = tbStudy(three(P20), 2, P20, SO), B = tbStudy(three(P20, {bg:{pi:0}}), 2, P20, SO), C = tbStudy(three(P20, {bg:{pi:0.48, m:1}}), 2, P20, SO), D = tbStudy(three(P20, {bg:{pi:0.48}}), 2, P20, SO);  /* the same three-row study each time: the rows share cached paths */
    var bad = same(A, B).concat(same(A, C), same([A[0]], [D[0]])), keys = Object.keys(A[1]._s).length;
    return {pass:bad.length === 0 && keys > 300 && B[1].bgO > 0 && B[1].bgR === 0 && D[0].bgO === 0 && D[0].bgR === 0 && D[1].bgR > 0, detail:bad.join('; ') + ' (' + keys + ' keys; outside option ' + B[1].bgO + ')'}; });
  t('by hand: the raise is min(pi O / E_full, 1/m - 1), and 0 with no outside option, no earnings or no pass-through; the Nash reservation wage is (1 - (1 - pi)/m)/pi of the wage; bg rejects m 0, m above 1 and pi below 0', function(){
    var B = bgOpts({pi:0.24}), ok = near(bgRaise(10000, 40000, B), 0.06) && near(bgRaise(100000, 40000, B), 0.21) && bgRaise(0, 40000, B) === 0 && bgRaise(10000, 0, B) === 0 && bgRaise(10000, 40000, bgOpts({pi:0})) === 0;
    ok = ok && near(bgRaise(1e6, 1e4, bgOpts({pi:0.48, m:1/1.53})), 0.53) && bgRaise(1e6, 1e4, bgOpts({pi:0.48, m:1})) === 0 && near(B.m, 1/1.21) && bgOpts(true).pi === 0;
    ok = ok && near(bgRw0(bgOpts({pi:0.48})), (1 - 0.52*1.21)/0.48) && bgRw0(bgOpts({pi:0.03})) < 0 && isNaN(bgRw0(bgOpts({pi:0})));
    var thr = 0; [{m:0}, {m:1.2}, {pi:-0.1}].forEach(function(v){ try { bgOpts(v); } catch (e){ thr++; } });
    return {pass:ok && thr === 3, detail:'raise ' + bgRaise(10000, 40000, B) + ', capped ' + bgRaise(100000, 40000, B) + ', Nash r/w at 0.48 ' + bgRw0(bgOpts({pi:0.48})) + ', rejected ' + thr}; });
  function year0(x, lab){ var got = []; REP_HOOK = function(agents, yr){ if (yr === 0) got = agents.map(function(a){ return [a.yrWageUSD, a._bgG, a._pjHW || 0, a._ret ? 1 : 0]; }); };
    var P1 = Object.assign({}, P3, {years:1}), c = rows(P1, x, true); c.o = {labor:lab}; var R = tbStudy([c], 1, P1, SON)[0]; REP_HOOK = null; return {got:got, R:R}; }
  t('one wage elasticity: in year 0 (both runs start alike; unfinanced, so the contribution\'s rate does not move) every worker\'s earnings with the raise are those without it times (1 + g)^(1 + eps) with no income effect (rho 0, eps 0.33), and times (1 + g) with no response at all; with no response the hours measure is the same with and without the raise (project hours valued at the bargained wage)', function(){
    var bad = [], n = 0, hrs = [];
    [[{rho:0, rhoBU:0, rhoR:0, eps:0.33, delta:0}, 1.33], [{rho:0, rhoBU:0, rhoR:0, eps:0, delta:0}, 1]].forEach(function(L){
      var a0 = year0({}, L[0]), a1 = year0({bg:{pi:0.48}}, L[0]); hrs.push(a1.R.hrs, a0.R.hrs);
      a1.got.forEach(function(q, i){ var p = a0.got[i]; if (q[3] || !(p[0] > 0) || q[2] || p[2]) return; n++; var e = p[0]*Math.pow(1 + q[1], L[1]); if (!near(q[0], e, 1e-9)) bad.push(i + ': ' + q[0] + ' against ' + e); }); });
    var g = 0; year0({bg:{pi:0.48}}, {rho:0, rhoBU:0, rhoR:0, eps:0, delta:0}).got.forEach(function(q){ if (q[1] > 0) g++; });
    return {pass:bad.length === 0 && n > 400 && g > 100 && near(hrs[2], hrs[3], 1e-12), detail:bad.slice(0, 3).join('; ') + ' (' + n + ' worker-years compared; ' + g + ' with a raise; hours ' + hrs.join(', ') + ')'}; });
  t('the markdown cap: with pi 1 no worker\'s raise exceeds 1/m - 1 in any year, some workers are at the cap, and the mean markdown stays at or below 100%; with m 1/1.53 the cap allows more', function(){
    var mx = {}, bad = []; [1/1.21, 1/1.53].forEach(function(m){ mx[m] = 0; REP_HOOK = function(agents){ agents.forEach(function(a){ if (a._bgG > mx[m]) mx[m] = a._bgG; if (a._bgG > 1/m - 1 + 1e-12) bad.push(a._bgG); }); };
      var R = tbStudy([rows(P20, {bg:{pi:1, m:m}}, true)], 1, P20, SO)[0]; REP_HOOK = null; if (!(R.bgCap > 0 && R.bgMd <= 100 + 1e-9)) bad.push('m ' + m + ': cap share ' + R.bgCap + ', markdown ' + R.bgMd); });
    return {pass:bad.length === 0 && near(mx[1/1.21], 0.21) && near(mx[1/1.53], 0.53), detail:bad.slice(0, 3).join('; ') + ' (largest raise ' + mx[1/1.21] + ', ' + mx[1/1.53] + ')'}; });
  t('monotone: the bargained raise rises with pi (0.03, 0.10, 0.24, 0.48) and with the room (m 1, 1/1.21, 1/1.53 at pi 0.48); the outside option it reads does not depend on pi (year 0, as a share of earnings)', function(){
    var R = [0.03, 0.10, 0.24, 0.48].map(function(pi){ return tbStudy([rows(P3, {bg:{pi:pi}}, true)], 2, P3, SO)[0]; }), M = [1, 1/1.21, 1/1.53].map(function(m){ return tbStudy([rows(P3, {bg:{pi:0.48, m:m}}, true)], 2, P3, SO)[0]; });
    var up = R.every(function(r, i){ return i === 0 || r.bgR > R[i - 1].bgR; }) && M.every(function(r, i){ return i === 0 || r.bgR > M[i - 1].bgR; }) && M[0].bgR === 0;
    var Y1 = Object.assign({}, P3, {years:1}), o1 = [0.03, 0.48].map(function(pi){ var r = tbStudy([rows(Y1, {bg:{pi:pi}}, true)], 2, Y1, SO)[0]; return [r.bgOP50, r.bgOP90]; });
    return {pass:up && o1[0][0] === o1[1][0] && o1[0][1] === o1[1][1] && o1[0][0] > 0, detail:'raises ' + R.map(function(r){ return r.bgR.toFixed(0); }).join(', ') + '; by room ' + M.map(function(r){ return r.bgR.toFixed(0); }).join(', ') + '; year-0 outside option as a share of earnings (median, P90) ' + o1.join(', ')}; });
  t('the outside option is the income effect\'s programme dollars at its weights, without today\'s safety net: zero with no programme; in year 0 (both runs start alike) the same with the safety net off as on, smaller with rhoBU 0 (BU spent drop out) and larger with BU weighted twice', function(){
    var Y1 = Object.assign({}, P3, {years:1}), L = function(x){ return Object.assign({}, LABOR_DEFAULTS, x); }, run = function(prog, lab, x){ var c = rows(Y1, Object.assign({bg:{pi:0.1}}, x || {}), prog); if (lab) c.o = {labor:lab}; var r = tbStudy([c], 2, Y1, SON)[0]; return [r.bgOP50, r.bgOP90]; };
    var o0 = tbStudy([rows(Object.assign({}, P3, {years:2}), {bg:{pi:0.1}})], 2, Object.assign({}, P3, {years:2}), SON)[0].bgO, o = run(true), oS = run(true, null, {sn:false}), oB = run(true, L({rhoBU:0})), o2 = run(true, L({rhoBU:0.32}));
    return {pass:o0 === 0 && o[0] > 0 && oS[0] === o[0] && oS[1] === o[1] && oB[1] < o[1] && o2[1] > o[1], detail:'no programme ' + o0 + '; median and P90 share of earnings: main ' + o.join(', ') + '; safety net off ' + oS.join(', ') + '; rhoBU 0 ' + oB.join(', ') + '; BU twice ' + o2.join(', ')}; });
  t('no random draw: with pi 0.48 the main stream is at the same place at the end of every year as with the switch off (probed in both runs of the C2.2 row, 20 years)', function(){
    var probe = function(x){ var v = []; REP_HOOK = function(){ v.push(RNG()); }; try { tbStudy([rows(P20, x, true, true)], 1, P20, SO); } finally { REP_HOOK = null; } return v; };
    var a = probe({}), b = probe({bg:{pi:0.48}}), ok = a.length >= 20 && a.length === b.length && a.every(function(x, i){ return x === b[i]; });
    return {pass:ok, detail:a.length + ' probes, first ' + a[0] + ' against ' + b[0]}; });
  function near(a, b, tol){ return Math.abs(a - b) <= (tol || 1e-9)*Math.max(1, Math.abs(a), Math.abs(b)); }
  return out;
}
Object.assign(module.exports, { BARGAIN_KEYS:BG_KEYS, BG_KEYS, BG_DEFAULTS, bgOpts, bgRaise, bgRw0, bgUnitSuite });  /* S60 */
/* S62 (Nov 14, 2026; research-update prereg/2026-11-s62-ptf-realism.md): unit tests of PTF_OPS (row option po), PTF realism. */
function poUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CFG.WEALTH_FLOOR = wf0; PTFS = null; PTF_OPS = null; POS = null; PAS = null; PA = null; PTF_ACCESS = 'members'; PFS = null; CMS = null; BARGAIN = null; BGS = null; LF_SCOPE = null; LFS = null; TB = null; LABOR = null; PRICE = null; REP_HOOK = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), Y = {sn:{abawd:true, slope:true}, lt:{s:'all', m:'all'}, lf:{}, bg:{pi:0}, pa:'open'};
  var ID = {cost:'full', res:0, bonus:'members', curve:'step', test:'sales'};
  function rows(P, x, prog, c22){ var M = relMainCfgs(tbPresets(P)), c = frozenRow(Object.assign(M[prog ? 1 : 0], JSON.parse(JSON.stringify(Y)), JSON.parse(JSON.stringify(x || {})))); return c22 ? c22Design(c) : c; }
  function three(P, x){ return [rows(P, x), rows(P, x, true), rows(P, x, true, true)]; }
  var P20 = Object.assign({}, FULL_INTEGRATION, {nAgents:500, years:20}), P5 = Object.assign({}, FULL_INTEGRATION, {nAgents:500, years:5});
  function same(A, B){ var bad = []; A.forEach(function(r, i){ Object.keys(r._s).forEach(function(k){ if (PO_KEYS.indexOf(k) >= 0 || (i === 0 && /^pd/.test(k))) return; var x = r._s[k], y = B[i]._s[k];
    if (!y){ if (bad.length < 4) bad.push('row ' + i + ' ' + k + ' missing'); return; }
    for (var s = 0; s < x.length; s++) if (!(x[s] === y[s] || (isNaN(x[s]) && isNaN(y[s])))){ if (bad.length < 4) bad.push('row ' + i + ' ' + k + ': ' + x[s] + ' against ' + y[s]); break; } }); }); return bad; }
  function near(a, b, tol){ return Math.abs(a - b) <= (tol || 1e-9)*Math.max(1, Math.abs(a), Math.abs(b)); }
  function fake(s, o){ PTFS = Object.assign({}, PTFS_DEFAULTS); PTF_OPS = poOpts(o || true); PA = Object.assign({}, PA_DEFAULTS); PAS = {z:Float64Array.from([s]), s:s, cY:[]}; CMS = null; PFS = null; PRICE = null;
    POS = {wz:Float64Array.from([1]), mz:Float64Array.from([0.2]), cs:0.7, g:0, eN:0, eD:0}; }
  t('off and po at the step-5 accounting (cost full, no reserve, the bonus on members, the step, the tests on sales) give results identical to no po on every key in the no-programme, release and C2.2 rows (Reference, 2 seeds, 20 years); the no-programme row of a po main row is identical too (open access needs PTF)', function(){
    tbStudy(three(P20), 2, P20, SO);  /* uncounted first: the cached supply paths */
    var A = tbStudy(three(P20), 2, P20, SO), B = tbStudy(three(P20, {po:ID}), 2, P20, SO), C = tbStudy(three(P20, {po:true}), 2, P20, SO);
    var bad = same(A, B).concat(same([A[0]], [C[0]])), keys = Object.keys(A[1]._s).length;
    return {pass:bad.length === 0 && keys > 300 && B[1].poSub > 0 && C[1].poSub > 0 && C[0].poSub === undefined, detail:bad.join('; ') + ' (' + keys + ' keys; subsidy ' + B[1].poSub + ', main ' + C[1].poSub + ')'}; });
  t('running costs by hand: full food 1 - 0.0494 + 0.017, utilities 1 - 0.026/PTFS_UTIL + 0.017; sector food 1 - 0.288 + 255,664,944/982,152,009, utilities 0.839; with no reserve the free parts are exactly step 5\'s (COST_DEFAULTS); a payroll raise g adds payroll share x g', function(){
    fake(0.3); var ok = near(poCost('f'), 1 - 0.0494 + 0.017) && near(poCost('u'), 1 - 0.0260/CFG.PTFS_UTIL + 0.017);
    fake(0.3, {res:0}); ok = ok && poForg('f') === COST_DEFAULTS.food && poForg('u') === COST_DEFAULTS.util;
    fake(0.3, {cost:'sector'}); ok = ok && near(poCost('f'), 1 - 0.288 + 255664944/982152009) && near(poCost('u'), 0.839);
    fake(0.3); POS.g = 0.01; ok = ok && near(poCost('f'), 1 - 0.0494 + 0.017 + 0.01*101653223/982152009) && near(poCost('u'), 1 - 0.0260/CFG.PTFS_UTIL + 0.017 + 0.01*89920406/790488295);
    return {pass:ok, detail:'full ' + (fake(0.3), poCost('f')) + ', ' + poCost('u')}; });
  t('the cut by hand at a zone share of 0.3 (on what is bought at PTFs): source with the step, food 1 - 1/1.65 and utilities 1 - 1/1.80 at basket weights; price, 1 - running cost; the open-access cut is s x that; the free part is the cut under hub and price, the market price less the running cost under full', function(){
    var a = {}, b = ptfsShares(a, false), p = {szh:false}, ok;
    fake(0.3, {curve:'step'}); var c1 = ptfsCut(a, false, p, true, true), h1 = b.f*(1 - 1/1.65) + b.h*CFG.PTFS_UTIL*(1 - 1/1.80), o1 = ptfsCut(a, false, p, true);
    ok = near(c1, h1) && near(o1, 0.3*h1);
    fake(0.3, {pay:'price'}); var c2 = ptfsCut(a, false, p, true, true), h2 = b.f*(1 - poCost('f')) + b.h*CFG.PTFS_UTIL*(1 - poCost('u')); ok = ok && near(c2, h2);
    var M = 1000, fS = b.f, hS = b.h; ok = ok && near(poFree(a, M, 1 - 0.3*h2, fS, hS), M*0.3*h2);
    fake(0.3, {cost:'hub'}); ok = ok && near(poFree(a, M, 0.8, fS, hS), M*0.2);
    fake(0.3); ok = ok && near(poFree(a, M, 0.8, fS, hS), M*(fS*poForg('f') + hS*poForg('u'))*0.3);
    return {pass:ok, detail:'step ' + c1 + ' against ' + h1 + '; price ' + c2 + ' against ' + h2}; });
  t('the smooth curve: 1.65 and 2.64 outside the band, 1/epsilon linear inside it, the step at w 0, and close to the step just outside 40% as w becomes small', function(){
    fake(0.3); var lo = 1/1.65, hi = 1/2.64, ok = near(poEps(0.1), 1.65) && near(poEps(0.7), 2.64) && near(1/poEps(0.4), (lo + hi)/2) && near(1/poEps(0.3), 0.75*lo + 0.25*hi);
    fake(0.3, {w:0}); ok = ok && poEps(0.39) === 1.65 && poEps(0.40) === 2.64; fake(0.3, {curve:'step'}); ok = ok && poEps(0.399) === 1.65 && poEps(0.41) === 2.64;
    fake(0.3, {w:0.001}); ok = ok && near(poEps(0.395), 1.65) && near(poEps(0.405), 2.64);
    return {pass:ok, detail:'at 0.30 ' + (fake(0.3), poEps(0.3)) + ', at 0.40 ' + poEps(0.4)}; });
  t('workers: the bonus is 1 + k s (pcb - 1) for a worker whether or not a member, 1 for a retiree, an adult with no wage and an adult outside the labour force; with bonus members, S55\'s rule (pcb for a member, 1 otherwise)', function(){
    fake(0.3); var p = {ptf:true}, pcb = 1.30, w = {wage:10, _ret:false, inPTF:false}, m = {wage:10, _ret:false, inPTF:true}, r = {wage:10, _ret:true, inPTF:true}, z = {wage:0, inPTF:true};
    var ok = near(poBonus(w, p, pcb), 1 + CFG.PO_JOBS*0.3*0.30) && near(poBonus(m, p, pcb), poBonus(w, p, pcb)) && poBonus(r, p, pcb) === 1 && poBonus(z, p, pcb) === 1 && near(CFG.PO_JOBS, (3228.2917 + 592.4583)/157693.8333);
    LFS = {}; ok = ok && poBonus({wage:10, _lf:true}, p, pcb) === 1; LFS = null;
    fake(0.3, {bonus:'members'}); ok = ok && poBonus(m, p, pcb) === pcb && poBonus(w, p, pcb) === 1 && poBonus(m, {ptf:false}, pcb) === 1;
    return {pass:ok, detail:'worker ' + (fake(0.3), poBonus(w, p, pcb))}; });
  t('what the tests read: sales the zone\'s PTF share, members the zone\'s member share, capacity min(1, capacity / demand ceiling); the cut follows the share read', function(){
    var a = {}, p = {szh:false}; fake(0.3, {test:'members'}); var e1 = poEps(poTZ(0)); fake(0.3, {test:'capacity'}); var e2 = poEps(poTZ(0)); fake(0.3); var e3 = poEps(poTZ(0));
    var ok = near(e1, poEps(0.2)) && near(e2, poEps(0.7)) && near(e3, poEps(0.3)) && e2 > e3 && e3 > e1;
    PTFS = null; PTF_OPS = null; POS = null; PAS = null; PA = null; PFS = null; CMS = null; PRICE = null; LEND = null; LDS = null;  /* S93: clear the hand-set state before a full run (the supply-path store now keys on PTF running costs, so the run computes its own path) */ 
    var R = tbStudy([rows(P5, {po:{test:'capacity'}}, true)], 1, P5, SO)[0], Q = tbStudy([rows(P5, {po:true}, true)], 1, P5, SO)[0];
    return {pass:ok && R.poEpsF !== Q.poEpsF, detail:'epsilon members ' + e1 + ', capacity ' + e2 + ', sales ' + e3 + '; in a run ' + R.poEpsF + ' against ' + Q.poEpsF}; });
  t('the hiring limit: the population\'s PTF share rises at most hire a year (release row, 20 years) and the limit is reported as binding; without it the share grows faster', function(){
    var get = function(x){ var v = []; REP_HOOK = function(){ v.push(PAS.s); }; try { var R = tbStudy([rows(P20, x, true)], 1, P20, SO)[0]; } finally { REP_HOOK = null; } return {v:v, R:R}; };
    var A = get({po:{hire:0.02}}), B = get({po:true}), up = 0, upB = 0; for (var i = 1; i < A.v.length; i++){ up = Math.max(up, A.v[i] - A.v[i - 1]); upB = Math.max(upB, B.v[i] - B.v[i - 1]); }
    return {pass:A.v.length >= 19 && up <= 0.02 + 1e-9 && A.R.poHire > 0 && upB > 0.02 && B.R.poHire === 0, detail:'largest yearly rise ' + up + ' with the limit, ' + upB + ' without; binding ' + A.R.poHire + '%'}; });
  t('wages: with S60\'s pass-through 0 nothing changes (poG 0); with 0.03 the PTF payroll rises (poG above 0) and the subsidy with it', function(){
    var A = tbStudy([rows(P20, {po:true}, true)], 2, P20, SO)[0], B = tbStudy([rows(P20, {po:true, bg:{pi:0.03}}, true)], 2, P20, SO)[0];
    return {pass:A.poG === 0 && B.poG > 0 && B.poSub > A.poSub, detail:'raise ' + B.poG + '%, subsidy ' + A.poSub + ' to ' + B.poSub}; });
  t('held prices (po.hold) by hand, at a zone share of 0.3 with food at 2x, housing at 1.5x and transport at 1.25x their first-year prices: what a household pays at PTFs is the discounted first-year price exactly (h 1), its geometric mean with the discounted market price (h 0.5); transit is CFG.PH_TRANSIT of transport, held with no opening discount; at first-year prices the cut is the percentage cut', function(){
    var p = {szh:false}, a = {}, ok = true, msg = [], B = CFG.BASKET, comp = {}, W = CFG.PH_TRANSIT; CFG.BASKET_KEYS.forEach(function(k){ comp[k] = 1; }); comp.food = 2; comp.housing = 1.5; comp.transport = 1.25;
    [[1, 'transit', W], [1, 'none', 0], [1, 'all', 1], [0.5, 'transit', W]].forEach(function(q){ fake(0.3, {curve:'step', hold:{h:q[0], t:q[1]}}); PRICE = {comp:comp, bIdx:pmBasketIdx(comp)};
      try { POS.px = []; phYear(1, 5); var M = PRICE.bIdx, x = q[0], pay = function(sh, d, L){ return sh*d*Math.pow(L, 1 - x); }, U = CFG.PTFS_UTIL;
        var mkt = B.food*2 + B.housing*U*1.5 + B.transport*q[2]*1.25, own = pay(B.food, 1/1.65, 2) + pay(B.housing*U, 1/1.80, 1.5) + pay(B.transport*q[2], 1, 1.25), c = ptfsCut(a, false, p, true, true);
        if (!near(c*M, mkt - own) || !near(ptfsCut(a, false, p, true), 0.3*c)){ ok = false; msg.push(q.join('/') + ': ' + c*M + ' against ' + (mkt - own)); } } finally { PRICE = null; } });
    fake(0.3, {curve:'step', hold:true}); POS.px = []; phYear(1, 0); if (!near(ptfsCut(a, false, p, true), poPtfsCut(a, false, p, true, false, true)) || POS.px[0] !== 100) { ok = false; msg.push('year 0'); }
    return {pass:ok && near(W, 102.911/1686.139), detail:msg.join('; ') + ' transit share ' + W}; });
  t('held prices in a run: hold h 0 equals the percentage discount on every key; with prices rising (no backing) the added subsidy is above 0, enters programme cost, and is new money (the money created rises by it, before prices respond, in the first year it is paid); fin tax leaves money creation to the payout; the accounts balance', function(){
    var R = function(po, o){ return rows(P20, {po:po, o:Object.assign({noDamp:true, fin:'source', a:0}, o || {})}, true); };
    var A = tbStudy([R({}), R({hold:{h:0}}), R({hold:true}), R({hold:{fin:'tax'}})], 1, P20, SO), bad = Object.keys(A[0]._s).filter(function(k){ return !near(A[0]._s[k][0], A[1]._s[k][0], 1e-7); });
    var x = acctDrawCheck([R({hold:true}), R({hold:{b:0.5}}), R({hold:{fin:'tax'}})], 1, P20, SO);
    return {pass:bad.length === 0 && A[1].phSub < 1e-6 && A[2].phSub > 0 && A[2].cCut > A[0].cCut && A[2].phPx19 < 100 && A[2].endoAnn > A[3].endoAnn && x.pass, detail:bad.slice(0, 5).join(', ') + '; subsidy ' + A[2].phSub + ', held price at year 19 ' + A[2].phPx19 + '% of the discounted price; accounts ' + JSON.stringify(x.acct.byId)}; });
  t('refused: po without open access, po with ops outside, and unknown or out-of-range settings', function(){
    var thr = function(f){ try { f(); return false; } catch (e){ return true; } }, n = 0;
    if (thr(function(){ tbStudy([rows(P5, {po:true, pa:'members'}, true)], 1, P5, SO); })) n++;
    if (thr(function(){ tbStudy([rows(P5, {po:true, pa:{ops:'outside'}}, true)], 1, P5, SO); })) n++;
    [{cost:'x'}, {pay:'x'}, {bonus:'x'}, {curve:'x'}, {test:'x'}, {res:-1}, {w:0.5}, {hire:0}, {hold:{h:2}}, {hold:{t:'x'}}, {hold:{b:2}}, {hold:{fin:'x'}}, {hold:true, pay:'price'}].forEach(function(v){ if (thr(function(){ poOpts(v); })) n++; });
    return {pass:n === 15, detail:n + ' of 15 refused'}; });
  t('no random draw: with po main and hire 0.02 the main stream is at the same place at the end of every year as without po (probed in the C2.2 row, 20 years)', function(){
    var probe = function(x){ var v = []; REP_HOOK = function(){ v.push(RNG()); }; try { tbStudy([rows(P20, x, true, true)], 1, P20, SO); } finally { REP_HOOK = null; } return v; };
    var a = probe({}), b = probe({po:{hire:0.02}}), ok = a.length >= 20 && a.length === b.length && a.every(function(x, i){ return x === b[i]; });
    return {pass:ok, detail:a.length + ' probes, first ' + a[0] + ' against ' + b[0]}; });
  return out;
}
Object.assign(module.exports, { PH_KEYS, PH_DEFAULTS, phOpts });  /* held prices */
/* Dec 28, 2026 (research-update prereg/2026-12-lagging-pay.md): unit tests of MON (row option mo), the months inside the year. */
function moUnitSuite(){
  var out = [], SO = r2MainStudy(), P20 = Object.assign({}, FULL_INTEGRATION, {nAgents:500, years:20, inflRate:0.04});
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); MON = null; MOS = null; POS = null; REP_HOOK = null; DEBT_READ = null; DR_PL = 1; } }
  function near(a, b, tol){ return Math.abs(a - b) <= (tol || 1e-9)*Math.max(1, Math.abs(a), Math.abs(b)); }
  function row(mo, prog, x){ var c = r2FreezePair(P20, 'c22')[prog ? 1 : 0]; c.au = {gate:true, sg:true, fbs:true, wOut:true}; if (mo) c.mo = mo; if (prog){ c.o = Object.assign({}, c.o, {a:1, yc:'cash', cn:true}); if (x) c.po = {hold:true}; } return c; }
  function run(o, T){ MON = moOpts(o); MOS = null; var v; for (var y = 0; y <= T; y++) v = moStart(y, Math.pow(1.04, y), Math.pow(1.04, y)); return v; }
  t('mo: the dates by hand at a steady 4%: the twelve months average to the year\'s price and rise 0.327% a month; a quarterly payment is a quarter of a year behind, a monthly one an eighth; a January payment carries last August\'s prices (10.5 months behind mid-year), one a year late 22.5 months, never the first year\'s dollars; a yearly raise in month r pays the prices of that month', function(){
    var bad = [], q = function(e){ return Math.pow(1.04, e); };
    if (!near(run({b:0}, 9), q(9 - 0.875))) bad.push('b 0'); if (!near(run({b:1}, 9), q(9 - 1.875))) bad.push('b 1'); if (!near(run({b:'never'}, 9), 1)) bad.push('never'); if (!near(MOS.fl, q(-0.875))) bad.push('law'); var mean = function(L){ return L.reduce(function(s, x){ return s + q(x/12)/12; }, 0); };
    if (!near(run({b:'q'}, 9), q(9)*mean([-7.5, -7.5, -7.5, -4.5, -4.5, -4.5, -1.5, -1.5, -1.5, 1.5, 1.5, 1.5])) || !near(MOS.bS[3]/MOS.bS[2], q(0.25)) || !near(MOS.bS[4], MOS.bS[3])) bad.push('quarterly'); if (!near(run({b:'m'}, 9)/q(9), q(-0.125), 1e-4) || !near(MOS.bS[3]/MOS.bS[2], q(1/12))) bad.push('monthly'); if (!near(run({}, 9), q(9))) bad.push('now');
    if (!near(MOS.G.reduce(function(x, y){ return x + y/12; }, 0), 1) || !near(MOS.G[7]/MOS.G[6], q(1/12))) bad.push('months');
    [0, 1].forEach(function(k){ run({w:k}, 9); [0, 5, 11].forEach(function(r){ var a = {_moU:(r + 0.5)/12}, f = moPayF(a, 0, 9), s = 0, m; for (m = 0; m < 12; m++) s += q((r - 5.5)/12 - (m >= r ? 0 : 1) - k)/12;
      if (!near(f, s) || !near(a._moS[11]*f, q((r - 5.5)/12 - k)) || !near(a._moS.reduce(function(x, y){ return x + y/12; }, 0), 1)) bad.push('pay ' + k + '/' + r); }); });
    return {pass:!bad.length, detail:bad.join(', ')}; });
  t('mo: a household\'s months by hand: deposits run out, the rest is borrowed at the rate up to the limit, what is left is unpaid; a held price keeps the bill level; a month with money left repays first', function(){
    var bad = [], one = function(q, G, lim, o){ MON = moOpts(Object.assign({b:0, r:0.24}, o || {})); MOS = moInit(); MOS.P = [1]; MOS.G = G; DEBT_READ = {lim:lim}; DR_PL = 1; var a = {_mo:q, _moS:G.map(function(){ return 1; }), _grCut:0, _rt:{}, _moId:0}; moYear([a], 0, 1, 1, false); return {A:MOS.a, a:a}; };
    var flat = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], up = [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5], sv = SURPLUS_CONSUMPTION_SHARE;
    var x = one({E:12000, R:0, C:13200, BU:0, H:0, L:300, dv:0}, flat, 100000), D = 0, I = 0, m; for (m = 0; m < 12; m++){ var i = D*0.02, need = 100 + i; I += i; D += m < 3 ? (m === 2 ? need - 100 + 0 : 0) : need; if (m < 3) D = 0; }
    if (!near(x.A.Int, I) || !near(x.a._moInt, I) || x.A.F0 !== 1 || x.A.B30 !== 1 || !(x.A.Bo === 1) || !near(x.A.Un || 0, 0)) bad.push('borrowing ' + x.A.Int + ' against ' + I);
    x = one({E:12000, R:0, C:13200, BU:0, H:0, L:300, dv:0}, flat, 0); if (!near(x.A.Un, 900) || x.A.Int !== 0) bad.push('no credit ' + x.A.Un);
    x = one({E:12000, R:0, C:12000, BU:0, H:12000, L:0, dv:0}, up, 0); if (x.A.Un > 0) bad.push('held'); x = one({E:12600, R:0, C:12000, BU:0, H:0, L:0, dv:0}, up, 0); if (!near(x.A.F0, 0.5)) bad.push('months short ' + x.A.F0);
    SURPLUS_CONSUMPTION_SHARE = 1; x = one({E:12000, R:0, C:12000, BU:0, H:0, L:0, dv:0}, up.slice().reverse(), 100000); SURPLUS_CONSUMPTION_SHARE = sv; if (!(x.A.Int > 0) || !near(x.A.F0, 0.5)) bad.push('repay ' + x.A.Int);
    x = one({E:0, R:0, C:36500, BU:0, H:0, L:3000, dv:0}, flat, 0, {}); if (!near(x.A.BW, 0) || x.A.B30W !== 1) bad.push('days');
    return {pass:!bad.length, detail:bad.join('; ')}; });
  t('mo with pay and payments following prices and the interest only counted changes no figure of the row (the full-coverage design at 4%, and no programme)', function(){
    var A = tbStudy([row(null, true), row(null, false)], 1, P20, SO), B = tbStudy([row({int:false}, true), row({int:false}, false)], 1, P20, SO), bad = [];
    [0, 1].forEach(function(i){ Object.keys(A[i]._s).forEach(function(k){ if (!near(A[i]._s[k][0], B[i]._s[k][0], 1e-7)) bad.push(i + ' ' + k); }); });
    return {pass:!bad.length && B[0].moPay === 100 && B[0].moBen === 100, detail:bad.slice(0, 6).join(', ')}; });
  t('mo in a run: later payments leave more months short; the accounts balance, eight draws per adult-year, no draw added (probed), finite output; swings keep the year\'s pay', function(){
    var Q = tbStudy([row({w:0, b:'m'}, true, true), row({w:0, b:'q'}, true, true)], 1, P20, SO), L = [row({w:0, b:'q'}, true, true), row({w:0, b:0}, true, true), row({w:1, b:1}, true, true), row({w:0, b:'never'}, true, true), row({w:0, b:0, sw:0.39}, true, true), row({w:0, b:0}, false)], R = tbStudy(L, 1, P20, SO), x = acctDrawCheck(L, 1, P20, SO);
    var probe = function(c){ var v = []; REP_HOOK = function(){ v.push(RNG()); }; try { tbStudy([c], 1, P20, SO); } finally { REP_HOOK = null; } return v; }, a = probe(row(null, true)), b = probe(row({w:0, b:0, sw:0.39}, true));
    return {pass:x.pass && R[1].moF0 < R[2].moF0 && R[2].moF0 < R[3].moF0 && Q[0].moBen > Q[1].moBen && Q[1].moBen > R[1].moBen && R[0].moPay < 99 && near(R[1].moPay, R[4].moPay, 1e-3) && a.length >= 20 && a.every(function(q, i){ return q === b[i]; }), detail:JSON.stringify(x.acct.byId) + ' months short ' + [R[0].moF0, R[1].moF0, R[2].moF0, R[3].moF0].join(', ')}; });
  t('mo: out-of-range settings are refused', function(){ var n = 0; [{w:-1}, {w:'x'}, {b:'x'}, {b:-1}, {sw:3}, {r:2}, {g:2}].forEach(function(v){ try { moOpts(v); } catch (e){ n++; } }); return {pass:n === 7, detail:n + ' of 7'}; });
  return out;
}
Object.assign(module.exports, { MO_KEYS, MO_DEFAULTS, moOpts, moUnitSuite });  /* the months inside the year */
/* Jan 1, 2027 (research-update prereg/2027-01-held-rent.md): unit tests of rn (rents that outpace prices), held rent (po.hold r, rs, x, e) and hc.even. */
function rnUnitSuite(){
  var out = [], SO = r2MainStudy(), P20 = Object.assign({}, FULL_INTEGRATION, {nAgents:500, years:20, inflRate:0.04});
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); RNT = null; RNS = null; RETURNS = null; POS = null; PRICE = null; REP_HOOK = null; } }  /* RETURNS: a refused row throws after rt is set and leaves it on */
  function near(a, b, tol){ return Math.abs(a - b) <= (tol || 1e-9)*Math.max(1, Math.abs(a), Math.abs(b)); }
  function row(prog, v){ var c = r2FreezePair(P20, 'c22')[prog ? 1 : 0]; c.au = {gate:true, sg:true, fbs:true, wOut:true}; c.mo = {w:0, b:0}; if (v.rn) c.rn = v.rn; if (v.hc) c.hc = v.hc; if (prog){ c.o = Object.assign({}, c.o, {a:1, yc:'cash', cn:true}); if (v.h) c.po = {hold:v.h}; if (v.x) c.p = Object.assign({}, c.p, {tb:{ubi:v.x}}); } return c; }
  function same(A, B){ var bad = []; Object.keys(A._s).forEach(function(k){ if (B._s[k] && !(near(A._s[k][0], B._s[k][0], 1e-9))) bad.push(k); }); return bad; }
  t('rn by hand: only the rent part of housing outpaces prices; the share without it is what it was; a held rent stays at the first year\'s dollars and keeps the 35% cut on utilities', function(){
    var bad = [], U = CFG.PTFS_UTIL, c = {housing:1.5}; RNT = rnOpts({g:0.02}); PRICE = {comp:c}; rnApply(c, 10); var f = Math.pow(1.02, 10);
    if (!near(c.housing, 1.5*(U + (1 - U)*f)) || !near(rnH(c.housing), 1.5)) bad.push('rise'); RNT = rnOpts({g:'hist'}); if (rnF(20) !== 1.2137 || rnF(0) !== 1) bad.push('history');
    var h = 0.3*(U + (1 - U)*f), r = h - 0.3*U, C = PTH_HOUSING_CUT, L = 2*f; POS = {K:{r:1/L}}; if (!near(h - pthCutF(h, 1), 0.3*U*(1 - C) + r*(1 - C)/L)) bad.push('held'); POS = {K:{r:1}}; if (!near(pthCutF(h, 0.9), C*h*0.9)) bad.push('first year');
    return {pass:!bad.length, detail:bad.join(', ')}; });
  t('rents rising like other prices change no figure of a row (the design with held prices at 4%, and no programme)', function(){
    var A = tbStudy([row(1, {h:true}), row(0, {})], 1, P20, SO), B = tbStudy([row(1, {h:true, rn:{g:0}}), row(0, {rn:{g:0}})], 1, P20, SO), bad = same(A[0], B[0]).concat(same(A[1], B[1]));
    return {pass:!bad.length, detail:bad.slice(0, 6).join(', ')}; });
  t('rn in a run: owners are spared, so renting for all is dearer; held rent reaches only community housing and its subsidy rises with the gap; the trust goes without what is not paid; cash raises rents under hc.even only; the accounts balance, eight draws per adult-year, no draw added (probed)', function(){
    var ev = {c:0.5, all:true, even:true}, L = [row(0, {rn:{}}), row(0, {rn:{own:0}}), row(1, {rn:{}}), row(1, {rn:{}, h:{e:false, r:true}}), row(1, {rn:{}, h:{r:true, rs:0.45}}), row(1, {rn:{}, h:{r:true, x:true}}), row(1, {rn:{}, hc:ev}), row(1, {rn:{}, hc:ev, x:3000}), row(1, {rn:{g:0.03}, h:{e:false, r:true}})], R = tbStudy(L, 1, P20, SO), x = acctDrawCheck(L, 1, P20, SO), bad = [];
    var probe = function(c){ var v = []; REP_HOOK = function(){ v.push(RNG()); }; try { tbStudy([c], 1, P20, SO); } finally { REP_HOOK = null; } return v; }, a = probe(row(1, {})), b = probe(L[5]);
    if (!x.pass) bad.push('accounts'); if (!(R[1].rnB50 > R[0].rnB50)) bad.push('owners'); if (!(R[3].rnSub > 0 && R[3].rnFg === 0 && near(R[3].phSub, R[3].rnSub, 1e-6))) bad.push('subsidy'); if (!(R[3].rnB50H < R[2].rnB50H)) bad.push('burden');
    if (!near(R[4].rnFg/(R[4].rnFg + R[4].rnSub), 0.55, 1e-6) || !(R[4].pbCover < R[3].pbCover)) bad.push('trust'); if (!(R[5].phSub > R[4].phSub)) bad.push('all essentials'); if (!(R[7].rnMk > R[6].rnMk && R[6].rnMk > 0)) bad.push('landlords'); if (!(R[8].rnSub > R[3].rnSub)) bad.push('gap');
    if (!near(R[1].rnUp, R[1].rnUpM, 1e-9) || !(R[0].rnUp < R[1].rnUp)) bad.push('paid, no programme'); if (!(R[3].rnUpH < R[2].rnUpH && R[5].rnUpM - R[5].rnUp > R[4].rnUpM - R[4].rnUp && R[3].rnHdO === 0 && R[3].rnHdH > 15 && R[2].rnHd === 0 && R[5].rnHd > R[4].rnHd)) bad.push('paid, held');
    if (!(a.length >= 20 && a.every(function(q, i){ return q === b[i]; }))) bad.push('draws'); return {pass:!bad.length, detail:bad.join(', ')}; });
  t('rn and po.hold: out-of-range settings are refused', function(){ var n = 0; [{g:'x'}, {g:0.5}, {own:1}, {own:-1}].forEach(function(v){ try { rnOpts(v); } catch (e){ n++; } }); [{r:1}, {rs:2}, {x:'a'}, {e:0}].forEach(function(v){ try { phOpts(v); } catch (e){ n++; } }); try { tbStudy([Object.assign(row(0, {rn:{}}), {mo:null})], 1, P20, SO); } catch (e){ n++; } return {pass:n === 9, detail:n + ' of 9'}; });
  return out;
}
Object.assign(module.exports, { RN_KEYS, RN_DEFAULTS, rnOpts, rnUnitSuite });  /* rents */
/* Jan 2, 2027 (research-update prereg/2027-01-company-tax-households.md): unit tests of ct (a company tax as households meet it). */
function ctUnitSuite(){
  var out = [], SO = r2MainStudy(), P20 = Object.assign({}, FULL_INTEGRATION, {nAgents:500, years:20});
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CTX = null; RETURNS = null; PRICE = null; REP_HOOK = null; } }  /* RETURNS: as in rnUnitSuite */
  function near(a, b, tol){ return Math.abs(a - b) <= (tol || 1e-9)*Math.max(1, Math.abs(a), Math.abs(b)); }
  function row(prog, v){ var c = r2FreezePair(P20, 'c22')[prog ? 1 : 0]; if (v) c.ct = v; return c; }
  t('ct by hand: prices rise once and stay up; shares and private business lose their part and nothing else does', function(){
    var bad = [], c = {food:1.2, other:1}; CTX = ctOpts({px:{food:0.1}, e:0.2, b:0.1, y:2}); ctApply(c, 1); if (c.food !== 1.2) bad.push('early'); ctApply(c, 2); if (!near(c.food, 1.32) || c.other !== 1) bad.push('price');
    var b = {r:[5, 4, 10, 20, 1], v:[5, 4, 10, 20, 1]}, L = ctOwn(b); if (!near(L, -4) || !near(b.r[2], 8) || !near(b.r[3], 18) || b.r[0] !== 5 || b.r[1] !== 4 || !near(b.v[3], 18)) bad.push('owners'); return {pass:!bad.length, detail:bad.join(', ')}; });
  t('ct with nothing in it changes no figure of a row, with the design or without', function(){
    var R = tbStudy([row(1), row(1, {}), row(0), row(0, {})], 1, P20, SO), d = []; [0, 2].forEach(function(i){ Object.keys(R[i]._s).forEach(function(k){ if (!Object.is(R[i]._s[k][0], R[i + 1]._s[k][0])) d.push(k); }); }); return {pass:!d.length, detail:d.slice(0, 6).join(', ')}; });
  t('ct in a run: each part moves what it should and only that; the accounts balance, eight draws per adult-year, no draw added (probed)', function(){
    var px = {}; CFG.BASKET_KEYS.forEach(function(k){ px[k] = 0.1; }); var V = [null, {px:px}, {w:0.1}, {e:0.2, b:0.2}, {u:1000}], L = V.map(function(v){ return row(0, v); }), R = tbStudy(L, 2, P20, SO), bad = [];
    var x = acctDrawCheck(L.concat([row(1, {px:px, w:0.05, e:0.1, b:0.1, u:1000})]), 1, P20, SO); if (!x.pass) bad.push('accounts');
    if (!(R[1].medWealthReal < R[0].medWealthReal && near(R[1].plv_19/R[0].plv_19, 1.1, 1e-3))) bad.push('price ' + R[1].plv_19/R[0].plv_19);
    if (!(R[2].hrs < R[0].hrs && R[2].bNAPy > R[0].bNAPy && near(R[2].plv_19, R[0].plv_19, 1e-3))) bad.push('pay'); if (!(R[3].rtYkE < R[0].rtYkE && R[3].wtT1E < R[0].wtT1E && Math.abs(R[3].hrs - R[0].hrs) < 0.002)) bad.push('owners'); if (!(R[4].fgt2PY < R[0].fgt2PY && R[4].emp <= R[0].emp)) bad.push('cash');
    var probe = function(c){ var v = []; REP_HOOK = function(){ v.push(RNG()); }; try { tbStudy([c], 1, P20, SO); } finally { REP_HOOK = null; } return v; }, a = probe(row(1)), b = probe(row(1, {px:px, w:0.1, e:0.1, b:0.1, u:500}));
    if (!(a.length >= 20 && a.every(function(q, i){ return q === b[i]; }))) bad.push('draws'); return {pass:!bad.length, detail:bad.join(', ')}; });
  t('ct: out-of-range settings are refused', function(){ var n = 0; [{w:1}, {e:2}, {b:'x'}, {u:-1}, {y:0}, {px:{bread:0.1}}, {px:{food:'x'}}].forEach(function(v){ try { ctOpts(v); } catch (e){ n++; } }); try { var c = row(0, {e:0.1}); delete c.rt; tbStudy([c], 1, P20, SO); } catch (e){ n++; } return {pass:n === 8, detail:n + ' of 8'}; });
  return out;
}
Object.assign(module.exports, { CT_DEFAULTS, ctOpts, ctUnitSuite });  /* company tax */
Object.assign(module.exports, { PO_KEYS, PO_DEFAULTS, poOpts, poEps, poCost, poForg, poUnitSuite });  /* S62 */
/* S94 (Nov 20, 2026; research-update prereg/2026-11-s94-collectives-lending.md, checks 2-8 with Amendment 1's 3b, 4b and 6b): the Collectives' lending
 * (row option lend; index.html LEND, ldOpts, ldYear, ldCharge, ldChCut, ldRes). Harness-only; run by `unit`. */
function clUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), wf0 = CFG.WEALTH_FLOOR, A0 = ACCT; CFG.WEALTH_FLOOR = -10000;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CFG.WEALTH_FLOOR = wf0; ACCT = A0; LEND = null; LDS = null; PTFS = null; PTF_OPS = null; POS = null; PAS = null; PA = null; PTF_ACCESS = 'members'; PFS = null; CMS = null; BARGAIN = null; BGS = null; LF_SCOPE = null; LFS = null; TB = null; LABOR = null; PRICE = null; REP_HOOK = null; } }
  var SO = Object.assign(r2MainStudy(), {sec:true});
  function env(P, y){ return Object.assign({}, P, {nAgents:500, years:y}); }
  var R20 = env(FULL_INTEGRATION, 20), S20 = env(STRESS_TEST, 20), R5 = env(FULL_INTEGRATION, 5);
  function pair(P, x, design){ var cf = r2MainPair(P, design || 'rel'), c = cf[1]; c.o = Object.assign({}, c.o, {a:1}); c.sp = Object.assign({}, c.sp, {vAt:'sale'}); if (x) Object.assign(c, JSON.parse(JSON.stringify(x))); return [cf[0], c]; }
  function grab(P, x, design, N){ var S = null; REP_HOOK = function(){ if (LDS) S = LDS; }; try { var R = tbStudy(pair(P, x, design), N || 1, P, SO, 1); } finally { REP_HOOK = null; } return {R:R, S:S}; }
  function same(A, B, skip){ var bad = []; A.forEach(function(r, i){ Object.keys(r._s).forEach(function(k){ if (skip && skip.indexOf(k) >= 0) return; var x = r._s[k], y = B[i]._s[k];
    if (!y){ if (bad.length < 4) bad.push('row ' + i + ' ' + k + ' missing'); return; }
    for (var s = 0; s < x.length; s++) if (!(x[s] === y[s] || (isNaN(x[s]) && isNaN(y[s])))){ if (bad.length < 4) bad.push('row ' + i + ' ' + k + ': ' + x[s] + ' against ' + y[s]); break; } }); }); return bad; }
  function near(a, b, tol){ return Math.abs(a - b) <= (tol || 1e-9)*Math.max(1, Math.abs(a), Math.abs(b)); }
  t('check 2: lend {fund false, ch 0} gives the main row\'s results on every key, in both designs (Reference, 2 seeds, 20 years), and lend on the no-programme row changes nothing in it', function(){
    var bad = [], keys = 0; ['rel', 'c22'].forEach(function(d){ tbStudy(pair(R20, null, d), 2, R20, SO, 1);
      var A = tbStudy(pair(R20, null, d), 2, R20, SO, 1), B = tbStudy(pair(R20, {lend:{fund:false, ch:0}}, d), 2, R20, SO, 1); bad = bad.concat(same(A, B, LEND_KEYS)); keys = Object.keys(A[1]._s).length;
      if (!(B[1].clOut === 0 && B[1].chSub === 0 && A[1].clOut === undefined)) bad.push(d + ': the fund keys are not 0 in row D, or present without lend'); });
    var Z = pair(R20), Y = pair(R20); Y[0].lend = true; bad = bad.concat(same(tbStudy([Z[0]], 2, R20, SO, 1), tbStudy([Y[0]], 2, R20, SO, 1)));
    return {pass:bad.length === 0 && keys > 300, detail:bad.join('; ') + ' (' + keys + ' keys)'}; });
  t('checks 3 and 3b: every year f = min(want, pace limit) with the limit pace less the growth of owned capacity (\'total\'), within 1e-12; f = 0 where capacity does not bind; under \'lent\' the limit is the pace; non-vacuous: in Stress, opt-in design, seed 1, f > 0 in year 1 and the pace binds in at least one year', function(){
    var G = grab(S20, {lend:true}, 'c22'), S = G.S, ok = !!S && S.fY.length >= 20, bad = 0, bound = 0, y;
    for (y = 1; ok && y < S.fY.length; y++){ var lim = Math.max(0, 0.0296 - S.gY[y]); if (!(Math.abs(S.lY[y] - lim) <= 1e-12 && Math.abs(S.fY[y] - Math.min(S.wY[y], lim)) <= 1e-12 && S.fY[y] <= lim + 1e-12 && (S.wY[y] > 0 || S.fY[y] === 0))) bad++; if (S.wY[y] > lim) bound++; }
    var H = grab(S20, {lend:{paceOn:'lent'}}, 'c22').S, badL = 0; for (y = 1; H && y < H.fY.length; y++) if (!(H.lY[y] === 0.0296 && H.fY[y] <= 0.0296 + 1e-12)) badL++;
    return {pass:ok && bad === 0 && badL === 0 && S.fY[1] > 0 && bound >= 1 && G.R[1].paC19 > 0, detail:bad + ' and ' + badL + ' years off; year 1 f ' + (S && S.fY[1]) + '; the pace bound in ' + bound + ' years; clBind ' + G.R[1].clBind + '%'}; });
  t('checks 4 and 4b: outlays to date = (funded + lost capacity) x K per adult (relative 1e-9); interest = INT x the loan balance in every year paid in full with nothing carried; write-offs = capacity lost x K x the loan share; grant + loan = outlay; net = outlay - interest', function(){
    var G = grab(S20, {lend:true}, 'c22'), S = G.S, R = G.R[1], K = SURP_DEFAULTS.K, r = PROD_CAP_DEP + PROD_CAP_INT, full = 0, bad = 0, i, n = 500, NY = R.clOut > 0 ? S.out/R.clOut : 0;
    for (i = 0; i < S.iY.length; i++){ if (i > 0 && S.pY[i - 1] < S.dY[i - 1] - 1e-9*Math.max(1, S.dY[i - 1])) continue; if (!near(S.pY[i], S.dY[i], 1e-12)) continue; full++; if (!near(S.iY[i], PROD_CAP_INT*S.bY[i], 1e-9)) bad++; }
    var ok = S.chk <= 1e-9 && R.clChk <= 1e-9 && near(S.oPA, (S.F + S.fail)*K, 1e-9) && full >= 5 && bad === 0;
    ok = ok && near(S.off, S.fail*K*(1 - 0.1419)*n, 1e-9) && near(R.clGrant + (R.clOut - R.clGrant), R.clOut) && near(R.clGrant, 0.1419*R.clOut, 1e-9) && near(R.clNet, R.clOut - R.clInt, 1e-9);
    var Z = grab(S20, {lend:{grant:1}}, 'c22'); ok = ok && Z.R[1].clInt === 0 && Z.R[1].clOff === 0 && near(Z.R[1].clGrant, Z.R[1].clOut);
    return {pass:ok, detail:'identity ' + S.chk + '; interest checked in ' + full + ' years, ' + bad + ' off; outlay ' + R.clOut + ', interest ' + R.clInt + ', write-offs ' + R.clOff + ' (adult-years ' + NY + ')'}; });
  t('check 5: with haz young a cohort keeps 0.454 of its capacity after five years (product of the five rates, and the year-1 cohort in a run), within 1e-3; mature 0.0440 every year; none 0', function(){
    LEND = ldOpts(true); var s5 = 1, k; for (k = 1; k <= 5; k++) s5 *= 1 - ldHaz(k);
    var ok = Math.abs(s5 - 0.454) <= 1e-3 && ldHaz(6) === 0.0843 && ldHaz(10) === 0.0843 && ldHaz(11) === 0.0674 && ldHaz(21) === 0.0504 && ldHaz(26) === 0.0440 && ldHaz(40) === 0.0440;
    LEND = ldOpts({haz:'mature'}); ok = ok && ldHaz(1) === 0.0440 && ldHaz(30) === 0.0440; LEND = ldOpts({haz:'none'}); ok = ok && ldHaz(1) === 0; LEND = null;
    var S = grab(S20, {lend:true}, 'c22').S, q = S.co.filter(function(x){ return x.y === 1; })[0], s5r = NaN;
    if (q){ var c = q.c0; for (k = 1; k <= 5; k++) c *= 1 - (k <= 5 ? CFG.LEND_HAZ_YOUNG[k - 1] : 0); s5r = c/q.c0; var left = q.c0; for (k = 1; k <= 18; k++){ LEND = ldOpts(true); left *= 1 - ldHaz(k); } LEND = null; ok = ok && near(q.c, left, 1e-9); }
    return {pass:ok && Math.abs(s5r - 0.454) <= 1e-3, detail:'five-year survival ' + s5 + '; the year-1 cohort ' + (q ? q.c/q.c0 : 'none') + ' left at year 19'}; });
  t('checks 6 and 6b: charters by hand (zone share 0.3 and 0.05, cost full, step): ch 0 and ch 1/7 at s 0.3 leave the cut as without lend; at s 0.05, ch 1/7 adds (1/7 - 0.05) x electricity\'s part of the utility cut; the added subsidy is the chartered part\'s cut less its free part (0.258 of the market price)', function(){
    var a = {}, p = {szh:false}, b, M = 1000, ok = true;
    function fake(s, ch){ PTFS = Object.assign({}, PTFS_DEFAULTS); PTF_OPS = poOpts({curve:'step'}); PA = Object.assign({}, PA_DEFAULTS); PAS = {z:Float64Array.from([s]), s:s, cY:[]}; CMS = null; PFS = null; PRICE = null;
      POS = {wz:Float64Array.from([1]), mz:Float64Array.from([0.2]), cs:0.7, g:0, eN:0, eD:0}; LEND = ch === null ? null : ldOpts({fund:false, ch:ch}); LDS = ch === null ? null : {ch:0}; }
    fake(0.3, null); b = ptfsShares(a, false); var c0 = ptfsCut(a, false, p, true); fake(0.3, 0); ok = ok && ptfsCut(a, false, p, true) === c0; fake(0.3, 1/7); ok = ok && ptfsCut(a, false, p, true) === c0;
    fake(0.05, null); var d0 = ptfsCut(a, false, p, true); fake(0.05, 1/7); var d1 = ptfsCut(a, false, p, true), xu = (1/7 - 0.05)*b.h*CFG.PTFS_UTIL*CFG.LEND_ELEC*(1 - 1/1.80);
    ok = ok && near(d1 - d0, xu, 1e-12) && near(CFG.LEND_ELEC, 0.5535, 1e-4);
    var fr = poFree(a, M, 1 - d1, b.f, b.h, p), want = M*(1/7 - 0.05)*b.h*CFG.LEND_ELEC*(CFG.PTFS_UTIL*(1 - 1/1.80) - poForg('u')), per = (1 - 1/1.80) - poForg('u')/CFG.PTFS_UTIL;
    ok = ok && near(a._chS, want, 1e-12) && Math.abs(per - 0.258) < 0.001 && near(fr, M*(b.f*poForg('f') + b.h*poForg('u'))*0.05 + M*(1/7 - 0.05)*b.h*CFG.LEND_ELEC*poForg('u'), 1e-12);
    PTFS = null; PTF_OPS = null; POS = null; PAS = null; PA = null; PFS = null; CMS = null; PRICE = null; LEND = null; LDS = null;  /* S93: clear the hand-set state before a full run (the supply-path store now keys on PTF running costs, so the run computes its own path) */ 
    var A = tbStudy(pair(R5, {lend:{fund:false, ch:2/3}}), 1, R5, SO, 1)[1], B = tbStudy(pair(R5), 1, R5, SO, 1)[1];
    return {pass:ok && A.chSub > 0 && A.poSub > B.poSub && A.clOut === 0, detail:'added cut ' + (d1 - d0) + ' against ' + xu + '; subsidy ' + a._chS + ' against ' + want + ' (' + per + ' per market dollar); in a run chSub ' + A.chSub}; });
  t('check 7: the money accounts close with lend on: no identity fails that does not fail in the main row (Stress, opt-in, seed 1, the fund and charters 1/7)', function(){
    ACCT = acctNew(); tbStudy(pair(S20, null, 'c22'), 1, S20, SO, 1); var A = ACCT; ACCT = acctNew(); tbStudy(pair(S20, {lend:{ch:1/7}}, 'c22'), 1, S20, SO, 1); var B = ACCT; ACCT = null;
    var bad = Object.keys(B.n).filter(function(k){ return (B.nFail[k] || 0) > (A.nFail[k] || 0); });
    return {pass:bad.length === 0 && (B.n.source || 0) > 0 && (B.n.fin || 0) > 0, detail:bad.map(function(k){ return k + ' ' + B.nFail[k] + ' (worst ' + B.worst[k] + ')'; }).join('; ') + ' (' + Object.keys(B.n).length + ' identities)'}; });
  t('check 8: no random draw: with the fund and charters 1/3 the main stream is at the same place at the end of every year as in the main row (opt-in design, Stress, 20 years)', function(){
    var probe = function(x){ var v = []; REP_HOOK = function(){ v.push(RNG()); }; try { tbStudy([pair(S20, x, 'c22')[1]], 1, S20, SO, 1); } finally { REP_HOOK = null; } return v; };
    var a = probe(null), b = probe({lend:{ch:1/3}}), ok = a.length >= 20 && a.length === b.length && a.every(function(x, i){ return x === b[i]; });
    return {pass:ok, detail:a.length + ' probes, first ' + a[0] + ' against ' + b[0]}; });
  t('refused: lend without open access, with a fixed share, without growth, with fin other than source, charters without po, and unknown or out-of-range settings', function(){
    var thr = function(f){ try { f(); return false; } catch (e){ return true; } }, n = 0, run = function(x){ tbStudy([pair(R5, x)[1]], 1, R5, SO, 1); };
    if (thr(function(){ run({lend:true, pa:'members', po:null}); })) n++;
    if (thr(function(){ run({lend:true, pa:{fix:0.3}}); })) n++;
    if (thr(function(){ run({lend:true, pa:{grow:false}}); })) n++;
    if (thr(function(){ var c = pair(R5, {lend:true})[1]; c.o = Object.assign({}, c.o, {fin:'tax'}); tbStudy([c], 1, R5, SO, 1); })) n++;
    if (thr(function(){ run({lend:{fund:false, ch:0.2}, po:null}); })) n++;
    [{fund:1}, {paceOn:'x'}, {haz:'x'}, {pace:0}, {grant:2}, {ch:-1}].forEach(function(v){ if (thr(function(){ ldOpts(v); })) n++; });
    return {pass:n === 11, detail:n + ' of 11 refused'}; });
  return out;
}
Object.assign(module.exports, { LEND_KEYS, LEND_DEFAULTS, ldOpts, ldHaz, clUnitSuite });  /* S94 */
Object.assign(module.exports, { s68UnitSuite, FIN_KEYS, WY_KEYS, finStep, finRes, wyRes });  /* S68 */
Object.assign(module.exports, { GV_KEYS, GV_DEFAULTS, GV_US, gvOpts });  /* S72 */
/* S72 (Nov 14, 2026): the government account (index.html gvStep, GV_KEYS; row option gv), fx.fin 'debt' and 'cap', the frontier's settings
 * (research-update prereg/2026-11-s72-government-budget.md). */
function s72UnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), A0 = ACCT;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); ACCT = A0; TB = null; LABOR = null; PRICE = null; FX = null; GOV = null; GVS = null; } }
  var P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500}), SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), MS = r2MainStudy();
  function frozen(d){ var c = relMainCfgs(tbPresets(P)).map(function(c){ c.sc = SPEND_SOURCED; c.sn = {abawd:true, slope:true}; c.lt = {s:'all', m:'all'}; return frozenRow(c); });
    var x = d === 'none' ? c[0] : d === 'c22' ? c22Design(c[1]) : c[1]; x.fx = {pthb:true, hb:true, ab:true, sp:true, fin:'report'}; return x; }
  function main(d, fin, f, gv){ var c = r2MainPair(P, d === 'none' ? 'c22' : d)[d === 'none' ? 0 : 1]; if (fin) c.o = Object.assign({}, c.o, {fin:fin}); if (f) c.fx.fin = f; if (gv) c.gv = gv; else delete c.gv; return c; }  /* gv only where a test sets it (the main row carries gv {}) */
  function moved(A, B, keys){ return keys.filter(function(k){ return A._s[k] && B._s[k] && A._s[k][0] !== B._s[k][0]; }); }
  var K = TB_KEYS.concat(FIN_KEYS);
  t('S72: gv {} changes no existing output without the weighted tail (frozen rows: release design under the Source, C2.2 flat contribution with fx.fin money; seed 1)', function(){
    var a = frozen('rel'), b = frozen('rel'), c = frozen('c22'), d = frozen('c22'); c.o = Object.assign({}, c.o, {fin:'tax'}); d.o = Object.assign({}, d.o, {fin:'tax'}); c.fx.fin = 'money'; d.fx.fin = 'money'; b.gv = {}; d.gv = {sh:1, base:'w'};
    var R = tbStudy([a, b, c, d], 1, P, SO, 1), m = moved(R[0], R[1], K).concat(moved(R[2], R[3], K));
    return {pass:!m.length && R[3].gvPay > 0, detail:m.length ? 'moved: ' + m.slice(0, 8).join(', ') : 'C2.2 payout ' + R[3].gvPay.toFixed(0) + ' per adult-year'}; });
  t('S72: with the weighted tail (candidate main row), gv {wb: false} changes no existing output (C2.2 flat contribution, fx.fin money; seed 1)', function(){
    var R = tbStudy([main('c22', 'tax', 'money'), main('c22', 'tax', 'money', {wb:false})], 1, P, MS), m = moved(R[0], R[1], K);
    return {pass:!m.length, detail:m.length ? 'moved: ' + m.slice(0, 8).join(', ') : ''}; });
  t('S72: the government account\'s identity holds every year on every reading (report, money, debt fixed and rule, cap), both designs, Source and flat contribution (seed 1)', function(){
    var rs = [main('none', null, null, {})]; ['rel', 'c22'].forEach(function(d){ rs.push(main(d, null, 'report', {})); ['report', 'money', 'debt', 'cap'].forEach(function(f){ rs.push(main(d, 'tax', f, {})); }); rs.push(main(d, 'tax', 'debt', {r:'rule'})); rs.push(main(d, 'tax', 'debt', {sh:0.5, base:'all', ip:'borrow'})); });
    ACCT = acctNew(); var R = tbStudy(rs, 1, P, MS), A = ACCT, bad = []; ACCT = null;
    R.forEach(function(r, i){ Object.keys(r._s).forEach(function(k){ if (!isFinite(r._s[k][0])) bad.push(i + ':' + k); }); });
    return {pass:A.n.gov >= rs.length*P.years && !A.nFail.gov && !A.nFail.fin && !bad.length, detail:'checks ' + A.n.gov + ', failed ' + (A.nFail.gov || 0) + ' (fin ' + (A.nFail.fin || 0) + '), worst ' + (A.worst.gov || 0).toExponential(2) + (bad.length ? '; non-finite ' + bad.slice(0, 4).join(', ') : '')}; });
  t('S72: fx.fin \'debt\' borrows the unpaid part and makes no new money for it; \'money\' borrows nothing (C2.2 flat contribution, seed 1)', function(){
    var R = tbStudy([main('c22', 'tax', 'debt', {}), main('c22', 'tax', 'money', {})], 1, P, MS), d = R[0], m = R[1];
    return {pass:d.finGapM === 0 && d.gvMon === 0 && d.gvBor > 0 && Math.abs(d.finGapSh) < 1e-9 && m.gvBor === 0 && m.gvInt === 0 && m.gvMon > 0 && d.endoAnn < m.endoAnn,
      detail:'debt: borrowed ' + d.gvBor.toFixed(0) + ', inflation ' + (100*d.endoAnn).toFixed(2) + '%; money: new money ' + m.gvMon.toFixed(0) + ', inflation ' + (100*m.endoAnn).toFixed(2) + '%'}; });
  t('S72: with a zero real rate, no premium and interest borrowed, the last year\'s debt is the sum of the yearly deficits before interest, in year-0 dollars (C2.2 flat contribution, seed 1)', function(){
    var r = tbStudy([main('c22', 'tax', 'debt', {rr:0, dk:0, ip:'borrow'})], 1, P, MS)[0], sum = (r.gvDef - r.gvInt)*P.years;
    return {pass:Math.abs(r.gvDebt - sum) <= 1e-9*Math.max(1, sum) && r.gvDebt > 0 && Math.abs(r.gvRReal) < 1e-9, detail:'debt ' + r.gvDebt.toFixed(2) + ' against ' + sum.toFixed(2) + '; mean real rate ' + r.gvRReal.toExponential(2) + '%'}; });
  t('S72: gv.sh 0: the contribution raises nothing and the deficit is the payout (C2.2 flat contribution, fx.fin money, seed 1)', function(){
    var r = tbStudy([main('c22', 'tax', 'money', {sh:0})], 1, P, MS)[0];
    return {pass:r.gvTax === 0 && r.tauMean === 0 && Math.abs(r.gvDef - r.gvPay) <= 1e-9*r.gvPay && r.gvPay > 0, detail:'payout ' + r.gvPay.toFixed(0) + ', deficit ' + r.gvDef.toFixed(0) + ', tax ' + r.gvTax}; });
  t('S72: fx.fin \'cap\' with the higher cap equal to the cap gives \'money\' exactly (C2.2 flat contribution, seed 1)', function(){
    var R = tbStudy([main('c22', 'tax', 'cap', {capHi:0.9}), main('c22', 'tax', 'money', {})], 1, P, MS), m = moved(R[0], R[1], K.concat(GV_KEYS));
    var R2 = tbStudy([main('c22', 'tax', 'cap', {capHi:0.99})], 1, P, MS)[0];
    return {pass:!m.length && R2.tauMean > R[1].tauMean, detail:(m.length ? 'moved: ' + m.slice(0, 6).join(', ') + '; ' : '') + 'mean rate at cap 0.9 ' + R[1].tauMean.toFixed(3) + ', at 0.99 ' + R2.tauMean.toFixed(3)}; });
  t('S72: the bases: in a two-year run every base sets the same rate (year 0 has no lagged income) and wages plus conversion, and all money income, raise at least as much as wages', function(){
    var P2 = Object.assign({}, P, {years:2}), R = tbStudy(['w', 'wc', 'all'].map(function(b){ var c = r2MainPair(P2, 'c22')[1]; c.o = Object.assign({}, c.o, {fin:'tax'}); c.fx.fin = 'money'; c.gv = {base:b, sh:0.5}; return c; }), 1, P2, MS);
    return {pass:R[0].tauMean === R[1].tauMean && R[1].tauMean === R[2].tauMean && R[1].gvTax >= R[0].gvTax && R[2].gvTax >= R[1].gvTax && R[2].gvTax > R[0].gvTax,
      detail:'rates ' + R.map(function(r){ return r.tauMean.toFixed(4); }).join(' / ') + '; raised ' + R.map(function(r){ return r.gvTax.toFixed(0); }).join(' / ')}; });
  t('S72: refusals come before any switch is set: fx.fin \'debt\' or \'cap\' without gv, \'debt\' with a progressive tax, an unknown base; a no-programme row is unchanged after them', function(){
    var e = [], A = tbStudy([main('none')], 1, P, MS);
    [function(){ return main('c22', 'tax', 'debt'); }, function(){ return main('c22', 'tax', 'cap'); }, function(){ var c = main('c22', 'tax', 'money', {base:'x'}); return c; }].forEach(function(f, i){ try { tbStudy([f()], 1, P, MS); e.push(i + ' ran'); } catch (x){} });
    try { var c = main('c22', 'tax', 'debt', {}); c.o = Object.assign({}, c.o, {taxBase:'prog'}); tbStudy([c], 1, Object.assign({}, P, {years:2}), MS); e.push('prog ran'); } catch (x){}
    var B = tbStudy([main('none')], 1, P, MS), m = moved(A[0], B[0], Object.keys(A[0]._s));
    return {pass:!e.length && !m.length && GOV === null, detail:(e.join(', ') || 'all refused') + (m.length ? '; moved: ' + m.slice(0, 5).join(', ') : '')}; });
  return out; }
Object.assign(module.exports, { s72UnitSuite });  /* S72 */
/* S73 (Nov 14, 2026; research-update prereg/2026-11-s73-participation.md): yearly movement in and out of the labour force (lf.fl) and the programme's
 * participation margin (lf.pm) (index.html lfFlow, lfPM, lfAcc, lfFlowRes, CFG.LF_FLOWS; keys LF_FLOW_KEYS). */
function s73UnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), A0 = ACCT, mb = mulberry32;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { mulberry32 = mb; resetNR6(sv); tbSetG(g); ACCT = A0; TB = null; LABOR = null; PRICE = null; FX = null; LF_SCOPE = null; LFS = null; } }
  var P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500}), MS = r2MainStudy();
  function main(d, lf){ var c = r2MainPair(P, d === 'none' ? 'c22' : d)[d === 'none' ? 0 : 1]; c.lf = lf; return c; }
  function moved(A, B, keys){ return keys.filter(function(k){ return !(A._s[k] && B._s[k]) ? !!A._s[k] !== !!B._s[k] : A._s[k][0] !== B._s[k][0]; }); }
  function all(A, B){ var k = {}; Object.keys(A._s).concat(Object.keys(B._s)).forEach(function(x){ k[x] = 1; }); return Object.keys(k); }
  t('S73: lf with fl and pm unset, or fl null and pm 0, gives S61\'s reading exactly, both runs (C2.2 candidate main pair, seed 1)', function(){
    var R = tbStudy([main('none', {}), main('c22', {}), main('none', {fl:null, pm:0}), main('c22', {fl:null, pm:0})], 1, P, MS), m = moved(R[0], R[2], all(R[0], R[2])).concat(moved(R[1], R[3], all(R[1], R[3])));
    return {pass:!m.length && R[0].lfOut === undefined, detail:m.length ? 'moved: ' + m.slice(0, 8).join(', ') : ''}; });
  t('S73: pm 0 with the flows gives the flows alone exactly; the flows move the run (C2.2 candidate main pair, seed 1)', function(){
    var R = tbStudy([main('c22', {fl:'stock'}), main('c22', {fl:'stock', pm:0}), main('c22', {})], 1, P, MS), m = moved(R[0], R[1], all(R[0], R[1]));
    return {pass:!m.length && R[0].fgt0PY !== R[2].fgt0PY && R[0].lpOut === 0, detail:(m.length ? 'moved: ' + m.slice(0, 8).join(', ') + '; ' : '') + 'basket poverty ' + R[2].fgt0PY.toFixed(3) + ' -> ' + R[0].fgt0PY.toFixed(3)}; });
  t('S73: the flows\' stream draws the same number in a no-programme and a C2.2 run (two per adult-year whatever the state), the margin\'s stream one per adult per population (seed 1)', function(){
    var mb0 = mulberry32, cnt = function(c){ var n = {}; mulberry32 = function(x){ var g = mb0(x); return function(){ n[x] = (n[x] || 0) + 1; return g(); }; }; try { tbStudy([c], 1, P, MS); } finally { mulberry32 = mb0; } return [n[1 + 730073] || 0, n[1 + 730079] || 0]; };
    var A = cnt(main('none', {fl:'stock', pm:0.43})), B = cnt(main('c22', {fl:'stock', pm:0.43})), Y = A[0]/(2*P.nAgents);
    return {pass:A[0] === B[0] && A[1] === B[1] && A[0] > 0 && Y === Math.round(Y) && A[1] % P.nAgents === 0, detail:'flows ' + A[0] + ' and ' + B[0] + ' (' + Y + ' adult-years per adult), margin ' + A[1] + ' and ' + B[1]}; });
  t('S73: the margin\'s rule keeps the expected earnings of today\'s rule exactly: E[lfPM] = max(0, E - I) over the personal draw (seven cases, 20,000-point grid)', function(){
    LF_SCOPE = {conv:'keep', pm:0.43}; lfInit([], 1); var worst = 0, bad = [];
    [[30000, 3000, 3000], [30000, 5000, 3000], [10000, 12000, 12000], [8000, 2000, 2000], [20000, 0, 0], [5000, 4000, 1000], [1000, 900, 900]].forEach(function(c, j){ [0.43, 1, 0.25].forEach(function(pm){ LFS.pm = pm;
      var M = 20000, s = 0; for (var i = 0; i < M; i++){ var a = {_lpU:(i + 0.5)/M}; s += lfPM(a, c[0], c[1], c[2], null, 0, 1); } s /= M; var x = Math.max(0, c[0] - c[1]), d = Math.abs(s - x)/Math.max(1, x);
      worst = Math.max(worst, d); if (d > 2e-4) bad.push(j + '/' + pm + ': ' + s.toFixed(1) + ' vs ' + x); }); });
    return {pass:!bad.length, detail:(bad.join('; ') || 'all match') + ', worst relative gap ' + worst.toExponential(2)}; });
  t('S73: with the margin, a no-programme run has no programme leavers and the C2.2 run has some; earnings per adult-year move by under 2% of the programme\'s earnings change (seeds 1-5)', function(){
    var R = tbStudy([main('none', {fl:'stock'}), main('c22', {fl:'stock'}), main('none', {fl:'stock', pm:0.43}), main('c22', {fl:'stock', pm:0.43})], 5, P, MS), dE0 = R[1].E - R[0].E, dE1 = R[3].E - R[2].E;
    return {pass:R[2].lpOut === 0 && R[3].lpOut > 0 && Math.abs(dE1 - dE0) < 0.02*Math.abs(dE0) + 1, detail:'leavers ' + R[3].lpOut.toFixed(2) + '% of adult-years; programme earnings change ' + dE0.toFixed(0) + ' (pm 0) and ' + dE1.toFixed(0) + ' (pm 0.43)'}; });
  t('S73: a returner\'s wage is the wage at exit times the price ratio, and its no-programme wages likewise', function(){
    LF_SCOPE = {conv:'keep', fl:'stock'}; lfInit([], 1); var a = {wage:1000, _lwNB:900, _wNB:950}, k = 0;
    lfOut(a, 'sch', 4000, 1.1); var ok = a._ret && a._lf === 'sch' && a._ssY === 4000*1.1;
    while (a._lf && k < 1000){ lfFlow(a, 1.32, 3); k++; }
    var r = 1.32/1.1; return {pass:ok && !a._ret && Math.abs(a.wage - 1000*r) < 1e-9 && Math.abs(a._lwNB - 900*r) < 1e-9 && Math.abs(a._wNB - 950*r) < 1e-9, detail:'returned after ' + k + ' years; wage ' + a.wage.toFixed(2)}; });
  t('S91: an adult drawn out at entry (ageing) returns with the wage at entry moved by the prices since entry, not since year 0', function(){
    LF_SCOPE = {conv:'keep', fl:'stock'}; lfInit([], 1); var r0 = LFS.r, k = 0, a = {wage:1000, age:30, _fem:true};
    LFS.r = function(){ return 1e-4; }; DR_PL = 1.5;
    try { lfDraw(a); } finally { LFS.r = r0; DR_PL = 1; }
    var ok = a._ret && a._lf === 'dis' && a._lfP === 1.5 && a._lfW === 1000;
    while (a._lf && k < 1000){ lfFlow(a, 1.8, 3); k++; }
    return {pass:ok && !a._ret && Math.abs(a.wage - 1000*1.8/1.5) < 1e-9, detail:'drawn out at price level 1.5, returned at 1.8 after ' + k + ' years; wage ' + a.wage.toFixed(2) + ' (1200 expected; 1800 before the fix)'}; });
  t('S73: refusals (fl \'x\', pm 2) leave no switch set: a no-programme row is unchanged after them', function(){
    var e = [], A = tbStudy([main('none', {})], 1, P, MS);
    [{fl:'x'}, {pm:2}].forEach(function(l, i){ try { tbStudy([main('none', l)], 1, P, MS); e.push(i + ' ran'); } catch (x){} });
    var B = tbStudy([main('none', {})], 1, P, MS), m = moved(A[0], B[0], all(A[0], B[0]));
    return {pass:!e.length && !m.length && LF_SCOPE === null, detail:(e.join(', ') || 'both refused') + (m.length ? '; moved: ' + m.slice(0, 5).join(', ') : '')}; });
  return out; }
function s73Stock(seeds){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
  try { var P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500}), c = r2MainPair(P, 'c22')[0]; c.lf = {fl:'stock'}; var r = tbStudy([c], seeds, P, r2MainStudy())[0], d = [];
    for (var i = 0; i < seeds; i++) d.push(r._s.lfOutL[i] - r._s.lfOut0[i]); var m = d.reduce(function(a, b){ return a + b; }, 0)/seeds, se = Math.sqrt(d.reduce(function(a, b){ return a + (b - m)*(b - m); }, 0)/(seeds - 1)/seeds);
    return {pass:Math.abs(m) < 1, m:m, se:se, y0:r.lfOut0, yL:r.lfOutL}; } finally { resetNR6(sv); tbSetG(g); } }
Object.assign(module.exports, { s73UnitSuite, s73Stock, lfOut: function(){ return lfOut.apply(null, arguments); }, lfFlow: function(){ return lfFlow.apply(null, arguments); } });  /* S73 */
/* S74 (Nov 15, 2026; research-update prereg/2026-11-s74-central-bank.md; dev/plans/s74-build-map.md): the history environment (preset key hx,
 * index.html HISTORY_ENV, HX, hxPi, hxIdx, hxRecPath, hxYear) and its unit tests. */
function s74UnitSuite(){
  var out = [], fs = require('fs'), path = require('path');
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), A0 = ACCT, mb = mulberry32;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { mulberry32 = mb; resetNR6(sv); tbSetG(g); ACCT = A0; TB = null; LABOR = null; PRICE = null; FX = null; RTY = null; } }
  var MS = r2MainStudy(), PH = Object.assign({}, HISTORY_ENV, {nAgents:500});
  t('S74: the engine\'s history paths (HX) equal sources/s74_history.json and the median-income series, every year and series', function(){
    var J = JSON.parse(fs.readFileSync(path.join(__dirname, 'sources', 's74_history.json'), 'utf8')), S = J.series, bad = [];
    var map = {cpi:'cpi', hR:'homeCSReal', eR:'eqReal', ff:'ff', sh:'shadow', m30:'m30', y10:'y10', ug:'ugap', yg:'ygap', rm:'recMonths', un:'unemp', fa:'fedAssetsGDP', fm:'fedMBSGDP', food:'food', shel:'shelter', med:'medical', t1:'dfaTop1', b50:'dfaBottom50'};
    Object.keys(map).forEach(function(k){ if (HX[k].length !== J.years.length) bad.push(k + ' length'); else HX[k].forEach(function(v, i){ if (v !== S[map[k]][i]) bad.push(k + '[' + J.years[i] + ']'); }); });
    var M = {}; fs.readFileSync(path.join(__dirname, 'sources', 'history', 'macro_drivers.csv'), 'utf8').split('\n').forEach(function(l){ var c = l.split(','); if (c[0] === 'real_median_household_income') M[+c[1]] = +c[3]; });
    J.years.forEach(function(y, i){ if (HX.mhi[i] !== M[y]) bad.push('mhi[' + y + ']'); });
    return {pass:!bad.length && HX.y0 === J.years[0] && HX.n === J.years.length, detail:bad.slice(0, 6).join(', ') || HX.n + ' years x ' + (Object.keys(map).length + 1) + ' series'}; });
  t('S74: the history recession rule flags 2008-2013 and 2020, with real median income over its earlier peak (capped at 1)', function(){
    var R = hxRecPath(21), on = [], m = [];
    R.forEach(function(r, y){ if (r.active){ on.push(2005 + y); m.push(r.incomeMultiplier.toFixed(4)); } });
    var want = [2008, 2009, 2010, 2011, 2012, 2013, 2020], ok = on.join() === want.join() && Math.abs(R[3].incomeMultiplier - 72260/74810) < 1e-12 && Math.abs(R[15].incomeMultiplier - 83590/85320) < 1e-12
      && R.every(function(r){ return r.incomeMultiplier > 0 && r.incomeMultiplier <= 1 && (r.active || r.incomeMultiplier === 1); });
    return {pass:ok, detail:on.join(' ') + ' (multipliers ' + m.join(' ') + ')'}; });
  t('S74: the outside index is the product of the yearly CPI-U changes (undamped, f 1), damped in positive years only, and year 0 is the start', function(){
    var x = 1, ok = hxIdx(0, 1) === 1 && hxPi(0) === 0, worst = 0;
    for (var y = 1; y < 21; y++){ x *= 1 + HX.cpi[y]/100; worst = Math.max(worst, Math.abs(hxIdx(y, 1) - x)); }
    var d = hxIdx(4, 0.5), w = (1 + 0.5*HX.cpi[1]/100)*(1 + 0.5*HX.cpi[2]/100)*(1 + HX.cpi[3]/100)*(1 + 0.5*HX.cpi[4]/100);  /* year 3 is 2008 (-0.02%): not damped */
    var thrown = false; try { hxPi(21); } catch (e){ thrown = true; }
    return {pass:ok && worst < 1e-12 && Math.abs(d - w) < 1e-15 && HX.cpi[3] < 0 && thrown, detail:'2025 level ' + x.toFixed(4) + ' of 2005\'s; worst gap ' + worst.toExponential(1)}; });
  t('S74: under hx, rtStep pays nominal assets phi x the federal funds rate, floating debt the rate plus sp, and real classes the year\'s real gains', function(){
    var R = rtOpts({}), b = {r:[100, 0, 50, 0, 10], v:[100, 0, 50, 0, 10], n:200, dv:40, df:80, en:200, ed:40}, pi = 0.03, ry = hxYear({hx:{sp:0.02}}, 4), I = rtStep(b, 0, pi, R, null, ry);
    var fh = (1 + pi)*(1 + HX.hR[4]/100) - 1, fe = (1 + pi)*(1 + HX.eR[4]/100) - 1, want = 100*fh + 50*fe + 10*pi + 200*0.46*HX.ff[4]/100 - 40*(HX.ff[4]/100 + 0.02) - 0;
    return {pass:Math.abs(I - want) < 1e-9 && Math.abs(b.n - 200*(1 + 0.46*HX.ff[4]/100)) < 1e-9 && Math.abs(b.df - 80) < 1e-12, detail:'revaluation ' + I.toFixed(6) + ' (expected ' + want.toFixed(6) + ')'}; });
  t('S74: hx is refused past 2025, and the no-programme run of a History pair carries hx (tbComp via baselineFor)', function(){
    var thrown = false; try { hxRecPath(22); } catch (e){ thrown = true; }
    return {pass:thrown && tbPresets(PH).baseline().hx === true && baselineFor(PH, false).hx === true, detail:''}; });
  t('S74: a History run of the candidate main pair: eight main-stream draws per adult-year, every output finite, the accounting identities hold (both designs, seed 1)', function(){
    var bad = [];
    ['c22', 'rel'].forEach(function(d){ var R = r2PairCheck('hx', 1, {only:['rt'], design:d});
      R.rows.forEach(function(x){ if (!x.pass) bad.push(d + ' ' + x.id + ': ' + (x.threw || JSON.stringify({acct:x.acct.nFail, draws:x.draws.bad, nf:x.nonFinite.slice(0, 3), own:x.own.slice(0, 3)}))); });
      if (!R.runOrder.mainSame || !R.runOrder.noneSame) bad.push(d + ' run order'); });
    return {pass:!bad.length, detail:bad.slice(0, 3).join('; ') || 'main row and rt alternative, both designs'}; });
  var CB0 = {a:0, b:0, r:0, sp:0, lag:-1, qe:false, k:0, se:0, sh:0, su:0, fl:false, fs:false};  /* the nesting: today's reading (i = the year's inflation) */
  function frz(E, d){ var P = Object.assign({}, E, {years:20, nAgents:500}); return {P:P, cf:r2FreezePair(P, d)}; }
  function same(A, B){ var k = Object.keys(A._s).filter(function(x){ return B._s[x] && !/^cb/.test(x); }), bad = k.filter(function(x){ return Array.prototype.join.call(A._s[x], ',') !== Array.prototype.join.call(B._s[x], ','); }); return bad; }
  t('S74: cb at today\'s reading (a 0, b 0, r 0, sp 0, the year\'s own inflation, no purchases, refinancing, price, job-loss or sale channels) gives today\'s figures exactly, both runs (the floor off: the programme lowers the price level in some Reference years; frozen C2.2 pair, Reference, Adverse, Stress, seed 1)', function(){
    var bad = [];
    [['ref', FULL_INTEGRATION], ['adv', ADVERSE_REFERENCE], ['st', STRESS_TEST]].forEach(function(e){ var F = frz(e[1], 'c22'), G = r2FreezePair(F.P, 'c22'); G.forEach(function(c){ c.cb = Object.assign({}, CB0); });
      var R = tbStudy(F.cf.concat(G), 1, F.P, MS); [0, 1].forEach(function(i){ var m = same(R[i], R[i + 2]); if (m.length) bad.push(e[0] + ' run ' + i + ': ' + m.slice(0, 5).join(', ')); }); });
    return {pass:!bad.length, detail:bad.slice(0, 3).join('; ') || 'every output identical in six runs'}; });
  t('S74: the floor holds (i >= 0 every year), purchases start only in a year with i* < 0, and unwind by a fifth of their peak a year (main cb, Adverse and History, no programme and C2.2, seed 1)', function(){
    var bad = [], log = [], n = 0, nq = 0; CB_HOOK = function(x){ log.push(x); };
    try { [ADVERSE_REFERENCE, HISTORY_ENV].forEach(function(E){ var P = Object.assign({}, E, {nAgents:500}); if (!P.years || P.years > 21) P.years = 20; var cf = r2FreezePair(P, 'c22'); cf.forEach(function(c){ c.cb = {}; }); tbStudy(cf, 1, P, MS); }); }
    finally { CB_HOOK = null; }
    log.forEach(function(x, j){ n++; if (!(x.i >= 0)) bad.push('i ' + x.i + ' in year ' + x.yr); var pv = j && log[j - 1].yr === x.yr - 1 ? log[j - 1] : null;
      if (pv && x.Y > pv.Y + 1e-15 && !(x.ist < 0)) bad.push('purchases rose with i* >= 0 in year ' + x.yr); if (x.ist < 0) nq++;
      if (pv && x.ist >= 0 && pv.Y > 0 && x.Y > 0 && !(x.Y < pv.Y)) bad.push('no unwinding in year ' + x.yr); });
    return {pass:!bad.length && nq > 0, detail:(bad.slice(0, 3).join('; ') || 'ok') + '; ' + n + ' run-years, ' + nq + ' below the floor'}; });
  t('S74: refinancing reaches only households with home equity of at least 20% (the home-secured part of fixed-rate debt), and k 0 leaves fixed-rate debt unchanged', function(){
    var R = rtOpts({}), ry = {rho:[0, 0, 0, 0, 0], rb:[0, 0, 0, 0, 0], i:0.02, sp:0.03, rf:0.1, eq:0.2, cb:true, def:1, n0:null, f0:null};
    function bal(home, df){ return {r:[home, 0, 0, 0, 0], v:[home, 0, 0, 0, 0], n:0, dv:0, df:df, en:0, ed:0}; }
    var A = bal(100, 80), B = bal(100, 85), C = bal(100, 150), D = bal(0, 50), E = bal(100, 80);
    [A, B, C, D].forEach(function(b){ rtStep(b, 0, 0, R, null, ry); }); var k0 = Object.assign({}, ry, {rf:0}); rtStep(E, 0, 0, R, null, k0);
    var ok = Math.abs(A.df - 72) < 1e-12 && B.df === 85 && C.df === 150 && D.df === 50 && E.df === 80 && Math.abs(A.cbR - 8) < 1e-12;
    return {pass:ok, detail:'20% equity: ' + A.df.toFixed(2) + '; 15%: ' + B.df + '; under water: ' + C.df + '; no home: ' + D.df + '; k 0: ' + E.df}; });
  t('S74: the job-loss chance is linear in unemployment through the CPS anchors and held in [0, 1]; with no stance change the anchors are exact', function(){
    var m = (CB_U.n + CB_U.r)/2, ok = cbJob(CB_U.n) === CFG.EMPL_P && Math.abs(cbJob(CB_U.r) - CFG.EMPL_P_REC) < 1e-15 && Math.abs(cbJob(m) - (CFG.EMPL_P + CFG.EMPL_P_REC)/2) < 1e-15 && cbJob(-1) === 0 && cbJob(5) === 1;
    return {pass:ok, detail:'anchors ' + CB_U.n + ' and ' + CB_U.r}; });
  t('S74: with gv r \'rule\' and cb both on, the programme\'s borrowing pays cb\'s rate plus the debt premium (dk 0: exactly cb\'s rate; C2.2, fx.fin debt, Adverse, seed 1)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE, {years:20, nAgents:500}), cf = r2FreezePair(P, 'c22'), c = cf[1], log = []; c.cb = {}; c.gv = {r:'rule', dk:0}; c.o = Object.assign({}, c.o, {fin:'tax'}); c.fx.fin = 'debt'; cf[0].cb = {};
    CB_HOOK = function(x){ log.push(x); }; var R; try { R = tbStudy([c], 1, P, MS); } finally { CB_HOOK = null; }
    var last = {}; log.forEach(function(x){ last[x.yr] = x.i; }); var ys = Object.keys(last), m = ys.reduce(function(u, y){ return u + last[y]; }, 0)/ys.length;
    return {pass:Math.abs(R[0].gvRate - m*100) < 1e-9 && R[0].gvBor > 0, detail:'borrowing rate ' + R[0].gvRate.toFixed(4) + '%, the rule ' + (m*100).toFixed(4) + '%'}; });
  t('S74: cb on in four environments: eight main-stream draws per adult-year, every output finite, the accounting identities hold (frozen-row rule, C2.2 candidate pair, seed 1)', function(){
    var bad = []; ['ref', 'adv', 'st', 'hx'].forEach(function(e){ var R = r2PairCheck(e, 1, {only:['cb']}); R.rows.forEach(function(x){ if (!x.pass) bad.push(e + ' ' + x.id + ': ' + (x.threw || JSON.stringify({acct:x.acct.nFail, draws:x.draws.bad, nf:x.nonFinite.slice(0, 3), own:x.own.slice(0, 3)}))); }); });
    return {pass:!bad.length, detail:bad.slice(0, 3).join('; ') || 'main and cb rows pass'}; });
  t('S74: forced sales: what sellers sell equals what buyers buy plus the part sent outside, by class and at the price paid; buyers are pro rata to their nominal assets (direct, discount 0.1)', function(){
    var dr0 = DEBT_READ, P0 = DR_PL; DEBT_READ = {lim:2500}; DR_PL = 1;
    try { CBS = {P:[1, 1], fq:[0, 0, 0, 0, 0], fc:0, fs:{q:0, n:0, ay:0, rec:0, out:0, yrs:0, paid:0, val:0, bought:0, gap:0, S:[0, 0, 0, 0, 0, 0, 0], B:[0, 0, 0, 0, 0, 0, 0]}};
      var ry = {fd:0.1, def:1, rec:true}, mk = function(r, n, dv, ed){ return {r:r.slice(), v:r.slice(), n:n, dv:dv, ed:ed, g:2}; };
      var s1 = mk([100, 50, 30, 10, 5], 0, 2600 + 60, 100), s2 = mk([0, 0, 0, 0, 0], 0, 9000, 0), b1 = mk([0, 0, 0, 0, 0], 300, 0, 0), b2 = mk([0, 0, 0, 0, 0], 100, 0, 0), b3 = mk([0, 0, 0, 0, 0], 50, 0, 0);
      var A = [s1, s2, b1, b2, b3].map(function(b, i){ return {_rt:b, yrCostUSD:i === 4 ? 200 : 100}; }), L1 = cbSell(A[0], s1, ry), L2 = cbSell(A[1], s2, ry);
      var want = 60/0.9, okS = Math.abs(s1.r[2] - (30 - want < 0 ? 0 : 30 - want)) < 1e-9, sold = [100 - s1.r[0], 50 - s1.r[1], 30 - s1.r[2]];
      var okSell = Math.abs(sold[0] + sold[1] + sold[2] - want) < 1e-9 && s1.r[2] === 0 && Math.abs(sold[1] - (want - 30)) < 1e-9 && sold[0] === 0 && Math.abs(s1.dv - 2600) < 1e-9 && Math.abs(L1 + want*0.1) < 1e-9 && L2 === 0 && s2.dv === 9000;
      cbSettle(CBS, A);  /* b3 has 50 < half of 200: not a buyer; b1 and b2 split 3:1; their 400 cannot pay the 60: no, it can (phi 1) */
      var got1 = b1.r[1] + b1.r[2], got2 = b2.r[1] + b2.r[2], okB = Math.abs(got1 - 3*got2) < 1e-9 && Math.abs(got1 + got2 - want) < 1e-9 && b3.r[2] === 0 && Math.abs((300 - b1.n) + (100 - b2.n) - 60) < 1e-9 && Math.abs(b1.fsG - (got1 - (300 - b1.n))) < 1e-12 && Math.abs(CBS.fs.gap) < 1e-9 && CBS.fs.out < 1e-9;
      return {pass:okS && okSell && okB, detail:'sold ' + want.toFixed(3) + ' for 60 (shares, then other real estate); bought ' + got1.toFixed(3) + ' and ' + got2.toFixed(3)}; }
    finally { DEBT_READ = dr0; DR_PL = P0; CBS = null; } });
  t('S74: forced sales off (cb fs false) moves no real asset; on, the ledger closes and the discount reading lowers the price paid (no programme, Adverse, seed 1)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE, {years:20, nAgents:500}), rows = [{}, {fs:false}, {fd:0.1}].map(function(x){ var c = r2FreezePair(P, 'c22')[0]; c.cb = x; return c; }), R = tbStudy(rows, 1, P, MS);
    var ok = R[1].fsQ === 0 && R[1].fsYrs === 0 && R[0].fsQ > 0 && Math.abs(R[0].fsGap) < 1e-6 && R[0].fsPx === 1 && Math.abs(R[2].fsPx - 0.9) < 1e-12 && Math.abs(R[2].fsGap) < 1e-6;
    return {pass:ok, detail:'sold per adult-year ' + R[0].fsQ.toFixed(1) + ' (main), ' + R[1].fsQ + ' (off); price paid ' + R[2].fsPx.toFixed(3) + ' with the discount'}; });
  t('S74: hx rp \'infl\' (History with no central bank) pays today\'s reading of rates (phi and psi x the year\'s inflation, no refinancing) and keeps History\'s asset gains; cb refuses it', function(){
    var R = rtOpts({}), ry = hxYear({hx:{rp:'infl'}}, 4), b = {r:[100, 0, 50, 0, 10], v:[100, 0, 50, 0, 10], n:200, dv:40, df:80, en:200, ed:40}, pi = 0.03, I = rtStep(b, 0, pi, R, null, ry);
    var want = 100*((1 + pi)*(1 + HX.hR[4]/100) - 1) + 50*((1 + pi)*(1 + HX.eR[4]/100) - 1) + 10*pi + 200*0.46*pi - 40*pi, thrown = false;
    var sv = CB; CB = cbOpts({}); try { cbYear({hx:{rp:'infl'}}, 0, 1, null, []); } catch (e){ thrown = true; } finally { CB = sv; CBS = null; CBJ = null; }
    return {pass:Math.abs(I - want) < 1e-9 && ry.i === null && thrown, detail:'revaluation ' + I.toFixed(6) + ' (expected ' + want.toFixed(6) + ')'}; });
  /* S74 part 3 (Nov 16, 2026): the spending reading cb.dm and the who-gains reporting (study option stab) */
  t('S74 part 3: cb dm 0 gives the main rule exactly; with dm 1 the share of the cash surplus consumed is the share less the year\'s stance deviation, held in [0, 1], and the run moves; a negative dm is refused (no programme, Adverse, seed 1)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE, {years:20, nAgents:500}), rows = [{}, {dm:0}, {dm:1}].map(function(x){ var c = r2FreezePair(P, 'c22')[0]; c.cb = x; return c; }), log = [], bad = [];
    CB_HOOK = function(x){ var want = Math.max(0, Math.min(1, SURPLUS_CONSUMPTION_SHARE - x.dm)); if (x.dm !== 0 && Math.abs(x.dm - x.d) > 1e-15) bad.push('dm ' + x.dm + ' against d ' + x.d + ' in year ' + x.yr); if (Math.abs(cbSc() - want) > 1e-15) bad.push('share in year ' + x.yr); log.push(x); };
    var R; try { R = tbStudy(rows, 1, P, MS); } finally { CB_HOOK = null; }
    var m = same(R[0], R[1]), nz = log.filter(function(x){ return x.dm !== 0; }).length, thrown = false; try { cbOpts({dm:-1}); } catch (e){ thrown = true; }
    var moved = R[2].medWealthReal !== R[0].medWealthReal || R[2].fgt0PY !== R[0].fgt0PY;
    return {pass:!m.length && !bad.length && nz > 0 && moved && thrown && CBDM === 0, detail:(m.slice(0, 3).join(', ') || bad.slice(0, 2).join('; ') || 'identical at 0') + '; ' + nz + ' run-years with a spending response'}; });
  t('S74 part 3: the who-gains tallies by group: 0 with cb off (Adverse); with cb on, forced-sale gains are 0 with fs off and the job-loss tally is 0 with su 0; own inflation is History\'s only, inside its 10th-90th band, and CPI-U\'s mean is the series\' (no programme, seed 1)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE, {years:20, nAgents:500}), S = Object.assign({}, MS, {stab:true});
    var rows = [null, {}, {fs:false}, {su:0}].map(function(x){ var c = r2FreezePair(P, 'c22')[0]; if (x) c.cb = x; return c; }), R = tbStudy(rows, 1, P, S), bad = [], G = ['q1', 'q2', 'q3', 'q4', 'q5', 't1'];
    G.forEach(function(g){ ['A', 'N', 'F', 'R', 'J', 'B', 'S'].forEach(function(c){ if (R[0]['wg' + c + g] !== 0) bad.push('off wg' + c + g); }); if (R[2]['wgB' + g] !== 0 || R[2]['wgS' + g] !== 0) bad.push('fs off ' + g); if (R[3]['wgJ' + g] !== 0) bad.push('su 0 ' + g); });
    var any = G.some(function(g){ return R[1]['wgJ' + g] !== 0; }) && G.some(function(g){ return R[1]['wgB' + g] !== 0; }) && R[0].stIo === 0 && R[1].stIo === 0;
    var PH2 = Object.assign({}, HISTORY_ENV, {nAgents:500}), H = tbStudy([r2FreezePair(PH2, 'c22')[0]], 1, PH2, S)[0], c = 0; for (var y = 1; y < 21; y++) c += HX.cpi[y];
    var okI = Math.abs(H.stIc - c/20) < 1e-12 && H.stI10 <= H.stIo && H.stIo <= H.stI90 && H.stIo > 0 && H.stLy_1 !== 0 && H.stLy_0 === 0;
    return {pass:!bad.length && any && okI, detail:(bad.slice(0, 4).join(', ') || 'ok') + '; History own inflation ' + H.stIo.toFixed(3) + '% a year (CPI-U ' + H.stIc.toFixed(3) + '%)'}; });
  return out; }
/* S75 part 2 (Nov 16, 2026; research-update prereg/2026-11-s75-deep-history.md, Part B "Unit tests", and Amendment 4): the era paths and settings
 * (index.html HXE, HX0, hxRun, hxTax, hxTRes; options hx.era, hx.T, hx.Tr, hx.H). */
function s75UnitSuite(){
  var out = [], fs = require('fs'), path = require('path');
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), A0 = ACCT, mb = mulberry32;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { mulberry32 = mb; resetNR6(sv); tbSetG(g); ACCT = A0; TB = null; LABOR = null; PRICE = null; FX = null; RTY = null; HX = HX0; HXH = 0; HXTS = null; } }
  var MS = Object.assign(r2MainStudy(), {stab:true}), LEN = {e1:27, e2:12, e3:25, e4:19};
  function env(hx){ return Object.assign({}, HISTORY_ENV, {nAgents:500, years:hx && hx.era ? LEN[hx.era] : HISTORY_ENV.years, hx:hx || true}); }
  function run(hx, d, cb, seeds){ var P = env(hx), cf = r2FreezePair(P, d || 'c22'); if (cb) cf.forEach(function(c){ c.cb = Object.assign({}, cb); }); return tbStudy(cf, seeds || 1, P, MS); }
  function diff(A, B, skip){ var bad = []; A.forEach(function(r, i){ var k = Object.keys(r._s).filter(function(x){ return !(skip && skip.test(x)); });
      if (k.length !== Object.keys(B[i]._s).filter(function(x){ return !(skip && skip.test(x)); }).length) bad.push(i + ': key sets differ');
      k.forEach(function(x){ if (!B[i]._s[x] || Array.prototype.join.call(r._s[x], ',') !== Array.prototype.join.call(B[i]._s[x], ',')) bad.push(i + ':' + x); }); }); return bad; }
  t('S75: the engine\'s era paths (HXE) equal sources/s75_hx.json, every era, year, series and setting', function(){
    var J = JSON.parse(fs.readFileSync(path.join(__dirname, 'sources', 's75_hx.json'), 'utf8')), bad = [];
    ['e1', 'e2', 'e3', 'e4'].forEach(function(e){ var x = HXE[e], j = J[e]; if (x.era !== e || x.y0 !== j.y0 || x.n !== j.n || x.n !== LEN[e]) bad.push(e + ' header');
      Object.keys(j.series).forEach(function(k){ if (!x[k] || x[k].length !== x.n) bad.push(e + ' ' + k + ' length'); else x[k].forEach(function(v, i){ if (v !== j.series[k][i]) bad.push(e + ' ' + k + '[' + (j.y0 + i) + ']'); }); });
      j.T.d.forEach(function(v, g){ if (Math.abs(x.T[g] - v/100) > 1e-15) bad.push(e + ' T' + g); }); if (Math.abs(x.hm - j.H.hm/100) > 1e-15) bad.push(e + ' hm');
      if (x.R.a !== j.R.a || x.R.b !== j.R.b || x.R.r !== j.R.r || x.R.pt !== 0.02) bad.push(e + ' R'); });
    return {pass:!bad.length && HX === HX0, detail:bad.slice(0, 6).join(', ') || '4 eras, ' + Object.keys(J.e1.series).length + ' series each, with T, H and R'}; });
  t('S75: off is identical: hx without era is S74\'s History bit for bit (HX0), before and after era runs; and the era leaves no state behind', function(){
    var A = run(null), B0 = run({era:'e2', T:true, H:true}), B = run({rp:'actual'}), C = run({}), bad = diff(A, B).concat(diff(A, C));
    return {pass:!bad.length && HX === HX0 && HXTS === null && B0[0].hxTCh > 0, detail:bad.slice(0, 4).join(', ') || 'identical (both rows, every key)'}; });
  t('S75: an era runs its own paths: the outside index is the product of its CPI-U changes, year 0 carries no recession, later years follow S74\'s rule, and a run past the era is refused', function(){
    var bad = [], thrown = false;
    ['e1', 'e2', 'e3', 'e4'].forEach(function(e){ HX = HXE[e]; var x = 1; for (var y = 1; y < HX.n; y++){ x *= 1 + HX.cpi[y]/100; if (Math.abs(hxIdx(y, 1) - x) > 1e-12*x) bad.push(e + ' idx ' + y); }
      var R = hxRecPath(HX.n); if (R[0].active) bad.push(e + ' year 0'); for (var y2 = 1; y2 < HX.n; y2++) if (R[y2].active !== (HX.rm[y2] > 0 || HX.ug[y2] >= 2)) bad.push(e + ' rec ' + y2); });
    HX = HXE.e3; var y0rec = HX.ug[0] >= 2; HX = HXE.e4; try { hxT(19); } catch (e){ thrown = true; } HX = HX0;
    return {pass:!bad.length && thrown && y0rec, detail:(bad.slice(0, 4).join(', ') || 'ok') + '; 1983 (e3 year 0) has an unemployment gap over 2 points and is not flagged'}; });
  t('S75: arm T with every group\'s change at 0 is arm P exactly; arm H with growth 0 is arm P exactly (both designs, e2, seed 1)', function(){
    var bad = [];
    ['c22', 'rel'].forEach(function(d){ var P0 = run({era:'e2'}, d), T0 = run({era:'e2', T:[0, 0, 0, 0]}, d), H0 = run({era:'e2', H:0}, d);
      diff(P0, T0, /^hxT/).forEach(function(b){ bad.push(d + ' T ' + b); }); diff(P0, H0).forEach(function(b){ bad.push(d + ' H ' + b); }); if (T0[0].hxTCh !== 0) bad.push(d + ' charge'); });
    return {pass:!bad.length, detail:bad.slice(0, 4).join(', ') || 'identical'}; });
  t('S75: arm T charges each group its change on its income and returns about what it raises (revenue-neutral within 5% of the charges); without the rebate nothing is returned; hx.T true needs an era', function(){
    var R = run({era:'e1', T:true}), N = run({era:'e1', T:true, Tr:false}), thrown = 0; [{T:true}, {H:true}, {era:'e9'}, {era:'e1', T:[1, 2]}].forEach(function(h){ try { hxOpts(h); } catch (e){ thrown++; } });
    var ok = R[0].hxTCh > 0 && Math.abs(R[0].hxTGap) < 5 && R[0].hxTRb !== 0 && N[0].hxTRb === 0 && Math.abs(N[0].hxTNet - (N[0].hxTGap/100*N[0].hxTCh)) < 1e-9 && thrown === 4;
    var S = {d:[0.1, 0.2, 0.3, 0.4], rb:true, cur:[], cut:null, R:0, yr:-1, ch:0, rbS:0, chA:0, n:0}, sv = HXTS; HXTS = S; var c0 = [];
    for (var i = 0; i < 100; i++) c0.push(hxTax({}, 0, i, 1)); var c1 = hxTax({}, 1, 198, 2), c2 = hxTax({}, 1, 20, 2), c3 = hxTax({}, 1, 120, 2); HXTS = sv;  /* real incomes 99 (top 1%), 10 (bottom half), 60 (middle 40%) */
    var want = (0.1*1225 + 0.2*2780 + 0.3*(90 + 91 + 92 + 93 + 94 + 95 + 96 + 97 + 98) + 0.4*99)/100;  /* last year's 0..99 at the four rates, per adult */
    var okD = c0.every(function(x){ return x === 0; }) && S.cut[0] === 49 && S.cut[1] === 89 && S.cut[2] === 98 && Math.abs(S.R - want) < 1e-12 && Math.abs(c1 - (0.4*198 - want*2)) < 1e-12 && Math.abs(c2 - (0.1*20 - want*2)) < 1e-12 && Math.abs(c3 - (0.2*120 - want*2)) < 1e-12;
    return {pass:ok && okD, detail:'e1 C2.2 none: charge ' + R[0].hxTCh.toFixed(0) + ' per adult-year, gap ' + R[0].hxTGap.toFixed(2) + '% (rebate on), ' + N[0].hxTGap.toFixed(1) + '% (off)'}; });
  t('S75: arm H raises the basket\'s medical price by (1 + hm)^t against the rest each year and moves the run', function(){
    var log = [], P = env({era:'e3', H:true}), cf = r2FreezePair(P, 'c22'), pm = pmBasketIdx; var R0 = run({era:'e3'});
    pmBasketIdx = function(c){ log.push(c.medical/c.food); return pm(c); }; var R; try { R = tbStudy([cf[0]], 1, P, MS); } finally { pmBasketIdx = pm; }
    var hm = HXE.e3.hm, ok = log.length > 2 && R[0].fgt0PY !== R0[0].fgt0PY;
    return {pass:ok && hm > 0, detail:'hm ' + (hm*100).toFixed(3) + '% a year; ' + log.length + ' price steps logged; medical over food in the last step ' + log[log.length - 1].toFixed(4)}; });
  t('S75: an era with every setting on (T, H; e1 with the main and cb rows, and arm A with the era\'s rule) keeps eight main-stream draws per adult-year, every output finite, and the accounting identities (main and cb rows, C2.2, seed 1)', function(){
    var bad = [], E = Object.assign({}, HISTORY_ENV, {hx:{era:'e1', T:true, H:true}}), R = r2PairCheck('hx', 1, {only:['cb'], env:E, years:27});
    R.rows.forEach(function(x){ if (!x.pass) bad.push(x.id + ': ' + (x.threw || JSON.stringify({acct:x.acct.nFail, draws:x.draws.bad, nf:x.nonFinite.slice(0, 3), own:x.own.slice(0, 3)}))); });
    var A = run({era:'e1', T:true, H:true}, 'rel', HXE.e1.R), nf = []; A.forEach(function(r, i){ Object.keys(r._s).forEach(function(k){ if (Array.prototype.some.call(r._s[k], function(v){ return !isFinite(v); })) nf.push(i + ':' + k); }); });
    return {pass:!bad.length && !nf.length && A[0].stP3e !== undefined, detail:bad.concat(nf).slice(0, 3).join('; ') || 'main and cb rows pass; arm A (e1, release design) finite'}; });
  return out; }
Object.assign(module.exports, { s75UnitSuite, HXE, HX0, hxRun, hxTax, cbSell, cbSettle, s74UnitSuite, HISTORY_ENV, HX, hxPi, hxIdx, hxRecPath, hxYear, cbOpts, cbYear, cbJob, CB_DEFAULTS, CB_U, CB_KEYS, setCbHook:function(f){ CB_HOOK = f; } });  /* S74 */
/* S58 (Nov 9, 2026): the capacity price rule (index.html PRICE_RULE, PR_DEFAULTS, prStep, prComp, prRes; row option pr) and the money-flow table (study option mf). */
function prUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), r0 = [PRICE_RULE, PR_OPTS];
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); PRICE_RULE = r0[0]; PR_OPTS = r0[1]; PRS = null; TB = null; LABOR = null; PRICE = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), Y = {sn:{abawd:true, slope:true}, lt:{s:'all', m:'all'}};
  var P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:200});
  function row(prog, x, c22, o){ var M = relMainCfgs(tbPresets(P)), c = frozenRow(Object.assign(M[prog ? 1 : 0], JSON.parse(JSON.stringify(Y)), JSON.parse(JSON.stringify(x || {}))));
    if (o) c.o = Object.assign({}, c.o || {}, o); return c22 ? c22Design(c) : c; }
  function same(A, B, keys){ var bad = []; keys.forEach(function(k){ if (A._s[k][0] !== B._s[k][0]) bad.push(k); }); return bad; }
  /* the rule alone, fed its own inflation: seq of U/Y by year; returns the state */
  function sim(o, seq, wIdx){ var S = prNew(o, true), PG = 1, B = 1, piG = 0;
    seq.forEach(function(uy, yr){ var PGn = prStep(S, uy, 1, 1, wIdx === undefined ? 1 : wIdx, piG, B, 0, yr, PG*(1 + uy)); piG = PGn/PG - 1; PG = PGn; B = Math.exp(S.p.gen); });
    return S; }
  t('S58: off is today\'s rule: pr absent and pr \'qt\' give every output of the C2.2 design and its no-programme run identically, and add no pr key', function(){
    var R = tbStudy([row(false), row(false, {pr:'qt'}), row(true, null, true), row(true, {pr:'qt'}, true)], 1, P, SO), bad = same(R[0], R[1], TB_KEYS).concat(same(R[2], R[3], TB_KEYS));
    return {pass:bad.length === 0 && R[1].prOn === undefined && R[3].prOn === undefined, detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : ''}; });
  t('S58: no new money: the no-programme run under the capacity rule gives every output of today\'s rule exactly (seed 1, Reference)', function(){
    var R = tbStudy([row(false), row(false, {pr:true})], 1, P, SO), bad = same(R[0], R[1], TB_KEYS);
    return {pass:bad.length === 0 && R[1].prOn === 1 && R[1].prX === 0, detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : ''}; });
  t('S58: nesting: k = 1, r = a = h = 0 with rs false is today\'s rule (the rule alone over 30 random years to 1e-12; the C2.2 design\'s year-20 price level to 1e-9 in Reference, and in Adverse on seed 39, 500 adults, whose recession leaves idle income after the spending layer, where rs true differs)', function(){
    var rg = mulberry32(58), seq = [], q = 1; for (var i = 0; i < 30; i++){ seq.push(0.5*rg()); q *= 1 + seq[i]; }
    var S = sim({k:1, r:0, a:0, h:0, rs:false}, seq), d1 = Math.abs(Math.exp(S.p.gen)/q - 1), nest = {k:1, r:0, a:0, h:0, rs:false};
    var R = tbStudy([row(true, null, true), row(true, {pr:nest}, true)], 1, P, SO), d2 = Math.abs(R[1].pLev20/R[0].pLev20 - 1);
    var Pa = Object.assign({}, ADVERSE_REFERENCE, {years:20, nAgents:500}), rowA = function(x){ var M = relMainCfgs(tbPresets(Pa)); return c22Design(frozenRow(Object.assign(M[1], JSON.parse(JSON.stringify(Y)), x || {}))); };
    var Q = tbStudy([rowA(), rowA({pr:nest}), rowA({pr:{k:1, r:0, a:0, h:0}})], 39, Pa, SO, 39), d3 = Math.abs(Q[1].pLev20/Q[0].pLev20 - 1), d4 = Math.abs(Q[2].pLev20/Q[0].pLev20 - 1);
    /* S103 (Nov 26, 2026; research-update audits/2026-11-26-s103-audit.md, section 2): with the private price at the sale (the default since v5.9.22) seed 39's
     * recession leaves no idle income (prSlk 0), so the slack reading has nothing to count (d4 about 1e-15, information). With the price paid a year late, the timing
     * the price-rule study ran on, it leaves 23.7% idle and counting it moves the year-20 level by 0.19%, each row on its own path (d5, asserted again). The
     * v5.9.22 note here put the change down to the supply-path store; the audit found it comes from the price at the sale (the store's fix moves neither). */
    var rowL = function(x){ var c = rowA(x); c.sp = Object.assign({}, c.sp === true ? {} : c.sp || {}, {vAt:'lag'}); return c; };
    var QL = tbStudy([rowL(), rowL({pr:{k:1, r:0, a:0, h:0}})], 39, Pa, SO, 39), d5 = Math.abs(QL[1].pLev20/QL[0].pLev20 - 1);
    return {pass:d1 < 1e-12 && d2 < 1e-9 && d3 < 1e-9 && d5 > 1e-6, detail:'rule alone ' + d1.toExponential(2) + '; C2.2 year-20 level ' + d2.toExponential(2) + ' (Reference), ' + d3.toExponential(2) + ' (Adverse; with the recession\'s slack counted ' + d4.toExponential(2) + ' at the sale, ' + d5.toExponential(2) + ' with the price a year late)'}; });
  t('S58: slack: new money no larger than the slack moves no price (normal-years slack h, and a recession\'s idle share), and output takes it', function(){
    var S = prNew({h:0.10, r:0, a:0}, true); prStep(S, 0.05, 1, 1, 0, 0, 1, 0, 0, 1.05);
    var T = prNew({h:0, r:0, a:0}, true); prStep(T, 0.08, 1, 1, 0, 0, 1, 0.10, 0, 1.08);
    return {pass:S.p.gen === 0 && T.p.gen === 0 && Math.abs(S.y[0].out - Math.log(1.05)) < 1e-12 && S.y[0].rat === 0, detail:'p ' + S.p.gen + ', ' + T.p.gen + '; output response ' + S.y[0].out.toFixed(4)}; });
  t('S58: at capacity: with no slack, new money raises prices by k x the log gap (k 0.445); with k = 1 by the full gap', function(){
    var S = prNew({h:0, r:0, a:0}, true); prStep(S, 0.2, 1, 1, 0, 0, 1, 0, 0, 1.2);
    var T = prNew({h:0, r:0, a:0, k:1}, true); prStep(T, 0.2, 1, 1, 0, 0, 1, 0, 0, 1.2);
    return {pass:Math.abs(S.p.gen - 0.445*Math.log(1.2)) < 1e-12 && Math.abs(T.p.gen - Math.log(1.2)) < 1e-12 && ['food', 'housing', 'medical'].every(function(k){ return S.p[k] === S.p.gen; }), detail:'p ' + S.p.gen.toFixed(5) + ' and ' + T.p.gen.toFixed(5)}; });
  t('S58: more capacity, less pressure: the same 10 years of new money (20% of income) give a lower price level with slack 0.05 than with none; a sector\'s own slack lowers only that sector', function(){
    var seq = [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2], A = sim({h:0}, seq), B = sim({h:0.05}, seq), C = sim({h:{housing:0.05}}, seq);
    return {pass:B.p.gen < A.p.gen && C.p.housing < C.p.gen && Math.abs(C.p.gen - A.p.gen) < 1e-12, detail:'log level ' + A.p.gen.toFixed(4) + ' against ' + B.p.gen.toFixed(4) + '; housing ' + C.p.housing.toFixed(4) + ' against ' + C.p.gen.toFixed(4)}; });
  t('S58: a supply shock moves prices with no new money: a capacity loss of 0.1 in year 0 raises the general level by k x 0.1 and, through expectations and wages, keeps raising it for a while', function(){
    var S = prNew({ks:[0.1]}, true), PG = 1, piG = 0, B = 1, l = [];
    for (var y = 0; y < 5; y++){ var PGn = prStep(S, 0, 1, 1, 1, piG, B, 0, y, PG); piG = PGn/PG - 1; PG = PGn; B = PG; l.push(S.p.gen); }
    return {pass:Math.abs(l[0] - 0.445*0.1) < 1e-12 && l[1] > l[0] && S.n === 0, detail:'log levels ' + l.map(function(v){ return v.toFixed(4); }).join(', ')}; });
  t('S58: tax-financed differs from money-financed: the release row with the flat contribution moves the general level less than with Source financing, under the capacity rule', function(){
    var R = tbStudy([row(true, {pr:true}), row(true, {pr:true}, false, {fin:'tax'})], 1, P, SO);
    return {pass:R[1].pLev20 < R[0].pLev20 && R[1].prX < R[0].prX, detail:'year-20 level ' + R[0].pLev20.toFixed(3) + ' (Source) against ' + R[1].pLev20.toFixed(3) + ' (contribution)'}; });
  t('S58: expectations: after 3 years of new money (30% of income) and 12 without, prices overshoot the money (pass-through above 1) with r and a on, and stop at or below it with both 0; the pull below normal (k2) lowers the overshoot', function(){
    var seq = [0.3, 0.3, 0.3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], A = sim({}, seq), B = sim({r:0, a:0}, seq), C = sim({k2:0.657}, seq), D = sim({k2:0}, seq);
    return {pass:A.p.gen/A.n > 1.01 && B.p.gen/B.n <= 1 + 1e-12 && B.p.gen/B.n > 0.99 && C.p.gen < A.p.gen && A.p.gen < D.p.gen, detail:'pass-through ' + (A.p.gen/A.n).toFixed(3) + ' (k2 0 ' + (D.p.gen/D.n).toFixed(3) + ', k2 0.657 ' + (C.p.gen/C.n).toFixed(3) + ') and ' + (B.p.gen/B.n).toFixed(4) + ' with r = a = 0'}; });
  t('S58: mf is reporting only: no output of the release row or its no-programme run moves with it on; the money-flow identity holds (payout = BU at face + net conversion; U = payout - matched); the tax sits outside U', function(){
    tbStudy([row(false), row(true)], 1, P, SO);  /* a warm-up: a no-programme row's PTF capacity keys (pd*) read the previous run's PTF state (pre-existing, reporting only), so R and Q must follow the same row */
    var R = tbStudy([row(false), row(true)], 1, P, SO), Q = tbStudy([row(false), row(true)], 1, P, Object.assign({mf:true}, SO)), bad = same(R[0], Q[0], TB_KEYS).concat(same(R[1], Q[1], TB_KEYS)), m = Q[1];
    var ok = m.mfChk < 1e-6 && Math.abs(m.mfU - (m.mfPay - m.mfM)) < 1e-6 && m.mfTax > 0 && Math.abs(m.mfCvG - m.mfCvN - m.mfTax) < 1e-6 && Math.abs(m.mfPay - (m.cBU + m.cConv)) < 1e-6 && Q[0].mfU === 0;
    return {pass:bad.length === 0 && ok && R[1].mfU === undefined && Q[1].prOn === 0, detail:(bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') + '; ' : '') + 'payout ' + m.mfPay.toFixed(0) + ', matched ' + m.mfM.toFixed(0) + ', U ' + m.mfU.toFixed(0) + ', tax ' + m.mfTax.toFixed(0) + ', identity gap ' + m.mfChk.toExponential(2)}; });
  /* S67 (Nov 13, 2026; research-update prereg/2026-11-s67-price-rule-derivation.md, Part B): sub-steps within the year (q), the velocity response (bv), the velocity drift (bd) */
  t('S67: off is S58\'s rule: pr {q: 1, bv: 0, bd: 0} gives every output of the C2.2 design under pr true identically (seed 1, Reference), and prAvg is 1', function(){
    var R = tbStudy([row(true, {pr:true}, true), row(true, {pr:{q:1, bv:0, bd:0}}, true)], 1, P, SO), bad = same(R[0], R[1], TB_KEYS.concat(PR_KEYS));
    return {pass:bad.length === 0 && R[0].prAvg === 1, detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : ''}; });
  t('S67: no new money: the no-programme run under q 4, bv and bd gives every output of today\'s rule exactly (so neither option draws a random number)', function(){
    var R = tbStudy([row(false), row(false, {pr:{q:4, k:0.0788, k2:0, r:0.2333, bv:0.3, bd:0.132}})], 1, P, SO), bad = same(R[0], R[1], TB_KEYS);
    return {pass:bad.length === 0 && R[1].prOn === 1 && R[1].prX === 0 && R[1].prAvg === 1, detail:bad.length ? 'moved: ' + bad.slice(0, 8).join(', ') : ''}; });
  t('S67: sub-steps nest today\'s rule at year ends: q = 4 with k = 1, a = r = 0 gives the quantity rule\'s level over 30 random years (1e-12) with a smaller rationed share, and a within-year average level above the opening level', function(){
    var rg = mulberry32(67), seq = [], lv = 1; for (var i = 0; i < 30; i++){ seq.push(0.5*rg()); lv *= 1 + seq[i]; }
    var o1 = {k:1, r:0, a:0, h:0, rs:false}, A = sim(o1, seq), B = sim(Object.assign({q:4}, o1), seq), ra = function(S){ return S.y.reduce(function(a, y){ return a + y.rat; }, 0)/S.y.length; };
    var d = Math.abs(Math.exp(B.p.gen)/lv - 1), av = B.y.reduce(function(a, y){ return a + y.avg; }, 0)/B.y.length;
    return {pass:d < 1e-12 && ra(B) < 0.5*ra(A) && av > 0 && A.y[0].avg === undefined, detail:'level ' + d.toExponential(2) + '; rationed (log, mean) ' + ra(A).toFixed(3) + ' yearly against ' + ra(B).toFixed(3) + ' in quarters; within-year average level ' + Math.exp(av).toFixed(3) + ' times the opening level'}; });
  t('S67: sub-steps under steady money: with the quarterly-fitted values (q 4, k 0.0788, k2 0, r 0.2333) inflation settles at money growth and the level pass-through tends to 1', function(){
    var seq = [], m = Math.log(1.3); for (var i = 0; i < 200; i++) seq.push(0.3);
    var S = sim({q:4, k:0.0788, k2:0, r:0.2333}, seq), pt = S.p.gen/S.n;
    return {pass:Math.abs(S.dg - m) < 1e-9 && Math.abs(pt - 1) < 0.02, detail:'year-200 inflation ' + S.dg.toFixed(6) + ' against money ' + m.toFixed(6) + '; pass-through ' + pt.toFixed(4)}; });
  t('S67: the same-roots quarterly rule has the yearly rule\'s wave: with r = phi^(1/4), a = 0 and k set from the yearly roots (k2 = k so the rule is linear), yearly inflation obeys the yearly recursion pi(t) = (1 + phi - k) pi(t-1) - phi pi(t-2) + k m (1e-9, years 6-40)', function(){
    var phi = MULT_LS + 0.275, k = 0.445, tr = 1 + phi - k, mod = Math.sqrt(phi), th = Math.acos(tr/(2*mod)), rq = Math.pow(phi, 0.25), kq = 1 + rq - 2*Math.pow(mod, 0.25)*Math.cos(th/4);
    var seq = [], m = Math.log(1.3), pi = [], S = prNew({q:4, a:0, r:rq, k:kq, k2:kq}, true), PG = 1, worst = 0;
    for (var y = 0; y < 40; y++){ var PGn = prStep(S, 0.3, 1, 1, 1, 0, 1, 0, y, PG); pi.push(Math.log(PGn/PG)); PG = PGn; }
    for (var t = 5; t < 40; t++) worst = Math.max(worst, Math.abs((pi[t] - m) - tr*(pi[t - 1] - m) + phi*(pi[t - 2] - m)));
    return {pass:worst < 1e-9 && Math.abs(rq - 0.9406) < 5e-5 && Math.abs(kq - 0.0317) < 5e-5, detail:'quarterly r ' + rq.toFixed(4) + ', k ' + kq.toFixed(4) + '; largest gap from the yearly recursion ' + worst.toExponential(2)}; });
  t('S67: the velocity response: bv = 0.3 raises the level pass-through under sustained money and leaves steady inflation equal to money growth (a + r + k x bv = 0.92, stable); at bv = 0.6 (1.05) the wave never dies out (yearly log inflation still swings by more than 0.1 in years 151-200; the weak pull below normal bounds it); bv = 0 is the rule unchanged', function(){
    var seq = [], m = Math.log(1.3); for (var i = 0; i < 300; i++) seq.push(0.3);
    var A = sim({}, seq.slice(0, 19)), B = sim({bv:0.3}, seq.slice(0, 19)), C = sim({bv:0.3}, seq), Z = sim({bv:0}, seq.slice(0, 19));
    var swing = function(bv){ var S = prNew({bv:bv}, true), PG = 1, B0 = 1, piG = 0, lo = 9, hi = -9;
      for (var y = 0; y < 200; y++){ var PGn = prStep(S, 0.3, 1, 1, 1, piG, B0, 0, y, PG); piG = PGn/PG - 1; PG = PGn; B0 = PG; if (y >= 150){ lo = Math.min(lo, S.dg); hi = Math.max(hi, S.dg); } }
      return hi - lo; }, D = swing(0.6), D0 = swing(0.3);
    return {pass:B.p.gen/B.n > A.p.gen/A.n && Math.abs(C.dg - m) < 1e-6 && C.p.gen/C.n > 1 && D > 0.1 && D0 < 0.01 && Z.p.gen === A.p.gen,
      detail:'pass-through at year 19: ' + (A.p.gen/A.n).toFixed(3) + ' without, ' + (B.p.gen/B.n).toFixed(3) + ' with bv 0.3; year-300 inflation ' + C.dg.toFixed(6) + ' (money ' + m.toFixed(6) + '), level pass-through ' + (C.p.gen/C.n).toFixed(4) + '; swing of yearly log inflation in years 151-200: ' + D0.toExponential(1) + ' at bv 0.3, ' + D.toFixed(3) + ' at bv 0.6'}; });
  t('S67: the velocity drift: at the nesting point with bd = 0.132 the price level is the money to the power 1.132 every year (pass-through exactly 1 + bd, measured on the money); bd = 0 is the rule unchanged', function(){
    var rg = mulberry32(671), seq = [], n = 0; for (var i = 0; i < 20; i++){ seq.push(0.5*rg()); n += Math.log(1 + seq[i]); }
    var S = sim({k:1, r:0, a:0, h:0, rs:false, bd:0.132}, seq), A = sim({}, seq), Z = sim({bd:0}, seq);
    return {pass:Math.abs(S.p.gen/n - 1.132) < 1e-12 && Math.abs(S.pt[20] - 1.132) < 1e-12 && Z.p.gen === A.p.gen, detail:'pass-through ' + (S.p.gen/n).toFixed(6)}; });
  return out;
}
Object.assign(module.exports, { PR_KEYS, MF_KEYS, PR_DEFAULTS, prNew, prStep, prUnitSuite });  /* S58 */
/* S82 (Nov 17, 2026; research-update prereg/2026-11-s82-v6-supply-indexing.md): unit tests of the v6 readings: the BU's delay (bl), the wage
 * catch-up (wc) and the essentials supply limit (sl): the pure steps, the nesting and inactive-at-full-backing checks and the no-programme run. */
function s82UnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); SLS = null; TB = null; LABOR = null; PRICE = null; } }
  var near = function(a, b){ return Math.abs(a - b) < 1e-12*Math.max(1, Math.abs(b)); };
  t('blLag: L 0 reads this year, L 1 last year, L 0.5 the geometric mean, years before 0 read year 0', function(){
    var mk = function(L){ return {bl:L, blH:[]}; }, P0 = mk(0), P1 = mk(1), Ph = mk(0.5), P2 = mk(2), I = [1, 1.1, 1.3, 1.6], r = {a:[], b:[], c:[], d:[]};
    I.forEach(function(v, y){ r.a.push(blLag(P0, y, v)); r.b.push(blLag(P1, y, v)); r.c.push(blLag(Ph, y, v)); r.d.push(blLag(P2, y, v)); });
    var ok = r.a.every(function(v, y){ return near(v, I[y]); }) && near(r.b[0], 1) && near(r.b[3], 1.3) && near(r.c[3], Math.sqrt(1.6*1.3)) && near(r.c[0], 1) && near(r.d[1], 1) && near(r.d[3], 1.1);
    return {pass:ok, detail:JSON.stringify(r)}; });
  t('slStep: strict cuts the whole unbacked excess, full and a = 1 cut nothing, capacity builds at lam', function(){
    var th = {food:0, housing:0.6, medical:0.5}, St = slNew({rd:'strict'}, 0, th), Sf = slNew({rd:'full'}, 0, th), S1 = slNew({rd:'strict'}, 1, th), Ss = slNew({rd:'sourced'}, 0.5, th);
    slStep(St, 1.1, 1); slStep(Sf, 1.1, 1); slStep(S1, 1.1, 1); slStep(Ss, 1.1, 1);
    var V = SL_SRC.housing, eu = 0.05, rH = Math.max(0, eu - V.v - V.m*V.eta*0.6*0.1), cH = V.lam*Math.max(0, eu - V.v);
    var ok = near(St.R.housing, 0.1/1.1) && near(St.R.food, 0.1/1.1) && Sf.R.housing === 0 && Sf.R.food === 0 && S1.R.medical === 0 && near(Ss.R.housing, rH/1.1) && near(Ss.c.housing, cH);
    return {pass:ok, detail:'strict ' + St.R.housing + ' full ' + Sf.R.housing + ' a1 ' + S1.R.medical + ' sourced ' + Ss.R.housing + ' / ' + rH/1.1 + ' c ' + Ss.c.housing}; });
  t('sl options: unknown reading or rule, and the unbuilt fs, are refused', function(){
    var bad = 0; [{rd:'x'}, {sh:'x'}, {fs:true}].forEach(function(o){ try { slNew(o, 0, {}); } catch (e){ bad++; } }); return {pass:bad === 3, detail:bad + ' of 3 refused'}; });
  var P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:200});
  function pair(o){ var c = r2FreezePair(P, 'c22'); if (o) c[1].o = Object.assign({}, c[1].o, o); return c; }
  function same(A, B){ var bad = []; Object.keys(A._s).forEach(function(k){ if (!B._s[k] || A._s[k][0] !== B._s[k][0]) bad.push(k); }); return bad; }
  t('run checks (200 adults, 20 years, seed 1): sl full = no limit at a = 0; sl strict = no limit at a = 1; wc with wIdx 1, and bl 0, change nothing; the no-programme run ignores sl and bl', function(){
    var SO = r2MainStudy(), b0 = pair({a:0}), b1 = pair({a:1}), rows = [b0[0], b0[1], pair({a:0, sl:{rd:'full'}})[1], b1[1], pair({a:1, sl:{rd:'strict', sh:'pay'}})[1], pair({a:1, sl:{rd:'strict', sh:'bu'}})[1],
      pair({a:0, wc:1})[1], pair({a:0, bl:0})[1]], n0 = Object.assign({}, b0[0]); n0.o = Object.assign({}, n0.o, {sl:{rd:'strict'}, bl:1}); rows.push(n0);
    var R = tbStudy(rows, 1, P, SO), d = [same(R[1], R[2]), same(R[3], R[4]), same(R[3], R[5]), same(R[1], R[6]), same(R[1], R[7]), same(R[0], R[8])];
    var on = R[2].slOn === 1 && R[4].slOn === 1 && R[0].slOn === undefined;
    return {pass:on && d.every(function(x){ return x.length === 0; }), detail:'differing keys: ' + d.map(function(x){ return x.length ? x.slice(0, 4).join(',') : 0; }).join(' | ') + (on ? '' : ' (slOn missing)')}; });
  t('run check: the strict limit at no backing cuts, the market rule cuts the least able to pay most, and basket poverty on what was received is at least the paid-for figure', function(){
    var SO = r2MainStudy(), R = tbStudy([pair({a:0})[0], pair({a:0, sl:{rd:'strict', sh:'pay'}})[1], pair({a:0, sl:{rd:'strict', sh:'even'}})[1]], 1, P, SO), p = R[1], e = R[2];
    var ok = p.slCutSh > 0 && p.slXq1 > p.slXq5 && Math.abs(e.slXq1 - e.slXq5) < Math.abs(p.slXq1 - p.slXq5) && p.fgt0PY >= p.slF0p;
    return {pass:ok, detail:'cut ' + p.slCutSh.toFixed(3) + '%; pay q1 ' + p.slXq1.toFixed(3) + ' q5 ' + p.slXq5.toFixed(3) + '; even q1 ' + e.slXq1.toFixed(3) + ' q5 ' + e.slXq5.toFixed(3) + '; received ' + p.fgt0PY.toFixed(2) + ' paid ' + p.slF0p.toFixed(2)}; });
  t('part 2 run check: fx.eb (the PTH equity base from the basket) leaves the no-programme run unchanged and moves the programme run; the tail cutoff p95 runs and carries more weight than the main cutoff', function(){
    var a = pair(), b = pair(), c = pair(); b[0].fx.eb = true; b[1].fx.eb = true; c[0].wt = {cut:'p95'}; c[1].wt = {cut:'p95'};
    var R = tbStudy([a[0], a[1], b[0], b[1], c[0]], 1, P, r2MainStudy()), d0 = same(R[0], R[2]), d1 = same(R[1], R[3]);
    var ok = d0.length === 0 && d1.length > 0 && R[4].wtTailW > R[0].wtTailW && R[4].wtN === R[0].wtN;
    return {pass:ok, detail:'no-programme keys moved ' + d0.length + ', programme ' + d1.length + '; tail weight ' + R[0].wtTailW.toFixed(2) + '% main, ' + R[4].wtTailW.toFixed(2) + '% p95'}; });
  t('part 2b: sl.lam sets the building speed of the sectors named (strict with medical 0.5 builds there only); refused with full and outside [0, 1]', function(){
    var th = {food:0, housing:0.6, medical:0.5}, S = slNew({rd:'strict', lam:{medical:0.5}}, 0, th), N = slNew({rd:'sourced', lam:0.1}, 0, th), bad = 0;
    slStep(S, 1.1, 1); [{rd:'full', lam:0.5}, {lam:1.5}, {lam:-0.1}, {lam:{food:'x'}}].forEach(function(o){ try { slNew(o, 0, th); } catch (e){ bad++; } });
    var ok = S.V.medical.lam === 0.5 && S.V.food.lam === 0 && S.V.housing.lam === 0 && near(S.c.medical, 0.5*0.1) && S.c.food === 0 && S.c.housing === 0 && N.V.housing.lam === 0.1 && N.V.food.lam === 0.1 && N.V.housing.m === SL_SRC.housing.m && bad === 4;
    return {pass:ok, detail:'c medical ' + S.c.medical + ', food ' + S.c.food + '; refused ' + bad + ' of 4'}; });
  t('part 2b run checks (200 adults, 20 years, seed 1): o.s82 moves no other key on either run; s82B30 equals bNAPy; the no-programme run reads its own median (s82Mw0 = medWealthReal); sl.lam at the reading\'s own values is identical, at 0 it moves the limit', function(){
    var SO = r2MainStudy(), S2 = Object.assign({}, SO, {s82:true}), b = pair({a:0});
    var R0 = tbStudy([b[0], b[1]], 1, P, SO), R1 = tbStudy([pair({a:0})[0], pair({a:0})[1], pair({a:0, sl:{rd:'sourced', sh:'pay'}})[1], pair({a:0, sl:{rd:'sourced', sh:'pay', lam:{medical:0.25, food:0.25}}})[1],
      pair({a:0, sl:{rd:'sourced', sh:'pay', lam:{medical:0, food:0}}})[1]], 1, P, S2);
    var skip = function(A, B){ return same(A, B).filter(function(k){ return !/^s82/.test(k); }); }, d = [skip(R0[0], R1[0]), skip(R0[1], R1[1]), same(R1[2], R1[3])], mv = same(R1[2], R1[4]).length;
    var ok = d.every(function(x){ return x.length === 0; }) && R1[0].s82Ok === 1 && R1[1].s82Ok === 1 && near(R1[0].s82B30, R1[0].bNAPy) && near(R1[1].s82B30, R1[1].bNAPy) && near(R1[0].s82Mw0, R1[0].medWealthReal) && R0[0].s82Ok === undefined && mv > 0;
    return {pass:ok, detail:'differing keys ' + d.map(function(x){ return x.length; }).join(' / ') + '; lam 0 moves ' + mv + ' keys; s82Mw0 ' + R1[0].s82Mw0 + ' vs ' + R1[0].medWealthReal}; });
  t('part 2b run check: the real BU (s82BuRE, over the needs\' price the BU is indexed to) is lower with a two-year delay than with none at no backing, where prices rise', function(){
    var S2 = Object.assign({}, r2MainStudy(), {s82:true}), R = tbStudy([pair({a:0})[1], pair({a:0, bl:2})[1]], 1, P, S2);
    return {pass:R[0].s82BuRE > 0 && R[1].s82BuRE < R[0].s82BuRE && R[0].endoAnn > 0, detail:'no delay ' + R[0].s82BuRE.toFixed(1) + ', two years ' + R[1].s82BuRE.toFixed(1) + ' (inflation ' + (100*R[0].endoAnn).toFixed(2) + '% a year)'}; });
  t('part 3 run check (v5.9.19, preregistration Amendment 5): the design\'s rule cuts exactly the sector\'s share, as the even rule does, so their realised cuts are equal (sourced at share 0.5, strict at share 0); its households are not cut alike', function(){
    var R = tbStudy([pair({a:0.5, sl:{rd:'sourced', sh:'even'}})[1], pair({a:0.5, sl:{rd:'sourced', sh:'bu'}})[1], pair({a:0, sl:{rd:'strict', sh:'even'}})[1], pair({a:0, sl:{rd:'strict', sh:'bu'}})[1]], 1, P, r2MainStudy());
    var rel = function(x, y){ return Math.abs(x - y)/Math.max(1e-12, Math.abs(y)); }, e1 = rel(R[1].slCutSh, R[0].slCutSh), e2 = rel(R[3].slCutSh, R[2].slCutSh);
    var ok = R[0].slCutSh > 0 && R[2].slCutSh > 0 && e1 < 1e-9 && e2 < 1e-9 && Math.abs(R[3].slXq1 - R[2].slXq1) > 1e-6;
    return {pass:ok, detail:'realised cut even / bu: sourced ' + R[0].slCutSh.toFixed(4) + ' / ' + R[1].slCutSh.toFixed(4) + ', strict ' + R[2].slCutSh.toFixed(4) + ' / ' + R[3].slCutSh.toFixed(4) + '; poorest fifth\'s cut strict ' + R[2].slXq1.toFixed(3) + ' / ' + R[3].slXq1.toFixed(3)}; });
  return out;
}
Object.assign(module.exports, { s82UnitSuite });  /* S82 */
/* S85 (Nov 19, 2026; research-update prereg/2026-11-s85-output-per-hour.md, Amendments 1-2): output per hour and automation (row option oh). */
function s85UnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G);
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); OH = null; OHS = null; SLS = null; TB = null; LABOR = null; PRICE = null; } }
  var near = function(a, b, e){ return Math.abs(a - b) <= (e || 1e-12)*Math.max(1, Math.abs(b)); };
  var P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:200});
  function pair(oh, o1){ var c = r2FreezePair(P, 'c22'); c.forEach(function(x){ x.sp = Object.assign({}, x.sp || {}, {vAt:'sale'}); if (oh) x.oh = JSON.parse(JSON.stringify(oh)); }); if (o1) c[1].o = Object.assign({}, c[1].o, o1); return c; }
  var same = function(A, B){ return TB_KEYS.filter(function(k){ return !(A[k] === B[k] || (A[k] !== A[k] && B[k] !== B[k])); }); };
  t('the path: S(0) 0, S(1/2) 1/2, S(1) 1, held after T; the low gain is Penn Wharton\'s levels (1, 1.015, 1.0225, 1.03, 1.0335 at years 0, 10, 20, 30, 40); the high gain reaches 1.015^10 at T', function(){
    var L = ohOpts({g:'low'}), H = ohOpts({g:'high', T:20}), N = ohOpts({});
    var ok = ohS(0) === 0 && near(ohS(0.5), 0.5) && ohS(1) === 1 && ohS(1.4) === 1 && near(ohG(L, 0), 1) && near(ohG(L, 10), 1.015) && near(ohG(L, 20), 1.0225) && near(ohG(L, 30), 1.03) && near(ohG(L, 40), 1.0335) && near(ohG(L, 60), 1.037)
      && near(ohG(H, 0), 1) && near(ohG(H, 20), Math.pow(1.015, 10)) && near(ohG(H, 30), Math.pow(1.015, 10)) && near(ohG(H, 10), Math.pow(1.015, 5)) && ohG(N, 15) === 1;
    return {pass:ok, detail:'low 20 ' + ohG(L, 20) + ', high 10 ' + ohG(H, 10)}; });
  t('shorter hours: the cuts average D_t over the adults in paid work, none above 1, rising with risk; even cuts equal D_t; D_t 1 cuts every hour', function(){
    var W = [0.95, 0.9, 0.9, 0.7, 0.4, 0.2, 0.05, 0.01].map(function(r, i){ return {_ohR:r, _ohU:i/10}; }), ok = true, d = [];
    [0.1, 0.5, 0.8, 0.97].forEach(function(D){ var S = {W:W, D:D, O:{ord:'risk'}}; ohFill(S); var c = W.map(function(a){ return 1 - a._ohH; }), m = c.reduce(function(x, y){ return x + y; }, 0)/c.length;
      ok = ok && near(m, D, 1e-12) && c.every(function(x, i){ return x >= -1e-15 && x <= 1 + 1e-15 && (i === 0 || x <= c[i - 1] + 1e-15); }); d.push(D + ':' + m.toFixed(6) + '/' + c[0].toFixed(3)); });
    var S = {W:W, D:0.3, O:{ord:'even'}}; ohFill(S); ok = ok && W.every(function(a){ return near(1 - a._ohH, 0.3); }); S = {W:W, D:1, O:{ord:'risk'}}; ohFill(S); ok = ok && W.every(function(a){ return a._ohH === 0; });
    return {pass:ok, detail:d.join(' ')}; });
  t('refusals: kp with lost jobs, bad values; in a study, oh with ageing, oh without rt\'s ci, bk on a no-programme row, bk at a above 0', function(){
    var thr = function(f){ try { f(); return false; } catch (e){ return true; } }, c = pair({D:0.3});
    var ok = thr(function(){ ohOpts({kp:'workers'}); }) && thr(function(){ ohOpts({D:1.2}); }) && thr(function(){ ohOpts({g:'mid'}); }) && thr(function(){ ohOpts({bk:{acct:'x'}}); }) && !thr(function(){ ohOpts({f:'hours', kp:'workers'}); })
      && thr(function(){ var x = pair({D:0.3}); x[0].ag = true; tbStudy([x[0]], 1, P, r2MainStudy()); }) && thr(function(){ var x = pair({D:0.3}); x[0].rt = {bo:true}; tbStudy([x[0]], 1, P, r2MainStudy()); })
      && thr(function(){ tbStudy([pair({D:0.3, bk:{m:1}})[0]], 1, P, r2MainStudy()); }) && thr(function(){ tbStudy([pair({D:0.3, bk:{m:1}}, {a:0.5})[1]], 1, P, r2MainStudy()); });
    return {pass:ok, detail:''}; });
  t('on at zero = identical (check 2): oh with D 0 and no gain gives the main pair\'s every key in both runs, whatever f, ord, pw and own', function(){
    var R = tbStudy(pair(null).concat(pair({D:0, g:'none'}), pair({D:0, g:'none', f:'hours', ord:'even', pw:0, own:0.5}), [pair({D:0, g:'none', f:'hours', kp:'workers'})[1]]), 1, P, r2MainStudy());
    var d = [same(R[0], R[2]), same(R[1], R[3]), same(R[0], R[4]), same(R[1], R[5]), same(R[1], R[6])];
    return {pass:d.every(function(x){ return x.length === 0; }), detail:'differing keys ' + d.map(function(x){ return x.length ? x.slice(0, 3).join(',') : 0; }).join(' / ')}; });
  t('checks 3 and 4: the displaced count (lost jobs) and the mean cut (shorter hours) are as set, and wages plus the dividend equal every E0 times G, each year, in both runs (with kp too)', function(){
    var R = tbStudy(pair({D:0.5, g:'high'}).concat(pair({D:0.5, f:'hours', g:'low'}), [pair({D:0.3, f:'hours', g:'high', kp:'workers'})[1]]), 1, P, r2MainStudy()), bad = [];
    R.forEach(function(r, i){ if (!(r.ohChk < 1e-9 && r.ohId < 1e-9 && r.ohDT > 0)) bad.push(i + ':' + r.ohChk + '/' + r.ohId); });
    var ok = !bad.length && R[0].ohDisp > 45 && R[0].ohDiv > 0 && R[0].ohPaid > 0 && R[4].ohDiv < R[2].ohDiv;
    return {pass:ok, detail:(bad.join(' ') || 'all as set') + '; dividend % of wages ' + R.map(function(r){ return r.ohDiv.toFixed(2); }).join(', ')}; });
  t('pairing (check 5): kp and bk act only on a programme run; a no-programme row is the same with or without them, and the no-programme run of a bk row is the plain row\'s', function(){
    var a = pair({D:0.3, f:'hours', g:'low'}), b = pair({D:0.3, f:'hours', g:'low', kp:'workers'}), R = tbStudy([a[0], b[0]], 1, P, r2MainStudy()), d = same(R[0], R[1]);
    return {pass:d.length === 0 && R[0].ohOn === 1, detail:'differing keys ' + d.length}; });
  t('nesting (check 6, as amended): bk with m 0 and no capital term produces nothing (ohA 0), and its programme inflation is at least the a = 0 row\'s, which counts the project payout as matched', function(){
    var R = tbStudy([pair({D:0.5, g:'low'}, {a:0})[1], pair({D:0.5, g:'low', bk:{m:0, y0:true}}, {a:0})[1], pair({D:0.5, g:'low', bk:{m:1}}, {a:0})[1], pair({D:0.5, g:'low', bk:{m:1, acct:'growth'}}, {a:0})[1]], 1, P, r2MainStudy());
    var ok = R[1].ohA === 0 && R[1].ohMk === 0 && R[1].endoAnn >= R[0].endoAnn && R[2].ohA > 0 && R[2].endoAnn < R[1].endoAnn && R[3].ohA <= R[2].ohA + 1e-9;
    return {pass:ok, detail:'inflation a0 ' + R[0].endoAnn.toFixed(4) + ', floor ' + R[1].endoAnn.toFixed(4) + ', m 1 ' + R[2].endoAnn.toFixed(4) + ' (produced ' + R[2].ohA.toFixed(2) + '%, growth ' + R[3].ohA.toFixed(2) + '%)'}; });
  t('checks 7 and 8: with oh on (both forms, the gain, kp and bk), the money accounts close, every output is finite and the main stream draws eight per adult-year', function(){
    var rows = pair({D:0.5, g:'high'}).concat(pair({D:0.7, f:'hours', g:'low', kp:'workers'}), [pair({D:0.5, g:'high', bk:{m:1, gain:true, vk:true}}, {a:0})[1]]);
    var X = acctDrawCheck(rows, 1, P); return {pass:X.pass, detail:'accounts: ' + X.acct.nFail + ' failed; draws ' + X.draws.runs + ' runs, ' + X.draws.bad + ' off; non-finite ' + X.nonFinite.length}; });
  return out;
}
Object.assign(module.exports, { s85UnitSuite });  /* S85 */
/* S100 (Nov 21, 2026; research-update prereg/2026-11-s100-part-time-dcc.md): earnings by household type (row option eh; index.html EARN_HH, ehTypes, ehAdjust,
 * CFG.EH) and the child and dependent care credit (sn.cdc; snBen, CFG.SN_CDC; reporting keys SN_X_KEYS with sn.cdc or sn.rep). */
function s100UnitSuite(){
  var out = [];
  function hk(f){ REP_HOOK = f; }
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), sn = SNET;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); SNET = sn; EARN_HH = null; EHS = null; hk(null); } }
  var P = Object.assign({}, FULL_INTEGRATION, {years:20, nAgents:500}), P2 = Object.assign({}, P, {years:2}), MS = r2MainStudy();
  function main(d, x){ var c = r2MainPair(P, 'c22')[d === 'none' ? 0 : 1]; if (x && x.sn) c.sn = Object.assign({}, c.sn, x.sn); if (x && x.eh) c.eh = x.eh; return c; }
  function moved(A, B, keys){ return keys.filter(function(k){ return !(A._s[k] && B._s[k]) ? !!A._s[k] !== !!B._s[k] : A._s[k][0] !== B._s[k][0]; }); }
  t('S100: the reporting keys (sn.rep) move no key of the main pair, both runs (C2.2 candidate main pair, seed 1), and add SN_X_KEYS', function(){
    var R = tbStudy([main('none'), main('c22'), main('none', {sn:{rep:true}}), main('c22', {sn:{rep:true}})], 1, P, MS), m = moved(R[0], R[2], Object.keys(R[0]._s)).concat(moved(R[1], R[3], Object.keys(R[1]._s)));
    var add = SN_X_KEYS.filter(function(k){ return R[2]._s[k] === undefined || R[0]._s[k] !== undefined; });
    return {pass:!m.length && !add.length && R[2].snCdc === 0, detail:(m.length ? 'moved: ' + m.slice(0, 8).join(', ') : '') + (add.length ? ' keys: ' + add.join(', ') : '')}; });
  t('S100: the care credit by hand (single parent, one child under 13, $30,000 of pay, care $12,914): 27% of $3,000 = $810, limited to the income tax $637.50; the refundable CTC rises from $1,562.50 to $1,700', function(){
    var h = {nA:1, nK:1, k17:1, other:0, house:18502, care:12914, old:false, okAge:true, takeS:false, takeT:true, n13:1, e2:30000};
    SNET = Object.assign({}, SNET_DEFAULTS, {cdc:true}); var a = snBen(h, 30000); SNET = Object.assign({}, SNET_DEFAULTS); var b = snBen(h, 30000);
    var ok = a.length === 4 && Math.abs(a[3] - 637.5) < 1e-9 && Math.abs(a[2] - 1700) < 1e-9 && b.length === 3 && Math.abs(b[2] - 1562.5) < 1e-9 && a[1] === b[1] && a[0] === b[0];
    return {pass:ok, detail:'with: ' + a.join(', ') + '; without: ' + b.join(', ')}; });
  t('the 2021 child tax credit by hand (sn.ctc21): two children (3 and 8) and no earnings get $6,600 in 2021 dollars (today\'s credit: $0); at $170,000 of joint income (2021 dollars) the increase falls by $1,000; off = today\'s credit', function(){
    var q = CFG.SN_CTC21.cpi, h = {nA:2, nK:2, k17:2, k6:1, k18:2, other:0, house:18502, care:0, old:false, okAge:true, takeS:false, takeT:true}, Y = 170000*q;
    SNET = Object.assign({}, SNET_DEFAULTS, {ctc21:true}); var a = snBen(h, 0)[2], b = snBen(h, Y)[2], z = snBen(Object.assign({}, h, {k6:0, k18:0}), 30000)[2]; SNET = Object.assign({}, SNET_DEFAULTS); var c = snBen(h, 0)[2], d = snBen(h, 30000)[2];
    return {pass:Math.abs(a - 6600*q) < 1e-6 && Math.abs(b - (5600*q - 4400)) < 1e-6 && c === 0 && z === d, detail:[a, b, c, z, d].join(', ')}; });
  t('S100: the care credit\'s limits by hand: a couple whose lower earner earns nothing gets none; a disabled partner is deemed to earn the cap; two children: 20% of $6,000 at $80,000', function(){
    SNET = Object.assign({}, SNET_DEFAULTS, {cdc:true});
    var h0 = {nA:2, nK:2, k17:2, other:0, house:18502, care:24551, old:false, okAge:true, takeS:false, takeT:true, n13:2, e2:0}, h1 = Object.assign({}, h0, {e2:6000}), h2 = Object.assign({}, h0, {e2:40000});
    var a = snBen(h0, 80000)[3], b = snBen(h1, 80000)[3], c = snBen(h2, 80000)[3], tx = snIncTax('j', 80000);
    return {pass:a === 0 && Math.abs(b - Math.min(1200, tx)) < 1e-9 && Math.abs(c - Math.min(1200, tx)) < 1e-9 && tx > 1200, detail:[a, b, c, tx].join(', ')}; });
  t('S100: eh assigns each adult the household type hhInit gives it, keeps each adult\'s normal score (pc 0), and leaves the household, outside-the-labour-force and job-loss draws as they were (no-programme main row, seed 1)', function(){
    var A = [], B = [], T = null;
    hk(function(ag, yr){ if (yr === 0) A = ag.map(function(a){ return {t:hhTypeOf(a._hh), w:a.initialWage, lf:a._lf || null, k:a._hh.kids.join(',')}; }); });
    tbStudy([main('none', {eh:{pc:0}})], 1, P2, MS); T = EHS ? 'EHS not cleared' : null; 
    hk(function(ag, yr){ if (yr === 0) B = ag.map(function(a){ return {t:hhTypeOf(a._hh), w:a.initialWage, lf:a._lf || null, k:a._hh.kids.join(',')}; }); });
    tbStudy([main('none')], 1, P2, MS); hk(null);
    var ty = ehTypes(500, 1), L = LATENT || {}, bad = [], base = Math.log(CFG.CPS_EARN.all.median/(12*CFG.WAGE_TO_USD)), sd = CFG.CPS_EARN.all.sigma;
    A.forEach(function(a, i){ var b = B[i], z = (Math.log(b.w) - base)/sd, P1 = CFG.EH[a.t], w = Math.exp(Math.log(P1.median/(12*CFG.WAGE_TO_USD)) + P1.sigma*z);
      if (a.t !== ty.t[i] || a.t !== b.t) bad.push(i + ' type'); if (Math.abs(a.w/w - 1) > 1e-12) bad.push(i + ' wage'); if (a.lf !== b.lf || a.k !== b.k) bad.push(i + ' draws'); });
    return {pass:A.length === 500 && !bad.length && T === null, detail:bad.slice(0, 6).join(', ') || (T || '')}; });
  t('S100: eh with pc moves only second partners\' scores (first partners and single adults keep pc 0\'s wage)', function(){
    var A = [], B = []; function hook(X){ return function(ag, yr){ if (yr === 0){ X.length = 0; X.push.apply(X, ag.map(function(a){ return a.initialWage; })); } }; }
    hk(hook(A)); tbStudy([main('none', {eh:{}})], 1, P2, MS); hk(hook(B)); tbStudy([main('none', {eh:{pc:0}})], 1, P2, MS); hk(null);
    var ty = ehTypes(500, 1), bad = 0, sec = 0; A.forEach(function(w, i){ if (ty.mate[i] !== undefined){ sec++; if (w === B[i]) bad++; } else if (w !== B[i]) bad++; });
    return {pass:A.length === 500 && !bad && sec > 100, detail:'second partners ' + sec + ', wrong ' + bad}; });
  t('S100: eh refuses a row without households or without the CPS wage reading', function(){
    var e = [];
    try { var c = main('none', {eh:{}}); delete c.lt; tbStudy([c], 1, P2, MS); e.push('no lt ran'); } catch (x){}
    try { var d = main('none', {eh:{}}); delete d.hh; delete d.wt; delete d.rt; tbStudy([d], 1, P2, MS); e.push('no hh ran'); } catch (x){}
    return {pass:!e.length && EARN_HH === null, detail:e.join(', ') || 'both refused'}; });
  t('S100: sn.cdc reaches only households with a child under 13 that pay for care; \'all\' reaches more, and the credit changes no draw (main pair, seed 1)', function(){
    var R = tbStudy([main('none', {sn:{cdc:true}}), main('none', {sn:{cdc:'all'}}), main('c22', {sn:{cdc:true}}), main('none')], 1, P, MS);
    var ok = R[0].snCdcK > 0 && R[1].snCdcK > R[0].snCdcK && R[2].snCdc >= 0 && R[0].emSpells === R[3].emSpells && R[0].lfShare === R[3].lfShare;
    return {pass:ok, detail:'reach ' + R[0].snCdcK.toFixed(2) + ' / ' + R[1].snCdcK.toFixed(2) + '; spells ' + R[0].emSpells + ' / ' + R[3].emSpells}; });
  /* S93 (v5.9.22): the stored no-programme supply path is keyed on pay by household type (and the other settings rowKeyS93 names), so a row's figures do
   * not depend on which row ran before it in the process. A no-programme run on its own supply path has programme inflation exactly 0; on another row's
   * path it does not (the engine before: -0.00035 and 0.00060 here). Own size and seeds (300 adults, 3 years, seeds 9 and 10), so no other test filled the store. */
  t('S93: no-programme rows with and without pay by household type, in either order, each use their own supply path (programme inflation exactly 0; seeds 9, 10)', function(){
    var Q = Object.assign({}, FULL_INTEGRATION, {years:3, nAgents:300}), mk = function(eh){ var c = r2MainPair(Q, 'c22')[0]; if (eh) c.eh = {}; return c; };
    var A = tbStudy([mk(false), mk(true)], 9, Q, MS, 9), B = tbStudy([mk(true), mk(false)], 10, Q, MS, 10), v = [A[0].endoAnn, A[1].endoAnn, B[0].endoAnn, B[1].endoAnn];
    return {pass:v.every(function(x){ return x === 0; }), detail:'inflation ' + v.join(', ')}; });
  return out; }
Object.assign(module.exports, { s100UnitSuite });  /* S100 */
function paUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = applyNR6(), g = tbSetG(TB_PROFILE_G), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000;
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv); tbSetG(g); CFG.WEALTH_FLOOR = wf0; TB = null; LABOR = null; PRICE = null; REP_HOOK = null; PTF_ACCESS = 'members'; PA = null; PAS = null; PFS = null; CMS = null; PTFS = null; } }
  var SO = Object.assign({fin:'tax', aT:0, a:0, X:0}, REL_V52_STUDY);
  function cfgs(P){ return relMainCfgs(tbPresets(P)).map(frozenRow); }
  function cp(c, x){ return Object.assign(JSON.parse(JSON.stringify(c)), x || {}); }
  function diff(x, y, keys){ return keys.filter(function(k){ var a = x._s[k], b = y._s[k]; if (!a || !b) return !(x[k] === y[k] || (x[k] !== x[k] && y[k] !== y[k]));
    for (var i = 0; i < a.length; i++) if (!(a[i] === b[i] || (a[i] !== a[i] && b[i] !== b[i]))) return true; return false; }); }
  function probe(row, P){ var q = {n:0, bad:0, non:0, th:0, thBad:0, bu:0, buBad:0};
    REP_HOOK = function(agents){ if (!PAS) return; var x = 0;
      agents.forEach(function(a){ var HH = !!(HOUSEHOLDS && HHS && a._hh && !a._hh.single), w = ptfsCut(a, HH, row.p, true)/ptfsCut(a, HH, row.p, true, true); q.n++; if (!a.inPTF) q.non++;
        if (Math.abs(w - paW(a)) > 1e-12) q.bad++; x += (a._spBU || 0)*paW(a); });
      if (THETA_GATE === 'density'){ q.th++; if (THETA_DENS !== PAS.s) q.thBad++; if (CMS) for (var i = 0; i < CMS.C; i++) if (CMS.th[i] !== PAS.z[i]) q.thBad++; }
      if (FWS && FWS.prev && FWS.prev.bizBU > 0){ q.bu++; if (Math.abs((FWS.prev.bizBUptf || 0) - x) > 1e-9*FWS.prev.bizBU) q.buBad++; } };
    try { q.r = tbStudy([row], 1, P, SO)[0]; } finally { REP_HOOK = null; } return q; }
  t('S55: off is the engine as it was: pa \'members\' equals no option on the frozen release row, with and without the community layer; \'open\' changes nothing on the no-programme row or on a row without PTF, and adds no key there (Reference, seeds 1-2, 60 adults, every testbed output per seed, raw numbers)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60}), M = cfgs(P), noF = cp(M[1]); noF.p.ptf = false;
    var R = tbStudy([M[0], M[1], cp(M[1], {cl:{k:20}}), noF, cp(M[0], {pa:'open'}), cp(M[1], {pa:'members'}), cp(M[1], {cl:{k:20}, pa:'members'}), cp(noF, {pa:'open'})], 2, P, SO), d = [], K = TB_KEYS.concat(PTFS_KEYS);
    [[0, 4, 'no programme'], [1, 5, 'release'], [2, 6, 'release with the layer'], [3, 7, 'no PTF']].forEach(function(q){ diff(R[q[0]], R[q[1]], q[0] === 2 ? K.concat(CL_KEYS) : K).forEach(function(k){ d.push(q[2] + ' ' + k); }); });
    [4, 5, 6, 7].forEach(function(i){ if (R[i].paSh !== undefined) d.push('a PA key on row ' + i); });
    if (!(R[1].pfCut > 0)) d.push('PTF not on');
    return {pass:d.length === 0 && PAS === null && PTF_ACCESS === 'members', detail:d.slice(0, 6).join('; ') || 'identical'}; });
  t('S55: by hand: under \'open\' a member and a non-member in the same zone get the same cut, the zone\'s share s of the cut on what is bought at PTFs; the 40% test reads s, not the member share (a zone 30% PTF by sales but half members gets the low epsilon; one 70% by sales but 10% members the high one)', function(){
    PTFS = Object.assign({}, PTFS_DEFAULTS); PFS = {cut:0, cn:0, dens:0.5}; CMS = {C:2, sh:new Float64Array([0.5, 0.1])};
    var p = {szh:false}, a = {_cm:0, inPTF:true}, b = {_cm:0, inPTF:false}, c = {_cm:1, inPTF:false}, hi = ptfsCut(a, false, p, true), lo = ptfsCut(c, false, p, true);  /* 'members': epsilon 2.64 at 50%, 1.65 at 10% */
    PAS = {z:new Float64Array([0.3, 0.7]), s:0.5};
    var ca = ptfsCut(a, false, p, true), cb = ptfsCut(b, false, p, true), cc = ptfsCut(c, false, p, true), fa = ptfsCut(a, false, p, true, true), fc = ptfsCut(c, false, p, true, true);
    return {pass:hi > lo && lo > 0 && ca === cb && fa === lo && fc === hi && ca === 0.3*lo && cc === 0.7*hi,
      detail:'members: ' + (hi*100).toFixed(3) + '% / ' + (lo*100).toFixed(3) + '%; open: ' + (ca*100).toFixed(3) + '% (member and non-member), ' + (cc*100).toFixed(3) + '%'}; });
  t('S55: starting shares: each zone starts at its share of adults who are members; fix holds every zone at fix; a fix outside 0-1, a pa that is not members, open or {fix}, and open without PTF by sector are refused', function(){
    CMS = {C:2}; var ag = [{_cm:0, inPTF:true}, {_cm:0, inPTF:false}, {_cm:0, inPTF:false}, {_cm:0, inPTF:true}, {_cm:1, inPTF:true}, {_cm:1, inPTF:false}], d = [];
    PA = Object.assign({}, PA_DEFAULTS); paInit(ag); if (!(PAS.z[0] === 0.5 && PAS.z[1] === 0.5 && PAS.s === 4/6*0.5 + 2/6*0.5)) d.push('start ' + PAS.z[0] + ' ' + PAS.z[1] + ' ' + PAS.s);
    CMS = {C:2}; ag[5].inPTF = true; PA = Object.assign({}, PA_DEFAULTS); paInit(ag); if (!(PAS.z[1] === 1 && Math.abs(PAS.s - (4/6*0.5 + 2/6)) < 1e-15)) d.push('start 2 ' + PAS.z[1] + ' ' + PAS.s);
    PA = Object.assign({}, PA_DEFAULTS, {fix:0.4}); paInit(ag); if (!(PAS.z[0] === 0.4 && PAS.z[1] === 0.4)) d.push('fix');
    CMS = null; PA = Object.assign({}, PA_DEFAULTS); paInit(ag); if (!(PAS.z.length === 1 && PAS.z[0] === 4/6 && PAS.s === 4/6)) d.push('one zone ' + PAS.s);
    var thr = function(f){ try { f(); return false; } catch (e){ return true; } };
    PA = Object.assign({}, PA_DEFAULTS, {fix:1.5}); if (!thr(function(){ paInit(ag); })) d.push('fix 1.5 accepted');
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:40, years:2}), M = cfgs(P);
    if (!thr(function(){ tbStudy([cp(M[1], {pa:'yes'})], 1, P, SO); })) d.push('pa yes accepted');
    if (!thr(function(){ tbStudy([cp(M[1], {pa:'open', v54:{rk:true}})], 1, P, SO); })) d.push('open without ptfs accepted');
    return {pass:d.length === 0, detail:d.join('; ') || 'ok'}; });
  t('S55: in a run under \'open\' every adult, member or not, gets the zone\'s share s of the PTF cut; the 55% test reads s each year (with and without the layer); BU spent at PTFs is s x each holder\'s BU; at a share of 0 no one gets a PTF price; at 60% theta is on (Reference, seed 1, 100 adults)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:100}), M = cfgs(P), d = [];
    var A = probe(cp(M[1], {pa:{fix:0.3}}), P), B = probe(cp(M[1], {pa:'open', cl:{k:20}}), P), Z = probe(cp(M[1], {pa:{fix:0}}), P), T = probe(cp(M[1], {pa:{fix:0.6}, cl:{k:20}}), P);
    [['fix 30%', A], ['open, layer', B], ['fix 0', Z], ['fix 60%, layer', T]].forEach(function(x){ var q = x[1]; if (!(q.n > 0 && q.bad === 0 && q.non > 0 && q.th > 0 && q.thBad === 0 && q.bu > 0 && q.buBad === 0)) d.push(x[0] + ': ' + JSON.stringify({n:q.n, bad:q.bad, non:q.non, th:q.th, thBad:q.thBad, bu:q.bu, buBad:q.buBad})); });
    if (!(Math.abs(A.r.paSh - 30) < 1e-9 && A.r.paLo === 100 && A.r.paTh === 0)) d.push('fix 30% keys ' + A.r.paSh + ' ' + A.r.paLo + ' ' + A.r.paTh);
    if (!(Z.r.pfCut === 0 && Z.r.paSh === 0)) d.push('fix 0: cut ' + Z.r.pfCut);
    if (!(T.r.paTh === 100 && T.r.paLo === 0 && T.r.pfCut > A.r.pfCut)) d.push('fix 60%: ' + T.r.paTh + ' ' + T.r.pfCut);
    if (!(B.r.paLo > 0 && B.r.paSh > 0 && B.r.paSh < 100)) d.push('open, layer: ' + B.r.paSh + ' ' + B.r.paLo);
    return {pass:d.length === 0, detail:d.slice(0, 4).join('; ') || ('adult-years checked ' + (A.n + B.n + Z.n + T.n) + '; mean cut ' + A.r.pfCut.toFixed(2) + '% at 30%, ' + T.r.pfCut.toFixed(2) + '% at 60%; open with the layer: s ' + B.r.paSh.toFixed(1) + '%, ' + B.r.paLo.toFixed(0) + '% of adult-years below 40%')}; });
  /* S55, part 2: the growth rule, each limit binding alone, and the allocation by hand */
  t('S55 part 2: capacity binding alone (demand 1, operations at cost): from year 1 the PTFs\' share of sales is the larger of last year\'s and this year\'s capacity, c = c0 + capital per adult / $18,862 read from the capital account, never more; capacity is the only limit that binds (Reference, seed 1, 100 adults, 12 years)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:100, years:12}), M = cfgs(P), d = [], A = {yrs:0, bad:0, prev:null, next:null, capBad:0, y:[]};
    REP_HOOK = function(agents, yr){ if (!PAS) return; A.yrs++;  /* at each year's end: the capital rule for next year, read independently from the capital account */
      if (yr > 0 && A.next !== null && Math.abs(PAS.cY[yr] - A.next) > 1e-12) A.capBad++; A.next = Math.min(1, PDS.c0 + SPS.capPA/SURP.K);
      if (yr > 0 && Math.abs(PAS.s - Math.max(A.prev, Math.min(1, PAS.cY[yr]))) > 1e-12) A.bad++; A.prev = PAS.s; A.y[yr] = PAS.s; };
    try { A.r = tbStudy([cp(M[1], {pa:{dem:1}})], 1, P, SO)[0]; } finally { REP_HOOK = null; }
    if (!(A.y.length === 12 && A.bad === 0 && A.capBad === 0)) d.push('years ' + A.y.length + ', share off the rule ' + A.bad + ', capacity off the capital rule ' + A.capBad);
    if (!(A.r.paCap > 0 && A.r.paOps === 0 && Math.abs(A.r.paCap + A.r.paDem - 100) < 1e-9)) d.push('tallies ' + A.r.paCap + ' ' + A.r.paOps + ' ' + A.r.paDem);
    if (!(A.y[11] > A.y[1] && A.r.paS5 === A.r.paC5)) d.push('no growth: ' + A.y[1] + ' ' + A.y[11] + ', at year 5 s ' + A.r.paS5 + ' c ' + A.r.paC5);
    return {pass:d.length === 0, detail:d.join('; ') || ('share ' + (A.y[1]*100).toFixed(1) + '% in year 1, ' + A.r.paS5.toFixed(1) + '% in year 5 (capacity ' + A.r.paC5.toFixed(1) + '%), ' + (A.y[11]*100).toFixed(1) + '% in year 11; capacity binds in ' + A.r.paCap.toFixed(0) + '% of adult-years')}; });
  t('S55 part 2: demand binding alone (no capacity limit, operations at cost, demand 30%), with the layer: from year 1 every zone below 30% is at 30% and every zone above keeps its start; demand is the only limit that binds (Reference, seed 1, 100 adults, 8 years, communities of 20)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:100, years:8}), M = cfgs(P), d = [], Q = {yrs:0, bad:0, z0:null, zones:0};
    REP_HOOK = function(agents, yr){ if (!PAS) return; Q.yrs++; if (yr === 0){ Q.z0 = Float64Array.from(PAS.z); Q.zones = PAS.z.length; return; }
      for (var i = 0; i < PAS.z.length; i++) if (PAS.z[i] !== Math.max(Q.z0[i], 0.3) && Math.abs(PAS.z[i] - Math.max(Q.z0[i], 0.3)) > 1e-15) Q.bad++; };
    try { Q.r = tbStudy([cp(M[1], {pa:{cap:'none', dem:0.3}, cl:{k:20}})], 1, P, SO)[0]; } finally { REP_HOOK = null; }
    var lo = 0, hi = 0; for (var i = 0; i < Q.zones; i++){ if (Q.z0[i] < 0.3) lo++; else hi++; }
    if (!(Q.yrs >= 8 && Q.bad === 0 && Q.zones > 1 && lo > 0)) d.push('years ' + Q.yrs + ', zone-years off the rule ' + Q.bad + ', zones ' + Q.zones + ' (' + lo + ' below 30%)');
    if (!(Math.abs(Q.r.paDem - 100) < 1e-9 && Q.r.paCap === 0 && Q.r.paOps === 0)) d.push('tallies ' + Q.r.paCap + ' ' + Q.r.paOps + ' ' + Q.r.paDem);
    return {pass:d.length === 0, detail:d.join('; ') || (Q.zones + ' zones, ' + lo + ' grown to 30% in year 1, ' + hi + ' kept above it; demand binds in 100% of adult-years')}; });
  t('S55 part 2: operations binding alone (outside running costs, no capacity limit, demand 1): at the Hub\'s prices sales cover less than the running costs at every share, so no zone grows; operations is the only limit that binds; the coverage matches a hand calculation from the BLEI paper\'s epsilons and the step 5 margins (Reference, seed 1, 100 adults, 8 years)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:100, years:8}), M = cfgs(P), d = [], Q = {yrs:0, bad:0, s0:null};
    REP_HOOK = function(agents, yr){ if (!PAS) return; Q.yrs++; if (yr === 0) Q.s0 = PAS.z[0]; else if (PAS.z[0] !== Q.s0) Q.bad++; };
    try { Q.r = tbStudy([cp(M[1], {pa:{ops:'outside', cap:'none', dem:1}})], 1, P, SO)[0]; } finally { REP_HOOK = null; }
    if (!(Q.yrs >= 8 && Q.bad === 0 && Q.s0 > 0)) d.push('years ' + Q.yrs + ', years grown ' + Q.bad);
    if (!(Math.abs(Q.r.paOps - 100) < 1e-9 && Q.r.paCap === 0 && Q.r.paDem === 0 && Q.r.paCv > 0 && Q.r.paCv < 100)) d.push('tallies ' + Q.r.paCap + ' ' + Q.r.paOps + ' ' + Q.r.paDem + ' cover ' + Q.r.paCv);
    var f = CFG.BASKET.food, u = CFG.BASKET.housing*CFG.PTFS_UTIL, cost = f*(1 - 0.0494) + u*(1 - 0.0260*(3326.284 + 487.685)/487.685), p = {szh:false};
    var hiH = (f/2.64 + u/1.80)/cost, loH = (f/1.65 + u/1.80)/cost; PA = {ops:'outside'}; COST = null;
    if (!(Math.abs(paCover(0.5, p) - hiH) < 1e-12 && Math.abs(paCover(0.2, p) - loH) < 1e-12 && hiH < loH && loH < 1)) d.push('coverage ' + paCover(0.5, p) + ' vs ' + hiH + ', ' + paCover(0.2, p) + ' vs ' + loH);
    COST = {food:0.5, util:0.0260}; var o1 = paOpsMax(0.2, p), o2 = paOpsMax(0.45, p); PA = {ops:'hub'}; var o3 = paOpsMax(0.2, p); COST = null;  /* by hand: a cost that the low-density price covers and the high-density price does not */
    if (!(paCover(0.2, {szh:false}) >= 0 && o1 < 0.4 && o1 > 0.4 - 1e-9 && o2 === 0.45 && o3 === 1)) d.push('ceiling by hand ' + o1 + ' ' + o2 + ' ' + o3);
    return {pass:d.length === 0, detail:d.join('; ') || ('share held at ' + (Q.s0*100).toFixed(1) + '%; sales cover ' + (loH*100).toFixed(1) + '% of running costs below the 40% test and ' + (hiH*100).toFixed(1) + '% above it (' + Q.r.paCv.toFixed(1) + '% in the run)')}; });
  t('S55 part 2: by hand: where the zones want more than the capacity left, every growing zone gets the same fraction of its wanted growth (zones at 10% and 30%, demand 50%, capacity 35%: both reach 30% and 40%), then demand binds; grow false and fix hold the share; bad growth settings are refused', function(){
    var d = [], ag = [{_cm:0}, {_cm:1}], p = {szh:false, ptf:true}; CMS = {C:2};
    PA = Object.assign({}, PA_DEFAULTS, {dem:0.5}); PAS = {z:new Float64Array([0.1, 0.3]), s:0, sh:0, lo:0, th:0, yrs:0, cb:0, ob:0, db:0, yu:0, cv:0, sY:[], cY:[]};
    PAS.cY[1] = 0.35; paGrow(ag, 1, p); if (!(Math.abs(PAS.z[0] - 0.3) < 1e-15 && Math.abs(PAS.z[1] - 0.4) < 1e-15 && PAS.cb === 1 && PAS.db === 0)) d.push('capacity year ' + PAS.z[0] + ' ' + PAS.z[1] + ' ' + PAS.cb);
    PAS.cY[2] = 1; paGrow(ag, 2, p); if (!(PAS.z[0] === 0.5 && PAS.z[1] === 0.5 && PAS.db === 1)) d.push('demand year ' + PAS.z[0] + ' ' + PAS.z[1] + ' ' + PAS.db);
    PAS.cY[3] = 1; paGrow(ag, 3, p); if (!(PAS.z[0] === 0.5 && PAS.db === 2 && PAS.yu === 3)) d.push('held at demand ' + PAS.z[0] + ' ' + PAS.db);
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60, years:6}), M = cfgs(P), Q = {moved:0, s0:null};
    REP_HOOK = function(agents, yr){ if (!PAS) return; if (yr === 0) Q.s0 = PAS.s; else if (PAS.s !== Q.s0) Q.moved++; };
    try { var G = tbStudy([cp(M[1], {pa:{grow:false}}), cp(M[1], {pa:{fix:0.3}})], 1, P, SO); } finally { REP_HOOK = null; }
    if (!(Q.moved === 0 && G[0].paCap === 0 && G[1].paS5 === 30)) d.push('held rows moved ' + Q.moved + ' ' + G[1].paS5);
    var thr = function(o){ try { tbStudy([cp(M[1], {pa:o})], 1, P, SO); return false; } catch (e){ return true; } };
    [{grow:'yes'}, {cap:'some'}, {ops:'mine'}, {dem:0}, {dem:1.2}].forEach(function(o){ if (!thr(o)) d.push(JSON.stringify(o) + ' accepted'); });
    return {pass:d.length === 0, detail:d.join('; ') || 'scaled growth 10%->30%, 30%->40%; then 50% (demand); held rows unchanged; 5 bad settings refused'}; });
  return out;
}
function prodUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, nr:applyNR6()};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; SPS = null; PDS = null; ESS = null; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; PATHWAY_OFF.octaveWage = false; } }
  var FI = FULL_INTEGRATION, CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0};
  function sp(o){ return Object.assign({}, SURP_DEFAULTS, o || {}); }
  function pd(o){ return Object.assign({}, PROD_DEFAULTS, o || {}); }
  function es(o){ return Object.assign({}, ESP_DEFAULTS, o || {}); }
  function pj(o){ return Object.assign({}, PROJ_DEFAULTS, o || {}); }
  function diffKeys(r1, r2, ks){ return ks.filter(function(k){ return r1[k] !== r2[k]; }); }
  var NOPD = TB_KEYS.filter(function(k){ return !/^pd/.test(k) && k !== 'srcM'; });  /* srcM (plan step 3) reports the matched output itself */
  function plain(P, seed, each, before){ CONVERSION_MODEL = 'framework'; RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    RNG = mulberry32(seed); for (var y = 0; y < P.years; y++){ if (before) before(ag, y); runYear(ag, y, P, CALM); if (each) each(ag, y); } return ag; }
  function tbPair(A, B, cases, fin){
    var bad = [], v = [];
    cases.forEach(function(c){ var P = nextRoundPreset(c[0]), S = s3BaseS(P, c[1]), R = tbPresets(c[0]), o = Object.assign({fin:'tax', grp:{part:c[0].partRate, pth:c[0].pthUptake}, noDamp:true}, fin || {});
      CONVERSION_MODEL = 'framework'; PROJ = pj(); ESP = es(); PATHWAY_OFF.octaveWage = true;
      SURP = A.sp; PROD = A.pd; var r0 = tbRun(R.cco(), c[1], o, S).res;
      SURP = B.sp; PROD = B.pd; var r1 = tbRun(R.cco(), c[1], o, S).res;
      bad = bad.concat(diffKeys(r0, r1, NOPD)); v.push(r0.endoAnn.toFixed(4) + '/' + r1.endoAnn.toFixed(4)); });
    return {bad:bad, v:v}; }
  var CASES = [[FI, 1], [ADVERSE_REFERENCE, 1], [STRESS_TEST, 2]];
  t('off: with PROD null no production state is created and no agent carries a matched-output field (Full Integration, seed 1, split on)', function(){
    PROD = null; PDS = null; PROJ = pj(); ESP = es(); SURP = sp(); var ag = plain(FI, 1), n = 0;
    ag.forEach(function(a){ if (a._pdM !== undefined) n++; });
    return {pass:PDS === null && n === 0, detail:'PDS ' + (PDS === null ? 'null' : 'set') + '; agents with a matched-output field: ' + n};
  });
  t('under tax financing, matched output changes nothing: PROD with PTF reach unlimited (cap \'none\') reproduces the split alone exactly on every testbed measure (labor on; Full Integration seed 1, Adverse seed 1, Stress seed 2)', function(){
    var r = tbPair({sp:sp(), pd:null}, {sp:sp(), pd:pd({cap:'none'})}, CASES);
    return {pass:r.bad.length === 0, detail:NOPD.length + ' measures compared in 3 runs; differing: ' + (r.bad.length ? r.bad.join(', ') : 'none')};
  });
  t('hybrid financing: at a = 1 (H1) matched output changes nothing (exact); at a = 0 it lowers created money, so inflation falls (cap \'none\'; same runs)', function(){
    var r1 = tbPair({sp:sp(), pd:null}, {sp:sp(), pd:pd({cap:'none'})}, CASES, {fin:'hybrid', a:1}), r0 = tbPair({sp:sp(), pd:null}, {sp:sp(), pd:pd({cap:'none'})}, CASES, {fin:'hybrid', a:0});
    var lower = r0.v.every(function(x){ var q = x.split('/'); return +q[1] < +q[0]; });
    return {pass:r1.bad.length === 0 && lower, detail:'a = 1: differing ' + (r1.bad.length ? r1.bad.join(', ') : 'none') + '; a = 0, inflation without / with matched output: ' + r0.v.join(', ')};
  });
  t('PTF capacity: c = min(1, c0 + capital per adult / K) from last year\'s account; PTF members never exceed the larger of last year\'s count and c x adults, and never fall (Full Integration and Stress, seed 1)', function(){
    var bad = 0, e = 0, v = [];
    [FI, STRESS_TEST].forEach(function(P){ PROJ = pj(); ESP = es(); SURP = sp(); PROD = pd(); var prevM = -1, prevCap = 0;
      plain(P, 1, function(ag, y){ var m = 0; ag.forEach(function(a){ if (a.inPTF) m++; }); var c = PDS.y[y].cap, want = y === 0 ? Math.min(1, PDS.c0) : Math.min(1, PDS.c0 + prevCap/SURP.K);
          e = Math.max(e, Math.abs(c - want)); if (m > Math.max(PDS.y[y].mem*P.nAgents, Math.ceil(c*P.nAgents - 1e-9)) + 1e-9 || m < prevM) bad++; prevM = m; prevCap = SPS.capPA; });
      v.push((P === FI ? 'Full Integration' : 'Stress') + ': c0 ' + (PDS.c0*100).toFixed(1) + '%, c in years 5/10/19 ' + [5, 10, 19].map(function(y){ return (PDS.y[y].cap*100).toFixed(0) + '%'; }).join('/') + ', members in year 19 ' + (PDS.y[19].mem*100).toFixed(1) + '%'); });
    return {pass:bad === 0 && e < 1e-12, detail:'violations ' + bad + ', largest gap in c ' + e.toExponential(1) + '; ' + v.join('; ')};
  });
  t('with capacity unlimited from the start (K = 0), PTF capacity is inert: cap \'ptf\' equals cap \'none\' exactly (tax; same runs)', function(){
    var r = tbPair({sp:sp({K:0}), pd:pd({cap:'none'})}, {sp:sp({K:0}), pd:pd()}, CASES);
    return {pass:r.bad.length === 0, detail:'differing: ' + (r.bad.length ? r.bad.join(', ') : 'none')};
  });
  t('with PTF capacity on, phase 2 of the split starts the first year c reaches 1 (Full Integration, seed 1; one split for every ESP and the owners rule)', function(){
    var ok = true, v = [];
    [sp({priv:'same'}), sp()].forEach(function(q){ PROJ = pj(); ESP = es(); SURP = q; PROD = pd(); plain(FI, 1); var sw = SPS.sw, first = -1;
      for (var y = 1; y < 20; y++) if (PDS.y[y].cap >= 1){ first = y; break; }
      if (sw !== first) ok = false; v.push(q.priv + ': switch year ' + sw + ', first year c = 1: ' + first); });
    return {pass:ok, detail:v.join('; ')};
  });
  t('matched output: each worker\'s project output = project hours x their own wage (\'face\': x the contract pay), never above the project conversion paid; the testbed\'s matched line = that sum + reinvestment, every year (Full Integration, seed 1, testbed accounting on)', function(){
    var worst = 0, gap = 0, n = 0, below = 0, tot = {};
    ['own', 'face'].forEach(function(m){ PROJ = pj(); ESP = es(); SURP = sp(); PROD = pd({match:m}); TB = {fin:'tax', tau:0, X:0, inkindRho:true, neutralGate:true, cur:null};
      var P = Object.assign({}, nextRoundPreset(FI), {tb:{}}); tot[m] = 0;
      plain(P, 1, function(ag, y){ var s = 0; ag.forEach(function(a){ if (a._pdNy > 0){ n++; var want = Math.min(a._pdNy, a._pdVy); worst = Math.max(worst, Math.abs(a._pdMy - want)/want); if (a._pdVy < a._pdNy) below++; s += a._pdMy; } });
        gap = Math.max(gap, Math.abs(TB.cur.convM - s - SPS.y[y].reinv)/Math.max(1, TB.cur.convM)); tot[m] += s; },
        function(ag){ ag.forEach(function(a){ a._pdNy = 0; a._pdMy = 0; a._pdVy = 0; }); }); });
    return {pass:n > 0 && worst < 1e-12 && gap < 1e-12 && below > 0, detail:n + ' project conversions; largest gap from min(paid, hours x value) ' + worst.toExponential(1) + '; matched line vs sum + reinvestment ' + gap.toExponential(1) + '; output below the pay in ' + below + '; project output over the run $' + Math.round(tot.own) + ' (own wage) / $' + Math.round(tot.face) + ' (contract pay)'};
  });
  t('random numbers: the production side adds no draw (8 per agent-year, Full Integration, 20 years)', function(){
    var n = [];
    [null, pd()].forEach(function(q){ PROD = q; SURP = sp(); ESP = es(); PROJ = pj(); CONVERSION_MODEL = 'framework'; RNG = mulberry32(700004);
      var ag = makeLatentPopulation(FI.nAgents).map(function(l){ return instantiateAgent(l, FI); }), base = mulberry32(1), k = 0; RNG = function(){ k++; return base(); };
      for (var y = 0; y < FI.years; y++) runYear(ag, y, FI, CALM); n.push(k); });
    return {pass:n[0] === n[1] && n[0] === 8*FI.nAgents*FI.years, detail:'draws ' + n.join(' / ') + ' (off / on)'};
  });
  return out;
}
Object.assign(module.exports, { prodUnitSuite });
/* Plan step 3 (Oct 1, 2026): tests for the Source financing (TB fin 'source'). Harness-only; run by `unit`. Every earlier output is
 * byte-identical with the new mode unused (full-output diffs of testbed projcore, esp, match and a5, and validate). */
function srcUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, nr:applyNR6(), g:tbSetG(TB_PROFILE_G)};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; SPS = null; PDS = null; ESS = null; resetNR6(sv.nr); tbSetG(sv.g); TB = null; LABOR = null; PRICE = null; LEDGER = null; } }
  var FI = FULL_INTEGRATION;
  function run(E, sd, v, o){ var P = Object.assign({}, E), PR = tbPresets(P), c = n1Row(PR, 'framework', v); return tbStudy([c], sd, P, Object.assign({fin:'tax', aT:0, a:0, X:0}, o || {}), sd)[0]; }
  var V = {sp:{}, pd:{}};
  t('the contribution pays only what the Source does not (PTF and PTH price cuts, PTH appreciation): its need equals those costs, every BU and conversion dollar left out (Full Integration seed 1, Adverse seed 2)', function(){
    var worst = 0, v = [];
    [[FI, 1], [ADVERSE_REFERENCE, 2]].forEach(function(c){ var r = run(c[0], c[1], Object.assign({fin:'source', a:0}, V)), want = r.cCash + r.cEndow + r.cCut + r.cCap + r.cPth;
      worst = Math.max(worst, Math.abs(r.need - want)/Math.max(1, want)); v.push('need $' + Math.round(r.need) + ' = cuts $' + Math.round(r.cCut) + ' + PTH appreciation $' + Math.round(r.cPth) + ' (BU $' + Math.round(r.cBU) + ' and conversion $' + Math.round(r.cConv) + ' left out); contribution ' + (r.tauMean*100).toFixed(1) + '%'); });
    return {pass:worst < 1e-9, detail:'largest gap ' + worst.toExponential(1) + '; ' + v.join('; ')};
  });
  t('new money: at a = 1 (H1) the Source adds none, so there is no endogenous inflation; at a = 0 there is, and counting essentials bought with BU as backed by output lowers it (Full Integration and Adverse, seed 1)', function(){
    var ok = true, v = [];
    [FI, ADVERSE_REFERENCE].forEach(function(E){ var h1 = run(E, 1, Object.assign({fin:'source', a:1}, V)), a0 = run(E, 1, Object.assign({fin:'source', a:0}, V)), P = Object.assign({}, E), PR = tbPresets(P), c = n1Row(PR, 'framework', Object.assign({fin:'source', a:0}, V)); c.o.faceM = true;
      var fm = tbStudy([c], 1, P, {fin:'tax', aT:0, a:0, X:0}, 1)[0];
      if (!(h1.endoAnn === 0 && a0.endoAnn > fm.endoAnn && fm.endoAnn > 0)) ok = false;
      v.push((E === FI ? 'Full Integration' : 'Adverse') + ': H1 ' + (h1.endoAnn*100).toFixed(2) + '%, a = 0 ' + (a0.endoAnn*100).toFixed(2) + '%, essentials backed ' + (fm.endoAnn*100).toFixed(2) + '% a year'); });
    return {pass:ok, detail:v.join('; ')};
  });
  t('the Source\'s ledger: dollars paid = BU face value spent + conversion proceeds; tax kept > 0; tax kept / BU issued as reported; BU issued = 12 x BU x participant-years before COLA at reference (Full Integration, seed 1)', function(){
    var r = run(FI, 1, Object.assign({fin:'source', a:0}, V)), e1 = Math.abs(r.srcPay - r.cBU - r.cConv), e2 = Math.abs(r.srcCover - r.srcTax/r.srcIss*100), want = 12*FI.bu*FI.partRate;
    return {pass:e1 < 1e-6 && e2 < 1e-9 && r.srcTax > 0 && Math.abs(r.srcIss/want - 1) < 0.05, detail:'paid $' + Math.round(r.srcPay) + ' = BU $' + Math.round(r.cBU) + ' + conversion $' + Math.round(r.cConv) + '; tax kept $' + Math.round(r.srcTax) + ' (' + r.srcCover.toFixed(1) + '% of BU issued $' + Math.round(r.srcIss) + '; 12 x $1,200 x participation ' + Math.round(want) + ')'};
  });
  t('the financing mode moves only money: under the Source the contribution is lower than under the wage contribution, and the Source mode draws no random number (Full Integration, seed 1)', function(){
    var m0 = mulberry32, k = 0, n = [];
    mulberry32 = function(sd){ var g = m0(sd); return function(){ k++; return g(); }; };
    try { [{}, {fin:'source', a:0}].forEach(function(f){ k = 0; run(FI, 1, Object.assign({}, f, V)); n.push(k); }); } finally { mulberry32 = m0; }
    var rt = run(FI, 1, V), rs = run(FI, 1, Object.assign({fin:'source', a:0}, V));
    return {pass:n[0] === n[1] && n[0] > 0 && rs.tauMean < rt.tauMean, detail:'draws ' + n.join(' / ') + ' (contribution / Source); contribution ' + (rt.tauMean*100).toFixed(1) + '% / ' + (rs.tauMean*100).toFixed(1) + '%'};
  });
  return out;
}
Object.assign(module.exports, { srcUnitSuite });
/* Plan step 4 (Oct 1, 2026): tests for joining and leaving (JOIN). Harness-only; run by `unit`. */
function joinUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, jn:JOIN, nr:applyNR6(), g:tbSetG(TB_PROFILE_G)};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; JOIN = sv.jn; SPS = null; PDS = null; JNS = null; ESS = null; resetNR6(sv.nr); tbSetG(sv.g); TB = null; LABOR = null; PRICE = null; LEDGER = null; } }
  var FI = FULL_INTEGRATION, CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0}, V = {sp:{}, pd:{}};
  function row(E, sd, v){ var P = Object.assign({}, E), PR = tbPresets(P); return tbStudy([n1Row(PR, 'framework', v)], sd, P, {fin:'tax', aT:0, a:0, X:0}, sd)[0]; }
  var NOJN = TB_KEYS.filter(function(k){ return !/^jn/.test(k); });
  function plain(P, seed, each){ CONVERSION_MODEL = 'framework'; RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    RNG = mulberry32(seed); for (var y = 0; y < P.years; y++){ runYear(ag, y, P, CALM); if (each) each(ag, y); } return ag; }
  t('off: with JOIN null no enrolment state is created and participation never changes (Adverse, seed 1, split and production side on)', function(){
    JOIN = null; JNS = null; SURP = Object.assign({}, SURP_DEFAULTS); PROD = Object.assign({}, PROD_DEFAULTS); PROJ = Object.assign({}, PROJ_DEFAULTS); var ch = 0, prev = null;
    plain(ADVERSE_REFERENCE, 1, function(ag){ var c = ag.map(function(a){ return a.inCCO ? 1 : 0; }).join(''); if (prev !== null && c !== prev) ch++; prev = c; });
    return {pass:JNS === null && ch === 0, detail:'JNS ' + (JNS === null ? 'null' : 'set') + '; years in which participation changed: ' + ch};
  });
  t('where the BU keep their value (reference, no inflation) the revealed cost reproduces the year-0 rule every year: joining on equals joining off exactly on every testbed measure (Full Integration seeds 1-2)', function(){
    var bad = [];
    [1, 2].forEach(function(sd){ var r0 = row(FI, sd, V), r1 = row(FI, sd, Object.assign({jn:{}}, V)); NOJN.forEach(function(k){ if (r0[k] !== r1[k]) bad.push(k); }); if (r1.jnJoin || r1.jnLeave) bad.push('moves'); });
    return {pass:bad.length === 0, detail:NOJN.length + ' measures; differing: ' + (bad.length ? bad.join(', ') : 'none')};
  });
  t('the rule each year: a participant leaves only after the minimum stay (leavers here joined at year 0, so the stay rarely binds); with no cost every adult takes part from year 1 (Adverse, seed 1; stays 1, 2 and 5)', function(){
    var bad = 0, v = [];
    [1, 2, 5].forEach(function(st){ JOIN = {cost:'revealed', stay:st}; SURP = Object.assign({}, SURP_DEFAULTS); PROD = Object.assign({}, PROD_DEFAULTS); PROJ = Object.assign({}, PROJ_DEFAULTS); var last = {}, prevIn = null;
      plain(ADVERSE_REFERENCE, 1, function(ag, y){ ag.forEach(function(a, i){ var was = prevIn ? prevIn[i] : a.inCCO; if (y === 0) last[i] = 0;
        if (was && !a.inCCO){ if (y - last[i] < st) bad++; last[i] = y; } else if (!was && a.inCCO) last[i] = y; }); prevIn = ag.map(function(a){ return a.inCCO; }); });
      v.push('stay ' + st + ': leaves ' + JNS.leave + ', joins ' + JNS.join + ', participation in year 19 ' + (JNS.y[19].part*100).toFixed(1) + '%'); });
    JOIN = {cost:'none', stay:2}; plain(ADVERSE_REFERENCE, 1); var all = JNS.y[1].part === 1 && JNS.y[19].part === 1;
    return {pass:bad === 0 && all, detail:'leaves before the minimum stay: ' + bad + '; ' + v.join('; ') + '; no cost: everyone from year 1 ' + all};
  });
  t('random numbers: joining and leaving adds no draw (Adverse, 20 years)', function(){
    var n = [];
    [null, {cost:'revealed', stay:2}].forEach(function(q){ JOIN = q; SURP = Object.assign({}, SURP_DEFAULTS); PROD = Object.assign({}, PROD_DEFAULTS); PROJ = Object.assign({}, PROJ_DEFAULTS); CONVERSION_MODEL = 'framework'; RNG = mulberry32(700004);
      var P = ADVERSE_REFERENCE, ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); }), base = mulberry32(1), k = 0; RNG = function(){ k++; return base(); };
      var R = buildRecessionPath(P.years, 1); for (var y = 0; y < P.years; y++) runYear(ag, y, P, R[y]); n.push(k); });
    return {pass:n[0] === n[1] && n[0] === 8*500*20, detail:'draws ' + n.join(' / ') + ' (off / on)'};
  });
  return out;
}
Object.assign(module.exports, { joinUnitSuite });
/* Plan step 5 (Oct 1, 2026): tests for the PTF running-cost accounting (COST). Harness-only; run by `unit`. */
function costUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, jn:JOIN, cs:COST, nr:applyNR6(), g:tbSetG(TB_PROFILE_G)};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; JOIN = sv.jn; COST = sv.cs; SPS = null; PDS = null; JNS = null; ESS = null; resetNR6(sv.nr); tbSetG(sv.g); TB = null; LABOR = null; PRICE = null; LEDGER = null; } }
  var FI = FULL_INTEGRATION, V = {sp:{}, pd:{}};
  function row(E, sd, v, o){ var P = Object.assign({}, E), PR = tbPresets(P); return tbStudy([n1Row(PR, 'framework', v)], sd, P, Object.assign({fin:'tax', aT:0, a:0, X:0}, o || {}), sd)[0]; }
  var MONEY = ['cost', 'need', 'treas', 'tax', 'tauMean', 'tauLast', 'csFree', 'pd', 'tgt'];
  t('accounting only: where financing does not read the cost (unfinanced), the PTF running-cost rule changes no agent and no measure but the cost lines (Full Integration seed 1, Stress seed 2)', function(){
    var bad = [], v = [];
    [[FI, 1], [STRESS_TEST, 2]].forEach(function(c){ var r0 = row(c[0], c[1], V, {fin:'none'}), r1 = row(c[0], c[1], Object.assign({cs:{}}, V), {fin:'none'});
      TB_KEYS.forEach(function(k){ if (MONEY.indexOf(k) < 0 && r0[k] !== r1[k]) bad.push(k); });
      var e = Math.abs((r0.cost - r1.cost) - r1.csFree); if (e > 1e-6) bad.push('cost gap ' + e);
      v.push('cost $' + Math.round(r0.cost) + ' -> $' + Math.round(r1.cost) + ' (free part $' + Math.round(r1.csFree) + ')'); });
    return {pass:bad.length === 0, detail:'differing: ' + (bad.length ? bad.join(', ') : 'none') + '; ' + v.join('; ')};
  });
  t('the free part of each PTF member\'s discount = min(the discount, basket x (food share x 4.94% + housing share x 2.60%)); no one outside PTF gets one (Full Integration, NR6 profile, seed 1, 5 years, testbed accounting on)', function(){
    var worst = 0, n = 0, leak = 0; COST = Object.assign({}, COST_DEFAULTS); SURP = Object.assign({}, SURP_DEFAULTS); PROD = Object.assign({}, PROD_DEFAULTS); PROJ = Object.assign({}, PROJ_DEFAULTS); ESP = Object.assign({}, ESP_DEFAULTS);
    CONVERSION_MODEL = 'framework'; var P = Object.assign({}, nextRoundPreset(FI), {tb:{}}), tS = CFG.BASKET.taxes, u = 1 - (P.szh ? 0.12 + P.szhCoh*0.04 : 0.12);
    TB = {fin:'tax', tau:0, X:0, inkindRho:true, neutralGate:true, cur:null};
    RNG = mulberry32(700004); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); }); RNG = mulberry32(1);
    for (var y = 0; y < 5; y++){ var mem = ag.map(function(a){ a._csFreeY = 0; return !!a.inPTF; }); runYear(ag, y, P, {active:false, incomeMultiplier:1, yearsLeft:0});
      ag.forEach(function(a, i){ if (!mem[i]){ if (a._csFreeY) leak++; return; } n++; var mlc = a.yrBasketUSD, want = Math.min(mlc*(1 - tS)*(1 - u), mlc*(CFG.BASKET.food*COST.food + CFG.BASKET.housing*COST.util));
        worst = Math.max(worst, Math.abs(a._csFreeY - want)/want); }); }
    return {pass:n > 0 && leak === 0 && worst < 1e-12, detail:n + ' member-years, largest gap ' + worst.toExponential(1) + '; non-members with a free part: ' + leak + ' (DISC_BASE pretax: the discount skips the basket\'s tax share)'};
  });
  t('"price cuts free" (eP = 1) leaves no PTF or PTH cut in what the contribution pays: under the Source the contribution falls to the PTH appreciation alone (Full Integration, seed 1)', function(){
    var r = row(FI, 1, Object.assign({fin:'source', a:0}, V), {eP:1});
    return {pass:Math.abs(r.need - r.cPth) < 1e-6, detail:'contribution need $' + Math.round(r.need) + ' = PTH appreciation $' + Math.round(r.cPth) + '; rate ' + (r.tauMean*100).toFixed(2) + '%'};
  });
  return out;
}
Object.assign(module.exports, { costUnitSuite });
/* Plan step 6 (Oct 1, 2026): tests for the slower-advancement sensitivity (OCT). Harness-only; run by `unit`. */
function octUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, oc:OCT};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; OCT = sv.oc; PJS = null; } }
  var FI = FULL_INTEGRATION, CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0};
  function run(q, each){ OCT = q; PROJ = Object.assign({}, PROJ_DEFAULTS); CONVERSION_MODEL = 'framework'; RNG = mulberry32(700004); var ag = makeLatentPopulation(FI.nAgents).map(function(l){ return instantiateAgent(l, FI); }), base = mulberry32(1), k = 0;
    RNG = function(){ k++; return base(); }; for (var y = 0; y < FI.years; y++){ var o0 = ag.map(function(a){ return a.octave; }); runYear(ag, y, FI, CALM); if (each) each(ag, y, o0); } return {ag:ag, k:k}; }
  t('with a gap of N years no participant advances twice within N years, advances are fewer, and no draw is added (Full Integration, seed 1; N = 3 and 1)', function(){
    var r0 = run(null), bad = 0, adv = {}, v = [];
    [3, 1].forEach(function(g){ var last = {}, n = 0; var r = run({gap:g}, function(ag, y, o0){ ag.forEach(function(a, i){ if (a.octave > o0[i]){ n++; if ((last[i] !== undefined ? y - last[i] : y) < g) bad++; last[i] = y;  /* the first advance also needs g years from year 0 */ } }); });
      adv[g] = n; if (r.k !== r0.k) bad++; });
    var n0 = 0; run(null, function(ag, y, o0){ ag.forEach(function(a, i){ if (a.octave > o0[i]) n0++; }); });
    return {pass:bad === 0 && adv[3] < n0 && adv[1] <= n0, detail:'violations ' + bad + '; advances over 20 years: today ' + n0 + ', one per year ' + adv[1] + ', one per 3 years ' + adv[3]};
  });
  return out;
}
Object.assign(module.exports, { octUnitSuite });
/* Plan step 7 (Oct 1, 2026): tests for the spending rule. Harness-only; run by `unit`. */
function spendUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {sc:SURPLUS_CONSUMPTION_SHARE, nr:applyNR6(), g:tbSetG(TB_PROFILE_G)};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv.nr); tbSetG(sv.g); SURPLUS_CONSUMPTION_SHARE = sv.sc; LEDGER = null; TB = null; LABOR = null; PRICE = null; } }
  var FI = FULL_INTEGRATION, PR = tbPresets(FI);
  t('the sourced share reproduces the 2025 US personal saving rate (5.4%) on the no-programme Baseline at reference (seeds 1-100; the share was derived on these seeds), and the row option restores the profile\'s share afterwards', function(){
    var W = 0, C = 0, F = 0, X = 0, before = SURPLUS_CONSUMPTION_SHARE;
    for (var sd = 1; sd <= 100; sd++){ LEDGER = newLedger(); tbStudy([{p:PR.baseline()}], sd, FI, {fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, sd); var T = LEDGER.real; W += T.wage || 0; C += T.cost || 0; F += T.floor || 0; X += T.surplusConsumed || 0; LEDGER = null; }
    var rate = (W - (C - F) - X)/W;
    return {pass:Math.abs(rate - 0.054) < 0.002 && SURPLUS_CONSUMPTION_SHARE === before, detail:'saving rate ' + (rate*100).toFixed(2) + '% at share ' + SPEND_SOURCED + '; profile share after the row ' + SURPLUS_CONSUMPTION_SHARE};
  });
  return out;
}
Object.assign(module.exports, { spendUnitSuite });
/* Plan step 9 (Oct 1, 2026): tests for the avoided-cost reporting. Harness-only; run by `unit`. */
function avoidUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {nr:applyNR6(), g:tbSetG(TB_PROFILE_G)};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { resetNR6(sv.nr); tbSetG(sv.g); TB = null; LABOR = null; PRICE = null; } }
  var FI = FULL_INTEGRATION, PR = tbPresets(FI);
  t('reporting only: the unhoused line changes no other testbed measure, and with no programme the year-0 overlay equals the HUD point-in-time rate (Full Integration, seed 1)', function(){
    var o = {fin:'tax', aT:0, a:0, X:0}, r0 = tbStudy([{p:PR.baseline()}], 1, FI, Object.assign({noEP:true}, o))[0], r1 = tbStudy([{p:PR.baseline()}], 1, FI, o)[0], bad = [];
    TB_KEYS.forEach(function(k){ if (k !== 'epPY' && r0[k] !== r1[k]) bad.push(k); });
    var y0 = extremePovertyOf(0.3, 0.3, 'year0').total/100;
    return {pass:bad.length === 0 && Math.abs(y0 - CFG.EP_Y0_RATE) < 1e-15 && r1.epPY > 0, detail:'differing: ' + (bad.length ? bad.join(', ') : 'none') + '; unhoused share over 20 years, no programme: ' + r1.epPY.toFixed(3) + '%; year-0 rate ' + (y0*100).toFixed(2) + '%; cost per unhoused person-year $' + Math.round(AVOID_HOMELESS.low) + ' to $' + Math.round(AVOID_HOMELESS.high)};
  });
  return out;
}
Object.assign(module.exports, { avoidUnitSuite });
Object.assign(module.exports, { SPEND_SOURCED });
Object.assign(module.exports, { n1Row, SURP_DEFAULTS, setSurp:function(x){ SURP = x; }, getSPS:function(){ return SPS; }, ADVERSE_REFERENCE, STRESS_TEST, PROD_DEFAULTS, setProd:function(x){ PROD = x; }, getPDS:function(){ return PDS; }, JOIN_DEFAULTS, setJoin:function(x){ JOIN = x; }, getJNS:function(){ return JNS; } });
/* Plan step 1 (Oct 1, 2026): tests for the ESP surplus split (SURP). Harness-only; run by `unit`. Bit-identity of every earlier output with
 * SURP null was checked by diffing full outputs of testbed projcore, esp, match and a5 (3 seeds, three environments) and validate. */
function surpUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, nr:applyNR6()};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; SPS = null; ESS = null; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; PATHWAY_OFF.octaveWage = false; } }
  var FI = FULL_INTEGRATION, CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0};
  function sp(o){ return Object.assign({}, SURP_DEFAULTS, o || {}); }
  function es(o){ return Object.assign({}, ESP_DEFAULTS, o || {}); }
  function pj(o){ return Object.assign({}, PROJ_DEFAULTS, o || {}); }
  function same(r1, r2, ks){ return ks.filter(function(k){ return r1[k] !== r2[k]; }); }
  var SPK = TB_KEYS.filter(function(k){ return /^sp/.test(k); }), NOSP = TB_KEYS.filter(function(k){ return SPK.indexOf(k) < 0; });
  /* a plain framework run (no price module), project hiring and ESP payroll on, with a callback after each year */
  function plain(P, seed, each, before){ CONVERSION_MODEL = 'framework'; RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    RNG = mulberry32(seed); for (var y = 0; y < P.years; y++){ if (before) before(ag, y); runYear(ag, y, P, CALM); if (each) each(ag, y); } return ag; }
  function tbPair(cfgA, cfgB, cases){  /* testbed runs (labor on, tax-financed, the main row's switches) under two settings; returns the keys that differ */
    var bad = [];
    cases.forEach(function(c){ var P = nextRoundPreset(c[0]), S = s3BaseS(P, c[1]), R = tbPresets(c[0]), o = {fin:'tax', grp:{part:c[0].partRate, pth:c[0].pthUptake}, noDamp:true};
      CONVERSION_MODEL = 'framework'; PROJ = pj(); PATHWAY_OFF.octaveWage = true;
      ESP = cfgA.es; SURP = cfgA.sp; var r0 = tbRun(R.cco(), c[1], o, S).res;
      ESP = cfgB.es; SURP = cfgB.sp; var r1 = tbRun(R.cco(), c[1], o, S).res;
      bad = bad.concat(same(r0, r1, NOSP)); });
    return bad; }
  var CASES = [[FI, 1], [FI, 2], [ADVERSE_REFERENCE, 1], [STRESS_TEST, 3]];
  t('off: with SURP null no split state is created and no agent carries a split field (Full Integration, seed 1, framework, project hiring and ESP payroll on)', function(){
    SURP = null; SPS = null; PROJ = pj(); ESP = es(); var ag = plain(FI, 1), n = 0;
    ag.forEach(function(a){ if (a._spE !== undefined || a._spPay !== undefined || a._spCutY !== undefined) n++; });
    return {pass:SPS === null && n === 0, detail:'SPS ' + (SPS === null ? 'null' : 'set') + '; agents with a split field: ' + n};
  });
  t('shares 0 in both phases (one split for every ESP) reproduce today\'s stand-in exactly on every testbed measure (labor on, tax-financed; Full Integration seeds 1-2, Adverse seed 1, Stress seed 3)', function(){
    var bad = tbPair({es:es(), sp:null}, {es:es(), sp:sp({priv:'same', p1:[0, 0, 0], p2:[0, 0, 0]})}, CASES);
    return {pass:bad.length === 0, detail:NOSP.length + ' measures compared in 4 runs; differing: ' + (bad.length ? bad.join(', ') : 'none')};
  });
  t('profit share 1 in both phases (one split for every ESP) reproduces ESP payroll\'s worker cooperative (d75 rest \'esp\') exactly on every testbed measure (same runs)', function(){
    var bad = tbPair({es:es({rest:'esp'}), sp:null}, {es:es(), sp:sp({priv:'same', p1:[0, 0, 1], p2:[0, 0, 1], wk:'esp'})}, CASES);
    return {pass:bad.length === 0, detail:NOSP.length + ' measures compared in 4 runs; differing: ' + (bad.length ? bad.join(', ') : 'none')};
  });
  t('conservation, every year: pool = owners + PTFs\' part; PTFs\' part = price share + reinvestment + profit share + remainder; price pool = cuts used + carried; dollars paid = profit share + owners + remainder; cuts used = delta x customers\' essentials (defaults, \'same\', a remainder row, cuts on cash only; Full Integration and Stress, seed 1)', function(){
    var worst = 0, v = [];
    [[FI, sp()], [FI, sp({priv:'same'})], [FI, sp({priv:'same', p1:[1/3, 0, 0], p2:[1/3, 0, 0]})], [STRESS_TEST, sp({bu:'cash'})]].forEach(function(c){ PROJ = pj(); ESP = es(); SURP = c[1]; plain(c[0], 1);
      var Y = SPS.y, sc = 0, e = 0, carryP = 0;
      for (var y = 1; y < Y.length; y++){ var q = Y[y]; sc = Math.max(sc, Math.abs(q.pool));
        var sh = q.phase === 1 ? c[1].p1 : c[1].p2, pr = q.ptf*sh[0] + (c[1].rv === 'price' ? q.ptf*sh[1] : 0);
        e = Math.max(e, Math.abs(q.pool - q.own - q.ptf), Math.abs(q.pp - pr - q.carryIn), Math.abs(q.pp - q.used - q.carryOut), Math.abs(q.cut - q.used), Math.abs(q.used - q.delta*q.sum),
          Math.abs(q.paid - (q.profit + q.own + q.rest)), Math.abs(q.ptf*(sh[0] + sh[1] + sh[2]) + q.rest - q.ptf)); }
      worst = Math.max(worst, e/Math.max(1, sc)); v.push(c[1].priv + '/' + c[1].bu + ' ' + e.toExponential(1)); });
    return {pass:worst < 1e-9, detail:'largest gap per dollar of pool ' + worst.toExponential(1) + ' (' + v.join('; ') + ')'};
  });
  t('each customer\'s cut = delta x their essentials at own prices; for a participant the BU a cut frees = the cut less the cash saving, and they leave the ESP\'s intake and enter the project pool (defaults and \'same\', Full Integration, seed 1, ledger on)', function(){
    var worst = 0, wf = 0, n = 0, fr = 0;
    [sp(), sp({priv:'same'})].forEach(function(q){ PROJ = pj(); ESP = es(); SURP = q; LEDGER = newLedger();
      plain(FI, 1, function(ag, y){ var d = SPS.y[y].delta, f = 0, spent0 = 0;
        ag.forEach(function(a){ if (a._spCutY > 0){ n++; worst = Math.max(worst, Math.abs(a._spCutY - d*a._spE)/a._spE); }
          if (FI.ccoOn && a.inCCO) spent0 += 12*a._fwBUm; });
        var L = LEDGER.y[y]; f = spent0 - L.fwBUSpent; fr += SPS.y[y].freed;
        wf = Math.max(wf, Math.abs(f - SPS.y[y].freed)/Math.max(1, spent0), Math.abs(SPS.y[y].pjFreed - SPS.y[y].freed)/Math.max(1, spent0)); }); });
    return {pass:n > 0 && worst < 1e-12 && wf < 1e-12 && fr > 0, detail:n + ' cuts; largest gap from delta x essentials ' + worst.toExponential(1) + ' (relative); BU freed = BU spent without the cut - BU spent, and = BU added to the project pool: gap ' + wf.toExponential(1) + '; BU freed $' + Math.round(fr)};
  });
  t('delta <= 1, no cost below zero, carried pool when the cut is capped, and non-customers get no cut (customers \'pp\'; every PTF share to prices on a tiny customer set; Full Integration, seed 1)', function(){
    var bad = 0, non = 0, nonC = 0, capped = 0, carry = 0;
    PROJ = pj(); ESP = es(); SURP = sp({priv:'same', cust:'pp'}); plain(FI, 1, function(ag, y){ ag.forEach(function(a){ var c = (FI.ccoOn && a.inCCO) || (FI.ptf && a.inPTF);
      if (a.yrCostUSD < 0) bad++; if (!a._spE){ non++; if (a._spCutY > 0) nonC++; } }); });
    var nonA = non;
    SURP = sp({priv:'same', cust:'ptf', p1:[1, 0, 0], p2:[1, 0, 0]}); plain(Object.assign({}, FI, {ptfShare:0.02}), 1, function(ag, y){ var q = SPS.y[y]; if (q.delta > 1 + 1e-12) bad++; if (q.delta === 1){ capped++; carry = Math.max(carry, q.carryOut); }
      ag.forEach(function(a){ if (a.yrCostUSD < -1e-9) bad++; }); });
    return {pass:bad === 0 && nonC === 0 && nonA > 0 && capped > 0 && carry > 0, detail:'violations ' + bad + '; non-customer adult-years ' + nonA + ', cut to a non-customer ' + nonC + '; years with delta = 1: ' + capped + ', largest carried pool $' + Math.round(carry)};
  });
  t('phase 2 starts the year after the capital account reaches K; K = Infinity keeps phase 1 for 20 years; K = 0 gives phase 2 from year 1; swYear 10 gives phase 2 from year 10 (Full Integration, seed 1)', function(){
    var ok = true, v = [];
    PROJ = pj(); ESP = es(); SURP = sp({priv:'same'}); plain(FI, 1); var Y = SPS.y, sw = SPS.sw, exp = -1;
    for (var y = 1; y < Y.length; y++) if (Y[y - 1].capPA >= SURP.K){ exp = y; break; }
    if (sw !== exp || sw < 2) ok = false; v.push('defaults: switch year ' + sw + ' (expected ' + exp + '), capital before it $' + Math.round(Y[sw - 1].capPA) + ' >= $' + SURP.K + ' > $' + Math.round(Y[sw - 2].capPA));
    for (y = 1; y < Y.length; y++) if (Y[y].phase !== (y >= sw ? 2 : 1)) ok = false;
    SURP = sp({priv:'same', K:Infinity}); plain(FI, 1); if (SPS.sw !== -1) ok = false; v.push('Infinity: ' + SPS.sw);
    SURP = sp({priv:'same', K:0}); plain(FI, 1); if (SPS.sw !== 1) ok = false; v.push('0: ' + SPS.sw);
    SURP = sp({priv:'same', swYear:10}); plain(FI, 1); if (SPS.sw !== 10) ok = false; v.push('swYear 10: ' + SPS.sw);
    return {pass:ok, detail:v.join('; ')};
  });
  t('random numbers: the split adds no draw (8 per agent-year, Full Integration, 20 years, ESP payroll on and off); the engine model is unaffected when SURP is set (testbed, labor on; Full Integration seeds 1-2)', function(){
    var n = [];
    [[null, es()], [sp(), es()], [sp(), null]].forEach(function(q){ SURP = q[0]; ESP = q[1]; PROJ = pj(); CONVERSION_MODEL = 'framework'; RNG = mulberry32(700004);
      var ag = makeLatentPopulation(FI.nAgents).map(function(l){ return instantiateAgent(l, FI); }), base = mulberry32(1), k = 0; RNG = function(){ k++; return base(); };
      for (var y = 0; y < FI.years; y++) runYear(ag, y, FI, CALM); n.push(k); });
    var ok = true, P = nextRoundPreset(FI), R = tbPresets(FI);
    for (var sd = 1; sd <= 2; sd++){ var S = s3BaseS(P, sd); CONVERSION_MODEL = 'engine'; PROJ = pj(); ESP = es();
      SURP = null; var r0 = tbRun(R.cco(), sd, {fin:'tax', grp:{part:FI.partRate, pth:FI.pthUptake}}, S).res;
      SURP = sp(); var r1 = tbRun(R.cco(), sd, {fin:'tax', grp:{part:FI.partRate, pth:FI.pthUptake}}, S).res;
      if (same(r0, r1, TB_KEYS).length) ok = false; }
    return {pass:ok && n[0] === n[1] && n[1] === n[2] && n[0] === 8*FI.nAgents*FI.years, detail:'draws ' + n.join(' / ') + ' (off / on / on without ESP payroll); engine model: ' + TB_KEYS.length + ' measures identical: ' + ok};
  });
  t('accounting (d105): each year the testbed\'s conversion line holds every conversion dollar paid, the cuts used and the reinvestment; the BU-relief line holds the BU spent and not the cut (Full Integration, seed 1, testbed accounting on)', function(){
    var worst = 0, wb = 0, yrs = 0;
    PROJ = pj(); ESP = es(); SURP = sp(); LEDGER = newLedger(); TB = {fin:'tax', tau:0, X:0, inkindRho:true, neutralGate:true, cur:null};
    var P = Object.assign({}, nextRoundPreset(FI), {tb:{}});
    plain(P, 1, function(ag, y){ var C = TB.cur, conv = 0, cut = 0; ag.forEach(function(a){ conv += a.yrConvUSD || 0; cut += a._spCutY || 0; });
      var want = conv + cut + SPS.y[y].reinv, L = LEDGER.y[y]; worst = Math.max(worst, Math.abs(C.conv - want)/Math.max(1, want));
      wb = Math.max(wb, Math.abs(C.bu - (L.fwBUSpent || 0))/Math.max(1, L.fwBUSpent || 0)); if (SPS.y[y].reinv > 0 && cut > 0) yrs++; });
    return {pass:worst < 1e-9 && wb < 1e-9 && yrs > 0, detail:'conversion line vs dollars paid + cuts + reinvestment: largest gap ' + worst.toExponential(1) + '; BU line vs BU spent: ' + wb.toExponential(1) + '; years with cuts and reinvestment ' + yrs};
  });
  t('who is paid: the profit share reaches ESP workers only, in proportion to last year\'s wage; under \'espPart\' participating ESP workers only; owners\' dollars are proportional to positive start-of-year wealth; the PTFs\' share = BU PTF members spent last year / all BU accepted (Full Integration, seed 1)', function(){
    var leak = 0, got = 0, rat = 0, own = 0, w0 = {};
    PROJ = pj(); ESP = es(); SURP = sp();
    plain(FI, 1, function(ag, y){ if (y === 0) return; var r = null, o = null;  /* r: profit share per dollar of last year's wage; o: owners' dollars per dollar of positive wealth */
      ag.forEach(function(a, i){ var prof = a._spPay - a._spOwn - a._spRest; if (!a._spWk && Math.abs(prof) > 1e-9) leak++;
        if (a._spWk && prof > 0 && a._spPrevW > 0){ got++; var x = prof/a._spPrevW; if (r === null) r = x; rat = Math.max(rat, Math.abs(x/r - 1)); }
        if (w0[i] > 0 && a._spOwn > 0){ var z = a._spOwn/w0[i]; if (o === null) o = z; own = Math.max(own, Math.abs(z/o - 1)); } else if (!(w0[i] > 0) && a._spOwn !== 0) leak++; });
      },
      function(ag, y){ ag.forEach(function(a, i){ a._spPrevW = Math.max(0, a._fwW || 0); w0[i] = a.wealth; }); });
    var ok1 = leak === 0 && got > 0 && rat < 1e-9 && own < 1e-9;
    var lk2 = 0; SURP = sp({wk:'espPart'}); plain(FI, 1, function(ag, y){ ag.forEach(function(a){ if (a._spWk && !a.inCCO) lk2++; }); });
    return {pass:ok1 && lk2 === 0, detail:'profit or owners\' dollars to the wrong adult: ' + leak + '; ESP worker-years paid ' + got + ', largest spread of share / last wage ' + rat.toExponential(1) + '; owners\' dollars / wealth spread ' + own.toExponential(1) + '; espPart non-participant workers ' + lk2};
  });
  t('the PTFs\' share of the pool equals the BU PTF members spent last year over all BU the ESPs accepted, and the private remainder goes to owners (Full Integration and Stress, seed 1)', function(){
    var worst = 0, v = [];
    [FI, STRESS_TEST].forEach(function(P){ PROJ = pj(); ESP = es(); SURP = sp(); var bu = 0, bp = 0, prev = null;
      plain(P, 1, function(ag, y){ var q = SPS.y[y]; if (prev && y > 0) worst = Math.max(worst, Math.abs(q.s - prev), Math.abs(q.own - q.pool*(1 - q.s))/Math.max(1, q.pool));
        bu = 0; bp = 0; ag.forEach(function(a){ bu += a._spBU; if (P.ptf && a._spPtf0) bp += a._spBU; });
        prev = bu > 0 ? bp/bu : null; },
        function(ag, y){ ag.forEach(function(a){ a._spPtf0 = !!a.inPTF; }); });
      v.push(Math.round(SPS.acc.ptf/Math.max(1e-9, SPS.acc.pool)*1000)/10 + '%'); });
    return {pass:worst < 1e-12, detail:'largest gap ' + worst.toExponential(1) + '; PTFs\' share of the pool over the run: ' + v.join(' (Full Integration), ') + ' (Stress)'};
  });
  t('labor: the profit share is a raise for ESP workers only: with the labor module on, workers\' earnings response rises and non-workers\' is unchanged against the same split with the profit share sent to price cuts (Full Integration, seed 1, 6 years)', function(){
    var r = {};
    [[1/3, 1/3, 1/3], [2/3, 1/3, 0]].forEach(function(s, j){ PROJ = pj(); ESP = es(); SURP = sp({priv:'same', p1:s, p2:s}); LABOR = Object.assign({}, LABOR_DEFAULTS, {acc:null}); var wk = 0, nw = 0, nwk = 0, nnw = 0;
      plain(Object.assign({}, FI, {years:6}), 1, function(ag, y){ if (y === 5) ag.forEach(function(a){ if (!(a._lbE0 > 0)) return; var x = (a.yrWageUSD + 0)/a._lbE0; if (a._spWk){ wk += x; nwk++; } else { nw += x; nnw++; } }); });
      r[j] = {wk:wk/nwk, nw:nw/nnw}; });
    return {pass:r[0].wk > r[1].wk, detail:'year-5 earnings / earnings with no response, ESP workers: ' + r[0].wk.toFixed(4) + ' (profit share) vs ' + r[1].wk.toFixed(4) + ' (none); others: ' + r[0].nw.toFixed(4) + ' vs ' + r[1].nw.toFixed(4) + ' (they differ only through prices and the income effect of cuts)'};
  });
  return out;
}
Object.assign(module.exports, { surpUnitSuite });
/* Plan step 14 (Oct 2, 2026; d140): tests for the private-ESP correction (SURP.priv 'prices'). Harness-only; run by `unit`. Bit-identity of
 * every earlier output with priv 'owners' (the default) was checked by diffing the full output of `testbed 10 release ref,adv,st`. */
function privUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, nr:applyNR6(), rng:RNG};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; SPS = null; ESS = null; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; RNG = sv.rng; } }
  var FI = FULL_INTEGRATION, CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0};
  function sp(o){ return Object.assign({}, SURP_DEFAULTS, {vAt:'lag'}, o || {}); }  /* S93: these tests check the lagged rule's identities (plan step 14); the at-sale tests below say vAt 'sale' */
  function plain(P, seed, each, count, before){ CONVERSION_MODEL = 'framework'; PROJ = Object.assign({}, PROJ_DEFAULTS); ESP = Object.assign({}, ESP_DEFAULTS);
    RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    var base = mulberry32(seed), n = {c:0}; RNG = count ? function(){ n.c++; return base(); } : base;
    for (var y = 0; y < P.years; y++){ if (before) before(ag, y); runYear(ag, y, P, CALM); if (each) each(ag, y); } return count ? n.c : ag; }
  var ENVS = [[FI, 1], [ADVERSE_REFERENCE, 2], [STRESS_TEST, 3]];
  t('no owners: under prices no adult receives owners\' dollars in any year (three environments)', function(){ var bad = 0, yrs = 0;
    ENVS.forEach(function(c){ SURP = sp({priv:'prices'}); plain(c[0], c[1], function(ag, y){ yrs++; ag.forEach(function(a){ if (a._spOwn !== 0) bad++; }); if (SPS.y[y].own !== 0) bad++; }); });
    return {pass:bad === 0 && yrs > 0, detail:yrs + ' run-years; adult-years with owners\' dollars: ' + bad}; });
  t('every dollar accounted: each year the private premium = the workers\' match + the private price pool less the carry it brought in', function(){ var worst = 0, n = 0;
    ENVS.forEach(function(c){ SURP = sp({priv:'prices'}); var cin = 0; plain(c[0], c[1], function(ag, y){ var q = SPS.y[y], priv = q.pool - q.ptf;
      if (y > 0 && priv > 0){ n++; worst = Math.max(worst, Math.abs(q.privW + (q.privPool - cin) - priv)/priv); } cin = q.privPool - q.privUsed; }); });
    return {pass:n > 0 && worst < 1e-9, detail:n + ' years with a private premium; worst relative gap ' + worst.toExponential(2)}; });
  t('workers matched: the match is the PTFs\' profit-share fraction of the private premium (1/3 in phase 1); none under privWk \'none\'', function(){ var worst = 0, n = 0, nz = 0;
    [sp({priv:'prices'}), sp({priv:'prices', privWk:'none'})].forEach(function(q, k){ SURP = q; plain(FI, 1, function(ag, y){ var r = SPS.y[y], f = r.phase === 1 ? q.p1[2] : q.p2[2], priv = r.pool - r.ptf;
      if (y > 0){ n++; var want = k === 0 ? priv*f : 0; worst = Math.max(worst, Math.abs(r.privW - want)/Math.max(1, priv)); if (k === 1 && r.privW !== 0) nz++; } }); });
    return {pass:n > 0 && worst < 1e-12 && nz === 0, detail:n + ' years; worst gap ' + worst.toExponential(2)}; });
  t('who gets the cut: only participants who are not PTF members and spent BU last year; never more than their own essentials; the pool is never overspent', function(){ var bad = 0, got = 0, over = 0;
    ENVS.forEach(function(c){ SURP = sp({priv:'prices'}); var m0 = null; plain(c[0], c[1], function(ag, y){ var q = SPS.y[y], used = 0;  /* memberships at the start of the year, when the cut is shared */
      ag.forEach(function(a, i){ var v = a._spV || 0; used += v; if (v > 0){ got++; if (!(a._spVw > 0) || !m0[i].cco || (m0[i].ptf && c[0].ptf) || v > a._spVE*(1 + 1e-12)) bad++; } });
      if (used > q.privPool*(1 + 1e-12) + 1e-9) over++; }, false, function(ag){ m0 = ag.map(function(a){ return {ptf:!!a.inPTF, cco:!!a.inCCO}; }); }); });
    return {pass:bad === 0 && over === 0 && got > 0, detail:got + ' adult-years with a cut; wrong recipient or above own essentials: ' + bad + '; years overspent: ' + over}; });
  t('the cut is applied: each year the private price cuts taken equal the pool shared out (a non-PTF participant has no PTF cut to collide with)', function(){ var worst = 0, n = 0;
    ENVS.forEach(function(c){ SURP = sp({priv:'prices'}); plain(c[0], c[1], function(ag, y){ var q = SPS.y[y]; if (q.privUsed > 0){ n++; worst = Math.max(worst, Math.abs(q.cutV - q.privUsed)/q.privUsed); } }); });
    return {pass:n > 0 && worst < 1e-9, detail:n + ' years; worst relative gap ' + worst.toExponential(2)}; });
  t('CRN: the correction draws no random numbers (same number of draws as the owners rule; three environments)', function(){ var d = [];
    ENVS.forEach(function(c){ SURP = sp(); var a = plain(c[0], c[1], null, true); SURP = sp({priv:'prices', vAt:'lag'}); var b = plain(c[0], c[1], null, true); if (a !== b) d.push(a + ' vs ' + b); });
    return {pass:d.length === 0, detail:d.length ? d.join('; ') : 'draw counts equal'}; });
  /* S90 (Nov 18, 2026; research-update PLAN.md S90): the private ESP's lower BU price set at the sale (SURP.vAt 'sale'), as Duke's design has it,
   * in place of last year's premium shared this year (the one-year lag that ran a damped two-year cycle in the BU spent). */
  t('S90 at-sale: last year\'s private premium repays last year\'s advance; what is left is exactly the private share of the premium on payroll BU returned this year (d73), shared as before (three environments)', function(){ var worst = 0, n = 0, nr = 0;
    ENVS.forEach(function(c){ SURP = sp({priv:'prices', vAt:'sale'}); var k0 = 0; plain(c[0], c[1], function(ag, y){ var q = SPS.y[y], priv = q.pool - q.ptf, ret = ESS.y[y] ? ESS.y[y].ret || 0 : 0;
      if (y > 0 && priv > 0){ n++; if (ret > 0) nr++; var want = ret*k0*(1 - q.s)/(1 - ESP.lam); worst = Math.max(worst, Math.abs(q.privPool - want)/priv); } k0 = SPS.vK; }); });
    return {pass:n > 0 && nr > 0 && worst < 1e-9, detail:n + ' years (' + nr + ' with payroll BU returned); worst gap over the private premium ' + worst.toExponential(2)}; });
  t('S90 at-sale: one BU at a private ESP buys 1 + vK dollars (Duke: a $9 menu for 3 BU at 3x; here net of tax, payroll and the workers\' match): each year\'s private cuts = vK x the BU spent at private ESPs + the share paid a year late', function(){ var worst = 0, n = 0, k = 0, f = null;
    ENVS.forEach(function(c){ SURP = sp({priv:'prices', vAt:'sale'}); plain(c[0], c[1], function(ag, y){ var q = SPS.y[y], nx = FWS.prev, priv = nx.bizBU - (nx.bizBUptf || 0); k = SPS.vK;
      if (priv > 0){ n++; worst = Math.max(worst, Math.abs(q.cutV - SPS.vK*priv - q.privUsed)/q.cutV); } }); });
    SURP = sp({priv:'prices', vAt:'sale', privWk:'none'}); plain(FI, 1, function(ag, y){ if (y === 0) f = [SPS.vK, bizPremPerBU(FI)]; }, false, function(ag, y){ if (y === 0){ ESP = null; } });
    return {pass:n > 0 && worst < 1e-9 && k > 0 && f && Math.abs(f[0] - f[1]) < 1e-15, detail:n + ' years; worst relative gap ' + worst.toExponential(2) + '; vK ' + k.toFixed(4) + ' (no workers\' match, no payroll: ' + (f ? f[0].toFixed(4) : '?') + ', the year end\'s premium per BU)'}; });
  t('S90 at-sale: the BU spent no longer swing year to year (Reference, seed 1: mean |change| over years 2-12, against the lagged rule)', function(){ var sw = [];
    [sp({priv:'prices', vAt:'lag'}), sp({priv:'prices', vAt:'sale'})].forEach(function(q){ SURP = q; var S = []; plain(FI, 1, function(ag, y){ var t = 0; ag.forEach(function(a){ t += a._spBU || 0; }); S.push(t); });
      var m = 0; for (var y = 2; y <= 12; y++) m += Math.abs(S[y] - S[y - 1])/S[y]/11; sw.push(m); });
    return {pass:sw[1] < 0.5*sw[0], detail:'mean year-to-year change: lagged ' + (100*sw[0]).toFixed(1) + '%, at the sale ' + (100*sw[1]).toFixed(1) + '%'}; });
  t('S90 at-sale: the books balance in the main row (200 adults, 20 years, seed 1; three environments): no accounting identity fails, the premium identity included', function(){ var bad = [], nP = 0;
    try { [FULL_INTEGRATION, ADVERSE_REFERENCE, STRESS_TEST].forEach(function(E){ var P = Object.assign({}, E, {years:20, nAgents:200});
      [false, true].forEach(function(sale){ var c = r2FreezePair(P, 'c22')[1]; c.sp = Object.assign({}, c.sp, {vAt:sale ? 'sale' : 'lag'});
        ACCT = acctNew(); tbStudy([c], 1, P, r2MainStudy()); var f = Object.keys(ACCT.nFail); nP += sale ? (ACCT.n.premium || 0) : 0; if (f.length) bad.push((sale ? 'sale ' : 'lag ') + f.join(',')); ACCT = null; }); }); }
    finally { ACCT = null; }
    return {pass:bad.length === 0 && nP > 0, detail:'premium checks under the sale rule ' + nP + '; failing: ' + (bad.join('; ') || 'none')}; });
  t('S90 CRN: the at-sale price draws no random numbers (three environments)', function(){ var d = [];
    ENVS.forEach(function(c){ SURP = sp({priv:'prices', vAt:'lag'}); var a = plain(c[0], c[1], null, true); SURP = sp({priv:'prices', vAt:'sale'}); var b = plain(c[0], c[1], null, true); if (a !== b) d.push(a + ' vs ' + b); });
    return {pass:d.length === 0, detail:d.length ? d.join('; ') : 'draw counts equal'}; });
  return out;
}
Object.assign(module.exports, { privUnitSuite });
/* Plan step 15 (Oct 2, 2026; d137-d139): tests for creative output at market value (PROD.match 'market') and capacity within a year
 * (PROD.speed 'oneyear'). Harness-only; run by `unit`. With the session-30 options (face, reinvest) testbed output is identical (diffed). */
function v5ProdUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, nr:applyNR6(), rng:RNG};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; SPS = null; PDS = null; ESS = null; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; RNG = sv.rng; } }
  var FI = FULL_INTEGRATION, CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0};
  function cfg(pd, sp){ SURP = Object.assign({}, SURP_DEFAULTS, sp || {}); PROD = Object.assign({}, PROD_DEFAULTS, pd || {}); }
  function plain(P, seed, each, count, before){ CONVERSION_MODEL = 'framework'; PROJ = Object.assign({}, PROJ_DEFAULTS); ESP = Object.assign({}, ESP_DEFAULTS);
    RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    var base = mulberry32(seed), n = {c:0}; RNG = count ? function(){ n.c++; return base(); } : base;
    for (var y = 0; y < P.years; y++){ if (before) before(ag, y); runYear(ag, y, P, CALM); if (each) each(ag, y); } return count ? n.c : ag; }
  var ENVS = [[FI, 1], [ADVERSE_REFERENCE, 2], [STRESS_TEST, 3]];
  t('market: every adult\'s matched project output equals their whole project payout (and never exceeds it under face)', function(){ var bad = 0, n = 0, over = 0;
    ENVS.forEach(function(c){ cfg({match:'market'}); plain(c[0], c[1], function(ag){ ag.forEach(function(a){ if (a._pdNy > 0){ n++; if (Math.abs(a._pdMy - a._pdNy) > 1e-9*a._pdNy) bad++; } }); });
      cfg({match:'face'}); plain(c[0], c[1], function(ag){ ag.forEach(function(a){ if (a._pdNy > 0 && a._pdMy > a._pdNy*(1 + 1e-12)) over++; }); }); });
    return {pass:n > 0 && bad === 0 && over === 0, detail:n + ' adult-years with project pay; mismatched: ' + bad + '; face above payout: ' + over}; });
  t('oneyear: capacity is never below what reinvestment pays for; the borrowed part is (capacity - owned) x K; last year\'s unmet demand is served', function(){ var bad = 0, n = 0, bor = 0;
    ENVS.forEach(function(c){ cfg({speed:'oneyear'}); var blk = 0; plain(c[0], c[1], function(ag, y){ var q = PDS.y[y]; n++;
      if (q.cap < q.own - 1e-12 || Math.abs(q.bor - Math.max(0, q.cap - q.own)*SURP.K) > 1e-6) bad++; if (q.bor > 0) bor++;
      if (y > 0 && q.cap < Math.min(1, (q.mem*c[0].nAgents + blk)/c[0].nAgents) - 1e-12) bad++; blk = PDS.blk; }, false, function(){ }); });
    return {pass:n > 0 && bad === 0 && bor > 0, detail:n + ' years; years with borrowed capacity: ' + bor + '; violations: ' + bad}; });
  t('the capital charge: each year paid + carried shortfall = due; due = borrowed x (depreciation + real interest) x adults x price index + last year\'s shortfall', function(){ var worst = 0, n = 0;
    ENVS.forEach(function(c){ cfg({speed:'oneyear'}); var debt = 0; plain(c[0], c[1], function(ag, y){ var q = SPS.y[y], b = PDS.y[y].bor; if (q.chDue > 0){ n++;
      var idx = q.chDue/(b*(PROD_CAP_DEP + PROD_CAP_INT)*c[0].nAgents + debt || 1);
      worst = Math.max(worst, Math.abs(q.ch + PDS.debt*idx - q.chDue)/q.chDue); } debt = PDS.debt; }); });
    return {pass:n > 0 && worst < 1e-9, detail:n + ' years with a charge; worst relative gap ' + worst.toExponential(2) + '; rate ' + ((PROD_CAP_DEP + PROD_CAP_INT)*100).toFixed(3) + '%'}; });
  t('ESP octave cap (d139): the BU an adult spends at ESPs never exceed the essentials they would buy with BU before any price cut', function(){ var bad = 0, n = 0;
    ENVS.forEach(function(c){ cfg({speed:'oneyear', match:'market'}, {priv:'prices'}); plain(c[0], c[1], function(ag){ ag.forEach(function(a){ if (a._spBU > 0){ n++; if (a._spBU > 12*a._fwBUm*(1 + 1e-12)) bad++; } }); }); });
    return {pass:n > 0 && bad === 0, detail:n + ' adult-years spending BU; above their essentials: ' + bad}; });
  t('CRN: market and oneyear draw no random numbers (same number of draws as face and reinvest; three environments)', function(){ var d = [];
    ENVS.forEach(function(c){ cfg(); var a = plain(c[0], c[1], null, true); cfg({speed:'oneyear', match:'market'}); var b = plain(c[0], c[1], null, true); if (a !== b) d.push(a + ' vs ' + b); });
    return {pass:d.length === 0, detail:d.length ? d.join('; ') : 'draw counts equal'}; });
  return out;
}
Object.assign(module.exports, { v5ProdUnitSuite });
/* Plan step 16 (Oct 2, 2026): tests for the spending layer (MULT). Harness-only; run by `unit`. With MULT null testbed output is identical (diffed). */
function multUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, ml:MULT, nr:applyNR6(), rng:RNG};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; MULT = sv.ml; MLS = null; SPS = null; PDS = null; ESS = null; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; RNG = sv.rng; PATHWAY_OFF.octaveWage = false; } }
  /* one testbed run of the release row with the spending layer at multiplier m (null = off), Source financing; returns per-year MLS and the result */
  function run(E, seed, m, base, count){ var P = nextRoundPreset(E), S = s3BaseS(P, seed), R = tbPresets(E), o = {fin:'source', a:0, grp:{part:E.partRate, pth:E.pthUptake}, noDamp:true};
    CONVERSION_MODEL = 'framework'; PROJ = Object.assign({}, PROJ_DEFAULTS); ESP = Object.assign({}, ESP_DEFAULTS); SURP = Object.assign({}, SURP_DEFAULTS, {priv:'prices'});
    PROD = Object.assign({}, PROD_DEFAULTS, {match:'market', speed:'oneyear'}); PATHWAY_OFF.octaveWage = true; MULT = m === null ? null : Object.assign({}, MULT_DEFAULTS, {m:m}); MLS = null;
    var res = tbRun(base ? R.baseline() : R.cco(), seed, o, S).res; return {res:res, y:MLS ? MLS.y.slice() : null}; }
  t('never outside a recession, never above the recession\'s wage loss, and = min(loss, labour share x m x push) inside one (Adverse, Stress)', function(){ var bad = 0, rec = 0, n = 0;
    [[ADVERSE_REFERENCE, 1], [ADVERSE_REFERENCE, 2], [STRESS_TEST, 3]].forEach(function(c){ var R = run(c[0], c[1], 1.5), path = buildRecessionPath(c[0].years, c[1]);
      R.y.forEach(function(q, y){ n++; var act = path[y].active && path[y].incomeMultiplier < 1;
        if (!act && (q.fill !== 0 || q.rest !== 0)) bad++;
        if (act && q.push > 0){ rec++; if (q.rest > q.loss*(1 + 1e-12) || Math.abs(q.rest - Math.min(q.loss, MULT_LS*1.5*q.push)) > 1e-6*Math.max(1, q.loss) || q.fill < 0 || q.fill > 1 + 1e-12) bad++; } }); });
    return {pass:n > 0 && rec > 0 && bad === 0, detail:n + ' years; recession years with a push: ' + rec + '; violations: ' + bad}; });
  t('no programme, no push: the no-programme run gets no fill', function(){ var R = run(ADVERSE_REFERENCE, 1, 1.5, true), f = 0; (R.y || []).forEach(function(q){ if (q.fill !== 0) f++; });
    return {pass:f === 0, detail:'years with a fill: ' + f}; });
  t('a higher multiplier never fills less, and a fill never lowers anyone\'s income (Adverse seed 1)', function(){ var lo = run(ADVERSE_REFERENCE, 1, 0.8), hi = run(ADVERSE_REFERENCE, 1, 2.2), bad = 0;
    lo.y.forEach(function(q, y){ var h = hi.y[y]; if (h.push > 0 && q.push > 0 && Math.abs(h.push - q.push) < 1e-9*q.push && h.fill < q.fill - 1e-12) bad++; if (q.fill < 0) bad++; });
    return {pass:bad === 0, detail:'violations: ' + bad}; });
  t('off: MULT null creates no spending-layer state', function(){ var R = run(ADVERSE_REFERENCE, 1, null); return {pass:R.y === null, detail:R.y === null ? 'no state' : 'state created'}; });
  return out;
}
Object.assign(module.exports, { multUnitSuite });
/* Plan step 17 (Oct 2, 2026): tests for the wider public costs avoided (reporting only). Harness-only; run by `unit`. */
function avoidWideUnitSuite(){
  var out = [];
  function t(name, fn){ try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); } }
  t('nothing in, nothing out: no gap closed and nobody lifted gives zero at every end; a worsening (negative change) also gives zero', function(){ var a = avoidWide(0, 0), b = avoidWide(-500, -0.02);
    return {pass:a.low === 0 && a.main === 0 && a.high === 0 && b.main === 0 && b.high === 0, detail:'zero and negative inputs'}; });
  t('low <= main <= high, and main = prisons + health', function(){ var bad = 0; [[1000, 0.01], [8000, 0.2], [0, 0.3], [20000, 0]].forEach(function(c){ var w = avoidWide(c[0], c[1]);
      if (!(w.low <= w.main && w.main <= w.high) || Math.abs(w.main - w.jail - w.health) > 1e-9) bad++; }); return {pass:bad === 0, detail:'violations: ' + bad}; });
  t('the sourced constants: prisons $' + AVOID_WIDE.jMain.toFixed(3) + ' and $' + AVOID_WIDE.jHigh.toFixed(3) + ' per gap dollar; hospital $' + AVOID_WIDE.hosp.toFixed(2) + ', psychiatric $' + AVOID_WIDE.psych.toFixed(2) + ', emergency (high only) $' + AVOID_WIDE.erHigh.toFixed(2) + ' per person-year lifted', function(){
    var ok = Math.abs(AVOID_WIDE.jHigh - 41000/37700) < 1e-12 && Math.abs(AVOID_WIDE.jMain - (0.0070/0.047)*(30200/37700)) < 1e-12 && AVOID_WIDE.hosp > 50 && AVOID_WIDE.hosp < 150;
    return {pass:ok, detail:'checked against the cited figures'}; });
  return out;
}
/* v5.2.2 (audit A3): the constants the pages and the release file quote, by their CFG names (`node harness.js constants`). */
function pageConstants(){ return {_about:'Written by node harness.js constants (v5.2.2, audit A3); read by dev/tools/release_data.py. Each value is CFG.<name> in harness.js and index.html.',
  POVERTY_LINE:CFG.POVERTY_LINE, POVERTY_THRESHOLD_ONE:CFG.POVERTY_THRESHOLD_ONE, BLEI_PRECARIOUS_MAX:CFG.BLEI_PRECARIOUS_MAX}; }
Object.assign(module.exports, { pageConstants });
Object.assign(module.exports, { fedTax, progLam, avoidWideUnitSuite, REL_V5, REL_V53, REL_V54, relMainCfgs, releaseRowsV53, releaseBasesV53, releaseRowsV54, releaseBasesV54, rel54Keys, avoidWide, AVOID_WIDE, MULT_DEFAULTS, gateUnitSuite, quantileOf, reportUnitSuite, runManifest, pageEngineBlock, sha256Of, releaseRows, releaseBases, matrixUnitSuite, docCounts, v52UnitSuite, REL_V52_STUDY, setRepHook:function(f){ REP_HOOK = f; }, latentAdjust, normCdf, normInv, autoRiskCdf, autoRiskInv, scfWealthQ, TB_REP_SPELL, setLatent:function(x){ LATENT = x; }, tbRepYear, giniOfArrNeg, TB_REP_KEYS, TB_REP_SNAP });

/* The eleven readings of the release panel (v5.0's main row, H1 and the nine others), as plain row options for n1Row. Top-level so the release section of `testbed` and
 * domtest's page-versus-harness parity check build the same rows (v5.1, audit V5-04). SC is the spending share (SPEND_SOURCED). Pure data: no engine state is read. */
/* v5.2 round: releaseRows(SC) gives every reading of the release panel; releaseRows(SC, true) only v5.1's eleven (the --v51 bit-identity check). A row with bk is compared
 * with its own no-programme row from releaseBases (a mechanism that is not design-specific applies to the no-programme run too, so its reading needs that run as its pair). */
function releaseBases(SC){
  return [
    {l:'[reference] no programme, savings that keep up with prices (interest = inflation + 0.97% a year)', v:{sc:SC, sv:{}}, j:'sv'},
    {l:'[reference] no programme, savings that keep only their value (interest = inflation)', v:{sc:SC, sv:{r:0}}, j:'sv0'},
    {l:'[reference] no programme, adults who age, retire at 67 with the average Social Security benefit, die and are replaced', v:{sc:SC, ag:{}}, j:'ag'},
    {l:'[reference] no programme, ageing with a benefit linked to the adult\'s own wage', v:{sc:SC, ag:{ss:'pia'}}, j:'agpia'},
    {l:'[reference] no programme, starting savings drawn from the SCF and linked to wages', v:{sc:SC, lt:{w:1}}, j:'ltw'},
    {l:'[reference] no programme, automation risk linked to wages', v:{sc:SC, lt:{r:1}}, j:'ltr'},
    {l:'[reference] no programme, the SCF\'s wider spread of wages', v:{sc:SC, lt:{s:1}}, j:'lts'},
    {l:'[reference] no programme, wages centred on the US survey\'s median', v:{sc:SC, lt:{m:1}}, j:'ltm'},
    {l:'[reference] no programme, all four US-data readings', v:{sc:SC, lt:{w:1, r:1, s:1, m:1}}, j:'lta'}];
}
function releaseRows(SC, only51){
  var ALL = Object.assign({fin:'source', a:0, jn:{}, cs:{}, sc:SC}, REL_V5), W = function(x){ return Object.assign({}, ALL, x); };
  var V52 = only51 ? [] : [  /* v5.2 step 3 (ledger s82; Duke's answer d147) */
    {l:'  savings that keep up with prices (interest = inflation + 0.97% a year, in both runs)', v:W({sv:{}}), k:'s', vs:'main', j:'sav', bk:'sv'},
    {l:'  savings that only keep their value (interest = inflation, in both runs)', v:W({sv:{r:0}}), k:'s', vs:'main', j:'sav0', bk:'sv0'},
    {l:'  the BU indexed to prices every year (the Hub indexes it only in a year prices rise faster than 5%)', v:W({ci:true}), k:'s', vs:'main', j:'idx'},
    {l:'  H1 with the BU indexed every year', v:W({a:1, ci:true}), k:'s', vs:'main', j:'h1idx'},
    {l:'  H1 with both (savings that keep up with prices, the BU indexed every year)', v:W({a:1, sv:{}, ci:true}), k:'s', vs:'main', j:'h1both', bk:'sv'},
    /* v5.2 step 4 (ledger s83; decision A, d152) */
    {l:'  adults who age, retire at 67 with Social Security and are replaced; retirees keep the BU for life and may convert through creative work', v:W({ag:{}}), k:'s', vs:'main', j:'age', bk:'ag'},
    {l:'  ageing, retirees keep the BU but convert nothing after 67', v:W({ag:{ret:'noconv'}}), k:'s', vs:'main', j:'agenc', bk:'ag'},
    {l:'  ageing, retirees leave the programme and live on Social Security alone', v:W({ag:{ret:'none'}}), k:'s', vs:'main', j:'agenone', bk:'ag'},
    {l:'  ageing, with a Social Security benefit linked to the adult\'s own wage', v:W({ag:{ss:'pia'}}), k:'s', vs:'main', j:'agepia', bk:'agpia'},
    /* v5.2 step 5 (ledger s84): the readings that close known gaps between the no-programme run and US data */
    {l:'  starting savings drawn from the US wealth survey (SCF 2022) and linked to wages', v:W({lt:{w:1}}), k:'s', vs:'main', j:'fixw', bk:'ltw'},
    {l:'  automation risk linked to wages (lower-paid jobs at higher risk, as in the occupation data)', v:W({lt:{r:1}}), k:'s', vs:'main', j:'fixr', bk:'ltr'},
    {l:'  wages spread as widely as in the US wealth survey', v:W({lt:{s:1}}), k:'s', vs:'main', j:'fixs', bk:'lts'},
    {l:'  wages centred on the US survey\'s median ($54,698 instead of $39,945)', v:W({lt:{m:1}}), k:'s', vs:'main', j:'fixm', bk:'ltm'},
    {l:'  all four US-data readings together', v:W({lt:{w:1, r:1, s:1, m:1}}), k:'s', vs:'main', j:'fixall', bk:'lta'},
    /* v5.2 step 6 (ledger s85; decision B): the middle backing reading, anchored by the Kenya study (a band of three), and the spending layer in normal years */
    {l:'  middle backing reading: new output backs the Source\'s payout up to 12% of earned income a year (the Kenya study\'s two-year rollout)', v:W({aK:CFG.KENYA_ABSORB_ROLLOUT}), k:'s', vs:'main', j:'mid'},
    {l:'  middle band, low end: up to 8% a year (all of the US\'s underused labour, BLS U-6, 2025)', v:W({aK:CFG.US_UNDERUSE}), k:'s', vs:'main', j:'midlo'},
    {l:'  middle band, high end: up to 16% a year (the Kenya study\'s peak year)', v:W({aK:CFG.KENYA_ABSORB_PEAK}), k:'s', vs:'main', j:'midhi'},
    {l:'  the spending layer in normal years too: idle labour (U-6 above its lowest level, 1.1% of wages) filled at the normal-times multiplier 0.6', v:W({ml:{nt:{m:CFG.MULT_NORMAL, s:CFG.US_UNDERUSE - CFG.US_UNDERUSE_LOW}}}), k:'s', vs:'main', j:'slack'},
    {l:'  the spending layer in normal years with all of U-6 idle (8% of wages; an upper bound)', v:W({ml:{nt:{m:CFG.MULT_NORMAL, s:CFG.US_UNDERUSE}}}), k:'s', vs:'main', j:'slacku6'},
    /* v5.2 step 7 (ledger s86; decision C): robustness readings */
    {l:'  landlords raise the rent of tenants paying with BU by $0.50 per BU dollar spent on rent, outside PTH (housing-voucher evidence: Collinson and Ganong 2018)', v:W({hc:{c:CFG.HOUSING_CAPTURE}}), k:'s', vs:'main', j:'hcap'},
    {l:'  rents outside PTH rise $1.41 per BU dollar spent on rent, for every renter outside PTH (Susin 2002: other renters paid more than the subsidy)', v:W({hc:{c:CFG.HOUSING_CAPTURE_HIGH, all:true}}), k:'s', vs:'main', j:'hcaphi'},
    {l:'  5% of high conversion rates unearned (review errors and collusion), audits catch half', v:W({rv:{u:0.05}}), k:'s', vs:'main', j:'rev5'},
    {l:'  10% of high conversion rates unearned, audits catch half', v:W({rv:{u:0.10}}), k:'s', vs:'main', j:'rev10'},
    {l:'  20% of high conversion rates unearned, audits catch half', v:W({rv:{u:0.20}}), k:'s', vs:'main', j:'rev20'},
    {l:'  20% of high conversion rates unearned, no audits', v:W({rv:{u:0.20, q:0}}), k:'s', vs:'main', j:'rev20n'},
    {l:'  the launch gift paid for over the run (the Source spreads the new money for the gift over the run)', v:W({gift:'run'}), k:'s', vs:'main', j:'giftrun'},
    {l:'  paid for by a progressive income tax instead of the Source (the 2025 federal brackets, scaled up; not specified by the Hub)', v:W({fin:'tax', o:{taxBase:'prog'}}), k:'s', vs:'main', j:'progtax'},
    {l:'  paid for by a land-value tax instead of the Source (falling on adults in proportion to their savings; not specified by the Hub)', v:W({fin:'tax', o:{taxBase:'land'}}), k:'s', vs:'main', j:'landtax'}];
  return [
    {l:'TODAY (v4.22, Hub spec): the s34 main row (wage contribution)', v:{sc:SC, gc:true}, k:'today', j:'v422'},
    {l:'RELEASE (v5.0): Compassionism with every mechanism, paid for by the Source', v:ALL, k:'main', vs:'today', j:'release'},
    {l:'  H1: every dollar the Source pays backed by new output', v:W({a:1}), k:'s', vs:'main', j:'h1'},
    {l:'  essentials bought with BU counted as backed by output', v:W({o:{faceM:true}}), k:'s', vs:'main', j:'face'},
    {l:'  paid for by a flat contribution on wages instead of the Source', v:W({fin:'tax'}), k:'s', vs:'main', j:'tax'},
    {l:'  creative projects counted at the cost of their hours, not at market value (the cautious reading)', v:W({pd:{match:'face', speed:'oneyear'}}), k:'s', vs:'main', j:'cost'},
    {l:'  community-business capacity growing only as reinvestment pays for it (the 5-year rule)', v:W({pd:{match:'market', speed:'reinvest'}}), k:'s', vs:'main', j:'cap5'},
    {l:'  session 30\'s build: private business owners keep the premium, no spending layer, creative work at cost', v:{sp:{}, pd:{}, fin:'source', a:0, jn:{}, cs:{}, sc:SC, gc:true}, k:'s', vs:'main', j:'s30'},
    {l:'  taking part costs nothing (every adult joins)', v:W({jn:{cost:'none'}}), k:'s', vs:'main', j:'all'},
    {l:'  price cuts free (PTF and PTH cuts counted as capacity, not a transfer)', v:W({o:{eP:1}}), k:'s', vs:'main', j:'free'},
    {l:'  the two former stand-ins on (octave wage raise and inflation damping; theoretical, off by default)', v:W({raise:true, damp:true}), k:'s', vs:'main', j:'standins'}].concat(V52);
}
/* v5.3 B10 (Oct 7, 2026; dev/DECISIONS.md Session 39, "B10"): the v5.3 release panel. The main row and its no-programme run are made of the parts recorded before
 * the restudy: the two accounting corrections (ACCT_V53), households (pooled, the child allowance at a quarter, partners' income swings at Shore's correlations,
 * household wealth from the SCF), the Hub's list of what BU can buy, and income-graded spending; the measured EDC and FBS50 are reported (they change no
 * result). The readings are the v5.2 panel's (applied on top of the new main row) and v5.3's, each with its own no-programme pair where it changes the
 * population; the attribution rows (k 'a', plan item B9) remove one part of the design at a time. `node harness.js testbed 500 release ENV --v53 --json=...` */
var HH_V53 = REL_V53.hh;  /* the engine's v5.3 main-row households (index.html, REL_V53) */
function releaseBasesV53(SC){
  var B = function(x){ return Object.assign({sc:SC, hh:HH_V53, sg:true, g:ACCT_V53, em:true, fb:true}, x); };
  return [
    {l:'[reference] no programme, savings that keep up with prices', v:B({sv:{}}), j:'sv'},
    {l:'[reference] no programme, savings that keep only their value', v:B({sv:{r:0}}), j:'sv0'},
    {l:'[reference] no programme, households with ageing (children\'s lives; estates to heirs)', v:B({ag:{}}), j:'ag'},
    {l:'[reference] no programme, households with ageing, a benefit linked to the adult\'s own wage', v:B({ag:{ss:'pia'}}), j:'agpia'},
    {l:'[reference] no programme, households with ageing, every estate leaving the model', v:B({ag:{}, hh:Object.assign({}, HH_V53, {estate:'leave'})}), j:'agleave'},
    {l:'[reference] no programme, households with ageing and earnings by age', v:B({ag:{earn:'cps'}}), j:'agcps'},
    {l:'[reference] no programme, automation risk linked to wages', v:B({lt:{r:1}}), j:'ltr'},
    {l:'[reference] no programme, the SCF\'s wider spread of wages', v:B({lt:{s:1}}), j:'lts'},
    {l:'[reference] no programme, wages centred on the US survey\'s median', v:B({lt:{m:1}}), j:'ltm'},
    {l:'[reference] no programme, the three wage and risk readings', v:B({lt:{r:1, s:1, m:1}}), j:'lta'},
    {l:'[reference] no programme, v5.2\'s population: adults living alone, their own starting savings, everyone paying the full basket', v:{sc:SC, g:ACCT_V53, em:true, fb:true}, j:'b52'},
    {l:'[reference] no programme, adults living alone (with income-graded spending)', v:B({hh:null}), j:'badults'},
    {l:'[reference] no programme, each adult keeping their own money', v:B({hh:Object.assign({}, HH_V53, {pool:'individual'})}), j:'bindiv'},
    {l:'[reference] no programme, households\' starting savings from the model\'s own draw', v:B({hh:Object.assign({}, HH_V53, {wealth:'model'})}), j:'bwmodel'},
    {l:'[reference] no programme, everyone paying their full cost', v:B({sg:null}), j:'bnosg'},
    {l:'[reference] no programme, partners\' income swings moving together strongly (0.5)', v:B({hh:Object.assign({}, HH_V53, {shock:0.5})}), j:'bshock50'}];
}
/* The v5.3 panel's extra figures for one row (or a no-programme row, b null): the household reading's measures (every person with their household's status;
 * children alone; by type), the measured EDC and its proxy, FBS50, and, against the row's pair, the paired change with a 95% interval for the measures
 * the page shows. Absent keys (a row without households) are left out. */
function rel53Keys(r, b){
  var o = {}, K = ['hhCostPY', 'hhCostKidPY', 'hhFplPY', 'hhFplKidPY', 'hhWlthPY', 'hhWlthKidPY', 'hhBleiPY', 'hhBleiKidPY', 'hhCost7', 'hhCostKid7', 'hhCostEnd', 'hhCostKidEnd', 'hhWlthEnd', 'hhWlthKidEnd', 'hhGiniEq', 'hhMedEq', 'hhPer', 'hhKid',
    'hhCost_sg', 'hhCost_sp', 'hhCost_cn', 'hhCost_ck', 'hhWlth_sg', 'hhWlth_sp', 'hhWlth_cn', 'hhWlth_ck', 'hhShare_sg', 'hhShare_sp', 'hhShare_cn', 'hhShare_ck', 'hhCostA25', 'hhCostA35', 'hhCostA50', 'hhCostA67', 'hhSpEx1', 'hhSpN',
    'edcM', 'edcMagg', 'edcProxy', 'fbsAbove', 'fbsAboveKids', 'hhBirthR', 'hhKid0', 'hhEntK', 'hhEstP', 'hhEstO'], D = ['hhCostPY', 'hhCostKidPY', 'hhWlthEnd', 'hhWlthKidEnd', 'hhBleiPY', 'hhBleiKidPY', 'hhFplKidPY', 'hhCostKid7', 'edcM'];
  K.forEach(function(k){ if (typeof r[k] === 'number') o[k] = +r[k].toFixed(k === 'hhGiniEq' ? 4 : k === 'hhMedEq' ? 0 : 2); });
  if (b) { o.d53 = {}; D.forEach(function(k){ if (r._s && r._s[k] && b._s && b._s[k]){ var x = tbDiff(r, b, k); o.d53[k] = [+x.m.toFixed(2), +x.lo.toFixed(2), +x.hi.toFixed(2)]; } }); }
  return o; }
/* v5.3 B10 (plan item A5, deferred from v5.2.2): the paired effect run by run. For the main row and each headline measure (lower is better for all), the
 * per-seed difference D = programme - no programme on the same seed: the share of runs in which the programme does better (D < 0) and worse (D > 0), and the
 * 10th, 50th and 90th percentiles of D. The mean of D and its 95% interval are the panel's d-keys (tbDiff, computed on the same paired differences). */
var PAIRED_KEYS = ['bOAPy', 'bNAPy', 'fgt0PY', 'pov', 'hhCostKidPY', 'hhWlthKidEnd'];
function pairedShares(r, b){
  var o = {}; PAIRED_KEYS.forEach(function(k){ if (!(r._s && r._s[k] && b._s && b._s[k])) return; var D = r._s[k].map(function(x, i){ return x - b._s[k][i]; }), n = D.length, eps = 1e-9;
    o[k] = {n:n, better:+(D.filter(function(d){ return d < -eps; }).length/n*100).toFixed(1), worse:+(D.filter(function(d){ return d > eps; }).length/n*100).toFixed(1),
      p10:+quantileOf(D, 0.1).toFixed(2), p50:+quantileOf(D, 0.5).toFixed(2), p90:+quantileOf(D, 0.9).toFixed(2)}; });
  return o; }
function releaseRowsV53(SC){
  var ALL = Object.assign({fin:'source', a:0, jn:{}, cs:{}, sc:SC}, REL_V5, REL_V53, {em:true, fb:true}), W = function(x){ return Object.assign({}, ALL, x); }, H = function(x){ return Object.assign({}, HH_V53, x); };
  return [
    {l:'TODAY (v4.22, Hub spec): the s34 main row (wage contribution)', v:{sc:SC, gc:true, hh:HH_V53, sg:true, g:ACCT_V53}, k:'today', j:'v422'},
    {l:'RELEASE (v5.3): Compassionism with every mechanism, paid for by the Source; households and children', v:ALL, k:'main', vs:'today', j:'release'},
    /* the v5.0-v5.2 readings, on the v5.3 main row */
    {l:'  H1: every dollar the Source pays backed by new output', v:W({a:1}), k:'s', vs:'main', j:'h1'},
    {l:'  essentials bought with BU counted as backed by output', v:W({o:{faceM:true}}), k:'s', vs:'main', j:'face'},
    {l:'  paid for by a flat contribution on wages instead of the Source', v:W({fin:'tax'}), k:'s', vs:'main', j:'tax'},
    {l:'  creative projects counted at the cost of their hours, not at market value (the cautious reading)', v:W({pd:{match:'face', speed:'oneyear'}}), k:'s', vs:'main', j:'cost'},
    {l:'  community-business capacity growing only as reinvestment pays for it (the 5-year rule)', v:W({pd:{match:'market', speed:'reinvest'}}), k:'s', vs:'main', j:'cap5'},
    {l:'  taking part costs nothing (every adult joins)', v:W({jn:{cost:'none'}}), k:'s', vs:'main', j:'all'},
    {l:'  price cuts free (PTF and PTH cuts counted as capacity, not a transfer)', v:W({o:{eP:1}}), k:'s', vs:'main', j:'free'},
    {l:'  the two former stand-ins on (octave wage raise and inflation damping; theoretical, off by default)', v:W({raise:true, damp:true}), k:'s', vs:'main', j:'standins'},
    {l:'  savings that keep up with prices (interest = inflation + 0.97% a year, in both runs)', v:W({sv:{}}), k:'s', vs:'main', j:'sav', bk:'sv'},
    {l:'  savings that only keep their value (interest = inflation, in both runs)', v:W({sv:{r:0}}), k:'s', vs:'main', j:'sav0', bk:'sv0'},
    {l:'  the BU indexed to prices every year (the Hub indexes it only in a year prices rise faster than 5%)', v:W({ci:true}), k:'s', vs:'main', j:'idx'},
    {l:'  H1 with the BU indexed every year', v:W({a:1, ci:true}), k:'s', vs:'main', j:'h1idx'},
    {l:'  middle backing reading: new output backs the Source\'s payout up to 12% of earned income a year (the Kenya study\'s two-year rollout)', v:W({aK:CFG.KENYA_ABSORB_ROLLOUT}), k:'s', vs:'main', j:'mid'},
    {l:'  middle band, low end: up to 8% a year (all of the US\'s underused labour, BLS U-6, 2025)', v:W({aK:CFG.US_UNDERUSE}), k:'s', vs:'main', j:'midlo'},
    {l:'  middle band, high end: up to 16% a year (the Kenya study\'s peak year)', v:W({aK:CFG.KENYA_ABSORB_PEAK}), k:'s', vs:'main', j:'midhi'},
    {l:'  the spending layer in normal years too: idle labour (U-6 above its lowest level, 1.1% of wages) filled at the normal-times multiplier 0.6', v:W({ml:{nt:{m:CFG.MULT_NORMAL, s:CFG.US_UNDERUSE - CFG.US_UNDERUSE_LOW}}}), k:'s', vs:'main', j:'slack'},
    {l:'  landlords raise the rent of tenants paying with BU by $0.50 per BU dollar spent on rent, outside PTH (housing-voucher evidence: Collinson and Ganong 2018)', v:W({hc:{c:CFG.HOUSING_CAPTURE}}), k:'s', vs:'main', j:'hcap'},
    {l:'  rents outside PTH rise $1.41 per BU dollar spent on rent, for every renter outside PTH (Susin 2002: other renters paid more than the subsidy)', v:W({hc:{c:CFG.HOUSING_CAPTURE_HIGH, all:true}}), k:'s', vs:'main', j:'hcaphi'},
    {l:'  10% of high conversion rates unearned, audits catch half', v:W({rv:{u:0.10}}), k:'s', vs:'main', j:'rev10'},
    {l:'  20% of high conversion rates unearned, no audits', v:W({rv:{u:0.20, q:0}}), k:'s', vs:'main', j:'rev20n'},
    {l:'  the launch gift paid for over the run (the Source spreads the new money for the gift over the run)', v:W({gift:'run'}), k:'s', vs:'main', j:'giftrun'},
    {l:'  paid for by a progressive income tax instead of the Source (the 2025 federal brackets, scaled up; not specified by the Hub)', v:W({fin:'tax', o:{taxBase:'prog'}}), k:'s', vs:'main', j:'progtax'},
    {l:'  paid for by a land-value tax instead of the Source (falling on adults in proportion to their savings; not specified by the Hub)', v:W({fin:'tax', o:{taxBase:'land'}}), k:'s', vs:'main', j:'landtax'},
    {l:'  households with ageing: children grow up, are born and leave home; estates pass to partners and children (a population that drifts: couples are fixed)', v:W({ag:{}}), k:'s', vs:'main', j:'age', bk:'ag'},
    {l:'  ageing, retirees leave the programme and live on Social Security alone', v:W({ag:{ret:'none'}}), k:'s', vs:'main', j:'agenone', bk:'ag'},
    {l:'  ageing, with a Social Security benefit linked to the adult\'s own wage', v:W({ag:{ss:'pia'}}), k:'s', vs:'main', j:'agepia', bk:'agpia'},
    {l:'  ageing, every estate leaving the model (no heirs)', v:W({ag:{}, hh:H({estate:'leave'})}), k:'s', vs:'main', j:'ageleave', bk:'agleave'},
    {l:'  ageing, with wages following US earnings by age (BLS CPS)', v:W({ag:{earn:'cps'}}), k:'s', vs:'main', j:'agecps', bk:'agcps'},
    {l:'  automation risk linked to wages (lower-paid jobs at higher risk, as in the occupation data)', v:W({lt:{r:1}}), k:'s', vs:'main', j:'fixr', bk:'ltr'},
    {l:'  wages spread as widely as in the US wealth survey', v:W({lt:{s:1}}), k:'s', vs:'main', j:'fixs', bk:'lts'},
    {l:'  wages centred on the US survey\'s median ($54,698 instead of $39,945)', v:W({lt:{m:1}}), k:'s', vs:'main', j:'fixm', bk:'ltm'},
    {l:'  the three wage and risk readings together', v:W({lt:{r:1, s:1, m:1}}), k:'s', vs:'main', j:'fixall', bk:'lta'},
    /* v5.3's own readings */
    {l:'  v5.2\'s main row: adults living alone, BU buying food, housing and medical care, their own starting savings, everyone paying the full basket', v:Object.assign({fin:'source', a:0, jn:{}, cs:{}, sc:SC}, REL_V5, {g:ACCT_V53, em:true, fb:true}), k:'s', vs:'main', j:'v52', bk:'b52'},
    {l:'  adults living alone (no households), otherwise the main row', v:W({hh:null}), k:'s', vs:'main', j:'adults', bk:'badults'},
    {l:'  BU buying only food, housing and medical care (v5.2\'s list)', v:W({bs:'core'}), k:'s', vs:'main', j:'core'},
    {l:'  each adult keeping their own money (no pooling)', v:W({hh:H({pool:'individual'})}), k:'s', vs:'main', j:'indiv', bk:'bindiv'},
    {l:'  no child allowance', v:W({hh:H({childBU:0})}), k:'s', vs:'main', j:'cb0'},
    {l:'  a child allowance of half the adult BU', v:W({hh:H({childBU:0.5})}), k:'s', vs:'main', j:'cb50'},
    {l:'  households\' starting savings from the model\'s own draw (not the SCF)', v:W({hh:H({wealth:'model'})}), k:'s', vs:'main', j:'wmodel', bk:'bwmodel'},
    {l:'  everyone paying their full cost each year whatever their income (no income-graded spending)', v:W({sg:null}), k:'s', vs:'main', j:'nosg', bk:'bnosg'},
    {l:'  partners\' income swings moving together strongly (0.5)', v:W({hh:H({shock:0.5})}), k:'s', vs:'main', j:'shock50', bk:'bshock50'},
    {l:'  FBS50 spread evenly over its range (more adults need a larger surplus to advance)', v:W({fb:{dist:'fbs50'}}), k:'s', vs:'main', j:'fbs50'},
    /* plan item B9: each part of the design removed in turn */
    {l:'  without the BU allowance (no BU are issued, so none buy essentials, expire or convert)', v:W({pwOff:{relief:true}}), k:'a', vs:'main', j:'xRelief'},
    {l:'  without conversion (BU never become dollars)', v:W({pwOff:{conversion:true}}), k:'a', vs:'main', j:'xConv'},
    {l:'  without project hiring (expired BU fund projects by the earlier allocation rule instead)', v:W({drop:['pj']}), k:'a', vs:'main', j:'xProj'},
    {l:'  without the essential businesses\' payroll (ESP)', v:W({esp:false}), k:'a', vs:'main', j:'xEsp'},
    {l:'  without the premium split (the premium is paid to every adult in proportion to wages, the earlier rule)', v:W({drop:['sp']}), k:'a', vs:'main', j:'xSplit'},
    {l:'  without community businesses (PTF)', v:W({pset:{ptf:false}}), k:'a', vs:'main', j:'xPtf'},
    {l:'  without community housing (PTH)', v:W({pset:{pth:false}}), k:'a', vs:'main', j:'xPth'},
    {l:'  without zone coordination and the civic portal (SZH, CIP)', v:W({pset:{szh:false, cip:false}}), k:'a', vs:'main', j:'xZone'},
    {l:'  without joining and leaving (participation fixed as drawn)', v:W({jn:null}), k:'a', vs:'main', j:'xJoin'},
    {l:'  without the spending layer (no jobs from programme spending in recessions)', v:W({ml:null}), k:'a', vs:'main', j:'xMult'},
    {l:'  without the production side (no new capacity or creative output counted as backing)', v:W({pd:null}), k:'a', vs:'main', j:'xProd'},
    {l:'  without octave advancement', v:W({pwOff:{octave:true}}), k:'a', vs:'main', j:'xOct'}];
}
/* v5.4 step 9 (Oct 7, 2026; dev/DECISIONS.md Session 41): the v5.4 release panel. The main row and its no-programme run are v5.3's with the round's parts
 * (REL_V54: risk measures, job loss and re-employment with UI in both runs, PTH's books, PTF by sector with leaving), as recorded before the 500-run restudy
 * (dev/reports/v5-22-v54-report.md). Every v5.3 reading (and every no-programme pair) carries them too; beside them, v5.3's main row exactly (paired with v5.3's
 * own no-programme run) and the round's main alternatives: no pay cut on return, a 20% cut, automation as a pay drag, the earlier Acre Equity rule, PTF's other
 * sectors at 25%, and the disaster (each with its own no-programme run where it changes that run: job loss and the disaster do, PTH and PTF do not).
 * `node harness.js testbed 500 release ENV --v54 --json=...` */
var V54_MAIN = REL_V54.v54;
function v54With(x){ return {rk:true, empl:Object.assign({}, x.empl || {}), pthb:Object.assign({}, x.pthb || {}), ptfs:Object.assign({}, x.ptfs || {}), dis:x.dis}; }
function releaseBasesV54(SC){
  var B = function(x){ return Object.assign({sc:SC, hh:HH_V53, sg:true, g:ACCT_V53, em:true, fb:true, v54:V54_MAIN}, x); };
  return releaseBasesV53(SC).map(function(b){ return {l:b.l, v:Object.assign({}, b.v, {v54:V54_MAIN}), j:b.j}; }).concat([
    {l:'[reference] no programme, v5.3\'s: no job loss and re-employment (the risk measures still reported)', v:B({v54:{rk:true}}), j:'b53'},
    {l:'[reference] no programme, no pay cut on return to work', v:B({v54:v54With({empl:{cut:0}})}), j:'bcut0'},
    {l:'[reference] no programme, a 20% pay cut on return to work', v:B({v54:v54With({empl:{cut:0.20}})}), j:'bcut20'},
    {l:'[reference] no programme, automation as a lasting pay drag instead of job loss', v:B({v54:v54With({empl:{auto:'pay'}})}), j:'bautopay'},
    {l:'[reference] no programme, a disaster in Year 7', v:B({v54:v54With({dis:{}})}), j:'bdis'}]);
}
function releaseRowsV54(SC){
  var R = releaseRowsV53(SC).map(function(r){ var o = Object.assign({}, r, {v:Object.assign({}, r.v, {v54:V54_MAIN})}); if (r.j === 'release') o.l = 'RELEASE (v5.4): Compassionism with every mechanism, paid for by the Source; households and children; job loss and re-employment, PTH\'s books, PTF by sector'; return o; }),
    main = R.filter(function(r){ return r.j === 'release'; })[0].v, W = function(x){ return Object.assign({}, main, x); }, at = 0;
  R.forEach(function(r, i){ if (r.j === 'release') at = i + 1; });
  return R.slice(0, at).concat([
    /* v5.4's own readings (first after the main row) */
    {l:'  v5.3\'s main row: no job loss and re-employment, PTH and PTF as in v5.3 (the risk measures still reported)', v:W({v54:{rk:true}}), k:'s', vs:'main', j:'v53', bk:'b53'},
    {l:'  no pay cut on return to work (people find work at their old pay)', v:W({v54:v54With({empl:{cut:0}})}), k:'s', vs:'main', j:'cut0', bk:'bcut0'},
    {l:'  a 20% pay cut on return to work (the design value is 10%)', v:W({v54:v54With({empl:{cut:0.20}})}), k:'s', vs:'main', j:'cut20', bk:'bcut20'},
    {l:'  automation as a lasting pay drag instead of job loss (the earlier rule)', v:W({v54:v54With({empl:{auto:'pay'}})}), k:'s', vs:'main', j:'autopay', bk:'bautopay'},
    {l:'  Acre Equity growing by the earlier 3-5% rule instead of the price rise + 2%', v:W({v54:v54With({pthb:{cap:'old'}})}), k:'s', vs:'main', j:'pthbold'},
    {l:'  PTF cutting prices 25% in transport, health care and childcare (no Hub figure; the main row assumes no cut there)', v:W({v54:v54With({ptfs:{other:0.25}})}), k:'s', vs:'main', j:'ptfs25'},
    {l:'  a disaster in Year 7: a quarter of households lose $10,000 of property and four weeks of work (FEMA data; a scenario, not a model part)', v:W({v54:v54With({dis:{}})}), k:'s', vs:'main', j:'dis', bk:'bdis'}], R.slice(at));
}
/* The v5.4 panel's extra figures for one row (or a no-programme row, b null): the risk measures, job loss (with and without the programme: UI in both),
 * PTH's books and PTF's cut (programme rows), the disaster's recovery; and, against the row's pair, the paired change with a 95% interval for the risk
 * measures the page shows. Absent keys are left out. */
function rel54Keys(r, b){
  var o = {}, K = RISK_KEYS.concat(EMPL_KEYS, PTHB_KEYS, PTFS_KEYS, DIS_KEYS), D = ['rkDdW', 'rkDdW6', 'rkDdB30', 'rkEv', 'rkRec3', 'rkRecB3', 'rkReC5', 'emUrate'];
  K.forEach(function(k){ if (typeof r[k] === 'number' && isFinite(r[k])) o[k] = +r[k].toFixed(3); });
  if (b) { o.d54 = {}; D.forEach(function(k){ if (r._s && r._s[k] && b._s && b._s[k]){ var x = tbDiff(r, b, k); if (isFinite(x.m)) o.d54[k] = [+x.m.toFixed(3), +x.lo.toFixed(3), +x.hi.toFixed(3)]; } }); }
  return o; }
/* Audit E6 (v5.1): the test counts quoted in README.md and CONTRIBUTING.md are written between <!-- count:KIND -->...<!-- /count --> markers (KIND = unit or domtest) and checked by the tests
 * themselves, so they cannot drift: docCounts(kind, n) lists the quoted numbers and which are stale; with write = true it rewrites them. `node harness.js unit --write-counts` and
 * `node domtest.js --write-counts` refresh them. Reporting only: nothing in the engine calls it. */
function docCounts(kind, n, write){
  var fs = require('fs'), path = require('path'), out = {found:[], stale:[]}, re = new RegExp('(<!-- count:' + kind + ' -->)(\\d+)(<!-- /count -->)', 'g');
  ['README.md', 'CONTRIBUTING.md'].forEach(function(f){ var p = path.join(__dirname, f), t = fs.readFileSync(p, 'utf8'), changed = false;
    t = t.replace(re, function(m, a, d, c){ out.found.push(f + ': ' + d); if (+d !== n){ out.stale.push(f + ': ' + d); if (write){ changed = true; return a + n + c; } } return m; });
    if (changed) fs.writeFileSync(p, t); });
  return out; }
/* Audit E5 / V5-08 (v5.1): a machine-readable provenance manifest for the exported panels. pageEngineBlock(src) returns the release-engine block that
 * dev/tools/port_engine.py writes into index.html (markers included), or null; runManifest() fingerprints the run: the git commit (and whether tracked files differed
 * from it), SHA-256 of harness.js as run, of the page's engine block (the part of index.html the panel's numbers come from), and of index.html with the two embedded
 * panels blanked (the panels are written into it after the run), and the Node version. Reporting only: nothing in the engine calls these. */
var PAGE_ENGINE_BEGIN = '/* ==== RELEASE ENGINE: ported verbatim from harness.js by dev/tools/port_engine.py (plan step 10). Do not edit here. ==== */', PAGE_ENGINE_END = '/* ==== END RELEASE ENGINE ==== */';
function pageEngineBlock(src){ var a = src.indexOf(PAGE_ENGINE_BEGIN), b = src.indexOf(PAGE_ENGINE_END); return a >= 0 && b > a ? src.slice(a, b + PAGE_ENGINE_END.length) : null; }
function sha256Of(x){ return require('crypto').createHash('sha256').update(x).digest('hex'); }
function runManifest(root){
  var fs = require('fs'), path = require('path'), cp = require('child_process'); root = root || __dirname;
  var H = fs.readFileSync(path.join(root, 'harness.js')), I = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), blk = pageEngineBlock(I);
  function git(args){ try { return cp.execFileSync('git', args, {cwd:root, stdio:['ignore', 'pipe', 'ignore']}).toString(); } catch (e){ return null; } }
  var head = git(['rev-parse', 'HEAD']), st = git(['status', '--porcelain', '--untracked-files=no']);
  return {commit:head === null ? null : head.trim(), dirty:st === null ? null : st.trim().length > 0, node:process.version, harnessSha256:sha256Of(H), engineBlockSha256:blk === null ? null : sha256Of(blk),
    indexSha256:sha256Of(I.replace(/(<script type="application\/json" id="rel-data(?:-40)?">)[\s\S]*?(<\/script>)/g, '$1$2')),
    engineSha256:(function(){ try { return typeof csEngineSource === 'function' ? sha256Of(csEngineSource(I)) : null; } catch (e){ return null; } })(),  /* null when the page has no engine markers (the unit test's stand-in page) */  /* v5.3 (B1): the whole engine harness.js runs (the release block and the earlier engine's core), cut from the page */
    };
}
function reportUnitSuite(){
  var out = [];
  function t(name, fn){ try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); } }
  t('quantileOf: matches the linear-interpolation percentile on known values (median 2.5, 10th 1.3, 90th 3.7 of 1..4), ignores input order, leaves its input alone, and handles one value', function(){
    var a = [4, 1, 3, 2], c = a.slice(), ok = Math.abs(quantileOf(a, 0.5) - 2.5) < 1e-12 && Math.abs(quantileOf(a, 0.1) - 1.3) < 1e-12 && Math.abs(quantileOf(a, 0.9) - 3.7) < 1e-12 &&
      quantileOf(a, 0) === 1 && quantileOf(a, 1) === 4 && quantileOf([7], 0.9) === 7 && a.join() === c.join() && quantileOf(new Float64Array([3, 1, 2]), 0.5) === 2;
    return {pass:ok, detail:'median ' + quantileOf(a, 0.5) + ', 10th ' + quantileOf(a, 0.1) + ', 90th ' + quantileOf(a, 0.9)}; });
  t('quantileOf: on a compounding quantity the mean sits above the median (the reason the panel now reports the median), and 10th <= median <= 90th', function(){
    var x = []; for (var i = 0; i < 101; i++) x.push(Math.exp(i/10)); var m = x.reduce(function(s, v){ return s + v; }, 0)/x.length, md = quantileOf(x, 0.5);
    return {pass:m > md && quantileOf(x, 0.1) <= md && md <= quantileOf(x, 0.9), detail:'mean ' + m.toFixed(1) + ' above median ' + md.toFixed(1)}; });
  t('manifest: pageEngineBlock cuts the page\'s engine block between its markers (and returns null if a marker is missing or out of order); the real page has one', function(){
    var fs = require('fs'), src = fs.readFileSync(require('path').join(__dirname, 'index.html'), 'utf8'), b = pageEngineBlock(src), ok = !!b && b.indexOf(PAGE_ENGINE_BEGIN) === 0 && b.lastIndexOf(PAGE_ENGINE_END) === b.length - PAGE_ENGINE_END.length;
    ok = ok && pageEngineBlock('x ' + PAGE_ENGINE_BEGIN + ' y ' + PAGE_ENGINE_END + ' z') === PAGE_ENGINE_BEGIN + ' y ' + PAGE_ENGINE_END && pageEngineBlock(PAGE_ENGINE_END + PAGE_ENGINE_BEGIN) === null && pageEngineBlock(PAGE_ENGINE_BEGIN) === null && pageEngineBlock('') === null;
    return {pass:ok, detail:'block of ' + (b ? b.length : 0) + ' characters'}; });
  t('manifest: runManifest fingerprints the files (SHA-256 of harness.js and of the page\'s engine block recompute; index.html\'s hash ignores the two embedded panels and nothing else), records the Node version, and gives null, not a guess, when there is no git checkout', function(){
    var fs = require('fs'), os = require('os'), path = require('path'), root = fs.mkdtempSync(path.join(os.tmpdir(), 'mf-'));
    try { var page = 'head\n<script type="application/json" id="rel-data">{"a":1}</script>\n<script type="application/json" id="rel-data-40">{"b":2}</script>\n' + PAGE_ENGINE_BEGIN + '\nvar x=1;\n' + PAGE_ENGINE_END + '\ntail\n';
      fs.writeFileSync(path.join(root, 'harness.js'), 'harness text'); fs.writeFileSync(path.join(root, 'index.html'), page);
      var m1 = runManifest(root); fs.writeFileSync(path.join(root, 'index.html'), page.replace('{"a":1}', '{"a":2,"c":[3]}').replace('{"b":2}', '{}'));
      var m2 = runManifest(root); fs.writeFileSync(path.join(root, 'index.html'), page.replace('var x=1;', 'var x=2;')); var m3 = runManifest(root);
      var ok = m1.harnessSha256 === sha256Of('harness text') && m1.engineBlockSha256 === sha256Of(PAGE_ENGINE_BEGIN + '\nvar x=1;\n' + PAGE_ENGINE_END) && m1.indexSha256 === m2.indexSha256 && m1.engineBlockSha256 === m2.engineBlockSha256 &&
        m3.engineBlockSha256 !== m1.engineBlockSha256 && m3.indexSha256 !== m1.indexSha256 && m1.node === process.version && m1.commit === null && m1.dirty === null && /^[0-9a-f]{64}$/.test(m1.indexSha256);
      return {pass:ok, detail:'panels blanked in the page hash: ' + (m1.indexSha256 === m2.indexSha256) + '; an engine edit changes both: ' + (m3.engineBlockSha256 !== m1.engineBlockSha256 && m3.indexSha256 !== m1.indexSha256) + '; no checkout gives commit ' + m1.commit}; }
    finally { fs.rmSync(root, {recursive:true, force:true}); } });
  t('manifest: in this repository runManifest names a 40-character commit and whether the tracked files differ from it', function(){ var m = runManifest();
    return {pass:/^[0-9a-f]{40}$/.test(m.commit || '') && typeof m.dirty === 'boolean' && /^[0-9a-f]{64}$/.test(m.harnessSha256) && /^[0-9a-f]{64}$/.test(m.engineBlockSha256 || ''), detail:'commit ' + (m.commit || '').slice(0, 8) + (m.dirty ? ' (tracked files differ)' : ' (clean)')}; });
  return out;
}

/* Audit V5-05 (v5.1; Oct 3, 2026): a feature-matrix smoke test. The framework model alone, then with project hiring, ESP payroll, the other framework modules, the price
 * module, the labour module, and every module together (the release rows, in the testbed). In every combination: the run is deterministic (a second run is identical in every
 * output), nothing is NaN or infinite, the accounting identities that hold by construction still hold (the BU budget is spent or expires; directed = expired x share; the ESP
 * pool and gross-pay identities; the testbed's cost breakdown, treasury and Source lines), and no module draws a random number (the draw count is the same in every combination of an
 * environment, and a row's result does not depend on the other rows in its study). Harness-only; run by `unit`. */
function matrixUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, jn:JOIN, cs:COST, ml:MULT, gc:GATE_CURRENT, nr:applyNR6(), rng:RNG, mb:mulberry32};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { mulberry32 = sv.mb; CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; JOIN = sv.jn; COST = sv.cs; MULT = sv.ml; GATE_CURRENT = sv.gc; SPS = null; PDS = null; ESS = null; JNS = null; MLS = null; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; RNG = sv.rng; } }
  var CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0}, ENVS = [[FULL_INTEGRATION, 1], [ADVERSE_REFERENCE, 2], [STRESS_TEST, 3]];
  function modules(m){ PROJ = m.pj ? Object.assign({}, PROJ_DEFAULTS) : null; ESP = m.es ? Object.assign({}, ESP_DEFAULTS) : null; SURP = m.fw ? Object.assign({}, SURP_DEFAULTS, {priv:'prices'}) : null;
    PROD = m.fw ? Object.assign({}, PROD_DEFAULTS, {match:'market', speed:'oneyear'}) : null; JOIN = m.fw ? Object.assign({}, JOIN_DEFAULTS) : null; }
  var PLAIN = [{n:'framework alone', m:{}}, {n:'+ project hiring', m:{pj:1}}, {n:'+ ESP payroll', m:{pj:1, es:1}}, {n:'+ every other framework module (surplus split, production, joining)', m:{pj:1, es:1, fw:1}}];
  function plain(P, seed, m){ CONVERSION_MODEL = 'framework'; GATE_CURRENT = true; modules(m); LEDGER = newLedger(); RNG = mulberry32(seed + 700003);
    var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); }), base = mulberry32(seed), n = 0; RNG = function(){ n++; return base(); };
    for (var y = 0; y < P.years; y++) runYear(ag, y, P, CALM);
    var led = LEDGER; LEDGER = null; return {ag:ag, draws:n, led:led}; }
  function rel(a, b){ return Math.abs(a - b)/Math.max(1, Math.abs(a), Math.abs(b)); }
  function finiteAgents(ag){ var bad = 0; ag.forEach(function(a){ Object.keys(a).forEach(function(k){ if (typeof a[k] === 'number' && !isFinite(a[k])) bad++; }); }); return bad; }
  function sig(ag, only){ return ag.map(function(a){ return (only || Object.keys(a)).slice().sort().map(function(k){ var v = a[k]; return typeof v === 'number' ? (Object.is(v, -0) ? '-0' : String(v)) : typeof v === 'object' ? '' : String(v); }).join('|'); }).join('\n'); }
  function ledgerErrs(T, m){ var e = [];
    if (rel(T.fwBUSpent + T.fwBUExpired, T.fwBudget) > 1e-12) e.push('BU budget');
    if (rel(T.fwBUDirected, FW.directedShare*T.fwBUExpired) > 1e-12) e.push('directed share');
    if (m.es){ if (Math.abs(T.espGross - T.espTax - T.espConvBU - T.espPremium)/Math.max(1, T.espGross) > 1e-9) e.push('ESP gross pay'); if (rel(T.espPoolPaid, T.espConvBU + T.espRetBU) > 1e-9) e.push('ESP pool'); }
    return e; }
  t('framework alone and with each module added (project hiring, ESP payroll, the other framework modules): deterministic, finite, and the BU and ESP accounting identities hold (three environments)', function(){ var bad = [], runs = 0;
    ENVS.forEach(function(c){ PLAIN.forEach(function(cf){ var a = plain(c[0], c[1], cf.m), b = plain(c[0], c[1], cf.m); runs++;
      if (sig(a.ag) !== sig(b.ag)) bad.push(cf.n + ' not deterministic'); if (finiteAgents(a.ag) > 0) bad.push(cf.n + ' non-finite agent value'); var le = ledgerErrs(a.led.tot, cf.m); if (le.length) bad.push(cf.n + ': ' + le.join(', ')); }); });
    return {pass:bad.length === 0, detail:runs + ' combinations, each run twice; problems: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  t('CRN: no framework module draws a random number (the draw count is the same with every combination added, in each environment, and is 8 per agent-year plus the population\'s own draws)', function(){ var d = [], info = [];
    ENVS.forEach(function(c){ var n0 = plain(c[0], c[1], {}).draws, per = n0/(c[0].nAgents*c[0].years); info.push(per.toFixed(3) + ' per agent-year');
      PLAIN.slice(1).forEach(function(cf){ var n = plain(c[0], c[1], cf.m).draws; if (n !== n0) d.push(cf.n + ' ' + n + ' vs ' + n0); }); });
    return {pass:d.length === 0, detail:d.length ? d.join('; ') : 'equal in every combination; framework alone: ' + info.join(', ')}; });
  t('with the price module, then the price and labour modules together: deterministic, finite, and an agent\'s results match the module-free run exactly when the module\'s coefficients are zero (framework, three environments)', function(){ var bad = [];
    ENVS.forEach(function(c){ CONVERSION_MODEL = 'framework'; GATE_CURRENT = true; modules({pj:1, es:1, fw:1}); var S = priceRun(c[0], c[1], {}, null).D;
      [['price', {a:0.5}], ['price + labour', {a:0.5, labor:Object.assign({}, LABOR_DEFAULTS)}]].forEach(function(cf){ modules({pj:1, es:1, fw:1}); var a = priceRun(c[0], c[1], cf[1], S), b = priceRun(c[0], c[1], cf[1], S);
        if (sig(a.agents) !== sig(b.agents) || JSON.stringify(a.res) !== JSON.stringify(b.res)) bad.push(cf[0] + ' not deterministic');
        if (finiteAgents(a.agents) > 0) bad.push(cf[0] + ' non-finite agent value'); var nb = 0; Object.keys(a.res).forEach(function(k){ if (typeof a.res[k] === 'number' && !isFinite(a.res[k])) nb++; }); if (nb) bad.push(cf[0] + ' non-finite result'); });
      var z = Object.assign({}, LABOR_DEFAULTS, {rho:0, rhoBU:0, rhoR:0, eps:0, delta:0}); modules({pj:1, es:1, fw:1}); var p0 = priceRun(c[0], c[1], {a:0.5}, S), pz = priceRun(c[0], c[1], {a:0.5, labor:z}, S);
      var keys0 = Object.keys(p0.agents[0]); if (sig(p0.agents, keys0) !== sig(pz.agents, keys0)) bad.push('zero labour coefficients change the run'); });  /* the labour run also carries its own bookkeeping keys (_lwNB, _lbE0, _labC, _labCn); compare on the module-free run's keys */
    return {pass:bad.length === 0, detail:'problems: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  var TBO = {fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED};
  function rows(P, SC){ var PR = tbPresets(P); return [Object.assign({p:PR.baseline()}, {sc:SC})].concat(releaseRows(SC).map(function(r){ var c = n1Row(PR, 'framework', r.v); if (r.v.o) Object.assign(c.o || (c.o = {}), r.v.o); return c; })); }
  function study(P, cfg, seed){ var svG = tbSetG(TB_PROFILE_G); try { return tbStudy(cfg, seed, P, TBO, seed); } finally { tbSetG(svG); } }
  t('every module together (every release-panel row): deterministic, no NaN or infinite value in any output, shares and Ginis in range, and the testbed\'s accounting lines add up (cost breakdown, treasury = contribution - need, Source payout = BU + conversions)', function(){ var bad = [], n = 0;
    ENVS.forEach(function(c){ var P = Object.assign({}, c[0]), cfg = rows(P, SPEND_SOURCED), a = study(P, cfg, c[1]), b = study(P, cfg, c[1]);
      a.forEach(function(r, i){ n++; TB_KEYS.forEach(function(k){ var x = r[k], y = b[i][k]; if (!(x === y || (x !== x && y !== y))) bad.push('row ' + i + ' ' + k + ' not deterministic'); if (typeof x === 'number' && !isFinite(x)) bad.push('row ' + i + ' ' + k + ' not finite'); });
        ['pov', 'fgt0PY', 'bOAPy', 'bNAPy', 'emp', 'epPY'].forEach(function(k){ if (r[k] < -1e-9 || r[k] > 100 + 1e-9) bad.push('row ' + i + ' ' + k + ' out of range'); }); ['giniD', 'giniX'].forEach(function(k){ if (r[k] < 0 || r[k] > 1) bad.push('row ' + i + ' ' + k + ' out of range'); });
        if (rel(r.cost, r.cCash + r.cEndow + r.cBU + r.cConv + r.cCap + r.cCut - r.csFree + r.cPth) > 1e-9) bad.push('row ' + i + ' cost breakdown');
        if (rel(r.treas, r.tax - r.need) > 1e-9) bad.push('row ' + i + ' treasury'); if (rel(r.srcPay, r.cBU + r.cConv) > 1e-9) bad.push('row ' + i + ' Source payout'); }); });
    return {pass:bad.length === 0, detail:n + ' rows (3 environments x ' + n/3 + '), each study run twice; problems: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  function switches(){ return {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, jn:JOIN, cs:COST, ml:MULT, oc:OCT, gc:GATE_CURRENT, sc:SURPLUS_CONSUMPTION_SHARE, sv:SAVE, ag:AGE, lt:LATENT, hc:HCAP, rv:REVIEW, pw:JSON.stringify(PATHWAY_OFF), g:JSON.stringify(tbSetG(undefined))}; }  /* v5.2: + LATENT (step 5), HCAP and REVIEW (step 7) */
  t('every module together: no module draws a random number (every row of the release panel, programme or not, uses the same count; v5.2: ageing rows also draw from the demographic stream, and only they do; review rows draw from the review stream, and only they do), a row\'s result does not depend on the other rows in its study, and a study leaves every module switch as it found it (no switch leaks)', function(){ var bad = [], cnt = [];
    ENVS.forEach(function(c){ var P = Object.assign({}, c[0]), cfg = rows(P, SPEND_SOURCED), sw0 = switches(), full = study(P, cfg, c[1]), sw1 = switches(), orig = mulberry32, draws = [];
      Object.keys(sw0).forEach(function(k){ if (sw0[k] !== sw1[k]) bad.push('a study left the ' + k + ' switch changed'); });
      cfg.forEach(function(cf, i){ var n = 0, nd = 0, nr = 0; mulberry32 = function(sd){ var f = orig(sd); return sd === c[1] + 600011 ? function(){ nd++; return f(); } : sd === c[1] + 800023 ? function(){ nr++; return f(); } : function(){ n++; return f(); }; }; try { var one = study(P, [cf], c[1]); } finally { mulberry32 = orig; } draws.push(n);
        if (!!cf.ag !== nd > 0) bad.push('env ' + c[1] + ' row ' + i + (cf.ag ? ' ages but draws no demographic number' : ' draws ' + nd + ' demographic numbers without ageing'));  /* v5.2 step 4: ageing draws from its own stream (seed + 600011) only */
        if (!!cf.rv !== nr > 0) bad.push('env ' + c[1] + ' row ' + i + (cf.rv ? ' reviews but draws no review number' : ' draws ' + nr + ' review numbers without review errors'));  /* v5.2 step 7: review errors draw from their own stream (seed + 800023) only */
        TB_KEYS.forEach(function(k){ var x = one[0][k], y = full[i][k]; if (!(x === y || (x !== x && y !== y))) bad.push('env ' + c[1] + ' row ' + i + ' ' + k + ' depends on the other rows'); }); });
      if (draws.some(function(x){ return x !== draws[0]; })) bad.push('env ' + c[1] + ' draw counts differ: ' + draws.join(',')); cnt.push(draws[0]); });
    return {pass:bad.length === 0, detail:'draws per row (one seed) ' + cnt.join(' / ') + '; problems: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  return out;
}

/* Audit V5-02 (v5.1; Oct 3, 2026): tests for the BLEI gate reading this year's BU (GATE_CURRENT). Harness-only; run by `unit`. The defect: runYear called the
 * gate before writing this year's a._fwBUm, so in framework mode it read last year's. The tests watch the value the gate reads (agentBLEI's first call for an agent
 * in a year) against the value the engine ends the year with. With the switch off the two differ (the defect, shown so the "on" test can fail); with it on they
 * are equal in every participating agent-year; the engine model is untouched; no random draw is added; the testbed row option sets and restores the switch. */
function gateUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, gc:GATE_CURRENT, nr:applyNR6(), rng:RNG, bl:agentBLEI};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { agentBLEI = sv.bl; CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; GATE_CURRENT = sv.gc; SPS = null; PDS = null; ESS = null; resetNR6(sv.nr); TB = null; LABOR = null; PRICE = null; LEDGER = null; RNG = sv.rng; } }
  /* BU indexed to prices (COLA at 3% a year), so the BU a participant spends changes every year: the case in which the stale gate differs (in the release rows the price module moves it the same way). */
  function cola(P){ return Object.assign({}, P, {cola:true, colaThresh:0.02, inflRate:Math.max(P.inflRate || 0, 0.03)}); }
  var CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0}, ENVS = [[cola(FULL_INTEGRATION), 1], [cola(ADVERSE_REFERENCE), 2], [cola(STRESS_TEST), 3]];
  function run(P, seed, cm, gc, each, count){ CONVERSION_MODEL = cm; GATE_CURRENT = gc; PROJ = Object.assign({}, PROJ_DEFAULTS); ESP = Object.assign({}, ESP_DEFAULTS);
    SURP = Object.assign({}, SURP_DEFAULTS, {priv:'prices'}); PROD = Object.assign({}, PROD_DEFAULTS, {match:'market', speed:'oneyear'});
    RNG = mulberry32(seed + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); });
    var base = mulberry32(seed), n = {c:0}; RNG = count ? function(){ n.c++; return base(); } : base;
    for (var y = 0; y < P.years; y++){ runYear(ag, y, P, CALM); if (each) each(ag, y); } return count ? n.c : ag; }
  /* the value agentBLEI reads for each participating agent in a year (its first call), against the value the year ends with */
  function gap(P, seed, gc){ var seen = new Map(), n = 0, stale = 0, undef = 0, orig = agentBLEI;
    agentBLEI = function(a, buAlloc, ccoOn){ if (ccoOn && a.inCCO && buAlloc > 0 && !seen.has(a)) seen.set(a, a._fwBUm); return orig.apply(this, arguments); };
    try { run(P, seed, 'framework', gc, function(){ seen.forEach(function(v, a){ n++; if (v === undefined) undef++; else if (Math.abs(v - a._fwBUm) > 1e-12*Math.max(1, Math.abs(a._fwBUm))) stale++; else if (a._fwBUm === undefined) undef++; }); seen.clear(); }); }
    finally { agentBLEI = orig; } return {n:n, stale:stale, undef:undef}; }
  t('off (the defect): in framework runs the gate reads a value other than the year\'s own in many participating agent-years', function(){ var tot = 0, st = 0, un = 0;
    ENVS.forEach(function(c){ var g = gap(c[0], c[1], false); tot += g.n; st += g.stale; un += g.undef; });
    return {pass:tot > 0 && (st + un)/tot > 0.3, detail:tot + ' agent-years: stale ' + st + ', not yet written ' + un + ' (' + ((st + un)/tot*100).toFixed(1) + '%)'}; });
  t('on: the gate reads this year\'s own BU spend in every participating agent-year (three environments)', function(){ var tot = 0, st = 0, un = 0;
    ENVS.forEach(function(c){ var g = gap(c[0], c[1], true); tot += g.n; st += g.stale; un += g.undef; });
    return {pass:tot > 0 && st === 0 && un === 0, detail:tot + ' agent-years; differing from the year\'s own value: ' + st + '; not yet written: ' + un}; });
  t('engine model: GATE_CURRENT changes nothing outside framework mode (same agents, bit for bit, three environments)', function(){ var bad = 0;
    ENVS.forEach(function(c){ var a = run(c[0], c[1], 'engine', false), b = run(c[0], c[1], 'engine', true);
      for (var i = 0; i < a.length; i++) if (a[i].wealth !== b[i].wealth || a[i].wage !== b[i].wage) bad++; });
    return {pass:bad === 0, detail:'agents differing: ' + bad}; });
  t('CRN: on and off draw the same number of random numbers (three environments)', function(){ var d = [];
    ENVS.forEach(function(c){ var a = run(c[0], c[1], 'framework', false, null, true), b = run(c[0], c[1], 'framework', true, null, true); if (a !== b) d.push(a + ' vs ' + b); });
    return {pass:d.length === 0, detail:d.length ? d.join('; ') : 'draw counts equal'}; });
  t('on is wired: it moves the framework outcomes in at least one environment (so the switch does something)', function(){ var mv = 0;
    ENVS.forEach(function(c){ var a = run(c[0], c[1], 'framework', false), b = run(c[0], c[1], 'framework', true), s0 = 0, s1 = 0; a.forEach(function(x, i){ s0 += x.wealth; s1 += b[i].wealth; }); if (s0 !== s1) mv++; });
    return {pass:mv > 0, detail:'environments where mean wealth moved: ' + mv + ' of 3'}; });
  t('testbed rows: the row option gc sets the switch for that row only and restores it; a row without it equals gc:false bit for bit', function(){
    var sv = {nr:applyNR6(), g:tbSetG(TB_PROFILE_G)};
    try { var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), V = Object.assign({fin:'source', a:0, jn:{}, cs:{}}, REL_V5, {gc:undefined});
      var before = GATE_CURRENT, R = tbStudy([n1Row(PR, 'framework', V), n1Row(PR, 'framework', Object.assign({}, V, {gc:false})), n1Row(PR, 'framework', Object.assign({}, V, {gc:true}))], 2, P, {fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, 1);
      var same = TB_KEYS.every(function(k){ return R[0][k] === R[1][k] || (R[0][k] !== R[0][k] && R[1][k] !== R[1][k]); }), moved = TB_KEYS.some(function(k){ return R[2][k] !== R[1][k]; });
      return {pass:GATE_CURRENT === before && GATE_CURRENT === false && same && moved, detail:'default row equals gc:false: ' + same + '; gc:true moves some measure: ' + moved + '; switch after: ' + GATE_CURRENT}; }
    finally { applyRule(sv.nr.rule); setRestudy(sv.nr.rs); tbSetG(sv.g); } });
  return out;
}

/* v5.2 round (Oct 3, 2026; dev/DECISIONS.md, Session 35): tests for the round's switches, added step by step. Harness-only; run by `unit`.
 * Step 2: the reporting option rep52 (Year 7, the official poverty line, fixed-dollar lines, the wealth Gini) and the Gini correction giniNN1. */
/* v5.3 B2 (Oct 6, 2026; plan item B2; dev/DECISIONS.md Session 39): the accounting identities over the release rows. acctRelCfgs(e) builds every release row
 * and its no-programme pair exactly as the `testbed release` section does (stepSection: the same presets, n1Row, the study options and the spending share);
 * acctStudy(envs, seeds, o) runs each row with the engine's runtime check on (ACCT, index.html) and returns, per row, the counts of checks and failures and the
 * worst relative gap by identity, under the `testbed` mode's profile (acctProfile). o.only: a list of row ids (j); o.g: engine switches set for every row
 * (tbSetG keys), e.g. {PTH_APPR_CONSERVE:true}.
 * Reporting only: ACCT draws no random number and no rule reads it (acctUnitSuite checks the results are bit-identical with it on). */
function acctRelCfgs(e){
  var P = Object.assign({}, {ref:FULL_INTEGRATION, adv:ADVERSE_REFERENCE, st:STRESS_TEST}[e]), PR = tbPresets(P), SC = SPEND_SOURCED;
  var rows = releaseRows(SC, false), bases = releaseBases(SC);
  rows = rows.concat(bases.map(function(b){ return {l:b.l, v:b.v, base:true, j:b.j}; }));
  var cfg = [{p:PR.baseline(), sc:SC, j:'base', l:'No programme'}];
  rows.forEach(function(r){ var c = r.base ? Object.assign({p:PR.baseline()}, r.v) : n1Row(PR, 'framework', r.v); if (r.v.o) Object.assign(c.o || (c.o = {}), r.v.o); c.j = r.j; c.l = r.l.trim(); cfg.push(c); });
  return {P:P, cfg:cfg, o:Object.assign({fin:'tax', aT:0, a:0, X:0}, REL_V52_STUDY, {sc:SC})};
}
function acctProfile(fn){  /* the `testbed` mode's profile around fn: the debt floor at -$10,000, the NR6 accounting profile and TB_PROFILE_G (as harness.js testbed sets them) */
  var wf = CFG.WEALTH_FLOOR, svN = applyNR6(), svG = tbSetG(TB_PROFILE_G); CFG.WEALTH_FLOOR = -10000;
  try { return fn(); } finally { CFG.WEALTH_FLOOR = wf; resetNR6(svN); tbSetG(svG); } }
function acctStudy(envs, seeds, o){
  o = o || {}; var out = [];
  return acctProfile(function(){
    envs.forEach(function(e){ var S = acctRelCfgs(e);
      S.cfg.forEach(function(c){ if (o.only && o.only.indexOf(c.j) < 0) return;
        var c2 = Object.assign({}, c); if (o.g) c2.g = Object.assign({}, c.g || {}, o.g);
        var A0 = ACCT; ACCT = acctNew();
        try { tbStudy([c2], seeds, S.P, S.o); out.push({env:e, j:c.j, l:c.l, n:ACCT.n, nFail:ACCT.nFail, worst:ACCT.worst, sum:ACCT.sum, fails:ACCT.fails, lostDeath:ACCT.lostDeath}); }
        finally { ACCT = A0; } }); });
    return out; });
}
var ACCT_V53 = {PTH_APPR_CONSERVE:true, SURP_CUT_MARKUP:true};  /* v5.3 B2: the two engine corrections the accounting check called for (dev/DECISIONS.md Session 39) */
var ACCT_IDS = ['money', 'equity', 'bu', 'premium', 'books-bu', 'books-conv', 'books-issued', 'books-prices', 'source'];
function acctUnitSuite(){
  var out = [];
  function t(name, fn){ try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); } finally { ACCT = null; LEDGER = null; } }
  function fails(R){ var f = []; R.forEach(function(r){ Object.keys(r.nFail).forEach(function(k){ f.push(r.env + ' ' + r.j + ': ' + k + ' ' + r.nFail[k] + '/' + r.n[k] + ' (worst ' + r.worst[k].toExponential(1) + ')'); }); }); return f; }
  function tot(R){ var n = {}, w = {}; R.forEach(function(r){ Object.keys(r.n).forEach(function(k){ n[k] = (n[k] || 0) + r.n[k]; w[k] = Math.max(w[k] || 0, r.worst[k] || 0); }); }); return {n:n, w:w}; }
  t('v5.3 B2: the accounting check changes nothing: with it on, every result of the release row, its no-programme pair and five readings (ageing, savings with interest, rent mark-up, progressive tax, review errors) is bit-identical, seeds 1-2, three environments', function(){
    var bad = [], k = 0;
    acctProfile(function(){ ['ref', 'adv', 'st'].forEach(function(e){ var S = acctRelCfgs(e), cf = S.cfg.filter(function(c){ return ['base', 'release', 'age', 'sav', 'hcap', 'progtax', 'rev20'].indexOf(c.j) >= 0; });
      var a = tbStudy(cf, 2, S.P, S.o); ACCT = acctNew(); var b; try { b = tbStudy(cf, 2, S.P, S.o); } finally { ACCT = null; }
      cf.forEach(function(c, i){ TB_KEYS.forEach(function(key){ for (var q = 0; q < 2; q++){ k++; if (!Object.is(a[i]._s[key][q], b[i]._s[key][q])) bad.push(e + ' ' + c.j + ' ' + key); } }); }); }); });
    return {pass:bad.length === 0, detail:k + ' values compared; differing: ' + (bad.length ? bad.slice(0, 5).join(', ') : 'none')}; });
  t('v5.3 B2: with the v5.3 corrections (PTH appreciation conserved, the split\'s cut sized on the marked-up rent), every identity holds on every release row and no-programme pair, seed 1, three environments (tolerance 1e-9 of the flows)', function(){
    var R = acctStudy(['ref', 'adv', 'st'], 1, {g:ACCT_V53}), f = fails(R), T = tot(R), miss = ACCT_IDS.filter(function(k){ return !T.n[k]; });
    return {pass:f.length === 0 && miss.length === 0, detail:R.length + ' row-environments; checks: ' + ACCT_IDS.map(function(k){ return k + ' ' + (T.n[k] || 0) + ' (worst ' + (T.w[k] || 0).toExponential(1) + ')'; }).join(', ') + (miss.length ? '; never checked: ' + miss.join(', ') : '') + (f.length ? '; FAILURES: ' + f.slice(0, 4).join('; ') : '')}; });
  t('v5.3 B2: without the corrections (the v5.2 engine) the check finds exactly the two recorded findings and nothing else: Acre Equity on every row with PTH, gap = the cash part of the appreciation to the cent; the split\'s premium only in the two rent mark-up readings, where the cuts exceed the pool', function(){
    var R = acctStudy(['ref', 'adv', 'st'], 1), other = [], eqRows = 0, prRows = [];
    R.forEach(function(r){ Object.keys(r.nFail).forEach(function(k){ if (k === 'equity') eqRows++; else if (k === 'premium' && (r.j === 'hcap' || r.j === 'hcaphi')) prRows.push(r.env + ' ' + r.j); else other.push(r.env + ' ' + r.j + ' ' + k); }); });
    var S = acctRelCfgs('ref'), c = S.cfg.filter(function(x){ return x.j === 'release'; })[0], L = newLedger(), gap, liq, pg;
    acctProfile(function(){ LEDGER = L; ACCT = acctNew(); tbStudy([c], 1, S.P, S.o); gap = ACCT.sum.equity; liq = L.tot.pthApprLiquid;
      var H = S.cfg.filter(function(x){ return x.j === 'hcap'; })[0]; ACCT = acctNew(); LEDGER = null; tbStudy([H], 1, S.P, S.o); pg = ACCT.sum.premium; });
    var ok = other.length === 0 && eqRows > 0 && prRows.length === 6 && Math.abs(gap - liq) <= 1e-9*liq && pg < 0;
    return {pass:ok, detail:'equity failing on ' + eqRows + ' row-environments; premium failing on ' + prRows.length + ' (' + prRows.join(', ') + '); Reference release row, seed 1: equity gap $' + gap.toFixed(2) + ' vs cash part of the appreciation $' + liq.toFixed(2) + '; rent mark-up reading: premium gap $' + pg.toFixed(0) + ' (negative: cuts above the pool); other failures: ' + (other.length ? other.slice(0, 4).join(', ') : 'none')}; });
  t('v5.3 B2: outside the testbed, the framework alone and with each module added (project hiring, ESP payroll, then the split, production and joining) and the engine model: the money, equity and BU identities hold, three environments (v5.3 corrections on)', function(){
    var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, jn:JOIN, gc:GATE_CURRENT, rng:RNG, g:tbSetG(ACCT_V53)}, bad = [], info = [];
    try { [[FULL_INTEGRATION, 1], [ADVERSE_REFERENCE, 2], [STRESS_TEST, 3]].forEach(function(cE){
      [{n:'engine model', cm:'engine'}, {n:'framework alone', m:{}}, {n:'+ project hiring', m:{pj:1}}, {n:'+ ESP payroll', m:{pj:1, es:1}}, {n:'+ every framework module', m:{pj:1, es:1, fw:1}}].forEach(function(cf){
        var m = cf.m || {}; CONVERSION_MODEL = cf.cm || 'framework'; GATE_CURRENT = true; PROJ = m.pj ? Object.assign({}, PROJ_DEFAULTS) : null; ESP = m.es ? Object.assign({}, ESP_DEFAULTS) : null;
        SURP = m.fw ? Object.assign({}, SURP_DEFAULTS, {priv:'prices'}) : null; PROD = m.fw ? Object.assign({}, PROD_DEFAULTS, {match:'market', speed:'oneyear'}) : null; JOIN = m.fw ? Object.assign({}, JOIN_DEFAULTS) : null;
        SPS = null; PDS = null; ESS = null; JNS = null; PJS = null; FWS = null; ACCT = acctNew(); RNG = mulberry32(cE[1] + 700003);
        var P = cE[0], ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); }), CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0}; RNG = mulberry32(cE[1]);
        for (var y = 0; y < P.years; y++) runYear(ag, y, P, CALM);
        var nf = Object.keys(ACCT.nFail); if (nf.length) bad.push(cf.n + ': ' + nf.map(function(k){ return k + ' ' + ACCT.nFail[k]; }).join(', '));
        if (cE[1] === 1) info.push(cf.n + ' ' + ['money', 'equity', 'bu', 'bu-unallocated', 'premium'].filter(function(k){ return ACCT.n[k]; }).map(function(k){ return k + ' ' + ACCT.n[k]; }).join('/')); }); }); }
    finally { CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; JOIN = sv.jn; GATE_CURRENT = sv.gc; RNG = sv.rng; tbSetG(sv.g); SPS = null; PDS = null; ESS = null; JNS = null; PJS = null; FWS = null; }
    return {pass:bad.length === 0, detail:'checks (Reference): ' + info.join('; ') + '; failures: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  t('v5.3 B2: the check catches what it is meant to: a dollar added to each adult\'s wealth outside the recorded flows fails the money identity in every adult-year, and one BU slipped into each participant\'s saved project BU fails the BU stock in every year after the first (Reference, release row, seed 1)', function(){
    var S = acctRelCfgs('ref'), c = S.cfg.filter(function(x){ return x.j === 'release'; })[0], c2 = Object.assign({}, c, {g:ACCT_V53}), oC = tbCashFlow, oR = pjOwnRate, n1, nY, m1, mY;
    try { tbCashFlow = function(a){ a.wealth += 1; return oC.apply(this, arguments); };  /* called once for each adult a year, inside the year */
      ACCT = acctNew(); acctProfile(function(){ tbStudy([c2], 1, S.P, S.o); }); n1 = ACCT.nFail.money || 0; nY = ACCT.n.money; }
    finally { tbCashFlow = oC; }
    try { pjOwnRate = function(a){ a._pjSaved = (a._pjSaved || 0) + 1; return oR.apply(this, arguments); }; ACCT = acctNew(); acctProfile(function(){ tbStudy([c2], 1, S.P, S.o); }); m1 = ACCT.nFail.bu || 0; mY = ACCT.n.bu; }
    finally { pjOwnRate = oR; }
    return {pass:n1 === nY && nY > 0 && m1 >= mY - 1 && mY > 1, detail:'money: ' + n1 + ' of ' + nY + ' adult-years caught; BU stock: ' + m1 + ' of ' + mY + ' years caught'}; });
  return out;
}
Object.assign(module.exports, { acctRelCfgs, acctStudy, acctProfile, ACCT_V53, acctUnitSuite, acctNew, setAcct:function(x){ ACCT = x; }, getAcct:function(){ return ACCT; } });
/* v5.3 B3 (Oct 7, 2026): households (HOUSEHOLDS in index.html; DECISIONS Session 39, "B3, households"). */
function hhUnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {hh:HOUSEHOLDS, comp:CFG.HH_COMP}; try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); } finally { HOUSEHOLDS = sv.hh; CFG.HH_COMP = sv.comp; HHS = null; ACCT = null; } }
  function rowsOf(e, js, hh){ var S = acctRelCfgs(e); return {S:S, cf:js.map(function(j){ var c = Object.assign({}, S.cfg.filter(function(x){ return x.j === j; })[0]); if (hh) c.hh = hh; return c; })}; }
  var sv0 = CFG.HH_COMP;
  function same(a, b, n){ var d = []; a.forEach(function(r, i){ TB_KEYS.forEach(function(k){ for (var q = 0; q < n; q++) if (!Object.is(r._s[k][q], b[i]._s[k][q])) d.push(i + ' ' + k); }); }); return d; }
  t('v5.3 B3: households of one adult reproduce the adult-only model exactly (every adult single: every result of the release row and its no-programme pair, seeds 1-2, three environments)', function(){
    var bad = [], k = 0;
    acctProfile(function(){ ['ref', 'adv', 'st'].forEach(function(e){ var A = rowsOf(e, ['base', 'release']), B = rowsOf(e, ['base', 'release'], {});
      var a = tbStudy(A.cf, 2, A.S.P, A.S.o); CFG.HH_COMP = {coupleKids:0, coupleNoKids:0, singleParent:0, single:1}; var b = tbStudy(B.cf, 2, B.S.P, B.S.o); CFG.HH_COMP = sv0;
      k += 2*TB_KEYS.length*2; bad = bad.concat(same(a, b, 2).map(function(x){ return e + ' ' + x; })); }); });
    return {pass:bad.length === 0, detail:k + ' values compared; differing: ' + (bad.length ? bad.slice(0, 6).join(', ') : 'none')}; });
  t('v5.3 B3: the households drawn: fixed counts from the CPS shares (couples with and without children, single parents, singles), every adult in exactly one household, partners sharing participation, PTF and PTH, 1-4 children aged 0-17, the same households in every row of a seed, and the adults\' own traits untouched', function(){
    var bad = [], info = '';
    HOUSEHOLDS = Object.assign({}, HH_DEFAULTS); var P = FULL_INTEGRATION, n = P.nAgents;
    [1, 2, 3].forEach(function(sd){
      RNG = mulberry32(sd + 700003); var L = makeLatentPopulation(n), ag = L.map(function(l){ return instantiateAgent(l, P); }), keep = ag.map(function(a){ return [a.wage, a.wealth, a.automationRisk, a.lambda].join(','); });
      hhInit(ag, sd); var Hs = HHS.list, seen = {}, c = {ck:0, cn:0, sp:0, s:0}, kids = 0;
      Hs.forEach(function(H){ H.a.forEach(function(a){ seen[ag.indexOf(a)] = (seen[ag.indexOf(a)] || 0) + 1; if (a._hh !== H) bad.push('back-link'); });
        if (H.a.length === 2){ if (H.kids.length) c.ck += 2; else c.cn += 2; var x = H.a[0], y = H.a[1]; if (x.inCCO !== y.inCCO || x.inPTF !== y.inPTF || x.inPTH !== y.inPTH) bad.push('partners differ'); }
        else if (H.kids.length) c.sp++; else c.s++;
        if (H.kids.length > 4) bad.push('more than 4 children'); H.kids.forEach(function(g){ kids++; if (!(g >= 0 && g <= 17 && g === Math.floor(g))) bad.push('child age ' + g); }); });
      if (Object.keys(seen).length !== n || Object.keys(seen).some(function(i){ return seen[i] !== 1; })) bad.push('seed ' + sd + ': an adult in no household or in two');
      var C = CFG.HH_COMP, nC = Math.round(n*(C.coupleKids + C.coupleNoKids)/2), nCK = Math.round(nC*C.coupleKids/(C.coupleKids + C.coupleNoKids));
      if (c.ck !== 2*nCK || c.cn !== 2*(nC - nCK) || c.sp !== Math.round(n*C.singleParent) || c.s !== n - 2*nC - c.sp) bad.push('seed ' + sd + ' counts ' + JSON.stringify(c));
      RNG = mulberry32(sd + 700003); var ag2 = makeLatentPopulation(n).map(function(l){ return instantiateAgent(l, P); }); hhInit(ag2, sd);
      if (JSON.stringify(HHS.list.map(function(H){ return [H.a.map(function(a){ return ag2.indexOf(a); }), H.kids]; })) !== JSON.stringify(Hs.map(function(H){ return [H.a.map(function(a){ return ag.indexOf(a); }), H.kids]; }))) bad.push('seed ' + sd + ' not reproducible');
      var keep2 = ag.map(function(a){ return [a.wage, a.wealth, a.automationRisk, a.lambda].join(','); }); if (keep2.join('|') !== keep.join('|')) bad.push('seed ' + sd + ' changed an adult\'s own traits');
      if (sd === 1) info = 'seed 1: ' + (c.ck/2) + ' couples with children, ' + (c.cn/2) + ' without, ' + c.sp + ' single parents, ' + c.s + ' single adults; ' + kids + ' children (' + (kids/n).toFixed(3) + ' per adult)'; });
    return {pass:bad.length === 0, detail:info + '; problems: ' + (bad.length ? bad.slice(0, 5).join('; ') : 'none')}; });
  t('v5.3 B3: what a household needs: a single adult\'s is the one-adult basket exactly; a single parent of one child under 13 needs MIT\'s one-adult-one-child budget (childcare $12,914 included); the child allowance raises an adult\'s BU by a quarter per child per adult', function(){
    HOUSEHOLDS = Object.assign({}, HH_DEFAULTS); var bad = [], LW = CFG.LIVING_WAGE_ANNUAL;
    var S1 = {a:[{}], kids:[]}; hhNeed(S1); if (!S1.single || Math.abs(S1.need0 - LW) > 1e-6*LW) bad.push('single ' + S1.need0);
    var SP = {a:[{}], kids:[4]}; hhNeed(SP); var mit1 = 87603.07; if (Math.abs(SP.need0 - mit1)/mit1 > 0.001) bad.push('1 adult 1 child ' + SP.need0.toFixed(0) + ' vs MIT ' + mit1);
    var SPt = {a:[{}], kids:[14]}; hhNeed(SPt); if (Math.abs(SP.need0 - SPt.need0 - CFG.HH_CHILDCARE[0]) > 1e-6) bad.push('a 14-year-old needs no childcare');
    var CK = {a:[{}, {}], kids:[2, 7]}; hhNeed(CK); if (Math.abs(CK.buM - 1.25) > 1e-12) bad.push('BU multiplier ' + CK.buM);
    var mit22 = 121894; if (Math.abs(CK.need0 - mit22)/mit22 > 0.001) bad.push('2 adults 2 children ' + CK.need0.toFixed(0) + ' vs MIT ' + mit22);
    return {pass:bad.length === 0, detail:'single $' + S1.need0.toFixed(0) + '; single parent with a child of 4 $' + SP.need0.toFixed(0) + ' (14: $' + SPt.need0.toFixed(0) + '); couple with children of 2 and 7 $' + CK.need0.toFixed(0) + ', BU x' + CK.buM + '; problems: ' + (bad.length ? bad.join('; ') : 'none')}; });
  t('v5.3 B3: with households on, no draw is added to the main stream (the count of main-stream draws is the same as without households, release row and no programme, seed 1, three environments)', function(){
    var bad = [], info = [], orig = mulberry32;
    try { ['ref', 'adv', 'st'].forEach(function(e){ var n = [0, 0];
      [null, {}].forEach(function(hh, q){ var A = rowsOf(e, ['base', 'release'], hh);
        mulberry32 = function(sd){ var g = orig(sd); if (sd === 1) return function(){ n[q]++; return g(); }; return g; };
        try { acctProfile(function(){ tbStudy(A.cf, 1, A.S.P, A.S.o); }); } finally { mulberry32 = orig; } });
      if (n[0] !== n[1]) bad.push(e + ' ' + n[0] + ' vs ' + n[1]); info.push(e + ' ' + n[0]); }); }
    finally { mulberry32 = orig; }
    return {pass:bad.length === 0, detail:'main-stream draws (both rows, with and without households): ' + info.join(', ') + (bad.length ? '; DIFFER: ' + bad.join('; ') : '')}; });
  t('v5.3 B3: every accounting identity holds with households (pooled and not; child allowance none, a quarter, half), including the new one: a couple\'s pooling transfers sum to zero (release row and no programme, seed 1, three environments)', function(){
    var bad = [], n = {};
    [{pool:'household', childBU:0.25}, {pool:'individual', childBU:0.25}, {pool:'household', childBU:0}, {pool:'household', childBU:0.5}].forEach(function(hh){
      ['ref', 'adv', 'st'].forEach(function(e){ var A = rowsOf(e, ['base', 'release'], hh);
        A.cf.forEach(function(c){ c.g = Object.assign({}, c.g || {}, ACCT_V53); ACCT = acctNew(); try { acctProfile(function(){ tbStudy([c], 1, A.S.P, A.S.o); }); } finally { var X = ACCT; ACCT = null; }
          Object.keys(X.n).forEach(function(k){ n[k] = (n[k] || 0) + X.n[k]; }); Object.keys(X.nFail).forEach(function(k){ bad.push(hh.pool + ' ' + hh.childBU + ' ' + e + ' ' + c.j + ': ' + k + ' ' + X.nFail[k]); }); }); }); });
    return {pass:bad.length === 0 && n.household > 0 && n.money > 0, detail:'checks: ' + Object.keys(n).map(function(k){ return k + ' ' + n[k]; }).join(', ') + '; failures: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  t('v5.3 B3: pooling: partners end every year with equal wealth and the same poverty status under \'household\', and keep their own under \'individual\' (release row, seed 1, Reference)', function(){
    var res = {};
    ['household', 'individual'].forEach(function(pool){ var A = rowsOf('ref', ['release'], {pool:pool}), eq = 0, ne = 0, gs = 0, gd = 0;
      REP_HOOK = function(agents){ HHS.list.forEach(function(H){ if (H.a.length < 2) return; if (H.a[0].wealth === H.a[1].wealth) eq++; else ne++; if (H.a[0]._tbGap === H.a[1]._tbGap) gs++; else gd++; }); };
      try { acctProfile(function(){ tbStudy(A.cf, 1, A.S.P, A.S.o); }); } finally { REP_HOOK = null; }
      res[pool] = {eq:eq, ne:ne, gs:gs, gd:gd}; });
    var H = res.household, I = res.individual;
    return {pass:H.ne === 0 && H.gd === 0 && H.eq > 0 && I.ne > 0, detail:'household: equal wealth ' + H.eq + ', unequal ' + H.ne + '; same status ' + H.gs + ', different ' + H.gd + ' | individual: equal wealth ' + I.eq + ', unequal ' + I.ne}; });
  t('v5.3 B3: the household measures, with every adult living alone, equal the adult measures exactly (below the cost of living, below the official line, below 30 days of basic living; release row and no programme, seeds 1-2, three environments); and with households they count children', function(){
    var bad = [], info = [];
    acctProfile(function(){ ['ref', 'adv', 'st'].forEach(function(e){ var B = rowsOf(e, ['base', 'release'], {});
      CFG.HH_COMP = {coupleKids:0, coupleNoKids:0, singleParent:0, single:1}; var b = tbStudy(B.cf, 2, B.S.P, B.S.o); CFG.HH_COMP = sv0;
      b.forEach(function(r, i){ [['hhCostPY', 'fgt0PY'], ['hhFplPY', 'fplPY'], ['hhBleiPY', 'bOAPy']].forEach(function(q){ for (var k = 0; k < 2; k++){ var x = r._s[q[0]][k], y = r._s[q[1]][k]; if (Math.abs(x - y) > 1e-9) bad.push(e + ' ' + B.cf[i].j + ' ' + q[0] + ' ' + x + ' vs ' + y); } });
        if (r.hhKid !== 0) bad.push('children with every adult alone'); });
      var h = tbStudy(rowsOf(e, ['base'], {}).cf, 1, B.S.P, B.S.o)[0]; if (!(h.hhKid > 0 && h.hhPer > 500)) bad.push(e + ' households count no children'); info.push(e + ' ' + h.hhPer + ' persons, ' + h.hhKid + ' children'); }); });
    return {pass:bad.length === 0, detail:info.join('; ') + '; differences: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  t('v5.3 B3f: what BU can buy (Duke\'s answer d173): under \'hub\' a single adult\'s BU share of the basket adds transport exactly, a household\'s adds transport and childcare, and \'core\' is today\'s list; every identity holds under \'hub\', adults alone and in households (release row and no programme, seed 1, three environments)', function(){
    var bad = [], info = [], sb = BU_SCOPE;
    try { HOUSEHOLDS = Object.assign({}, HH_DEFAULTS); var P = FULL_INTEGRATION; RNG = mulberry32(1 + 700003); var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); }); hhInit(ag, 1);
      var H = HHS.list.filter(function(h){ return h.a.length === 1 && h.kids.some(function(g){ return g < CFG.HH_CARE_AGE; }); })[0], N = H.need, tot = 0; Object.keys(N).forEach(function(k){ tot += N[k]; });
      BU_SCOPE = 'core'; hhYear(ag); var eC = H.a[0]._hhE; BU_SCOPE = 'hub'; hhYear(ag); var eH = H.a[0]._hhE;
      if (Math.abs(eC - (N.food + N.housing + N.medical)/tot) > 1e-12) bad.push('household core share');
      if (Math.abs(eH - (N.food + N.housing + N.medical + N.transport + N.childcare)/tot) > 1e-12) bad.push('household hub share');
      var b = CFG.BASKET; info.push('one adult: ' + ((b.food + b.housing + b.medical)*100).toFixed(1) + '% of the basket -> ' + ((b.food + b.housing + b.medical + b.transport)*100).toFixed(1) + '%; a single parent with ' + H.kids.length + ' child(ren): ' + (eC*100).toFixed(1) + '% -> ' + (eH*100).toFixed(1) + '%');
      BU_SCOPE = 'core'; if (buEss() !== CFG.ESSENTIALS) bad.push('core is not today\'s list'); }
    finally { BU_SCOPE = sb; HHS = null; HOUSEHOLDS = null; }
    var n = 0;
    [null, {}].forEach(function(hh){ ['ref', 'adv', 'st'].forEach(function(e){ var A = rowsOf(e, ['base', 'release'], hh);
      A.cf.forEach(function(c){ c.bs = 'hub'; c.g = Object.assign({}, c.g || {}, ACCT_V53); ACCT = acctNew(); try { acctProfile(function(){ tbStudy([c], 1, A.S.P, A.S.o); }); } finally { var X = ACCT; ACCT = null; }
        Object.keys(X.n).forEach(function(k){ n += X.n[k]; }); Object.keys(X.nFail).forEach(function(k){ bad.push((hh ? 'households ' : 'adults ') + e + ' ' + c.j + ': ' + k + ' ' + X.nFail[k]); }); }); }); });
    return {pass:bad.length === 0, detail:info.join('; ') + '; ' + n + ' identity checks under \'hub\'; problems: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  t('v5.3 B4: households with ageing: the ages drawn at the start (every adult 25-66; a couple is a woman and a man; a mother was 15-49 at each child\'s birth; the spouses\' mean age gap is FG3\'s within 0.8 year; seeds 1-3)', function(){
    var bad = [], g = 0, gN = 0, P = FULL_INTEGRATION, n = P.nAgents, fg = 0, fw = 0;
    CFG.HH_GAP.forEach(function(x){ fg += (x[0] + x[1])/2*(x[2] + x[3]); fw += x[2] + x[3]; }); fg /= fw;
    var ag0 = AGE; AGE = Object.assign({}, AGE_DEFAULTS); HOUSEHOLDS = Object.assign({}, HH_DEFAULTS);
    try { [1, 2, 3].forEach(function(sd){ RNG = mulberry32(sd + 700003); var A = makeLatentPopulation(n).map(function(l){ return instantiateAgent(l, P); });
      hhInit(A, sd); ageInit(A, sd); hhAges(A, sd);
      A.forEach(function(a){ if (!(a.age >= 25 && a.age <= 66) || typeof a._fem !== 'boolean') bad.push('seed ' + sd + ' age ' + a.age); });
      HHS.list.forEach(function(H){ var w = H.a.filter(function(a){ return a._fem; });
        if (H.a.length === 2){ if (w.length !== 1) bad.push('couple with ' + w.length + ' women'); else { g += H.a[0].age + H.a[1].age - 2*w[0].age; gN++; } }
        if (w.length && H.kids.length) H.kids.forEach(function(k){ var b = w[0].age - k; if (b < 15 || b > 49) bad.push('mother ' + w[0].age + ', child ' + k); }); }); }); }
    finally { AGE = ag0; AGS = null; }
    g /= Math.max(1, gN);
    return {pass:bad.length === 0 && Math.abs(g - fg) < 0.8, detail:'husband minus wife: ' + g.toFixed(2) + ' years (FG3 ' + fg.toFixed(2) + ', ' + gN + ' couples); problems: ' + (bad.length ? bad.slice(0, 4).join('; ') : 'none')}; });
  t('v5.3 B4: growing up, entry and births, step by step: a child leaves home at 18, can take a place at 25 (else counted as leaving), childcare stops at 13; a woman gives birth exactly at her age\'s 2024 rate times the partnership multiple, and never after 49', function(){
    var bad = [], P = FULL_INTEGRATION; HOUSEHOLDS = Object.assign({}, HH_DEFAULTS);
    function mk(i){ RNG = mulberry32(i + 700003); var a = instantiateAgent(makeLatentPopulation(1)[0], P); a._ret = false; return a; }
    var w = mk(1), m = mk(2), x = mk(3), u = 0.99;
    w._fem = true; w.age = 30; m._fem = false; m.age = 32; x._fem = false; x.age = 60;
    var H = {a:[w, m], kids:[12, 17], grown:[], id:0}, X = {a:[x], kids:[], grown:[], id:1};
    HHS = {list:[H, X], grown:[], elig:[], nextId:2, rng:function(){ return u; }, st:hhNewSt()}; hhSet(H); hhSet(X);
    if (!(H.need.childcare > 0)) bad.push('childcare at 12');
    hhKids();
    if (H.kids.length !== 1 || H.kids[0] !== 13 || H.grown.length !== 1 || HHS.grown.length !== 1 || HHS.grown[0].age !== 18) bad.push('leaving at 18: ' + JSON.stringify(H.kids));
    if (H.need.childcare !== 0) bad.push('childcare at 13: ' + H.need.childcare);
    for (var y = 0; y < 7; y++) hhGrow();
    if (HHS.elig.length !== 1 || HHS.grown.length !== 0) bad.push('not eligible at 25');
    var b = mk(4); hhDeath(x, b, 1, 1);
    if (b._kin !== H.grown[0] || H.grown[0].agent !== b || HHS.st.entK !== 1 || !b._hh || b._hh.a[0] !== b || !X.gone) bad.push('entry at 25');
    var b2 = mk(5); hhDeath(b, b2, 2, 1); if (HHS.st.entU !== 1 || H.grown[0].agent !== null) bad.push('unrelated entrant, or a dead heir still linked');
    var q = hhAsfr(30)*CFG.HH_FERT_K.couple, k0;
    if (Math.abs(hhAsfr(30) - 0.0937) > 1e-12 || hhAsfr(50) !== 0 || Math.abs(hhAsfr(24) - 0.0558) > 1e-12) bad.push('rates');
    k0 = H.kids.length; u = q*(1 + 1e-9); hhKids(); if (H.kids.length !== k0) bad.push('a birth above the rate');
    w.age = 30; k0 = H.kids.length; u = q*(1 - 1e-9); hhKids(); if (H.kids.length !== k0 + 1 || H.kids[H.kids.length - 1] !== 0) bad.push('no birth below the rate');
    w.age = 50; u = 0; k0 = H.kids.length; hhKids(); if (H.kids.length !== k0) bad.push('a birth at 50');
    var S1 = {a:[w], kids:[], grown:[], id:5}; w.age = 30; HHS.list = [S1]; hhSet(S1); u = hhAsfr(30)*CFG.HH_FERT_K.single*(1 - 1e-9); hhKids(); if (S1.kids.length !== 1 || HHS.st.birthsSg !== 1 || S1.single) bad.push('single woman\'s birth');
    return {pass:bad.length === 0, detail:'problems: ' + (bad.length ? bad.join('; ') : 'none')}; });
  t('v5.3 B5: estates (Duke\'s d169): to the surviving partner (Acre Equity kept for a member of community housing, else paid at the liquid share), else to the children in equal shares (minors\' and absent grown children\'s shares leave the model), debts not inherited, \'leave\' passes nothing; what passes plus what leaves equals the estate', function(){
    var bad = [], P = FULL_INTEGRATION; HOUSEHOLDS = Object.assign({}, HH_DEFAULTS);
    function mk(i){ RNG = mulberry32(i + 700003); var a = instantiateAgent(makeLatentPopulation(1)[0], P); a._ret = false; a.age = 50; return a; }
    function fresh(){ HHS = {list:[], grown:[], elig:[], nextId:10, rng:mulberry32(9), st:hhNewSt()}; }
    function conserved(tag){ var t = HHS.st; if (Math.abs(t.estP + t.estK + t.estO - t.estV) > 1e-6*Math.max(1, t.estV)) bad.push(tag + ': passed + left != estate'); }
    var lq = pthLiquidShare(3);
    [true, false].forEach(function(pth){ fresh(); var a = mk(1), p = mk(2); a.wealth = 10000; a.acreEquity = 5000; a.pthTenure = 3; p.wealth = 2000; p.inPTH = pth; p.acreEquity = pth ? 1000 : 0;
      var H = {a:[a, p], kids:[4], grown:[], id:0}; HHS.list = [H]; hhSet(H); hhDeath(a, mk(3), 1, 1);
      var ew = pth ? 12000 : 12000 + 5000*lq, ee = pth ? 6000 : 0;
      if (Math.abs(p.wealth - ew) > 1e-9 || Math.abs(p.acreEquity - ee) > 1e-9 || H.a.length !== 1 || H.single) bad.push('partner, PTH ' + pth + ': ' + p.wealth + ' ' + p.acreEquity);
      conserved('partner ' + pth); });
    fresh(); var a = mk(1), p = mk(2); a.wealth = -3000; a.acreEquity = 0; p.wealth = 2000; var H = {a:[a, p], kids:[], grown:[], id:0}; HHS.list = [H]; hhSet(H); hhDeath(a, mk(3), 1, 1);
    if (p.wealth !== 2000 || HHS.st.estN !== 0) bad.push('a debt was inherited');
    fresh(); var s = mk(1), g1 = mk(4); s.wealth = 8000; s.acreEquity = 0; g1.wealth = 100; g1.inPTH = false;
    var G = [{age:30, agent:g1}, {age:20, agent:null}], S = {a:[s], kids:[3, 10], grown:G, id:0}; HHS.list = [S]; hhSet(S); hhDeath(s, mk(3), 1, 1);
    if (Math.abs(g1.wealth - 2100) > 1e-9 || HHS.st.orph !== 2 || !S.gone || Math.abs(HHS.st.estK - 2000) > 1e-9 || Math.abs(HHS.st.estO - 6000) > 1e-9) bad.push('children: ' + g1.wealth + ' ' + JSON.stringify(HHS.st));
    conserved('children');
    HOUSEHOLDS = Object.assign({}, HH_DEFAULTS, {estate:'leave'}); fresh(); a = mk(1); p = mk(2); a.wealth = 10000; p.wealth = 2000; H = {a:[a, p], kids:[], grown:[], id:0}; HHS.list = [H]; hhSet(H); hhDeath(a, mk(3), 1, 1);
    if (p.wealth !== 2000 || HHS.st.estO !== 10000 + Math.max(0, +a.acreEquity || 0)) bad.push('leave: ' + p.wealth);
    conserved('leave');
    return {pass:bad.length === 0, detail:'problems: ' + (bad.length ? bad.join('; ') : 'none')}; });
  t('v5.3 B4, B5: households with ageing in full runs: every identity holds (estates to heirs and leaving); families live the same lives in every design (deaths, entries, births, children: release row against no programme); no draw added to the main stream (seed 1, three environments)', function(){
    var bad = [], n = {}, info = [], orig = mulberry32, CK = ['hhPer', 'hhKid', 'hhKid0', 'hhBirthR', 'hhBirthSg', 'hhEntK', 'hhGrOut', 'hhOrph', 'hhMom0', 'hhGap0', 'agDeaths', 'agBorn', 'agRet', 'hhShare_sp', 'hhShare_ck'];
    ['ref', 'adv', 'st'].forEach(function(e){
      [{}, {estate:'leave'}].forEach(function(hh){ var A = rowsOf(e, ['base', 'release'], hh); A.cf.forEach(function(c){ c.ag = true; c.g = Object.assign({}, c.g || {}, ACCT_V53); });
        ACCT = acctNew(); var R; try { acctProfile(function(){ R = tbStudy(A.cf, 1, A.S.P, A.S.o); }); } finally { var X = ACCT; ACCT = null; }
        Object.keys(X.n).forEach(function(k){ n[k] = (n[k] || 0) + X.n[k]; }); Object.keys(X.nFail).forEach(function(k){ bad.push(e + ' ' + (hh.estate || 'heirs') + ': ' + k + ' ' + X.nFail[k]); });
        CK.forEach(function(k){ if (!Object.is(R[0][k], R[1][k])) bad.push(e + ' ' + k + ' ' + R[0][k] + ' vs ' + R[1][k]); }); });
      var cnt = [0, 0];
      [null, {}].forEach(function(hh, q){ var A = rowsOf(e, ['base', 'release'], hh); A.cf.forEach(function(c){ c.ag = true; });
        mulberry32 = function(sd){ var g = orig(sd); if (sd === 1) return function(){ cnt[q]++; return g(); }; return g; };
        try { acctProfile(function(){ tbStudy(A.cf, 1, A.S.P, A.S.o); }); } finally { mulberry32 = orig; } });
      if (cnt[0] !== cnt[1]) bad.push(e + ' main-stream draws ' + cnt[0] + ' vs ' + cnt[1]); info.push(e + ' ' + cnt[0]); });
    return {pass:bad.length === 0 && n.money > 0 && n.household > 0, detail:'checks: ' + Object.keys(n).map(function(k){ return k + ' ' + n[k]; }).join(', ') + '; main-stream draws ' + info.join(', ') + '; problems: ' + (bad.length ? bad.slice(0, 5).join('; ') : 'none')}; });
  t('v5.3 B6: the household part of income shocks: partners\' yearly swings correlate as set (0.5 and -0.5) while each keeps its spread; \'shore\' gives about +0.10 in good years and -0.10 in recession years (Shore 2010); no draw is added to the main stream; every identity holds (release row and no programme, Adverse, seeds 1-3)', function(){
    var bad = [], orig = hhSync, info = [], S = acctRelCfgs('adv');
    function corr(P){ var n = P.length, mx = 0, my = 0, sxy = 0, sxx = 0, syy = 0; P.forEach(function(q){ mx += q[0]/n; my += q[1]/n; }); P.forEach(function(q){ sxy += (q[0] - mx)*(q[1] - my); sxx += (q[0] - mx)*(q[0] - mx); syy += (q[1] - my)*(q[1] - my); }); return {r:sxy/Math.sqrt(sxx*syy), v:sxx/(n - 1), n:n}; }
    function run(shock, seeds, chk){ var P = {c:[], r:[]}; hhSync = function(w){ if (w === 'ptf' && HHS) HHS.list.forEach(function(H){ if (H.a.length === 2 && typeof H.a[0]._shkV === 'number') P[H.a[0]._shkR ? 'r' : 'c'].push([H.a[0]._shkV, H.a[1]._shkV]); }); return orig(w); };
      var cf = ['base', 'release'].map(function(j){ return Object.assign({}, S.cfg.filter(function(x){ return x.j === j; })[0], {hh:{shock:shock}, g:Object.assign({}, S.cfg.filter(function(x){ return x.j === j; })[0].g || {}, ACCT_V53)}); });
      if (chk) ACCT = acctNew(); try { acctProfile(function(){ tbStudy(cf, seeds, S.P, S.o); }); } finally { hhSync = orig; if (chk){ var X = ACCT; ACCT = null; Object.keys(X.nFail).forEach(function(k){ bad.push(shock + ': ' + k + ' failed ' + X.nFail[k]); }); } }
      return P; }
    [0.5, -0.5].forEach(function(rho){ var P = run(rho, 2, false), c = corr(P.c.concat(P.r)); info.push(rho + ': ' + c.r.toFixed(3) + ' over ' + c.n + ' couple-years, spread ' + Math.sqrt(c.v).toFixed(4));
      if (Math.abs(c.r - rho) > 0.08 || Math.abs(Math.sqrt(c.v) - 0.2/Math.sqrt(12)) > 0.006) bad.push('rho ' + rho + ': ' + c.r.toFixed(3) + ', sd ' + Math.sqrt(c.v).toFixed(4)); });
    var Q = run('shore', 3, true), cc = corr(Q.c), cr = corr(Q.r); info.push('shore: good years ' + cc.r.toFixed(3) + ' (' + cc.n + '), recession years ' + cr.r.toFixed(3) + ' (' + cr.n + ')');
    if (Math.abs(cc.r - 0.10) > 0.06 || Math.abs(cr.r + 0.10) > 0.12 || !(cr.n > 500)) bad.push('shore');
    var cnt = [0, 0], om = mulberry32;
    [0, 'shore'].forEach(function(sh, q){ var cf = ['base', 'release'].map(function(j){ return Object.assign({}, S.cfg.filter(function(x){ return x.j === j; })[0], {hh:{shock:sh}}); });
      mulberry32 = function(sd){ var g = om(sd); if (sd === 1) return function(){ cnt[q]++; return g(); }; return g; };
      try { acctProfile(function(){ tbStudy(cf, 1, S.P, S.o); }); } finally { mulberry32 = om; } });
    if (cnt[0] !== cnt[1]) bad.push('main-stream draws ' + cnt[0] + ' vs ' + cnt[1]);
    return {pass:bad.length === 0, detail:info.join('; ') + '; main-stream draws ' + cnt[0] + '; problems: ' + (bad.length ? bad.join('; ') : 'none')}; });
  t('v5.3 B6: the measured EDC is reporting only (switching it on changes no result: every key of the release row and no programme, adults alone and in households, seeds 1-2, three environments); it is 0 for PTH members (no debt interest in these rows), between 0 and 100, and the design target proxy is reported beside it', function(){
    var bad = [], k = 0, info = [];
    ['ref', 'adv', 'st'].forEach(function(e){ [null, {}].forEach(function(hh){ var A = rowsOf(e, ['base', 'release'], hh), B = rowsOf(e, ['base', 'release'], hh); B.cf.forEach(function(c){ c.em = true; });
      var a, b; acctProfile(function(){ a = tbStudy(A.cf, 2, A.S.P, A.S.o); b = tbStudy(B.cf, 2, B.S.P, B.S.o); });
      k += 2*TB_KEYS.length*2; bad = bad.concat(same(a, b, 2).map(function(x){ return e + ' ' + x; }));
      b.forEach(function(r, i){ if (r.edcMPth !== 0 || !(r.edcM >= 0 && r.edcM <= 100) || !(r.edcMagg >= 0 && r.edcMagg <= 100) || !(r.edcProxy > 0)) bad.push(e + ' row ' + i + ' ' + JSON.stringify([r.edcM, r.edcMagg, r.edcMPth, r.edcProxy])); });
      if (e === 'ref') info.push((hh ? 'households' : 'adults') + ': measured ' + b[0].edcM.toFixed(1) + '% -> ' + b[1].edcM.toFixed(1) + '%, proxy ' + b[0].edcProxy.toFixed(1) + '% -> ' + b[1].edcProxy.toFixed(1) + '%'); }); });
    return {pass:bad.length === 0, detail:k + ' values compared; Reference ' + info.join('; ') + '; problems: ' + (bad.length ? bad.slice(0, 5).join(', ') : 'none')}; });
  t('v5.3 B7: household wealth from the SCF (\'scf\'): by household type, the starting median matches the survey\'s within 10% and the normal-score correlation with household wages matches its correlation within 0.1 (seeds 1-20); no draw is added; it refuses to run with the singles reading LATENT.wealth', function(){
    var bad = [], P = FULL_INTEGRATION, n = P.nAgents, T = {coupleKids:[], coupleNoKids:[], singleParent:[], single:[]}, info = [];
    var MED = {coupleKids:272609, coupleNoKids:357505, singleParent:49503, single:74422};
    HOUSEHOLDS = Object.assign({}, HH_DEFAULTS, {wealth:'scf'});
    for (var sd = 1; sd <= 20; sd++){ RNG = mulberry32(sd + 700003); var A = makeLatentPopulation(n).map(function(l){ return instantiateAgent(l, P); }), d0 = RNG(); hhInit(A, sd);
      RNG = mulberry32(sd + 700003); makeLatentPopulation(n); if (RNG() !== d0) bad.push('a construction draw moved');
      HHS.list.forEach(function(H){ var t = H.a.length > 1 ? (H.kids.length ? 'coupleKids' : 'coupleNoKids') : (H.kids.length ? 'singleParent' : 'single'), w = 0, y = 0;
        H.a.forEach(function(a){ w += a.wealth; y += a.wage; }); if (H.a.length > 1 && H.a[0].wealth !== H.a[1].wealth) bad.push('unequal shares'); T[t].push([y, w]); }); }
    function ns(v){ var o = v.map(function(x, i){ return [x, i]; }).sort(function(a, b){ return a[0] - b[0]; }), z = []; o.forEach(function(q, r){ z[q[1]] = normInv((r + 0.5)/v.length); }); return z; }
    Object.keys(T).forEach(function(t){ var L = T[t], ws = L.map(function(q){ return q[1]; }).slice().sort(function(a, b){ return a - b; }), med = ws[Math.floor(ws.length/2)];
      var zy = ns(L.map(function(q){ return q[0]; })), zw = ns(L.map(function(q){ return q[1]; })), c = 0; zy.forEach(function(z, i){ c += z*zw[i]; }); c /= zy.reduce(function(m, z){ return m + z*z; }, 0);
      info.push(t + ' median $' + Math.round(med) + ' (SCF $' + MED[t] + '), correlation ' + c.toFixed(2) + ' (' + CFG.HH_SCF_RHO[t] + ', ' + L.length + ' households)');
      if (Math.abs(med/MED[t] - 1) > 0.10 || Math.abs(c - CFG.HH_SCF_RHO[t]) > 0.1) bad.push(t); });
    var lt0 = LATENT; LATENT = {wealth:0.3}; var threw = false; try { RNG = mulberry32(700004); hhInit(makeLatentPopulation(n).map(function(l){ return instantiateAgent(l, P); }), 1); } catch (e){ threw = true; } finally { LATENT = lt0; }
    if (!threw) bad.push('ran with LATENT.wealth');
    return {pass:bad.length === 0, detail:info.join('; ') + '; problems: ' + (bad.length ? bad.join(', ') : 'none')}; });
  t('v5.3 B7: wages by age (AGE.earn \'cps\'): the curve averages exactly 1 over the population aged 25-66; at the start a wage is its draw times the curve at its age; a birthday moves it by the curve\'s ratio; a new 25-year-old starts at the curve\'s value at 25; \'flat\' changes nothing; no draw is added to the main stream (release row and no programme, seed 1, three environments)', function(){
    var bad = [], ag0 = AGE, P = FULL_INTEGRATION, n = P.nAgents, m = 0, t = 0;
    try { AGE = Object.assign({}, AGE_DEFAULTS, {earn:'cps'});
      CFG.AGE_WEIGHTS.forEach(function(w, i){ m += w*earnF(CFG.ENTRY_AGE + i); t += w; }); if (Math.abs(m/t - 1) > 1e-12) bad.push('mean ' + m/t);
      RNG = mulberry32(700004); var A = makeLatentPopulation(n).map(function(l){ return instantiateAgent(l, P); }), w0 = A.map(function(a){ return a.wage; });
      ageInit(A, 1); ageEarn0(A); A.forEach(function(a, i){ if (Math.abs(a.wage - w0[i]*earnAt(a.age)/earnMean()) > 1e-9*a.wage || a.initialWage !== a.wage) bad.push('start ' + i); });
      var w1 = A.map(function(a){ return a.wage; }), id1 = A.map(function(a){ return a._id; }), g1 = A.map(function(a){ return a.age; });
      RNG = mulberry32(5); ageYear(A, 1, P);
      A.forEach(function(a, i){ if (a._id === id1[i] && !a._ret){ if (Math.abs(a.wage - w1[i]*earnF(g1[i] + 1)/earnF(g1[i])) > 1e-9*a.wage) bad.push('birthday ' + i); }
        else if (a._born === 1 && !(a.wage > 0)) bad.push('newcomer'); });
      AGE = Object.assign({}, AGE_DEFAULTS); if (earnF(30) !== 1 || earnF(60) !== 1) bad.push('flat'); }
    finally { AGE = ag0; AGS = null; }
    var cnt = {}, om = mulberry32;
    ['ref', 'adv', 'st'].forEach(function(e){ [true, {earn:'cps'}].forEach(function(ag, q){ var A = rowsOf(e, ['base', 'release']); A.cf.forEach(function(c){ c.ag = ag; c.g = Object.assign({}, c.g || {}, ACCT_V53); }); var k = e + q; cnt[k] = 0;
      mulberry32 = function(sd){ var g = om(sd); if (sd === 1) return function(){ cnt[k]++; return g(); }; return g; };
      ACCT = acctNew(); try { acctProfile(function(){ tbStudy(A.cf, 1, A.S.P, A.S.o); }); } finally { mulberry32 = om; var X = ACCT; ACCT = null; Object.keys(X.nFail).forEach(function(f){ bad.push(e + ' ' + f + ' failed'); }); } });
      if (cnt[e + 0] !== cnt[e + 1]) bad.push(e + ' main-stream draws ' + cnt[e + 0] + ' vs ' + cnt[e + 1]); });
    return {pass:bad.length === 0, detail:'curve at 25 ' + (earnAt(25)/earnMean()).toFixed(3) + ', 45 ' + (earnAt(45)/earnMean()).toFixed(3) + ', 65 ' + (earnAt(65)/earnMean()).toFixed(3) + '; main-stream draws ' + cnt.ref0 + '; problems: ' + (bad.length ? bad.slice(0, 5).join(', ') : 'none')}; });
  t('v5.3 B7: income-graded spending (row option sg): every adult-year whose income is below its cash cost spends cost x (income / cost)^0.5573 and keeps the rest; none above it; a couple pooled is graded on its totals; every identity holds; no draw is added to the main stream (release row and no programme, adults alone and in households, seed 1, three environments)', function(){
    var bad = [], oa = acctAgent, n = {g:0, u:0}, eps = CFG.CE_SPEND_ELAST, cnt = {}, om = mulberry32;
    acctAgent = function(a, yr){ var c = +a.yrCostUSD || 0, inc = (+a.yrWageUSD || 0) + (+a.yrSSUSD || 0) + (+a.yrUbiUSD || 0), cut = a._grCut || 0;
      if (!SPEND_GRADE){ if (a._grCut) bad.push('a cut with the reading off'); }
      else if (!a._hhPool){ var exp = c > 0 && inc < c ? c - c*Math.pow(Math.max(0, inc)/c, eps) : 0; if (Math.abs(cut - exp) > 1e-9*Math.max(1, c)) bad.push('yr ' + yr + ' cut ' + cut + ' vs ' + exp); if (cut > 0) n.g++; else n.u++; }
      return oa(a, yr); };
    try { ['ref', 'adv', 'st'].forEach(function(e){ [null, {}].forEach(function(hh){ [false, true].forEach(function(sg){ var A = rowsOf(e, ['base', 'release'], hh), k = e + (hh ? 'h' : 'a') + (sg ? 1 : 0); cnt[k] = 0;
      A.cf.forEach(function(c){ if (sg) c.sg = true; c.g = Object.assign({}, c.g || {}, ACCT_V53); });
      acctProfile(function(){ tbStudy(A.cf, 1, A.S.P, A.S.o); });  /* warm the reference-path cache first: only the runs' own draws are counted */
      mulberry32 = function(sd){ var g = om(sd); if (sd === 1) return function(){ cnt[k]++; return g(); }; return g; };
      ACCT = acctNew(); try { acctProfile(function(){ tbStudy(A.cf, 1, A.S.P, A.S.o); }); } finally { mulberry32 = om; var X = ACCT; ACCT = null; Object.keys(X.nFail).forEach(function(f){ bad.push(k + ' ' + f + ' failed ' + X.nFail[f]); }); } }); }); });
      Object.keys(cnt).forEach(function(k){ if (k.slice(-1) === '1' && cnt[k] !== cnt[k.slice(0, -1) + '0']) bad.push(k + ' main-stream draws differ'); }); }
    finally { acctAgent = oa; mulberry32 = om; }
    return {pass:bad.length === 0 && n.g > 0, detail:'adult-years graded ' + n.g + ', not graded ' + n.u + '; main-stream draws ' + cnt.refa0 + '; problems: ' + (bad.length ? bad.slice(0, 5).join(', ') : 'none')}; });
  t('v5.3 B7: FBS50 (row option fb): with each adult\'s lambda kept (dist \'lambda\', scale 1) every result is identical to the rule without it (it only reports); \'fbs50\' maps the lowest, middle and highest lambda draw to $524, $2,357 and $4,191 a month; scale multiplies FBS50; no draw is added (release row and no programme, seeds 1-2, three environments)', function(){
    var bad = [], k = 0, fb0 = FBS50, info = [];
    try { FBS50 = {dist:'fbs50', scale:1}; var lo = fbs50Of(CFG.FBS_LAMBDA_LO), hi = fbs50Of(CFG.FBS_LAMBDA_HI), mid = fbs50Of((CFG.FBS_LAMBDA_LO + CFG.FBS_LAMBDA_HI)/2);
      if (Math.abs(lo - CFG.FBS_HALF_SAT_LO) > 1e-9 || Math.abs(hi - CFG.FBS_HALF_SAT_HI) > 1e-9 || Math.abs(mid - (CFG.FBS_HALF_SAT_LO + CFG.FBS_HALF_SAT_HI)/2) > 1e-9) bad.push('fbs50 map ' + [lo, mid, hi].join(' '));
      FBS50 = {dist:'lambda', scale:2}; if (Math.abs(fbs50Of(0.001) - 2*Math.LN2/0.001) > 1e-9) bad.push('scale');
      info.push('fbs50 map $' + Math.round(hi) + ', $' + Math.round(mid) + ', $' + Math.round(lo)); }
    finally { FBS50 = fb0; }
    ['ref', 'adv', 'st'].forEach(function(e){ var A = rowsOf(e, ['base', 'release']), B = rowsOf(e, ['base', 'release']); B.cf.forEach(function(c){ c.fb = true; });
      var a, b; acctProfile(function(){ a = tbStudy(A.cf, 2, A.S.P, A.S.o); b = tbStudy(B.cf, 2, B.S.P, B.S.o); });
      k += 2*TB_KEYS.length*2; bad = bad.concat(same(a, b, 2).map(function(x){ return e + ' ' + x; }));
      if (!(b[1].fbsAbove > 0 && b[1].fbsAbove <= 100)) bad.push(e + ' fbsAbove ' + b[1].fbsAbove); if (e === 'ref') info.push('Reference: ' + b[1].fbsAbove.toFixed(1) + '% of participant-years at or above their FBS50'); });
    var cnt = [0, 0], om = mulberry32, S = acctRelCfgs('ref');
    [null, {dist:'fbs50'}].forEach(function(fb, q){ var cf = ['base', 'release'].map(function(j){ var c = Object.assign({}, S.cfg.filter(function(x){ return x.j === j; })[0]); if (fb) c.fb = fb; return c; });
      acctProfile(function(){ tbStudy(cf, 1, S.P, S.o); });
      mulberry32 = function(sd){ var g = om(sd); if (sd === 1) return function(){ cnt[q]++; return g(); }; return g; };
      try { acctProfile(function(){ tbStudy(cf, 1, S.P, S.o); }); } finally { mulberry32 = om; } });
    if (cnt[0] !== cnt[1]) bad.push('main-stream draws ' + cnt[0] + ' vs ' + cnt[1]);
    return {pass:bad.length === 0, detail:k + ' values compared; ' + info.join('; ') + '; problems: ' + (bad.length ? bad.slice(0, 5).join(', ') : 'none')}; });
  t('v5.3 B8: spells by household type and adults by age group: with every adult living alone the household spells equal the adult spells exactly (spells counted and first-year exits, release row and no programme, seeds 1-2, three environments); with ageing the age groups cover every adult-year and give 0 without it', function(){
    var bad = [], info = [];
    acctProfile(function(){ ['ref', 'adv', 'st'].forEach(function(e){ var B = rowsOf(e, ['base', 'release'], {}); CFG.HH_COMP = {coupleKids:0, coupleNoKids:0, singleParent:0, single:1};
      var b; try { b = tbStudy(B.cf, 2, B.S.P, B.S.o); } finally { CFG.HH_COMP = sv0; }
      b.forEach(function(r, i){ for (var q = 0; q < 2; q++){ var n = r._s.scN1[q], x = r._s.scX1[q];
        if (r._s.hhSpN[q] !== n || Math.abs(r._s.hhSpEx1[q] - (n ? x/n : 0)) > 1e-12 || r._s.hhSpN_sg[q] !== n) bad.push(e + ' row ' + i + ' seed ' + (q + 1) + ': ' + r._s.hhSpN[q] + ' vs ' + n);
        if (r._s.hhCostA25[q] !== 0 || r._s.hhCostA67[q] !== 0) bad.push(e + ' age groups without ageing'); } });
      if (e === 'ref') info.push('Reference, no programme: ' + b[0].hhSpN.toFixed(0) + ' spells a run, ' + (b[0].hhSpEx1*100).toFixed(0) + '% end after one year'); });
      var A = rowsOf('ref', ['base', 'release'], {}); A.cf.forEach(function(c){ c.ag = true; }); var a = tbStudy(A.cf, 2, A.S.P, A.S.o);
      a.forEach(function(r){ if (!(r.hhCostA25 > 0 && r.hhCostA35 > 0 && r.hhCostA50 > 0)) bad.push('age groups with ageing ' + [r.hhCostA25, r.hhCostA35, r.hhCostA50, r.hhCostA67].join(' ')); });
      info.push('with ageing, no programme, below the cost of living: 25-34 ' + a[0].hhCostA25.toFixed(1) + '%, 35-49 ' + a[0].hhCostA35.toFixed(1) + '%, 50-66 ' + a[0].hhCostA50.toFixed(1) + '%, 67+ ' + a[0].hhCostA67.toFixed(1) + '%'); });
    return {pass:bad.length === 0, detail:info.join('; ') + '; problems: ' + (bad.length ? bad.slice(0, 5).join(', ') : 'none')}; });
  t('v5.3 B10: the v5.3 panel is well formed: REL_V53 carries the accounting corrections (ACCT_V53) and the recorded parts; the page\'s live run and the panel share relMainCfgs; every reading paired with its own no-programme run names one that exists; row names are unique; each attribution row differs from the main row in one part only', function(){
    var bad = [], R = releaseRowsV53(SPEND_SOURCED), B = releaseBasesV53(SPEND_SOURCED), bj = {}, seen = {}, main = R.filter(function(r){ return r.j === 'release'; })[0];
    if (JSON.stringify(REL_V53.g) !== JSON.stringify(ACCT_V53)) bad.push('corrections');
    if (REL_V53.bs !== 'hub' || !REL_V53.sg || REL_V53.hh.wealth !== 'scf' || REL_V53.hh.shock !== 'shore' || REL_V53.hh.childBU !== 0.25 || REL_V53.hh.pool !== 'household') bad.push('main-row parts');
    var C = relMainCfgs(tbPresets(FULL_INTEGRATION)); if (!C[0].hh || !C[0].sg || C[1].bs !== 'hub' || !C[1].hh || !C[1].sg || !C[1].g) bad.push('relMainCfgs');
    B.forEach(function(b){ bj[b.j] = 1; });
    R.concat(B).forEach(function(r){ if (seen[r.j]) bad.push('duplicate ' + r.j); seen[r.j] = 1; });
    R.forEach(function(r){ if (r.bk && !bj[r.bk]) bad.push(r.j + ' pairs with missing ' + r.bk); });
    var A = R.filter(function(r){ return r.k === 'a'; }); A.forEach(function(r){ var dk = Object.keys(r.v).filter(function(k){ return JSON.stringify(r.v[k]) !== JSON.stringify(main.v[k]); }).concat(Object.keys(main.v).filter(function(k){ return !(k in r.v); }));
      if (dk.length !== 1) bad.push(r.j + ' differs in ' + dk.join(',')); });
    return {pass:bad.length === 0 && A.length >= 10, detail:R.length + ' rows (' + A.length + ' attribution rows), ' + B.length + ' no-programme pairs; problems: ' + (bad.length ? bad.join('; ') : 'none')}; });
  t('v5.3 B10 (plan A5): the paired effect run by run: pairedShares counts the runs where the programme does better (D < 0) and worse (D > 0) on the same seed, and the percentiles of D; a measure missing from either run is left out', function(){
    var r = {_s:{pov:[1, 2, 3, 4, 5], fgt0PY:[1, 1, 1, 1, 1]}}, b = {_s:{pov:[2, 2, 1, 5, 6], fgt0PY:[1, 1, 1, 1, 1]}}, o = pairedShares(r, b), q = o.pov;  /* D = -1, 0, 2, -1, -1 */
    var ok = q.n === 5 && q.better === 60 && q.worse === 20 && q.p50 === -1 && q.p10 === -1 && Math.abs(q.p90 - 1.2) < 1e-9 && o.fgt0PY.better === 0 && o.fgt0PY.worse === 0 && !('bOAPy' in o);
    return {pass:ok, detail:'better ' + q.better + '%, worse ' + q.worse + '%, D percentiles ' + [q.p10, q.p50, q.p90].join(' / ')}; });
  return out;
}
Object.assign(module.exports, { hhUnitSuite, hhInit, hhNeed, setHouseholds:function(x){ HOUSEHOLDS = x; }, HH_DEFAULTS, HH_KEYS, HH_LIFE_KEYS, setHHTrace:function(x){ HH_TRACE = x; }, EDC_KEYS, setEdcMeasure:function(x){ EDC_MEASURE = !!x; }, FBS_KEYS });
/* v5.4 (Oct 7, 2026; dev/reports/v5-21-v54-design.md): the round's unit tests. Harness-only. */
function v54UnitSuite(){
  var out = [];
  function t(name, fn){ try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); } }
  function near(x, y){ return Math.abs(x - y) < 1e-9; }
  t('risk: drawdown is the largest fall from an earlier peak', function(){ var a = rkDraw([1, 3, 2, 5, 1, 4]), b = rkDraw([1, 2, 3]), c = rkDraw([-5, -9, 0, -2]);
    return {pass:a === 4 && b === 0 && c === 4, detail:a + ' ' + b + ' ' + c}; });
  t('risk: re-entry within k years counts each exit once, over exits with k years observed', function(){
    var H = [{c:[1, 0, 1, 0, 0, 0, 0]}, {c:[1, 0, 0, 0, 1, 0, 0]}, {c:[0, 0, 0, 0, 0, 0, 0]}], r = rkReentry(H, 'c', [1, 3]);
    /* exits: person 1 at years 1 and 3, person 2 at years 1 and 5. k=1: exits with e+1<7: all four; re-entered next year: person 1's first. k=3: exits with e+3<7: 1, 3 (p1), 1 (p2); re-entered: p1 year 1 (by 2), p2 year 1 (by 4) */
    return {pass:near(r[0], 25) && near(r[1], 200/3), detail:r.join(', ')}; });
  t('risk: income shocks and recovery', function(){ var o = {}, w = [0, 0, 0, 0, 0, 0];
    tbRiskRes([{w:w, b:[60, 20, 30, 60, 60, 60], y:[100, 70, 90, 100, 100, 100], c:[0, 0, 0, 0, 0, 0], f:[0, 0, 0, 0, 0, 0]}], o);
    /* one shock at year 1 (70 < 80), income back at year 3 (2 years), BLEI back at year 3 */
    return {pass:near(o.rkEv, 100/6) && o.rkRec1 === 0 && o.rkRec3 === 100 && o.rkRec5 === 0 && o.rkRecM === 2 && o.rkRecB3 === 100 && near(o.rkDdB, 40), detail:JSON.stringify(o)}; });
  t('risk: reporting only (the switch changes no result of the run)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G);
    try { var M = relMainCfgs(PR, true), C = [M[0], M[1], Object.assign({}, M[0], {v54:{rk:true}}), Object.assign({}, M[1], {v54:{rk:true}})].map(function(c, i){ return i % 2 ? c : Object.assign(c, {sc:SPEND_SOURCED}); });
      var R = tbStudy(C, 2, P, Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY)), bad = [];
      TB_KEYS.forEach(function(k){ if (R[0][k] !== R[2][k] && !(isNaN(R[0][k]) && isNaN(R[2][k]))) bad.push('base ' + k); if (R[1][k] !== R[3][k] && !(isNaN(R[1][k]) && isNaN(R[3][k]))) bad.push('prog ' + k); });
      return {pass:bad.length === 0 && R[3].rkEv !== undefined && R[1].rkEv === undefined && RISK_MEASURE === false, detail:bad.slice(0, 5).join(', ')}; }
    finally { resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; } });
  function v54Study(env, rows, seeds, nA){  /* the v5.3 main row and its no-programme run per v54 option set, as dev/tools/v54_check.js runs them */
    var P = Object.assign({}, {ref:FULL_INTEGRATION, adv:ADVERSE_REFERENCE, st:STRESS_TEST}[env], nA ? {nAgents:nA} : {}), PR = tbPresets(P), cfg = [];
    rows.forEach(function(o){ var M = relMainCfgs(PR, true); cfg.push(Object.assign(M[0], {sc:SPEND_SOURCED}, o ? {v54:o} : {}), Object.assign(M[1], o ? {v54:o} : {})); });
    return acctProfile(function(){ return tbStudy(cfg, seeds, P, Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY)); }); }
  function same(A, B){ var bad = []; TB_KEYS.forEach(function(k){ if (A[k] !== B[k] && !(isNaN(A[k]) && isNaN(B[k]))) bad.push(k); }); return bad; }
  t('job loss: the spell-length draw inverts the CPS survival curve (2.5 weeks at least; 9.5 and 20.5 weeks at their measured shares; longer as the draw falls)', function(){
    var s = CFG.EMPL_S.n, a = emplWeeks(1, false), b = emplWeeks(s[0], false), c = emplWeeks(s[1], false), d = emplWeeks(s[1]*Math.exp(-1), false), e = emplWeeks(0.3, true) > emplWeeks(0.3, false);
    return {pass:near(a, 2.5) && near(b, 9.5) && near(c, 20.5) && near(d, 20.5 + s[2]) && e, detail:[a, b, c, d].map(function(x){ return x.toFixed(3); }).join(', ')}; });
  t('job loss: with no chance of losing a job, no pay cut and no insurance, every result is the run without the switch (Reference: no recessions, no automation)', function(){
    var p0 = CFG.EMPL_P, p1 = CFG.EMPL_P_REC; CFG.EMPL_P = 0; CFG.EMPL_P_REC = 0;
    try { var R = v54Study('ref', [null, {empl:{cut:0, ui:false, auto:'pay'}}], 2, 80), b = same(R[0], R[2]).concat(same(R[1], R[3]));
      return {pass:b.length === 0 && R[3].emUrate === 0 && EMPL === null, detail:b.slice(0, 5).join(', ')}; }
    finally { CFG.EMPL_P = p0; CFG.EMPL_P_REC = p1; } });
  t('job loss: the measured rates come through (Adverse: spells, weeks, insurance as a share of pay lost, the pay cut), the same in both runs, and the books balance', function(){
    var A0 = ACCT; ACCT = acctNew();
    try { var R = v54Study('adv', [{empl:{}}], 3, 120), B = R[0], M = R[1], nF = Object.keys(ACCT.nFail).reduce(function(s, k){ return s + ACCT.nFail[k]; }, 0), nN = Object.keys(ACCT.n).reduce(function(s, k){ return s + ACCT.n[k]; }, 0);
      var ok = B.emSpells > 6 && B.emSpells < 16 && B.emWeeks > 8 && B.emWeeks < 20 && B.emUI > 3 && B.emUI < 12 && B.emCut > 6 && B.emCut < 14 && B.emAuto > 0 && B.emSpells === M.emSpells && nF === 0 && nN > 0;
      return {pass:ok, detail:'spells ' + B.emSpells.toFixed(2) + ' / 100 adult-years, weeks ' + B.emWeeks.toFixed(1) + ', UI ' + B.emUI.toFixed(1) + '% of pay lost, cut ' + B.emCut.toFixed(1) + '%, automation ' + B.emAuto.toFixed(2) + '; identity checks ' + nN + ', failures ' + nF + (nF ? ' ' + JSON.stringify(ACCT.nFail) : '')}; }
    finally { ACCT = A0; } });
  t('PTH balance sheet: homes - debt = members\' equity + community equity for every home every year, leavers are replaced, and the no-programme run is untouched (Reference)', function(){
    var A0 = ACCT; ACCT = acctNew();
    try { var R = v54Study('ref', [null, {pthb:{}}], 3, 150), b = same(R[0], R[2]), nF = Object.keys(ACCT.nFail).reduce(function(s, k){ return s + ACCT.nFail[k]; }, 0), nB = ACCT.n['pth-books'] || 0, M = R[3];
      return {pass:b.length === 0 && nF === 0 && nB > 0 && M.pbExit > 3 && M.pbExit < 9 && M.pbFill === 100 && Math.abs(M.pbV - M.pbD - M.pbME - M.pbCE) < 1e-6*M.pbV,
        detail:'base keys differing: ' + (b.slice(0, 3).join(', ') || 'none') + '; home checks ' + nB + ', identity failures ' + nF + '; exits ' + M.pbExit.toFixed(2) + ' per 100 member-years; end value / debt / members / community $' + [M.pbV, M.pbD, M.pbME, M.pbCE].map(Math.round).join(' / ')}; }
    finally { ACCT = A0; } });
  t('PTF by sector: the cut is food and utilities at the Hub\'s epsilons with the other sectors at zero (about 6-8% of the basket), larger when the other sectors are cut, members leave at the moving rate, and the no-programme run is untouched (Reference)', function(){
    var R = v54Study('ref', [null, {ptfs:{}}, {ptfs:{other:0.25}}, {ptfs:{leave:0}}], 2, 150), b = same(R[0], R[2]).concat(same(R[0], R[4]));
    return {pass:b.length === 0 && R[3].pfCut > 5 && R[3].pfCut < 9 && R[5].pfCut > R[3].pfCut + 5 && R[7].pfLeave === 0 && R[3].pfLeave > 0,
      detail:'cut ' + R[3].pfCut.toFixed(2) + '% / ' + R[5].pfCut.toFixed(2) + '% (other sectors 25%); leavers a year ' + R[3].pfLeave.toFixed(2) + ' / ' + R[7].pfLeave + '; base keys differing: ' + (b.slice(0, 3).join(', ') || 'none')}; });
  t('disaster: the same households are hit in both runs, the books balance, and with no one hit every result is the run without the switch (Adverse)', function(){
    var A0 = ACCT; ACCT = acctNew();
    try { var R = v54Study('adv', [null, {dis:{share:0}}, {dis:{}}], 2, 120), b = same(R[0], R[2]).concat(same(R[1], R[3])), nF = Object.keys(ACCT.nFail).reduce(function(s, k){ return s + ACCT.nFail[k]; }, 0);
      return {pass:b.length === 0 && nF === 0 && R[4].dsHit > 15 && R[4].dsHit < 35 && R[4].dsHit === R[5].dsHit && R[4].fgt0PY !== R[0].fgt0PY,
        detail:'keys differing with no one hit: ' + (b.slice(0, 3).join(', ') || 'none') + '; hit ' + R[4].dsHit.toFixed(1) + '% / ' + R[5].dsHit.toFixed(1) + '%; identity failures ' + nF}; }
    finally { ACCT = A0; } });
  t('v5.4 step 9: the v5.4 panel is well formed: REL_V54 carries the recorded parts (not the disaster); relMainCfgs carries them in both runs (relMainCfgs(PR, true) is v5.3\'s); every row and no-programme pair carries them; the round\'s readings differ from the main row in the v54 switches only; pairs exist; names are unique; the page\'s live run equals the panel\'s main row (Reference, 2 seeds, 60 adults)', function(){
    var bad = [], V = REL_V54.v54, R = releaseRowsV54(SPEND_SOURCED), B = releaseBasesV54(SPEND_SOURCED), bj = {}, seen = {}, main = R.filter(function(r){ return r.j === 'release'; })[0], PR = tbPresets(FULL_INTEGRATION);
    if (!V.rk || !V.empl || !V.pthb || !V.ptfs || V.dis) bad.push('REL_V54 parts');
    var C = relMainCfgs(PR), C3 = relMainCfgs(PR, true); if (C[0].v54 !== V || C[1].v54 !== V || C3[0].v54 || C3[1].v54 || n1Row(PR, 'framework', main.v).v54 !== V) bad.push('relMainCfgs / n1Row');
    B.forEach(function(b){ bj[b.j] = 1; if (!b.v.v54 || !b.v.v54.rk) bad.push('base ' + b.j + ' without v54'); });
    R.concat(B).forEach(function(r){ if (seen[r.j]) bad.push('duplicate ' + r.j); seen[r.j] = 1; if (!r.v.v54) bad.push(r.j + ' without v54'); });
    R.forEach(function(r){ if (r.bk && !bj[r.bk]) bad.push(r.j + ' pairs with missing ' + r.bk); });
    ['v53', 'cut0', 'cut20', 'autopay', 'pthbold', 'ptfs25', 'dis'].forEach(function(j){ var r = R.filter(function(x){ return x.j === j; })[0]; if (!r){ bad.push('missing ' + j); return; }
      var dk = Object.keys(r.v).filter(function(k){ return JSON.stringify(r.v[k]) !== JSON.stringify(main.v[k]); }); if (dk.join() !== 'v54') bad.push(j + ' differs in ' + dk.join(',')); });
    if (JSON.stringify(R.filter(function(x){ return x.j === 'v53'; })[0].v.v54) !== '{"rk":true}') bad.push('v53 row');
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60}), PS = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), d = [];
    try { var M = relMainCfgs(PS), so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY);
      var X = tbStudy([Object.assign(M[0], {sc:SPEND_SOURCED}), M[1]], 2, P, so), Y = tbStudy([Object.assign({p:PS.baseline()}, {sc:SPEND_SOURCED, hh:HH_V53, sg:true, g:ACCT_V53, em:true, fb:true, v54:V}), n1Row(PS, 'framework', main.v)], 2, P, so);
      TB_KEYS.concat(RISK_KEYS, EMPL_KEYS).forEach(function(k){ [0, 1].forEach(function(i){ if (X[i][k] !== Y[i][k] && !(isNaN(X[i][k]) && isNaN(Y[i][k]))) d.push(i + ':' + k); }); });
      if (!(X[1].emUrate > 0) || !(X[1].pbV > 0) || !(X[1].pfCut > 0)) d.push('parts not on'); }
    finally { resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:bad.length === 0 && d.length === 0, detail:R.length + ' rows, ' + B.length + ' no-programme pairs; problems: ' + (bad.concat(d).slice(0, 8).join('; ') || 'none')}; });
  t('community layer (S37): one community equals the layer off; without PTF it changes nothing; with zones it places members together', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60}), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), d = [];
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), M = relMainCfgs(tbPresets(P)).map(function(c){ return Object.assign(c, {sc:SPEND_SOURCED}); });
      var noF = JSON.parse(JSON.stringify(M[1])); noF.p.ptf = false;
      var R = tbStudy([M[0], M[1], noF, Object.assign({}, M[0], {cl:{}}), Object.assign({}, M[1], {cl:{}}), Object.assign(JSON.parse(JSON.stringify(noF)), {cl:{k:10}})], 2, P, so);
      [[0, 3, 'none'], [1, 4, 'one community'], [2, 5, 'no PTF']].forEach(function(q){ TB_KEYS.concat(PTFS_KEYS).forEach(function(k){ if (R[q[0]][k] !== R[q[1]][k] && !(isNaN(R[q[0]][k]) && isNaN(R[q[1]][k]))) d.push(q[2] + ' ' + k); }); });
      if (R[4].clN !== 1 || R[0].clN !== undefined) d.push('keys: ' + R[4].clN + ' ' + R[0].clN);
      var P4 = Object.assign({}, FULL_INTEGRATION, {nAgents:400}), M4 = relMainCfgs(tbPresets(P4)), Z = tbStudy([Object.assign(M4[1], {cl:{}})], 1, P4, so)[0];
      if (!(Z.clN === 4 && Z.clZ >= 1 && Z.clHi > 0)) d.push('zones: ' + Z.clN + ' ' + Z.clZ + ' ' + Z.clHi); }
    finally { resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:d.length === 0 && COMM === null && CMS === null, detail:d.slice(0, 6).join('; ') || 'ok'}; });
  t('coverage and adequacy (S6): the switch with nothing set equals off; the status rule leaves the no-programme row unchanged; the ineligible never receive the BU; automatic distribution pays every eligible adult', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60}), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), d = [];
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), M = relMainCfgs(tbPresets(P)).map(function(c){ return Object.assign(c, {sc:SPEND_SOURCED}); });
      var cp = function(c, x){ return Object.assign(JSON.parse(JSON.stringify(c)), x); };
      var R = tbStudy([M[0], M[1], cp(M[0], {c22:{}}), cp(M[1], {c22:{}}), cp(M[0], {c22:{u:0.3}}), cp(M[1], {c22:{u:1}}), cp(M[1], {c22:{auto:true}}), cp(M[1], {c22:{u:0.3, auto:true}})], 2, P, so);
      [[0, 2, 'none, switch on'], [1, 3, 'main, switch on'], [0, 4, 'none, u 0.3']].forEach(function(q){ TB_KEYS.forEach(function(k){ if (R[q[0]][k] !== R[q[1]][k] && !(isNaN(R[q[0]][k]) && isNaN(R[q[1]][k]))) d.push(q[2] + ' ' + k); }); });
      if (R[0].c22PY !== undefined || R[3].c22PY === undefined) d.push('keys');
      if (!(R[3].elN === 0 && R[4].elN > 0 && R[4].buPY === 0 && R[2].buPY === 0)) d.push('none row: ' + R[4].elN + ' ' + R[4].buPY);
      if (!(R[5].elN === 100 && R[5].buPY === 0 && R[5].c22PY === 0 && R[5].jnP19 === 0)) d.push('u 1: ' + R[5].elN + ' ' + R[5].buPY);
      if (!(R[6].buPY === 100 && R[6].buPY > R[3].buPY)) d.push('auto: ' + R[6].buPY + ' against ' + R[3].buPY);
      if (!(Math.abs(R[7].buPY + R[7].elN - 100) < 1e-9)) d.push('auto with u: ' + R[7].buPY + ' + ' + R[7].elN);
      if (Math.abs(c22NeedsBU() - CFG.LIVING_WAGE_ANNUAL*(CFG.BASKET.food + CFG.BASKET.housing + CFG.BASKET.medical)/12) > 1e-9) d.push('needs level');
      var sg = cp(M[1], {c22:{auto:true, idx:'needs'}}); delete sg.hh; sg.p = Object.assign({}, sg.p, {bu:c22NeedsBU()});  /* amendment 1: adults alone, BU at the needs level and indexed to them: every adult-year covered (no loss to rounding) */
      var Sg = tbStudy([sg], 2, P, so)[0]; if (!(Sg.c22PY === 100 && Sg.buPY === 100)) d.push('needs level, adults alone: ' + Sg.c22PY + ' ' + Sg.buPY); }
    finally { resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:d.length === 0 && C22 === null && C22S === null, detail:d.slice(0, 6).join('; ') || 'ok'}; });
  t('cost-of-living line (S14): a row at another line moves only that row; the line, basket, household ratios, childcare and project pay come back exactly; the needs level follows the line', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60}), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), d = [];
    var snap = function(){ return JSON.stringify([CFG.LIVING_WAGE_ANNUAL, CFG.BASKET, CFG.HH_RATIO, CFG.HH_CHILDCARE, PROJ_DEFAULTS.pay]); }, s0 = snap(), bR = CFG.BASKET, rR = CFG.HH_RATIO, cR = CFG.HH_CHILDCARE;
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), M = relMainCfgs(tbPresets(P)).map(function(c){ return Object.assign(c, {sc:SPEND_SOURCED}); });
      var cp = function(c, x){ return Object.assign(JSON.parse(JSON.stringify(c)), x); };
      var A = tbStudy([M[0], M[1]], 2, P, so), R = tbStudy([cp(M[1], {lw:'ext'}), M[0], M[1], cp(M[0], {lw:'bea'})], 2, P, so);
      [[0, 1, 'none'], [1, 2, 'main']].forEach(function(q){ TB_KEYS.forEach(function(k){ if (A[q[0]][k] !== R[q[1]][k] && !(isNaN(A[q[0]][k]) && isNaN(R[q[1]][k]))) d.push(q[2] + ' after a row at another line: ' + k); }); });
      if (!(R[0].cost !== A[1].cost && R[3].fgt0PY !== A[0].fgt0PY)) d.push('the line moved nothing');
      if (snap() !== s0 || CFG.BASKET !== bR || CFG.HH_RATIO !== rR || CFG.HH_CHILDCARE !== cR || LW !== null) d.push('not restored');
      var sv = lwSet('ext'), L = CFG.LW_SETS.ext, n = c22NeedsBU(); lwReset(sv);
      if (Math.abs(n - L.L*(L.basket.food + L.basket.housing + L.basket.medical)/12) > 1e-9) d.push('needs level at the line: ' + n);
      var bs = 0; Object.keys(CFG.LW_SETS).forEach(function(k){ var b = CFG.LW_SETS[k].basket; bs = Math.max(bs, Math.abs(CFG.BASKET_KEYS.reduce(function(a, j){ return a + b[j]; }, 0) - 1)); });
      if (bs > 1e-9) d.push('a line set\'s shares do not sum to 1: ' + bs);
      var th = false; try { lwSet('none'); } catch (e){ th = true; } if (!th) d.push('an unknown line was accepted'); }
    finally { resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:d.length === 0 && LW === null && snap() === s0, detail:d.slice(0, 6).join('; ') || 'ok'}; });
  return out;
}
/* Session 2a (Oct 13, 2026; dev/reports/v5-25-health-today.md): the health setting's tests. */
function healthUnitSuite(){
  var out = [];
  function t(name, fn){ try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); } catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); } }
  function near(x, y, e){ return Math.abs(x - y) < (e || 1e-9); }
  t('health: the shared income test and the Medicaid limits (HHS 2025 guideline; expansion 138%, non-expansion parents 40.5%, adults without children 0, children 255%)', function(){
    var a = incomeTest(1, 0, 15650), b = incomeTest(2, 1, 15650 + 2*5500), c = incomeTest(0, 0, 0);
    var m = [medicaidEligible(1.38, false, false, true), !medicaidEligible(1.39, false, false, true), medicaidEligible(0.405, false, true, false), !medicaidEligible(0.41, false, true, false), !medicaidEligible(0.01, false, false, false), medicaidEligible(2.55, true, true, false), !medicaidEligible(2.56, true, true, true)];
    return {pass:near(a.ratio, 1) && b.n === 3 && near(b.ratio, 1) && c.n === 1 && m.every(Boolean), detail:a.ratio + ' ' + b.ratio + ' ' + JSON.stringify(m)}; });
  t('health: out-of-pocket rules (deductible, 20% coinsurance, limits, cost-sharing reductions; Medicaid none; uninsured the whole bill)', function(){
    var v = [hlOop('esi', 1000, 3), hlOop('esi', 11886, 3), hlOop('esi', 1e6, 3), hlOop('mkt', 1e6, 1.5), hlOop('mkt', 1e6, 2.5), hlOop('mkt', 1e6, 0.5), hlOop('mcaid', 5e4, 0.5), hlOop('unins', 5e4, 0.5), hlOop('mcare', 1e6, 1)];
    var w = [1000, 3886, 9200, 3050, 9200, 9200, 0, 5e4, 9350];
    return {pass:v.every(function(x, i){ return near(x, w[i]); }) && near(hlPct(1.2), 0.021) && near(hlPct(3.5), 0.0996) && near(hlPct(1.75), (0.0419 + 0.0660)/2), detail:v.join(', ')}; });
  t('health: the need multipliers average 1 over adults and keep MEPS\'s ratio (57% of spending for 25.9% of adults); the age figures', function(){
    var k = hlK(), r = (0.57/0.259)/(0.43/0.741);
    return {pass:near(0.259*k.c + 0.741*k.n, 1) && near(k.c/k.n, r) && near(hlMu(30), 6669*15474/12530) && near(hlMu(10), 4217*15474/12530) && near(hlMu(undefined), 9154*15474/12530) && near(hlMu(90), 35995*15474/12530), detail:k.n.toFixed(4) + ' ' + k.c.toFixed(4)}; });
  t('health: no draw on the main stream (8 per adult-year), needs the same in the programme and no-programme runs, off leaves the run unchanged', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60, years:6}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), mb0 = mulberry32, cnt = [0, 0], which = 0, d = [];
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), M = relMainCfgs(PR), M2 = relMainCfgs(PR);
      var Z = tbStudy([Object.assign(relMainCfgs(PR)[0], {sc:SPEND_SOURCED}), relMainCfgs(PR)[1]], 3, P, so, 3);  /* uncounted first: it also builds the cached supply path */
      mulberry32 = function(sd){ var g = mb0(sd); return sd === 3 ? function(){ cnt[which]++; return g(); } : g; };
      var X = tbStudy([Object.assign(M[0], {sc:SPEND_SOURCED}), M[1]], 3, P, so, 3); which = 1;
      var Y = tbStudy([Object.assign(M2[0], {sc:SPEND_SOURCED, hl:{}}), Object.assign(M2[1], {hl:{}})], 3, P, so, 3);
      mulberry32 = mb0;
      TB_KEYS.forEach(function(k){ [0, 1].forEach(function(i){ if (X[i][k] !== Z[i][k] && !(isNaN(X[i][k]) && isNaN(Z[i][k]))) d.push(i + ':' + k); }); });
      if (!(Y[0].hlNeed > 0) || Y[0].hlNeed !== Y[1].hlNeed) d.push('needs differ: ' + Y[0].hlNeed + ' / ' + Y[1].hlNeed);
      if (Y[1].hlEsi === undefined || X[1].hlEsi !== undefined) d.push('health keys');
      if (!(Math.abs(Y[0].hlKap - Y[1].hlKap) < 1e-12)) d.push('calibration differs between the runs'); }
    finally { mulberry32 = mb0; resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    /* two rows, each a one-year run for the tax rate and the six-year run: 8 x 60 x (1 + 6) x 2 */
    return {pass:cnt[0] === 2*8*60*7 && cnt[1] === cnt[0] && d.length === 0, detail:'main-stream draws ' + cnt.join(' / ') + ' (off / on; expected ' + 2*8*60*7 + '); problems: ' + (d.slice(0, 6).join('; ') || 'none')}; });
  t('health: the calibration puts the expected bill on the basket line in year 0 (by household type)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:200, years:1}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), r;
    try { var M = relMainCfgs(PR); r = tbStudy([Object.assign(M[0], {sc:SPEND_SOURCED, hl:{}})], 1, P, Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY))[0]; }
    finally { resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    /* one year's realised bills scatter around the line; their mean over 200 adults lands within 15% of it, and the factor is positive and finite */
    return {pass:r.hlKap > 0 && isFinite(r.hlKap) && Math.abs(r.hlPaid/r.hlLine - 1) < 0.15, detail:'factor ' + r.hlKap.toFixed(3) + '; bill / line ' + (r.hlPaid/r.hlLine).toFixed(3)}; });
  t('health B: single payer before its start year is today\'s system; under it, the three cases order as the preprint does (central < cautious < today < costs run higher), the tax is positive, waits are a share, and the main stream keeps 8 draws per adult-year', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:80, years:4}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), mb0 = mulberry32, cnt = 0, d = [], R, R1;
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), b = function(hl){ return Object.assign(relMainCfgs(PR)[0], {sc:SPEND_SOURCED, hl:hl}); };
      R1 = tbStudy([b({}), b({set:'B', start:9})], 2, P, so);  /* B never starts within the run: identical to A */
      TB_KEYS.concat(HL_KEYS).forEach(function(k){ if (R1[0][k] !== R1[1][k] && !(isNaN(R1[0][k]) && isNaN(R1[1][k]))) d.push('before start: ' + k); });
      mulberry32 = function(sd){ var g = mb0(sd); return sd === 2 ? function(){ cnt++; return g(); } : g; };
      R = tbStudy([b({set:'B'}), b({set:'B', cs:'cautious'}), b({set:'B', cs:'high'})], 2, P, so, 2); mulberry32 = mb0;
      if (!(R[0].hlSB < R[1].hlSB && R[1].hlSB < R[0].hlSA && R[0].hlSA < R[2].hlSB)) d.push('case order ' + [R[0].hlSB, R[1].hlSB, R[0].hlSA, R[2].hlSB].map(Math.round).join(' '));
      R.forEach(function(r, i){ if (!(r.hlRate > 0) || !(r.hlWait >= 0 && r.hlWait < 100) || !(r.hlTax > 0) || !(r.hlBack > 0)) d.push('case ' + i + ': rate ' + r.hlRate + ', wait ' + r.hlWait); }); }
    finally { mulberry32 = mb0; resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:d.length === 0 && cnt === 3*8*80*(1 + 4), detail:'main-stream draws ' + cnt + ' (expected ' + 3*8*80*5 + '); public plan per person-year ' + (R ? R.map(function(r){ return Math.round(r.hlSB); }).join(' / ') + ' against today\'s ' + Math.round(R[0].hlSA) : '') + '; problems: ' + (d.slice(0, 6).join('; ') || 'none')}; });
  /* Session 2b (Oct 13, 2026; dev/reports/v5-27-health-financing.md): setting C, the benefit cliff, and PTF's health-sector cut under single payer. */
  t('health C: with no payment gap and no selection, setting C costs what setting B costs; at the defaults it costs more, pays private plans, and keeps 8 main-stream draws per adult-year; the cliff is positive under A and 0 in the years under B and C (their figure is year 0\'s, under today\'s system: here 1 year of 4)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:80, years:4}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), mb0 = mulberry32, cnt = 0, d = [], R;
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), b = function(hl){ return Object.assign(relMainCfgs(PR)[0], {sc:SPEND_SOURCED, hl:hl}); };
      mulberry32 = function(sd){ var g = mb0(sd); return sd === 2 ? function(){ cnt++; return g(); } : g; };
      R = tbStudy([b({set:'B'}), b({set:'C', gap:0, sel:0}), b({set:'C'}), b({})], 2, P, so, 2); mulberry32 = mb0;
      if (Math.abs(R[1].hlSB/R[0].hlSB - 1) > 1e-9 || R[1].fgt0PY !== R[0].fgt0PY) d.push('C at par differs from B: ' + R[0].hlSB + ' / ' + R[1].hlSB);
      if (!(R[2].hlSB > R[0].hlSB && R[2].hlXtra > 0 && R[2].hlPriv > 20 && R[2].hlPriv < 80 && R[2].hlRate > R[0].hlRate)) d.push('C at the defaults: ' + [R[2].hlSB, R[2].hlXtra, R[2].hlPriv, R[2].hlRate].map(Math.round).join(' '));
      if (!(R[3].hlCliff > 0 && R[3].hlCliffD > 0) || !(R[0].hlCliff < R[3].hlCliff/2) || !(R[2].hlCliff < R[3].hlCliff/2) || !(R[0].hlCliffN > 0)) d.push('cliff ' + [R[3].hlCliff, R[0].hlCliff, R[2].hlCliff, R[0].hlCliffN].join(' ')); }
    finally { mulberry32 = mb0; resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:d.length === 0 && cnt === 4*8*80*(1 + 4), detail:'main-stream draws ' + cnt + ' (expected ' + 4*8*80*5 + '); plan per person-year B / C at par / C ' + (R ? [R[0].hlSB, R[1].hlSB, R[2].hlSB].map(Math.round).join(' / ') + '; cliff under A ' + R[3].hlCliff.toFixed(1) + ' points of the line' : '') + '; problems: ' + (d.slice(0, 6).join('; ') || 'none')}; });
  t('health B: with PTF\'s health-sector cut on (0.25), the cut lowers the plan\'s cost, not the member\'s cost of living (under A it lowers the member\'s cost of living); countBU moves Medicaid only in the programme run', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:80, years:4}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), d = [], R;
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), m = function(hl, o){ var c = relMainCfgs(PR)[1]; c.hl = hl; if (o !== undefined) c.v54 = Object.assign({}, c.v54, {ptfs:Object.assign({}, c.v54.ptfs, {other:o})}); return c; };
      R = tbStudy([m({set:'B'}), m({set:'B'}, 0.25), m({}), m({}, 0.25), m({countBU:true}), Object.assign(relMainCfgs(PR)[0], {sc:SPEND_SOURCED, hl:{countBU:true}}), Object.assign(relMainCfgs(PR)[0], {sc:SPEND_SOURCED, hl:{}})], 2, P, so);
      if (!(R[1].hlPtfP > 0 && R[1].hlSB < R[0].hlSB) || R[0].hlPtfP !== 0) d.push('B: plan cut ' + R[1].hlPtfP + ', plan ' + R[0].hlSB + ' -> ' + R[1].hlSB);
      if (!(R[1].pfCut < R[3].pfCut)) d.push('B: the member\'s cut still includes medical care (' + R[1].pfCut + ' against A\'s ' + R[3].pfCut + ')');
      if (R[3].hlPtfP !== 0) d.push('A: plan cut ' + R[3].hlPtfP);
      if (!(R[4].hlMcaid < R[2].hlMcaid)) d.push('countBU: Medicaid ' + R[2].hlMcaid + ' -> ' + R[4].hlMcaid);
      if (R[5].hlMcaid !== R[6].hlMcaid || R[5].fgt0PY !== R[6].fgt0PY) d.push('countBU moved the no-programme run'); }
    finally { resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:d.length === 0, detail:R ? 'plan cut ' + Math.round(R[1].hlPtfP) + ' per person-year; member\'s cut ' + R[3].pfCut.toFixed(2) + '% (A) and ' + R[1].pfCut.toFixed(2) + '% (B); Medicaid with the programme ' + R[2].hlMcaid.toFixed(1) + '% -> ' + R[4].hlMcaid.toFixed(1) + '% with BU counted; problems: ' + (d.slice(0, 6).join('; ') || 'none') : ''}; });
  t('avoided public costs: under single payer (B, C) the hospital and emergency parts are scaled by 1 - 100.0/1,634.7 (the preprint\'s avoided emergency and inpatient care), prisons and psychiatric care are not; without a setting nothing changes', function(){
    var a = avoidWide(5000, 0.2), b = avoidWide(5000, 0.2, 'B'), c = avoidWide(5000, 0.2, 'C'), z = avoidWide(5000, 0.2, 'A'), k = 1 - 100/1634.7, W = AVOID_WIDE, h = avoidHomelessHl('B');
    return {pass:near(b.main, 5000*W.jMain + 0.2*(W.hosp*k + W.psych)) && near(b.high - b.main, 5000*(W.jHigh - W.jMain) + 0.2*W.erHigh*k) && b.main === c.main && z.main === a.main && a.high === avoidWide(5000, 0.2).high && near(h.high, AVOID_HOMELESS.high*(1 - 0.53*(1 - k))) && avoidHomelessHl().high === AVOID_HOMELESS.high,
      detail:'main ' + a.main.toFixed(1) + ' -> ' + b.main.toFixed(1) + '; high ' + a.high.toFixed(1) + ' -> ' + b.high.toFixed(1)}; });
  /* Session 2b (Oct 13, 2026; dev/reports/v5-27-health-financing.md): today's safety net. */
  /* Session 7 (Oct 14, 2026; dev/reports/v5-33-snap-work-rule.md): SNAP's work rule, by hand. */
  t('SNAP work rule: the 3-months-in-36 clock (countable months 5, 4, 4, 1, then exempt, then not receiving) and the household cut (a single adult, a couple; 8% State exemptions)', function(){
    var sv = SNET; SNET = Object.assign({}, SNET_DEFAULTS, {abawd:true});
    try { var a = {}, L = [];
      [[5, true, true], [4, true, true], [4, true, true], [1, true, true], [6, false, true], [6, true, false], [2, true, true]].forEach(function(y){ a._snAbC = y[0]; L.push(snAbClock(a, y[1], y[2])); });
      var h1 = {nA:1, nK:0, k17:0, other:0, house:10000, care:0, old:false, okAge:true, takeS:true, takeT:true}, h2 = Object.assign({}, h1, {nA:2});
      var s1 = snBen(h1, 9000)[0], s2 = snBen(h2, 9000)[0], c = [snAbCut(h1, 9000, s1, [12]), snAbCut(h1, 9000, s1, [3]), snAbCut(h2, 9000, s2, [6]), snAbCut(h1, 9000, s1, []), snAbCut(h1, 9000, 0, [12])]; }
    finally { SNET = sv; }
    /* Clock: 5 countable -> 3 credited, 2 lost; then 4 and 4 lost (3 used in the window); year 4: the first year's 3 have left the window, 3 credited
     * of 1 -> 0 lost; an exempt year and a year without SNAP lose nothing and credit nothing; then 2 countable with nothing credited in the window -> 0 lost.
     * Cut: one adult, $9,000 of pay, $10,000 housing: SNAP 12 x 298 = 3,576 (net income 0 after the shelter deduction); a year lost -> 0.92 x 3,576;
     * 3 months -> 0.23 x 3,576. A couple: 12 x 546 = 6,552, one member fewer 3,576; 6 months -> 0.46 x 2,976. */
    var w = [[L.join(','), '2,4,4,0,0,0,0'], [s1, 3576], [s2, 6552], [c[0], 0.92*3576], [c[1], 0.23*3576], [c[2], 0.46*2976], [c[3], 0], [c[4], 0]];
    return {pass:w.every(function(x){ return typeof x[1] === 'string' ? x[0] === x[1] : near(x[0], x[1], 1e-9); }), detail:'clock ' + L.join(',') + '; cuts ' + c.map(function(x){ return x.toFixed(2); }).join(', ')}; });
  t('safety net: SNAP, the EITC and the refundable CTC by hand (single parent, two children, $20,000 of pay; a couple without children, $22,000), the income tax before credits, and the switches', function(){
    var sv = SNET; SNET = Object.assign({}, SNET_DEFAULTS);
    try { var a = snBen({nA:1, nK:2, k17:2, other:0, house:12000, care:0, old:false, okAge:true, takeS:true, takeT:true}, 20000);
      var b = snBen({nA:2, nK:0, k17:0, other:0, house:10000, care:0, old:false, okAge:true, takeS:true, takeT:true}, 22000);
      var c = snBen({nA:1, nK:0, k17:0, other:0, house:10000, care:0, old:false, okAge:false, takeS:false, takeT:true}, 9000);
      var d = snBen({nA:2, nK:2, k17:2, other:0, house:15000, care:0, old:false, okAge:true, takeS:true, takeT:true}, 120000);
      var tx = [snIncTax('s', 15750 + 11925), snIncTax('j', 31500 + 50000), snIncTax('h', 23625 + 70000)];
      SNET.gross = 1.3; var e = snBen({nA:2, nK:0, k17:0, other:0, house:10000, care:0, old:false, okAge:true, takeS:true, takeT:true}, 28000); }
    finally { SNET = sv; }
    /* a: SNAP 12 x 785 - 0.3 x (20,000 - 4,000 - 2,508 - (12,000 - 6,746)) = 6,948.6; EITC at its two-child maximum 7,152; CTC 15% of 17,500 = 2,625 (no income tax).
     * b: SNAP 6,552 - 0.3 x (15,092 - 2,454) = 2,760.6; EITC 649 - 649/8,484 x 4,270 = 322.35. c: no SNAP (not taken up), no childless EITC outside 25-64.
     * d: nothing at $120,000 (CTC offsets tax; none refundable). e: the federal 130% gross limit ends a couple's SNAP at $28,000 (132%). */
    var w = [[a[0], 6948.6], [a[1], 7152], [a[2], 2625], [b[0], 2760.6], [b[1], 649 - 649/8484*4270], [b[2], 0], [c[0] + c[1] + c[2], 0], [d[0] + d[1] + d[2], 0], [e[0], 0],
      [tx[0], 1192.5], [tx[1], 2385 + 0.12*(50000 - 23850)], [tx[2], 7442 + 0.22*(70000 - 64850)]];
    return {pass:w.every(function(x){ return near(x[0], x[1], 1e-6); }), detail:w.map(function(x){ return x[0].toFixed(2); }).join(', ')}; });
  t('safety net: off leaves the run unchanged, on draws nothing from the main stream (8 per adult-year), pays benefits in the no-programme run (FGT2 falls), and adds nothing to programme cost or official-measure income', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60, years:6}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), mb0 = mulberry32, cnt = [0, 0], which = 0, d = [];
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), b = function(sn){ return Object.assign(relMainCfgs(PR)[0], {sc:SPEND_SOURCED}, sn ? {sn:sn} : {}); };
      var Z = tbStudy([b(null)], 3, P, so, 3);
      mulberry32 = function(sd){ var g = mb0(sd); return sd === 3 ? function(){ cnt[which]++; return g(); } : g; };
      var X = tbStudy([b(null)], 3, P, so, 3); which = 1; var Y = tbStudy([b({})], 3, P, so, 3); mulberry32 = mb0;
      TB_KEYS.forEach(function(k){ if (X[0][k] !== Z[0][k] && !(isNaN(X[0][k]) && isNaN(Z[0][k]))) d.push('off: ' + k); });
      if (X[0].snSnap !== undefined || Y[0].snSnap === undefined) d.push('keys');
      if (!(Y[0].snAll > 0) || !(Y[0].snSnap > 0 && Y[0].snSnap < 100)) d.push('no benefits: ' + Y[0].snAll);
      if (Y[0].cCash !== X[0].cCash || Y[0].cost !== X[0].cost) d.push('programme cost moved: ' + X[0].cost + ' -> ' + Y[0].cost);
      if (!(Y[0].fgt2PY < X[0].fgt2PY)) d.push('FGT2 did not fall: ' + X[0].fgt2PY + ' -> ' + Y[0].fgt2PY); }
    finally { mulberry32 = mb0; resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:cnt[0] === 8*60*7 && cnt[1] === cnt[0] && d.length === 0, detail:'main-stream draws ' + cnt.join(' / ') + ' (off / on; expected ' + 8*60*7 + '); benefits per adult-year ' + (Y ? Math.round(Y[0].snAll) : '') + '; problems: ' + (d.slice(0, 6).join('; ') || 'none')}; });
  t('health 2c: government\'s share under single payer fixed at the no-programme level (d194): the no-programme run is the same fixed or floating, every plan year of the programme run is fixed (100%), floating fixes none, and a programme run outside a study (no reference) floats', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60, years:4}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), d = [], R;
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), M = function(i, hl){ return Object.assign(relMainCfgs(PR)[i], {sc:SPEND_SOURCED, hl:hl}); };
      R = tbStudy([M(0, {set:'B'}), M(1, {set:'B'}), M(0, {set:'B', gov:'float'}), M(1, {set:'B', gov:'float'})], 2, P, so, 2);
      HL_KEYS.concat(['fgt0PY', 'cost']).forEach(function(k){ if (R[0][k] !== R[2][k] && !(isNaN(R[0][k]) && isNaN(R[2][k]))) d.push('no-programme run moved: ' + k); });
      if (R[1].hlGovFix !== 100 || R[3].hlGovFix !== 0 || R[0].hlGovFix !== 0) d.push('fixed share ' + [R[0].hlGovFix, R[1].hlGovFix, R[3].hlGovFix].join(' / '));
      if (Math.abs(R[1].hlGovB/R[0].hlGovB - 1) > 0.02) d.push('fixed government share per adult-year ' + R[1].hlGovB + ' against ' + R[0].hlGovB);
      HEALTH = Object.assign({}, HEALTH_DEFAULTS, {set:'B'}); var c1 = relMainCfgs(PR)[1], r1 = tbRun(c1.p, 2, Object.assign({grp:{part:P.partRate, pth:P.pthUptake}}, so, c1.o || {}), s3BaseS(P, 2)).res; HEALTH = null;
      if (r1.hlGovFix !== 0) d.push('outside a study: ' + r1.hlGovFix); }
    finally { HEALTH = null; HL_GOVREF = null; resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:d.length === 0, detail:'government per adult-year, no programme / fixed / floating ' + (R ? [R[0].hlGovB, R[1].hlGovB, R[3].hlGovB].map(Math.round).join(' / ') : '') + '; problems: ' + (d.slice(0, 6).join('; ') || 'none')}; });
  t('prevention link (s141): USDA\'s food insecurity rates by income; risk ratios of 1 leave every figure unchanged; the high case draws nothing from the main stream (8 per adult-year), keeps the chronic share within 2 points of the run with the link off (which keeps MEPS\'s 25.9% in expectation; the year-0 normaliser), and does not raise it under single payer', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {nAgents:60, years:6}), PR = tbPresets(P), wf0 = CFG.WEALTH_FLOOR; CFG.WEALTH_FLOOR = -10000; var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), mb0 = mulberry32, cnt = [0, 0], which = 0, d = [], X, Y;
    if (!(near(pvFood(0.5), 0.387) && near(pvFood(1.0), 0.341) && near(pvFood(1.5), 0.276) && near(pvFood(1.85), 0.075) && near(pvFood(9), 0.075))) d.push('food insecurity table');
    try { var so = Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY), b = function(hl, pv){ return Object.assign(relMainCfgs(PR)[0], {sc:SPEND_SOURCED, hl:hl, sn:{}}, pv ? {pv:pv} : {}); };
      var Z = tbStudy([b({}, null), b({}, {care:1, food:1}), b({set:'B'}, null), b({set:'B'}, {care:1, food:1})], 3, P, so, 3);
      [[0, 1], [2, 3]].forEach(function(q){ TB_KEYS.concat(HL_KEYS).forEach(function(k){ if (k !== 'hlPvX' && Z[q[0]][k] !== Z[q[1]][k] && !(isNaN(Z[q[0]][k]) && isNaN(Z[q[1]][k]))) d.push('ratios of 1 moved ' + k); }); });
      mulberry32 = function(sd){ var g = mb0(sd); return sd === 3 ? function(){ cnt[which]++; return g(); } : g; };
      X = tbStudy([b({}, null)], 3, P, so, 3); which = 1; Y = tbStudy([b({}, PREV_CASES.high), b({set:'B'}, PREV_CASES.high)], 3, P, so, 3); mulberry32 = mb0;
      if (!(Y[0].hlPvX > 1) || Math.abs(Y[0].hlChron - X[0].hlChron) > 2) d.push('high case: weight ' + Y[0].hlPvX + ', chronic ' + Y[0].hlChron + ' against ' + X[0].hlChron + ' with the link off');
      if (!(Y[1].hlChron <= Y[0].hlChron)) d.push('single payer did not lower the chronic share: ' + Y[0].hlChron + ' -> ' + Y[1].hlChron); }
    finally { mulberry32 = mb0; resetNR6(svN); tbSetG(svG); CFG.WEALTH_FLOOR = wf0; }
    return {pass:cnt[0] === 8*60*7 && cnt[1] === 2*cnt[0] && d.length === 0, detail:'main-stream draws ' + cnt.join(' / ') + ' (off / two rows on; expected ' + 8*60*7 + ' per row); chronic share, high case, A / B ' + (Y ? Y[0].hlChron.toFixed(1) + ' / ' + Y[1].hlChron.toFixed(1) : '') + '; problems: ' + (d.slice(0, 6).join('; ') || 'none')}; });
  return out;
}
Object.assign(module.exports, { C22_KEYS, C22_DEFAULTS, c22NeedsBU, c22Share });  /* S6 */
Object.assign(module.exports, { SX_DEFAULTS, SX_KEYS, SX_GRPS, SX_WINS, sxOpts, sxEnergy, sxFac, sxYear, sxWin, sxPtf, sxUnitSuite, fxUnitSuite, TB_PLV_KEYS });  /* S52 */
Object.assign(module.exports, { SEC_DEFAULTS, SEC_KEYS, SEC_GRPS, SEC_M, S19_KEYS, S19_M, S19_N, secUnitSuite });  /* S53 */
Object.assign(module.exports, { DM_GRID, DM_KEYS, dmQuantiles, dmTail, dmMeasure, dmFifths, dmUnitSuite });  /* S57 */
/* S47 (Nov 6, 2026; research-update prereg/run-manifest.md section 1): the frozen model, as one place for the testbed, explore_export.js and the batch's job
 * scripts to build it from. frozenRow(c): a study row on the frozen engine, the outside audit's corrections (au: gate, sg, fbs) and the second implementation's
 * four fixes (fx: pthb, hb, ab, sp) and the frozen spending share (SPEND_FROZEN), on every row a study runs, its no-programme rows included. c22Design(c): a programme row (relMainCfgs' second) turned into the
 * headline C2.2 design (study programme Amendment 4): automatic distribution, the BU at the cost of food, housing with utilities and medical care for one adult
 * (c22NeedsBU()) and indexed to those prices; the child allowance stays a quarter of the adult BU (the households setting). Both return the row they change. */
/* The frozen model's spending share (S47, Nov 6; research-update prereg/run-manifest.md Amendment 3; dev/DECISIONS.md S47; dev/reports/s47-spend.md): the share
 * of cash surplus consumed re-derived by SPEND_SOURCED's own method on the frozen no-programme run (dev/tools/s47_spend.js, dev/runs/s47-spend/rederive.json):
 * the share at which the run's saving over disposable income, counted on the row's own years, equals the 2025 US personal saving rate, 5.4% (BEA NIPA Table
 * 2.1, line 35), Reference, seeds 1-100. 0.877; the method's formula over wages alone gives 0.862. SPEND_SOURCED (0.593) stays the published engine's. frozenRow
 * sets it on the row (c.sc); under fx.sp the row's supply path is its own no-programme run at the same share, so no study-level share is needed. */
var SPEND_FROZEN = 0.877;
var FROZEN = {au:true, fx:true, sc:SPEND_FROZEN};
function frozenRow(c){ c.au = FROZEN.au; c.fx = FROZEN.fx; c.sc = FROZEN.sc; return c; }
function c22Design(c){ c.c22 = {auto:true, idx:'needs'}; c.p = Object.assign({}, c.p, {bu:c22NeedsBU()}); return c; }
Object.assign(module.exports, { FROZEN, SPEND_FROZEN, frozenRow, c22Design });  /* S47 */
/* S68 part 2 (Nov 14, 2026): the candidate main row of round 2, Claude's recommendation for S63's main-row decision (research-update PLAN S63, S69),
 * as each round-2 report recommends it: the frozen engine (frozenRow) with today's safety net and CPS earnings (the frozen yardstick); wealth by asset class
 * with business owners, capital income and the creditor side at its main reading (rt; S59, S71); the weighted top tail (wt; S59); adults outside the labour
 * force (lf; S61) and the borrowing limit for ordinary spending at $2,500 (dr; S61); bargaining at pass-through 0 with the markdown 1/1.21 (bg; S60:
 * identical to off); open PTF access with growth (pa; S55); PTF running costs and who pays at their main readings (po; S62); the financing identity reported
 * (fx.fin 'report'; S68: moves no figure under the Source); today's price rule (no pr; S67 section 9). Applied to both runs of a pair. Study options:
 * R2_MAIN_STUDY (distribution measures dm, the money-flow table mf, the tail's measures wtm, costs at the within-year price level wy). S72 added the
 * government account (gv {}: reporting, and the contribution's books at each adult's weight, which moves the Source rows' small contribution because
 * the weighted tail is on). S73 added lf {fl: 'stock', pm: 0.43} (yearly movement in and out of the labour force, and the share of the income effect
 * taken by leaving work; dev/reports/s73-participation.md); the packet for S69 is rebuilt now. */
var R2_MAIN = {sn:{abawd:true, slope:true}, lt:{s:'all', m:'all'}, rt:{bo:true, ci:true, ng:'base', cr:true}, wt:true, lf:{fl:'stock', pm:0.43}, dr:{lim:2500}, bg:{pi:0, m:1/1.21}, pa:'open', po:true, gv:{}};  /* S72: the government account (gv, with its weighted books). S73: yearly flows in and out of the labour force and the participation margin (lf fl, pm) */
var R2_MAIN_STUDY = {dm:true, rep52:true, wtm:true, mf:true, wy:true};
function r2MainRow(c){ Object.assign(c, JSON.parse(JSON.stringify(R2_MAIN))); c.bg.m = R2_MAIN.bg.m; frozenRow(c); c.fx = {pthb:true, hb:true, ab:true, sp:true, fin:'report', pe:true}; return c; }
/* The pair (row 0 no programme, row 1 the design: 'c22' the C2.2 design, 'rel' the release design) and the study options, environment P. */
function r2MainPair(P, design){ var cf = relMainCfgs(tbPresets(P)).map(function(c){ c.sc = SPEND_SOURCED; return r2MainRow(c); }); if (design !== 'rel') c22Design(cf[1]); return cf; }
function r2MainStudy(){ return Object.assign({fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, REL_V52_STUDY, R2_MAIN_STUDY); }
Object.assign(module.exports, { R2_MAIN, R2_MAIN_STUDY, r2MainRow, r2MainPair, r2MainStudy });  /* S68 part 2 */
/* S63 (Nov 14, 2026; research-update prereg/2026-11-s63-round2-freeze.md; ledger D25 and D26): the frozen round-2 main row. r2MainRow (unchanged, so
 * S68-S70 and S69's packet reproduce) with S69's two reporting corrections on (fx.ez, fx.rk), and the programme run at full backing (o.a 1: every
 * programme dollar matched by new output, the design's statement, a design parameter; D25). Today's price rule (no pr; D26). */
var R2_FREEZE_FX = {ez:true, rk:true};
/* S93 (Nov 21, 2026; v5.9.22; research-update prereg/2026-11-s90-private-price-at-sale.md, Amendment 3; ledger D36, Duke: adopt both): the release main
 * row adds, in both runs of the pair, pay by household type (eh {}, partners' correlation CFG.EH.rho) and the child and dependent care credit for households
 * that pay for care (sn.cdc true): the yardstick study's 'both' rows (dev/reports/s100-part-time-dcc.md). With the private price at the sale, now the engine's
 * default (SURP_DEFAULTS.vAt), r2FreezePair gives the release main row. r2FreezePair(P, design, true) gives the v5.9 frozen row exactly (eh false,
 * sn.cdc false, and sp.vAt 'lag' on the programme row), for the proofs and the earlier studies' reproduction. */
var R2_REL = {eh:{}, cdc:true};
function r2RelRow(c){ c.eh = Object.assign({}, R2_REL.eh); c.sn = Object.assign({}, c.sn, {cdc:R2_REL.cdc}); return c; }
function r2V59Row(c){ c.eh = false; c.sn = Object.assign({}, c.sn, {cdc:false}); if (c.sp) c.sp = Object.assign({}, c.sp === true ? {} : c.sp, {vAt:'lag'}); return c; }
function r2FreezeRow(c, prog){ r2MainRow(c); Object.assign(c.fx, R2_FREEZE_FX); if (prog) c.o = Object.assign({}, c.o, {a:1}); return c; }
function r2FreezePair(P, design, v59){ var cf = relMainCfgs(tbPresets(P)).map(function(c, i){ c.sc = SPEND_SOURCED; r2FreezeRow(c, i === 1); return v59 ? r2V59Row(c) : r2RelRow(c); }); if (design !== 'rel') c22Design(cf[1]); return cf; }
Object.assign(module.exports, { R2_FREEZE_FX, R2_REL, r2RelRow, r2V59Row, r2FreezeRow, r2FreezePair });
/* S68 part 2, item 3: on-together tests. Each round-2 switch has one other reading that runs its own code (R2_ALT); every single one and every pair is
 * applied to the candidate main row (which already has the other switches on at their main readings), in both runs of the pair. Per row and run:
 * the accounting identities (ACCT, MODEL_SPEC section 11), eight main-stream draws per adult-year (the pre-pass year included), no non-finite output,
 * and each switch's own checks (r2Own). r2PairCheck also runs the run-order test: the main pair and the no-programme run alone, first (after a warm-up)
 * and last in the process, must give identical outputs. */
function r2Pr(c, add, today){ var b = c.pr === true ? {} : c.pr && typeof c.pr === 'object' ? c.pr : null; c.pr = Object.assign({}, b || today, add); }
var R2_TODAY = {k:1, a:0, r:0, h:0, rs:false};
var R2_ALT = [
  ['pr', 'the capacity price rule at S58\'s main values', function(c){ c.pr = true; }],
  ['q', 'the price rule counted in quarters (q 4)', function(c){ r2Pr(c, {q:4}, R2_TODAY); }],
  ['bd', 'the velocity drift (bd 0.132)', function(c){ r2Pr(c, {bd:0.132}, R2_TODAY); }],
  ['bg', 'bargaining pass-through 0.03', function(c){ c.bg = {pi:0.03, m:R2_MAIN.bg.m}; }],
  ['fin', 'the flat contribution with its unpaid part as new money (programme run)', function(c, i){ if (i) c.o = Object.assign({}, c.o, {fin:'tax'}); c.fx.fin = 'money'; }],
  ['gv', 'the flat contribution with its unpaid part borrowed (fx.fin debt, programme run; S72)', function(c, i){ if (i){ c.o = Object.assign({}, c.o, {fin:'tax'}); c.fx.fin = 'debt'; } }],
  ['po', 'PTF prices rise to running cost (po pay price)', function(c){ c.po = {pay:'price'}; }],
  ['pa', 'no demand ceiling (pa dem 1)', function(c){ c.pa = {dem:1}; }],
  ['rt', 'no debt relief (rt chi 1, the creditor side off, as S59 and S71 run it)', function(c){ c.rt.chi = 1; c.rt.cr = false; }],
  ['cr', 'creditors hold the loss (cr inc hold)', function(c){ if (c.rt.cr !== false) c.rt.cr = {inc:'hold'}; }],
  ['wt', 'six tail households per type (wt m 6)', function(c){ c.wt = {m:6}; }],
  ['lf', 'no conversion outside the labour force (lf conv none)', function(c){ c.lf = Object.assign({}, R2_MAIN.lf, {conv:'none'}); }],
  ['lp', 'the survey\'s own flows and the whole income effect on leaving work (lf fl panel, pm 1; S73)', function(c){ c.lf = {fl:'panel', pm:1}; }],
  ['dr', 'the floor reading (dr fl fpl)', function(c){ c.dr = {lim:2500, fl:'fpl'}; }],
  ['ag', 'ageing (ag)', function(c){ c.ag = {}; }],
  ['cl', 'the community layer (cl)', function(c){ c.cl = {}; }],
  ['ml', 'idle labour in normal years (ml nt)', function(c){ c.ml = {nt:{m:CFG.MULT_NORMAL, s:CFG.US_UNDERUSE}}; }],
  ['cb', 'the policy-rate rule at its main values (cb; S74)', function(c){ c.cb = {}; }]];
function r2PairRows(only){ var A = R2_ALT.filter(function(x){ return !only || only.indexOf(x[0]) >= 0; }), rows = [{id:'main', alts:[]}];
  A.forEach(function(x){ rows.push({id:x[0], alts:[x]}); });
  A.forEach(function(x, i){ A.slice(i + 1).forEach(function(y){ rows.push({id:x[0] + '+' + y[0], alts:[x, y]}); }); }); return rows; }
/* Each switch's own expectations that can be read from a run's outputs (r is one row of tbStudy, i 0 no programme, 1 programme). */
function r2Own(r, ids, i){ var bad = [], v = function(k){ return r[k]; };
  if (r.paS5 !== undefined && i){ if (!(v('paS5') <= v('paS10') + 1e-12 && v('paS10') <= v('paS19') + 1e-12)) bad.push('pa: the share fell');
    ['paS5', 'paS10', 'paS19', 'paSh'].forEach(function(k){ if (r[k] !== undefined && !(r[k] >= 0 && r[k] <= 100 + 1e-9)) bad.push('pa: ' + k + ' outside 0-100%'); }); }
  if (r.crGap !== undefined && !(Math.abs(r.crGap) <= 1e-6*Math.max(1, Math.abs(r.crRel || 0)))) bad.push('cr: ledger gap ' + r.crGap);
  if (r.crUn !== undefined && !(Math.abs(r.crUn) <= 0.05*Math.max(1, Math.abs(r.crRel || 0), Math.abs(r.crBook || 0)))) bad.push('cr: unplaced claims ' + r.crUn + ' over 5% of the ledger');  /* S71's rule: unplaced claims at most 5% of the relief (or of the book loss, where there is no relief: rt chi 1) */
  if (r.finGap !== undefined && !(r.finGap >= -1e-9)) bad.push('fin: negative unpaid part');
  if (ids.indexOf('fin') >= 0 && ids.indexOf('gv') < 0 && i && !(Math.abs(r.finGapSh || 0) < 1e-12 && Math.abs(r.finGapM - r.finGap) <= 1e-9*Math.max(1, r.finGap))) bad.push('fin: money reading leaves ' + r.finGapSh + '% unpaid');
  if (r.lfShare !== undefined && !(r.lfShare >= 0 && r.lfShare <= 100)) bad.push('lf: share outside 0-100%');
  if (r.lfOut !== undefined){ ['lfOut0', 'lfOut', 'lfOutL', 'lfPart', 'lpOut', 'lfEx', 'lfRt'].forEach(function(k){ if (!(r[k] >= 0 && r[k] <= 100 + 1e-9)) bad.push('lf: ' + k + ' outside 0-100%'); });
    if (!(r.lpE >= 0)) bad.push('lf: negative earnings forgone'); if (!i && r.lpOut !== 0) bad.push('lf: programme leavers in the no-programme run'); }  /* S73 */
  if (r.gvPay !== undefined && !(r.gvDebt >= 0 && isFinite(r.gvDebt))) bad.push('gv: debt below zero or not finite');
  if (ids.indexOf('gv') >= 0 && i && !(r.gvMon === 0 && r.gvBor > 0 && Math.abs(r.finGapSh) < 1e-9)) bad.push('gv: the debt reading made new money or left a part unpaid');
  if (r.poSub !== undefined && ids.indexOf('po') >= 0 && i && Math.abs(r.poSub) > 1e-9) bad.push('po: pay price still subsidises ' + r.poSub);
  if (r.poSub !== undefined && !(r.poSub >= -1e-9)) bad.push('po: negative subsidy');
  if (r.wtW !== undefined && !(r.wtW > 0 && r.wtTailW >= 0)) bad.push('wt: weights');
  if (r.wyF0PY !== undefined && r.prAvg === undefined && r.wyF0PY !== r.fgt0PY) bad.push('wy: differs from the published measure without a split year');
  if (r.bgSh !== undefined && !(r.bgSh >= -1e-12)) bad.push('bg: negative share');
  return bad; }
function r2PairCheck(env, seeds, opt){ opt = opt || {}; var E = opt.env || {ref:FULL_INTEGRATION, adv:ADVERSE_REFERENCE, st:STRESS_TEST, hx:HISTORY_ENV}[env], out = {env:env, seeds:seeds, rows:[]};  /* S74: hx, the history environment (21 years) */
  var P = Object.assign({}, E, {years:opt.years || (env === 'hx' ? HISTORY_ENV.years : 20), nAgents:opt.n || 500}), so = r2MainStudy(), mb0 = mulberry32, core0 = tbRunCore, cnt = 0, live = {}, draws = [];
  return acctProfile(function(){
    mulberry32 = function(sd){ var g = mb0(sd); return live[sd] ? function(){ cnt++; return g(); } : g; };
    tbRunCore = function(p, seed, o, S, tau0, yrs){ live = {}; live[seed] = 1; var c0 = cnt, r = core0.apply(this, arguments); live = {}; draws.push({n:cnt - c0, exp:8*p.nAgents*yrs}); return r; };
    try {
      function study(cf){ draws = []; var A0 = ACCT; ACCT = acctNew(); try { var R = tbStudy(cf, seeds, P, so), nF = 0; Object.keys(ACCT.nFail || {}).forEach(function(k){ nF += ACCT.nFail[k]; }); return {R:R, A:{n:ACCT.n, nFail:nF, byId:ACCT.nFail, worst:ACCT.worst, fails:(ACCT.fails || []).slice(0, 3)}, d:draws.slice()}; } finally { ACCT = A0; } }
      function sig(R){ return R.map(function(r){ return Object.keys(r._s).sort().map(function(k){ return k + ':' + Array.prototype.join.call(r._s[k], ','); }).join(';'); }).join('\n'); }
      study(r2MainPair(P, opt.design));  /* warm-up, not counted */
      var first = sig(study(r2MainPair(P, opt.design)).R), none0 = sig(study([r2MainPair(P, opt.design)[0]]).R);
      r2PairRows(opt.only).forEach(function(row){ var t = Date.now(), cf = r2MainPair(P, opt.design), x = {id:row.id, label:row.alts.map(function(a){ return a[1]; }).join(' + ') || 'the candidate main row'};
        cf.forEach(function(c, i){ row.alts.forEach(function(a){ a[2](c, i); }); });
        try { var S = study(cf), nf = [], own = [];
          S.R.forEach(function(r, i){ Object.keys(r._s).forEach(function(k){ var a = r._s[k]; for (var j = 0; j < a.length; j++) if (!isFinite(a[j])){ nf.push(i + ':' + k); break; } });
            r2Own(r, row.alts.map(function(a){ return a[0]; }), i).forEach(function(b){ own.push(i + ':' + b); }); });
          var dBad = S.d.filter(function(d){ return d.n !== d.exp; });
          x.acct = S.A; x.draws = {runs:S.d.length, bad:dBad.length, first:dBad[0] || null}; x.nonFinite = nf; x.own = own;
          x.pass = S.A.nFail === 0 && dBad.length === 0 && nf.length === 0 && own.length === 0;
          x.keys = {}; ['fgt0PY', 'pov', 'endoAnn', 'cost', 'finGapSh', 'poSub', 'paSh', 'wtT1E', 'prAvg', 'lfShare', 'gvDebtY', 'gvShR'].forEach(function(k){ x.keys[k] = [S.R[0][k], S.R[1][k]]; }); }
        catch (e){ x.pass = false; x.threw = e.message; }
        x.secs = (Date.now() - t)/1000; out.rows.push(x); if (opt.log) opt.log(x); });
      var last = sig(study(r2MainPair(P, opt.design)).R), none1 = sig(study([r2MainPair(P, opt.design)[0]]).R);
      out.runOrder = {mainSame:first === last, noneSame:none0 === none1};
      return out; }
    finally { mulberry32 = mb0; tbRunCore = core0; } }); }
Object.assign(module.exports, { R2_ALT, r2PairRows, r2Own, r2PairCheck });  /* S68 part 2 */
/* S82 part 2 (Nov 17, 2026): the money-accounts and draw check for any rows (checks 6 and 7 of research-update prereg/2026-11-s82-v6-supply-indexing.md),
 * as r2PairCheck runs it: the rows run with ACCT on (MODEL_SPEC section 11) and the main stream's draws counted per run (8 per adult-year, the pre-pass
 * year included), and every output checked finite. Reporting only: no rule reads what it sets, and every global is put back. */
function acctDrawCheck(cf, seeds, P, so){ var mb0 = mulberry32, core0 = tbRunCore, cnt = 0, live = {}, draws = [];
  return acctProfile(function(){
    mulberry32 = function(sd){ var g = mb0(sd); return live[sd] ? function(){ cnt++; return g(); } : g; };
    tbRunCore = function(p, seed, o, S, tau0, yrs){ live = {}; live[seed] = 1; var c0 = cnt, r = core0.apply(this, arguments); live = {}; draws.push({n:cnt - c0, exp:8*p.nAgents*yrs}); return r; };
    var A0 = ACCT; ACCT = acctNew();
    try { var R = tbStudy(cf, seeds, P, so || r2MainStudy()), nF = 0, nf = [];
      Object.keys(ACCT.nFail || {}).forEach(function(k){ nF += ACCT.nFail[k]; });
      R.forEach(function(r, i){ Object.keys(r._s).forEach(function(k){ var a = r._s[k]; for (var j = 0; j < a.length; j++) if (!isFinite(a[j])){ nf.push(i + ':' + k); break; } }); });
      var dBad = draws.filter(function(d){ return d.n !== d.exp; });
      return {R:R, acct:{n:ACCT.n, nFail:nF, byId:ACCT.nFail, worst:ACCT.worst, fails:(ACCT.fails || []).slice(0, 3)}, draws:{runs:draws.length, bad:dBad.length, first:dBad[0] || null},
        nonFinite:nf, pass:nF === 0 && dBad.length === 0 && nf.length === 0}; }
    finally { ACCT = A0; mulberry32 = mb0; tbRunCore = core0; } }); }
Object.assign(module.exports, { acctDrawCheck });  /* S82 part 2 */
Object.assign(module.exports, { PA_KEYS, PA_DEFAULTS, paW, paInit, paUnitSuite });  /* S55 */
Object.assign(module.exports, { LV_KEYS, lvUnitSuite });  /* S54 */
Object.assign(module.exports, { lwSet, lwReset });  /* S14 */
Object.assign(module.exports, { DIS_KEYS, PTFS_KEYS, CL_KEYS, COMM_DEFAULTS, PTHB_KEYS, EMPL_KEYS, emplWeeks, EMPL_DEFAULTS, tbSetV54, tbResetV54, RISK_KEYS, tbRiskRes, rkDraw, rkReentry, v54UnitSuite });  /* v5.4 */
Object.assign(module.exports, { healthUnitSuite, HL_KEYS, HEALTH_DEFAULTS, incomeTest, medicaidEligible, hlU, hlOop, hlPct, hlK, hlNeedOf, hlMu });  /* session 2a: health coverage */
Object.assign(module.exports, { tbCashIncome, SN_KEYS, SN_AB_KEYS, SNET_DEFAULTS, snBen, snAbClock, snAbCut, snIncTax, avoidWide, avoidHomelessHl });  /* session 2b: today's safety net */
module.exports.snBenAt = function(o, h, earn){ var sv = SNET; SNET = Object.assign({}, SNET_DEFAULTS, o || {}); try { return snBen(h, earn); } finally { SNET = sv; } };  /* S34: one household's benefits under the safety-net settings o, from outside (dev/tools/sn_households.js); reporting only */
Object.assign(module.exports, { PREV_CASES, PREV_DEFAULTS, pvFood });  /* session 2c: the prevention link */
function v52UnitSuite(){
  var out = [];
  function t(name, fn){ var sv = {cm:CONVERSION_MODEL, pj:PROJ, es:ESP, sp:SURP, pd:PROD, jn:JOIN, cs:COST, ml:MULT, gc:GATE_CURRENT, nr:applyNR6(), g:tbSetG(TB_PROFILE_G), rng:RNG, mb:mulberry32, ry:tbRepYear};
    try { var r = fn(); out.push({name:name, pass:!!r.pass, detail:r.detail || ''}); }
    catch (e){ out.push({name:name, pass:false, detail:'threw: ' + e.message}); }
    finally { tbRepYear = sv.ry; mulberry32 = sv.mb; CONVERSION_MODEL = sv.cm; PROJ = sv.pj; ESP = sv.es; SURP = sv.sp; PROD = sv.pd; JOIN = sv.jn; COST = sv.cs; MULT = sv.ml; GATE_CURRENT = sv.gc; SPS = null; PDS = null; ESS = null; JNS = null; MLS = null;
      resetNR6(sv.nr); tbSetG(sv.g); TB = null; LABOR = null; PRICE = null; LEDGER = null; RNG = sv.rng; } }
  var SO = {fin:'tax', aT:0, a:0, X:0, sc:SPEND_SOURCED}, OLD = TB_KEYS.filter(function(k){ return TB_REP_KEYS.indexOf(k) < 0; });
  function cfgOf(P){ var PR = tbPresets(P), c = n1Row(PR, 'framework', Object.assign({fin:'source', a:0, jn:{}, cs:{}}, REL_V5)); c.sc = SPEND_SOURCED; return [{p:PR.baseline(), sc:SPEND_SOURCED}, c]; }
  function study(P, seed, extra){ return tbStudy(cfgOf(P), seed, P, Object.assign({}, SO, extra || {}), seed); }
  function same(x, y, keys){ return keys.filter(function(k){ return !(x[k] === y[k] || (x[k] !== x[k] && y[k] !== y[k])); }); }
  function rel(a, b){ return Math.abs(a - b)/Math.max(1e-12, Math.abs(a), Math.abs(b)); }
  t('step 2, reporting only: with rep52 on, every earlier testbed measure equals the run without it bit for bit, in both rows (no programme and the release row), and the number of random draws is unchanged; with it off the new measures are 0 (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), orig = mulberry32, n = [0, 0], k = 0; study(P, 2);  /* warm the supply-path cache (s3BaseS), so both counted studies draw the same way */
    mulberry32 = function(sd){ var f = orig(sd); return function(){ n[k]++; return f(); }; };
    try { var A = study(P, 2); k = 1; var B = study(P, 2, {rep52:true}); } finally { mulberry32 = orig; }
    var d = same(A[0], B[0], OLD).concat(same(A[1], B[1], OLD)), zero = TB_REP_KEYS.every(function(q){ return A[0][q] === 0 && A[1][q] === 0; }), moved = TB_REP_KEYS.some(function(q){ return B[1][q] !== 0; });
    return {pass:d.length === 0 && n[0] === n[1] && zero && moved, detail:'earlier measures differing: ' + (d.length ? d.slice(0, 5).join(', ') : 'none') + '; draws ' + n[0] + ' and ' + n[1] + '; new measures 0 when off: ' + zero + ', filled when on: ' + moved}; });
  t('step 2, consistency: at the last year the new snapshot equals the testbed\'s own end-of-run figures (BLEI under 30 days on both readings, too little wealth, below the cost of living, both income Ginis), with and without the Gini correction (Reference seed 1, Stress seed 3)', function(){ var bad = [];
    [[FULL_INTEGRATION, 1], [STRESS_TEST, 3]].forEach(function(c){ [false, true].forEach(function(nn){ var R = study(Object.assign({}, c[0]), c[1], {rep52:true, giniNN1:nn});
      R.forEach(function(r, i){ [['eBO', 'bleiPov'], ['eBN', 'nbleiPov'], ['ePov', 'pov'], ['eF0', 'fgt0'], ['eGiniD', 'giniD'], ['eGiniX', 'giniX']].forEach(function(q){ if (rel(r[q[0]], r[q[1]]) > 1e-12) bad.push(c[1] + '/' + i + '/' + nn + ' ' + q[0] + ' ' + r[q[0]] + ' vs ' + r[q[1]]); }); }); }); });
    return {pass:bad.length === 0, detail:bad.length ? bad.slice(0, 4).join('; ') : 'all equal (2 environments x 2 rows x correction off/on)'}; });
  t('step 2, Year 7 is year index 6: in a 7-year run the Year 7 snapshot is the last year\'s, and in a 20-year run it differs from it (Reference seed 1)', function(){
    var P7 = Object.assign({}, FULL_INTEGRATION, {years:7}), R7 = study(P7, 1, {rep52:true}), R20 = study(Object.assign({}, FULL_INTEGRATION), 1, {rep52:true});
    var eq = TB_REP_SNAP.every(function(k){ var K = k.charAt(0).toUpperCase() + k.slice(1); return R7[1]['y7' + K] === R7[1]['e' + K]; }), df = TB_REP_SNAP.some(function(k){ var K = k.charAt(0).toUpperCase() + k.slice(1); return R20[1]['y7' + K] !== R20[1]['e' + K]; });
    return {pass:eq && df, detail:'7-year run: Year 7 = last year ' + eq + '; 20-year run differs: ' + df}; });
  t('step 2, the Gini correction multiplies every Gini of a run by n/(n - 1) and changes nothing else (Reference seed 1)', function(){
    var P = Object.assign({}, FULL_INTEGRATION), A = study(P, 1, {rep52:true}), B = study(P, 1, {rep52:true, giniNN1:true}), f = P.nAgents/(P.nAgents - 1), bad = [];
    var G = TB_KEYS.filter(function(k){ return /gini/i.test(k); });  /* every Gini key (income and wealth; Year 0, Year 7 and the last year) */
    [0, 1].forEach(function(i){ G.forEach(function(k){ if (A[i][k] > 0 && rel(B[i][k], A[i][k]*f) > 1e-12) bad.push(i + ' ' + k); }); bad = bad.concat(same(A[i], B[i], TB_KEYS.filter(function(k){ return G.indexOf(k) < 0; })).map(function(k){ return i + ' ' + k + ' moved'; })); });
    return {pass:bad.length === 0, detail:bad.length ? bad.slice(0, 4).join('; ') : 'factor ' + f.toFixed(6) + ' on all ' + G.length + ' Ginis, both rows; nothing else moved; release row income Gini ' + A[1].giniD.toFixed(4) + ' -> ' + B[1].giniD.toFixed(4)}; });
  t('step 2, the official poverty line by hand: at the last year, the share of adults whose money income (earnings + conversion proceeds + cash transfers) is under $16,749 x the price level equals the snapshot, and the fixed-dollar line catches no more adults than the indexed one while prices are above today\'s (release row, Adverse seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), hand = [], orig = tbRepYear;
    tbRepYear = function(R, agents, p, o, yr, T, ep){ if (yr === T - 1){ var lf = agents[0].yrBasketUSD/CFG.LIVING_WAGE_ANNUAL, c = 0, cn = 0; agents.forEach(function(a){ var m = (a.yrWageUSD || 0) + (a.yrConvUSD || 0) + (a.yrUbiUSD || 0) + (a.yrTbCash || 0); if (m < 16749*lf) c++; if (m < 16749) cn++; }); hand.push([c/agents.length*100, cn/agents.length*100, lf]); } return orig(R, agents, p, o, yr, T, ep); };
    try { var R = study(P, 2, {rep52:true}); } finally { tbRepYear = orig; }
    var ok = hand.length === 2 && rel(R[0].eFpl, hand[0][0]) < 1e-12 && rel(R[1].eFpl, hand[1][0]) < 1e-12 && R[1].eFplNom === hand[1][1] && (hand[1][2] < 1 || R[1].eFplNom <= R[1].eFpl);
    return {pass:ok, detail:'no programme ' + R[0].eFpl.toFixed(1) + '% (hand ' + (hand[0] ? hand[0][0].toFixed(1) : '?') + '%); release ' + R[1].eFpl.toFixed(1) + '% (hand ' + (hand[1] ? hand[1][0].toFixed(1) : '?') + '%), fixed-dollar ' + R[1].eFplNom.toFixed(1) + '% at price level ' + (hand[1] ? hand[1][2].toFixed(2) : '?')}; });
  t('step 2, fixed-dollar lines: with the testbed\'s lines option set to nominal, every fixed-dollar reading equals the main one (Adverse seed 2)', function(){
    var R = study(Object.assign({}, ADVERSE_REFERENCE), 2, {rep52:true, lines:'nominal'}), bad = [];
    R.forEach(function(r, i){ [['eFplNom', 'eFpl'], ['ePovNom', 'ePov'], ['eBONom', 'eBO'], ['eBNNom', 'eBN'], ['bOAPyNom', 'bOAPy'], ['bNAPyNom', 'bNAPy'], ['fplNomPY', 'fplPY'], ['y7PovNom', 'y7Pov']].forEach(function(q){ if (rel(r[q[0]], r[q[1]]) > 1e-12) bad.push(i + ' ' + q[0]); }); });
    return {pass:bad.length === 0, detail:bad.length ? bad.join(', ') : 'equal in both rows'}; });
  t('step 2, giniOfArrNeg: equals giniOfArr on values with no debts; with debts it equals the mean absolute difference over twice the mean (300 random arrays), and can exceed 1', function(){
    var g = mulberry32(52), bad = 0, over = false;
    for (var i = 0; i < 300; i++){ var n = 2 + Math.floor(g()*40), x = [], y = []; for (var j = 0; j < n; j++){ x.push(g()*1000); y.push(g()*1000 - 300); }
      if (Math.abs(giniOfArrNeg(x) - giniOfArr(x)) > 1e-12) bad++;
      var m = y.reduce(function(s, v){ return s + v; }, 0)/n, d = 0; y.forEach(function(a){ y.forEach(function(b){ d += Math.abs(a - b); }); });
      if (m > 0){ var want = d/(2*n*n*m); if (Math.abs(giniOfArrNeg(y) - want) > 1e-9*Math.max(1, want)) bad++; if (want > 1) over = true; } }
    return {pass:bad === 0 && over && giniOfArrNeg([-5, 0, 10]) > 1, detail:'mismatches ' + bad + '; a value above 1 seen: ' + over}; });
  /* Step 3: savings that keep up with prices (SAVE) and the BU indexed every year (row option ci). */
  var CALM = {active:false, incomeMultiplier:1.0, yearsLeft:0};
  function plainRun(P, seed, save, led, count){ var n = 0, base; SAVE = save ? Object.assign({}, SAVE_DEFAULTS, save) : null; LEDGER = led ? newLedger() : null; RNG = mulberry32(seed + 700003);
    var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); }); base = mulberry32(seed); RNG = count ? function(){ n++; return base(); } : base;
    var pre = [];
    try { for (var y = 0; y < P.years; y++){ pre.push(ag.map(function(a){ return a.wealth; })); runYear(ag, y, P, CALM); } return {ag:ag, led:LEDGER, pre:pre, draws:n}; } finally { SAVE = null; LEDGER = null; } }
  function sig(ag){ return ag.map(function(a){ return Object.keys(a).sort().map(function(k){ var v = a[k]; return typeof v === 'number' ? String(v) : typeof v === 'object' ? '' : String(v); }).join('|'); }).join('\n'); }
  t('step 3, inert where prices do not move: with no price rise and a real rate of 0 the switch changes no adult, bit for bit (Full Integration, engine model, seed 4)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {inflRate:0}), a = plainRun(P, 4, null), b = plainRun(P, 4, {r:0});
    return {pass:sig(a.ag) === sig(b.ag), detail:'identical: ' + (sig(a.ag) === sig(b.ag))}; });
  t('step 3, the interest: each year from year 1, positive savings earn W x ((P_t / P_t-1) x (1 + r) - 1), debts are left alone by default and grow at the same rate with debt "same", and no random draw is added (Baseline preset, 3% prices, seed 7)', function(){
    var P = Object.assign({}, BASELINE, {years:10}), f = 1.03*(1 + SAVE_DEFAULTS.r) - 1, bad = [];
    [['none', function(w){ return w > 0 ? w : 0; }], ['same', function(w){ return w; }]].forEach(function(c){ var x = plainRun(P, 7, {debt:c[0]}, true, true), y0 = plainRun(P, 7, null, false, true);
      for (var y = 1; y < P.years; y++){ var want = x.pre[y].reduce(function(s, w){ return s + c[1](w)*f; }, 0), got = (x.led.y[y] || {}).saveInterest || 0; if (Math.abs(got - want) > 1e-6*Math.max(1, Math.abs(want))) bad.push(c[0] + ' year ' + y + ': ' + got.toFixed(2) + ' vs ' + want.toFixed(2)); }
      if (((x.led.y[0] || {}).saveInterest || 0) !== 0) bad.push(c[0] + ' year 0 paid interest'); if (x.draws !== y0.draws) bad.push(c[0] + ' draws ' + x.draws + ' vs ' + y0.draws); });
    return {pass:bad.length === 0, detail:bad.length ? bad.slice(0, 3).join('; ') : 'factor ' + f.toFixed(6) + ' a year; years 1-9 match for both debt rules; year 0 pays none; draws unchanged'}; });
  t('step 3, testbed rows: the row option sv applies to the no-programme row as well as a programme row, lowers wealth poverty in both, reports the interest paid (and the part above inflation), and is restored after the study (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), c1 = n1Row(PR, 'framework', Object.assign({fin:'source', a:0, jn:{}, cs:{}}, REL_V5, {sv:{}})); c1.sc = SPEND_SOURCED;
    var c0 = cfgOf(P)[1], R = tbStudy([{p:PR.baseline(), sc:SPEND_SOURCED}, {p:PR.baseline(), sc:SPEND_SOURCED, sv:{}}, c0, c1], 2, P, SO, 2), before = SAVE;
    var ok = SAVE === null && before === null && R[1].pov < R[0].pov && R[3].pov < R[2].pov && R[1].svInt > 0 && R[3].svInt > R[1].svInt && R[0].svInt === 0 && R[2].svInt === 0 && R[3].svIntR > 0 && R[3].svIntR < R[3].svInt;
    return {pass:ok, detail:'wealth poverty, no programme ' + R[0].pov.toFixed(1) + ' -> ' + R[1].pov.toFixed(1) + ', release ' + R[2].pov.toFixed(1) + ' -> ' + R[3].pov.toFixed(1) + '; interest per adult-year (year-0 $) ' + Math.round(R[1].svInt) + ' and ' + Math.round(R[3].svInt) + ' (above inflation ' + Math.round(R[3].svIntR) + '); cost-of-living poverty (moved a little through the BLEI, which counts 20% of savings and gates the wage-growth bonus and PTF adoption) ' + R[2].fgt0PY.toFixed(2) + ' -> ' + R[3].fgt0PY.toFixed(2)}; });
  t('step 3, the BU indexed every year (row option ci): with the programme raising prices more than 5% a year it changes nothing (the Hub\'s rule indexes every year already); at H1 it keeps the BU\'s real value, which the 5% rule lets fall (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), W = function(x){ var c = n1Row(PR, 'framework', Object.assign({fin:'source', a:0, jn:{}, cs:{}}, REL_V5, x)); c.sc = SPEND_SOURCED; return c; };
    var R = tbStudy([{p:PR.baseline(), sc:SPEND_SOURCED}, W({}), W({ci:true}), W({a:1}), W({a:1, ci:true})], 2, P, SO, 2), thr = PR.cco().colaThresh;
    var same0 = same(R[1], R[2], TB_KEYS).length === 0, ok = same0 && R[3].realT < 0.9 && Math.abs(R[4].realT - 1) < 1e-9 && R[4].pov < R[3].pov && thr === CFG.COLA_HUB_THRESH;
    return {pass:ok, detail:'release row unchanged: ' + same0 + '; real value of $1 of BU at the end, H1: ' + R[3].realT.toFixed(3) + ' -> ' + R[4].realT.toFixed(3) + '; wealth poverty at H1 ' + R[3].pov.toFixed(1) + ' -> ' + R[4].pov.toFixed(1) + '; preset threshold untouched: ' + thr}; });
  /* Step 4: ageing (AGE). agedRun runs the framework model with project hiring directly (as matrixUnitSuite does), with ages set up by ageInit, and returns the adults each
   * year; counting draws by stream: the main stream is mulberry32(seed), the demographic one mulberry32(seed + 600011). */
  function agedRun(P, seed, age, years){ var orig = mulberry32, cnt = {main:0, demo:0, other:0}, snaps = [];
    mulberry32 = function(sd){ var f = orig(sd), k = sd === seed ? 'main' : sd === seed + 600011 ? 'demo' : 'other'; return function(){ cnt[k]++; return f(); }; };
    try { CONVERSION_MODEL = 'framework'; PROJ = Object.assign({}, PROJ_DEFAULTS); AGE = age ? Object.assign({}, AGE_DEFAULTS, age) : null; RNG = mulberry32(seed + 700003);
      var ag = makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); }); if (AGE) ageInit(ag, seed); else AGS = null; RNG = mulberry32(seed);
      for (var y = 0; y < (years || P.years); y++){ runYear(ag, y, P, CALM); snaps.push(ag.map(function(a){ return {id:a._id, age:a.age, ret:a._ret, w:a.yrWageUSD, ss:a.yrSSUSD || 0, cco:a.inCCO, pj:a.inCCO ? a._pjBU || 0 : 0, esw:!!a._esWk}; })); }
      return {ag:ag, snaps:snaps, cnt:cnt, S:AGS}; }
    finally { mulberry32 = orig; AGE = null; AGS = null; PROJ = null; } }
  t('step 4, the main random stream is untouched: with ageing on, the main stream draws exactly as many numbers as with it off (8 per adult-year plus construction), and every demographic draw comes from its own stream (Adverse, seed 5, 30 years)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE, {years:30}), a = agedRun(P, 5, null), b = agedRun(P, 5, {}), per = (a.cnt.main - 0)/(P.nAgents*P.years);
    return {pass:a.cnt.main === b.cnt.main && b.cnt.demo > P.nAgents*P.years && a.cnt.demo === 0, detail:'main stream ' + a.cnt.main + ' off, ' + b.cnt.main + ' on (' + per.toFixed(3) + ' per adult-year); demographic stream ' + b.cnt.demo + ' draws on'}; });
  t('step 4, ages and deaths follow their sources: starting ages lie in 25-66 with the Census mean; over 40 years deaths match the life table (observed within 4 standard errors of the expected count); the population keeps its size (Reference, seeds 1-6)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:40}), wS = 0, aS = 0; CFG.AGE_WEIGHTS.forEach(function(w, i){ wS += w; aS += w*(CFG.ENTRY_AGE + i); });
    var want = aS/wS, n0 = 0, mean0 = 0, lo = 99, hi = 0, expD = 0, varD = 0, obsD = 0, sizeOK = true;
    for (var sd = 1; sd <= 6; sd++){ var r = agedRun(P, sd, {});
      r.snaps[0].forEach(function(x){ mean0 += x.age; n0++; lo = Math.min(lo, x.age); hi = Math.max(hi, x.age); });
      for (var y = 1; y < P.years; y++){ var prev = r.snaps[y - 1], cur = r.snaps[y]; if (cur.length !== P.nAgents) sizeOK = false;
        prev.forEach(function(x, i){ var q = CFG.DEATH_Q[Math.min(CFG.DEATH_Q.length - 1, x.age - CFG.ENTRY_AGE)]; expD += q; varD += q*(1 - q); if (cur[i].id !== x.id) obsD++; }); } }
    mean0 /= n0; var z = (obsD - expD)/Math.sqrt(varD);
    return {pass:lo >= 25 && hi <= 66 && Math.abs(mean0 - want) < 0.6 && Math.abs(z) < 4 && sizeOK, detail:'starting ages ' + lo + '-' + hi + ', mean ' + mean0.toFixed(2) + ' (Census ' + want.toFixed(2) + '); deaths ' + obsD + ' against ' + expD.toFixed(1) + ' expected (z = ' + z.toFixed(2) + '); size kept: ' + sizeOK}; });
  t('step 4, retirement (decision A): from 67 an adult earns no wage and receives the benefit (the average, moved with prices; or the benefit formula), stops paid ESP work, and keeps the BU and project work ("keep"), keeps the BU without project work ("noconv"), or leaves the programme ("none") (Reference, seed 2, 30 years)', function(){
    var P = Object.assign({}, FULL_INTEGRATION, {years:30}), bad = [], info = [];
    [['keep', 'average'], ['noconv', 'average'], ['none', 'average'], ['keep', 'pia']].forEach(function(c){ var r = agedRun(P, 2, {ret:c[0], ss:c[1]}), last = r.snaps[P.years - 1], ret = last.filter(function(x){ return x.ret; }), pjRet = 0, ccoRet = 0;
      r.snaps.forEach(function(sn){ sn.forEach(function(x){ if (x.age >= CFG.RETIRE_AGE && !x.ret) bad.push(c + ' unretired at ' + x.age); if (x.ret){ if (x.w !== 0) bad.push(c + ' retiree with a wage'); if (!(x.ss > 0)) bad.push(c + ' retiree with no benefit'); if (x.esw) bad.push(c + ' retiree in ESP work'); if (x.pj > 0) pjRet++; if (x.cco) ccoRet++; } }); });
      if (c[1] === 'average' && ret.length && ret.some(function(x){ return Math.abs(x.ss - CFG.SS_RETIRE_ANNUAL) > 1e-6; })) bad.push(c + ' average benefit not $24,180 with flat prices');
      if (c[0] === 'none' && ccoRet > 0) bad.push('none: retirees in the programme'); if (c[0] === 'noconv' && pjRet > 0) bad.push('noconv: project BU to retirees'); if (c[0] === 'keep' && c[1] === 'average' && pjRet === 0) bad.push('keep: no retiree ever did project work');
      info.push(c.join('/') + ': ' + ret.length + ' retired at the end, retiree-years with project BU ' + pjRet); });
    var pia = [ssPIA(1000), ssPIA(3000), ssPIA(10000)], piaOK = Math.abs(pia[0] - 900) < 1e-9 && Math.abs(pia[1] - 1671.08) < 1e-9 && Math.abs(pia[2] - 3467.55) < 1e-9;
    if (!piaOK) bad.push('benefit formula ' + pia.join(', '));
    return {pass:bad.length === 0, detail:bad.length ? bad.slice(0, 4).join('; ') : info.join('; ') + '; benefit formula at $1,000 / $3,000 / $10,000 a month: ' + pia.map(function(x){ return x.toFixed(2); }).join(' / ')}; });
  t('step 4, paired seeds hold with ageing: the no-programme row and the release row see the same deaths and the same new adults (identical ids and ages every year), and the row option ag is restored after the study (Adverse, seed 3, 40 years)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE, {years:40}), ids = [], orig = ageYear;
    ageYear = function(agents, yr, p){ orig(agents, yr, p); if (yr === 39) ids.push(agents.map(function(a){ return a._id + ':' + a.age; }).join(',')); };
    try { var PR = tbPresets(P), c = n1Row(PR, 'framework', Object.assign({fin:'source', a:0, jn:{}, cs:{}}, REL_V5, {ag:{}})); c.sc = SPEND_SOURCED;
      var R = tbStudy([{p:PR.baseline(), sc:SPEND_SOURCED, ag:{}}, c], 3, P, SO, 3); } finally { ageYear = orig; }
    return {pass:ids.length === 2 && ids[0] === ids[1] && AGE === null && R[1].agRet > 0 && R[0].agRet === R[1].agRet, detail:'same adults in both rows: ' + (ids[0] === ids[1]) + '; retired at the end ' + R[1].agRet.toFixed(1) + '%; switch after: ' + AGE}; });
  /* Step 5: the no-programme run against US data: poverty spells from each adult's record, and the readings that change how adults are drawn (LATENT). */
  t('step 5, poverty spells from a record: spells already under way when the record starts are left out of the exit rates, each later spell counts once at every duration observed, exits are counted where the next year is above the line, and a re-entry needs the year after the exit year observed (hand-built records)', function(){
    var o1 = {}, o2 = {}; tbRepSpells([{f:[0, 1, 1, 0, 0, 1, 0]}], 'f', o1, 'k'); tbRepSpells([{f:[1, 1, 0, 1, 0]}, {f:[0, 1, 1, 1, 1, 1, 1, 0]}], 'f', o2, 'k');
    var ok1 = o1.kN1 === 2 && o1.kX1 === 1 && o1.kN2 === 1 && o1.kX2 === 1 && o1.kRN === 1 && o1.kR === 0;
    var ok2 = o2.kN1 === 2 && o2.kX1 === 1 && o2.kN2 === 1 && o2.kN5 === 2 && o2.kX5 === 1 && o2.kRN === 1 && o2.kR === 1;  /* the second record: one spell of 6 years, observed at d = 1..6 (5 and 6 pooled as 5+), ending at 6 */
    return {pass:ok1 && ok2, detail:'record 1: ' + JSON.stringify(o1) + '; record 2: ' + JSON.stringify(o2)}; });
  t('step 5, the copula helpers: the normal distribution and its inverse agree (round trips within 1e-5 over the range, tails included), the automation-risk mixture\'s distribution and its inverse agree, and the SCF quantile function runs from the 0.5th to the 99.5th percentile', function(){ var bad = [];
    [-3.5, -2, -1, -0.3, 0, 0.7, 1.5, 3].forEach(function(z){ if (Math.abs(normInv(normCdf(z)) - z) > 1e-5) bad.push('normal ' + z); });
    [0.01, 0.2, 0.5, 0.8, 0.99].forEach(function(u){ if (Math.abs(autoRiskCdf(autoRiskInv(u)) - u) > 1e-9) bad.push('risk ' + u); });
    if (scfWealthQ(0.5) < CFG.SCF_NETWORTH_PCTL[49] || scfWealthQ(0.5) > CFG.SCF_NETWORTH_PCTL[50] || scfWealthQ(0) !== CFG.SCF_NETWORTH_PCTL[0] || scfWealthQ(1) !== CFG.SCF_NETWORTH_PCTL[99]) bad.push('SCF quantiles');
    return {pass:bad.length === 0, detail:bad.length ? bad.join(', ') : 'Phi(1.96) = ' + normCdf(1.96).toFixed(6) + '; SCF median ' + Math.round(scfWealthQ(0.5))}; });
  t('step 5, the US-data readings draw no random number and hit their targets on 20,000 drawn adults: savings from the SCF (median, share in debt) linked to wages with the SCF correlation, automation risk keeping its distribution but linked to wages with the occupation data\'s normal-score correlation, and the wage spread and median giving the SCF wage Gini and median wage', function(){
    var sv = RNG, n = 0, base = mulberry32(77); RNG = function(){ n++; return base(); }; var L0 = makeLatentPopulation(20000), n0 = n; RNG = sv;
    var L1 = L0.map(function(l){ return Object.assign({}, l); }), cnt = 0; RNG = function(){ cnt++; return 0.5; };
    try { LATENT = {wealth:CFG.SCF_WAGE_WEALTH_RHO, risk:CFG.FO_RISK_WAGE_RHO, wsd:CFG.SCF_WAGE_SIGMA, wmed:CFG.SCF_WAGE_MEDIAN}; L1.forEach(latentAdjust); } finally { LATENT = null; RNG = sv; }
    function rank(x){ var o = x.map(function(v, i){ return [v, i]; }).sort(function(a, b){ return a[0] - b[0]; }), r = new Array(x.length); o.forEach(function(p, k){ r[p[1]] = normInv((k + 0.5)/x.length); }); return r; }
    function corr(a, b){ var n2 = a.length, ma = 0, mb = 0, sab = 0, saa = 0, sbb = 0; for (var i = 0; i < n2; i++){ ma += a[i]/n2; mb += b[i]/n2; } for (i = 0; i < n2; i++){ sab += (a[i] - ma)*(b[i] - mb); saa += (a[i] - ma)*(a[i] - ma); sbb += (b[i] - mb)*(b[i] - mb); } return sab/Math.sqrt(saa*sbb); }
    var zw = L0.map(function(l){ return (Math.log(l.wage) - 3.5)/0.5; }), rw = corr(zw, rank(L1.map(function(l){ return l.wealth; }))), rr = corr(zw, rank(L1.map(function(l){ return l.automationRisk; })));
    var med = quantileOf(L1.map(function(l){ return l.wealth; }), 0.5), neg = L1.filter(function(l){ return l.wealth < 0; }).length/L1.length*100;
    var m0 = L0.reduce(function(m, l){ return m + l.automationRisk; }, 0)/L0.length, m1 = L1.reduce(function(m, l){ return m + l.automationRisk; }, 0)/L1.length, gw = giniOfArr(L1.map(function(l){ return l.wage; })), wm = quantileOf(L1.map(function(l){ return l.wage; }), 0.5)*12*CFG.WAGE_TO_USD;
    var ok = cnt === 0 && Math.abs(wm/CFG.SCF_WAGE_MEDIAN - 1) < 0.02 && Math.abs(rw - CFG.SCF_WAGE_WEALTH_RHO) < 0.03 && Math.abs(rr - CFG.FO_RISK_WAGE_RHO) < 0.03 && Math.abs(med/74422 - 1) < 0.06 && Math.abs(neg - 12.56) < 1.5 && Math.abs(m1 - m0) < 0.01 && Math.abs(gw - 0.4577) < 0.01 && n0 > 0;
    return {pass:ok, detail:'draws by the readings ' + cnt + '; wage-wealth correlation ' + rw.toFixed(3) + '; wage-risk ' + rr.toFixed(3) + '; median savings $' + Math.round(med) + ', in debt ' + neg.toFixed(1) + '%; mean risk ' + m0.toFixed(3) + ' -> ' + m1.toFixed(3) + '; wage Gini ' + gw.toFixed(3) + ', median wage $' + Math.round(wm)}; });
  t('step 5, the readings are paired: the row option lt changes the no-programme row and the release row the same way (the same adults in both), adds no random draw, and is restored after the study (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), orig = mulberry32, n = [0, 0], k = 0, c = n1Row(PR, 'framework', Object.assign({fin:'source', a:0, jn:{}, cs:{}}, REL_V5, {lt:{w:1, r:1, s:1}})); c.sc = SPEND_SOURCED;
    study(P, 2);  /* warm the supply-path cache */
    mulberry32 = function(sd){ var f = orig(sd); return function(){ n[k]++; return f(); }; };
    try { var A = tbStudy([{p:PR.baseline(), sc:SPEND_SOURCED}], 2, P, SO, 2); k = 1; var B = tbStudy([{p:PR.baseline(), sc:SPEND_SOURCED, lt:{w:1, r:1, s:1}}, c], 2, P, SO, 2); } finally { mulberry32 = orig; }
    var moved = A[0].pov !== B[0].pov && A[0].giniD !== B[0].giniD;
    return {pass:moved && LATENT === null && n[1] === 2*n[0], detail:'no-programme wealth poverty ' + A[0].pov.toFixed(1) + ' -> ' + B[0].pov.toFixed(1) + ', income Gini ' + A[0].giniD.toFixed(3) + ' -> ' + B[0].giniD.toFixed(3) + '; draws one row ' + n[0] + ', two rows ' + n[1]}; });
  /* Step 6: the middle backing reading (aK) and the spending layer in normal years (MULT.nt). */
  function relRow(PR, x){ var c = n1Row(PR, 'framework', Object.assign({fin:'source', a:0, jn:{}, cs:{}}, REL_V5, x)); c.sc = SPEND_SOURCED; return c; }
  t('step 6, the middle backing reading: with a cap far above the payout it is H1 on every key (all of the payout backed); with caps of 8% and 16% of earned income, inflation and the backed share lie between the release row and H1 and move the right way with the cap; no random draw is added (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), orig = mulberry32, n = 0, n0;
    study(P, 2);  /* warm the supply-path cache */
    mulberry32 = function(sd){ var f = orig(sd); return function(){ n++; return f(); }; };
    try { tbStudy([relRow(PR, {})], 2, P, SO, 2); n0 = n; n = 0; var R = tbStudy([relRow(PR, {}), relRow(PR, {a:1}), relRow(PR, {aK:100}), relRow(PR, {aK:0.08}), relRow(PR, {aK:0.16})], 2, P, SO, 2); } finally { mulberry32 = orig; }
    var d = same(R[2], R[1], TB_KEYS), e = R.map(function(r){ return r.endoAnn; });
    var ok = d.length === 0 && R[1].bkA === 100 && R[0].bkA === 0 && e[0] > e[3] && e[3] > e[4] && e[4] > e[1] && R[3].bkA > 0 && R[4].bkA > R[3].bkA && R[4].bkA < 100 && n === 5*n0;
    return {pass:ok, detail:'keys differing from H1 at a cap of 100: ' + (d.join(', ') || 'none') + '; inflation a year ' + e.map(function(x){ return (x*100).toFixed(1); }).join(' / ') + '% (release, H1, cap 100, 8%, 16%); backed ' + R[3].bkA.toFixed(1) + '% and ' + R[4].bkA.toFixed(1) + '%; payout ' + R[0].bkPY.toFixed(1) + '% of earned income; draws ' + n + ' = 5 x ' + n0}; });
  t('step 6, the spending layer in normal years: with no idle labour it is the release row on every key; with idle labour it adds wages in years without a recession (more with more idle labour, less when the multiplier is too small to fill it), lowers inflation, and adds no random draw (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), orig = mulberry32, n = 0, n0, s1 = CFG.US_UNDERUSE - CFG.US_UNDERUSE_LOW;
    study(P, 2);
    mulberry32 = function(sd){ var f = orig(sd); return function(){ n++; return f(); }; };
    try { tbStudy([relRow(PR, {})], 2, P, SO, 2); n0 = n; n = 0;
      var R = tbStudy([relRow(PR, {}), relRow(PR, {ml:{nt:{m:CFG.MULT_NORMAL, s:0}}}), relRow(PR, {ml:{nt:{m:CFG.MULT_NORMAL, s:s1}}}), relRow(PR, {ml:{nt:{m:CFG.MULT_NORMAL, s:CFG.US_UNDERUSE}}}), relRow(PR, {ml:{nt:{m:0.001, s:CFG.US_UNDERUSE}}})], 2, P, SO, 2); } finally { mulberry32 = orig; }
    var d = same(R[1], R[0], TB_KEYS);
    var ok = d.length === 0 && R[2].mlNT > 0 && R[3].mlNT > R[2].mlNT && R[4].mlNT > 0 && R[4].mlNT < R[3].mlNT && R[2].endoAnn < R[0].endoAnn && R[3].endoAnn < R[2].endoAnn && n === 5*n0;
    return {pass:ok, detail:'keys differing with no idle labour: ' + (d.join(', ') || 'none') + '; wages added $' + [2, 3, 4].map(function(i){ return Math.round(R[i].mlNT); }).join(' / $') + ' per adult-year (1.1% idle, 8% idle, 8% at multiplier 0.001); inflation ' + [0, 2, 3].map(function(i){ return (R[i].endoAnn*100).toFixed(2); }).join(' / ') + '%; draws ' + n + ' = 5 x ' + n0}; });
  /* Step 7: robustness readings (housing capture, review errors and collusion, the gift over the run, the income and land taxes). */
  t('step 7, housing capture: in the no-programme run it changes nothing (no BU, so no capture) on every key; with the programme rents rise outside PTH (more when the rise reaches every renter), wealth poverty rises, and no random draw is added (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), orig = mulberry32, n = 0, n0;
    study(P, 2);
    var B0 = tbStudy([{p:PR.baseline(), sc:SPEND_SOURCED}], 2, P, SO, 2), B1 = tbStudy([{p:PR.baseline(), sc:SPEND_SOURCED, hc:{c:CFG.HOUSING_CAPTURE_HIGH, all:true}}], 2, P, SO, 2);
    mulberry32 = function(sd){ var f = orig(sd); return function(){ n++; return f(); }; };
    try { tbStudy([relRow(PR, {})], 2, P, SO, 2); n0 = n; n = 0; var R = tbStudy([relRow(PR, {}), relRow(PR, {hc:{c:CFG.HOUSING_CAPTURE}}), relRow(PR, {hc:{c:CFG.HOUSING_CAPTURE_HIGH, all:true}})], 2, P, SO, 2); } finally { mulberry32 = orig; }
    var d = same(B0[0], B1[0], TB_KEYS), ok = d.length === 0 && R[0].hcM === 0 && R[1].hcM > 0 && R[2].hcM > R[1].hcM && R[1].pov > R[0].pov && R[2].fgt0PY > R[1].fgt0PY && HCAP === null && n === 3*n0;
    return {pass:ok, detail:'no-programme keys differing: ' + (d.join(', ') || 'none') + '; mean rent mark-up ' + R[1].hcM.toFixed(1) + '% (tenants paying with BU) and ' + R[2].hcM.toFixed(1) + '% (every renter outside PTH); too little wealth ' + [0, 1, 2].map(function(i){ return R[i].pov.toFixed(1); }).join(' / ') + '%; draws ' + n + ' = 3 x ' + n0}; });
  t('step 7, review errors and collusion: with no unearned rates it is the release row on every key; the unearned shares nest (5% within 10% within 20%); without audits nothing is clawed back; the review stream draws one number per adult a year and the main stream is untouched (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), orig = mulberry32, n = 0, nS = 0, n0;
    study(P, 2);
    mulberry32 = function(sd){ var f = orig(sd), own = sd === 2 + 800023; return function(){ if (own) nS++; else n++; return f(); }; };
    try { tbStudy([relRow(PR, {})], 2, P, SO, 2); n0 = n; n = 0;
      var R = tbStudy([relRow(PR, {}), relRow(PR, {rv:{u:0}}), relRow(PR, {rv:{u:0.05}}), relRow(PR, {rv:{u:0.10}}), relRow(PR, {rv:{u:0.20}}), relRow(PR, {rv:{u:0.20, q:0}})], 2, P, SO, 2); } finally { mulberry32 = orig; }
    var d = same(R[1], R[0], TB_KEYS), T = P.years, want = 5*(T + 1)*P.nAgents;  /* five rows with the stream, each a one-year pre-pass and a full run */
    var ok = d.length === 0 && R[2].rvX > 0 && R[3].rvX > R[2].rvX && R[4].rvX > R[3].rvX && R[5].rvC === 0 && R[5].rvX > R[4].rvX && R[4].rvC > 0 && n === 6*n0 && nS === want && REVIEW === null;
    return {pass:ok, detail:'keys differing at 0%: ' + (d.join(', ') || 'none') + '; unearned pay not caught $' + [2, 3, 4, 5].map(function(i){ return Math.round(R[i].rvX); }).join(' / $') + ', clawed back $' + [2, 3, 4, 5].map(function(i){ return Math.round(R[i].rvC); }).join(' / $') + ' per adult-year (5%, 10%, 20%, 20% without audits); main draws ' + n + ' = 6 x ' + n0 + '; review-stream draws ' + nS + ' (expected ' + want + ')'}; });
  t('step 7, the taxes: the 2025 federal schedule gives $3,871.50 on $50,000 (12% marginal) and 90% of everything above the deduction when scaled far up and capped; the multiplier solved for a revenue raises it exactly when nobody responds; the income-tax and land-tax rows pay what they can, the Source pays the rest, and no random draw is added (Adverse, seed 2)', function(){
    var a = fedTax(50000, 1, 1, Infinity), b = fedTax(50000, 1, 100, 0.9), Es = [[30000, 30000, 0], [60000, 60000, 0], [150000, 150000, 0]], need = 40000, l = progLam(Es, 1, 0.9, need, 0);
    var got = Es.reduce(function(t, e){ return t + fedTax(e[0], 1, l, 0.9).tax; }, 0);
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P), orig = mulberry32, n = 0, n0;
    study(P, 2);
    mulberry32 = function(sd){ var f = orig(sd); return function(){ n++; return f(); }; };
    function tx(b2){ var c = relRow(PR, {fin:'tax'}); if (b2) c.o.taxBase = b2; return c; }
    try { tbStudy([tx(null)], 2, P, SO, 2); n0 = n; n = 0; var R = tbStudy([tx(null), tx('prog'), tx('land')], 2, P, SO, 2); } finally { mulberry32 = orig; }
    var ok = Math.abs(a.tax - 3871.5) < 1e-9 && a.m === 0.12 && Math.abs(b.tax - 0.9*(50000 - CFG.FED_STD_DED)) < 1e-6 && b.m === 0.9 && Math.abs(got/need - 1) < 1e-6 &&
      R[1].tax > 0 && R[2].tax > 0 && R[1].tax <= R[1].need*1.02 && R[2].tax <= R[2].need*1.02 && (R[1].endoAnn > 0) === (R[1].tax < R[1].need*0.999) && n === 3*n0;
    return {pass:ok, detail:'$50,000: tax ' + a.tax + ', marginal ' + a.m + '; capped ' + b.tax.toFixed(2) + '; solved multiplier ' + l.toFixed(3) + ' raises ' + got.toFixed(2) + ' of ' + need + '; tax paid / cost: flat ' + (R[0].tax/R[0].need*100).toFixed(1) + '%, progressive ' + (R[1].tax/R[1].need*100).toFixed(1) + '%, land ' + (R[2].tax/R[2].need*100).toFixed(1) + '%; inflation ' + [0, 1, 2].map(function(i){ return (R[i].endoAnn*100).toFixed(1); }).join(' / ') + '%; draws ' + n + ' = 3 x ' + n0}; });
  t('step 7, the launch gift paid for over the run under the Source: the new money for the gift is spread over the run, so the worst year of programme inflation is no worse than when it is paid as it goes, and the end price level moves by under 5% (Adverse, seed 2)', function(){
    var P = Object.assign({}, ADVERSE_REFERENCE), PR = tbPresets(P);
    study(P, 2); var R = tbStudy([relRow(PR, {}), relRow(PR, {gift:'run'})], 2, P, SO, 2);
    var ok = R[1].endoMax <= R[0].endoMax + 1e-12 && Math.abs(R[1].pLev20/R[0].pLev20 - 1) < 0.05;
    return {pass:ok, detail:'worst year of programme inflation ' + (R[0].endoMax*100).toFixed(2) + '% as paid, ' + (R[1].endoMax*100).toFixed(2) + '% over the run; end price level ' + R[0].pLev20.toFixed(3) + ' and ' + R[1].pLev20.toFixed(3)}; });
  return out;
}

/* ─── S84 (Nov 17, 2026; research-update PLAN S84): ONE START FOR EVERY STUDY RUNNER ─────────────────────────────────────────────
 * Until v5.9.12 each tool in dev/tools repeated the release's two global settings (the next-round accounting profile, applyNR6, and the testbed
 * profile, tbSetG(TB_PROFILE_G)) by hand; the central-bank study's first runs left them out (S74, preregistration Amendment 4). Now:
 *   startRelease()          applies both and returns {svN, svG, settings, restore(), checkBaseline(), withSettings()};
 *   releaseSettings()       every setting that shapes a run, defaults included, as plain data (see below);
 *   S.checkBaseline(o)      runs the frozen no-programme arm for a few seeds with the settings now in force and compares it per seed with the
 *                           release's published rows (data/baseline.json); throws on any difference, so a run that started wrongly stops;
 *   S.withSettings(out)     the run's output object with its effective settings added as `_settings` (every tool writes through this).
 * Nothing here changes a run: it reads state and applies the same two settings the tools applied. Outputs are unchanged (guard test identical). */
var S84_SCALAR_RE = /\bvar ([A-Z][A-Z0-9_]{2,})\s*=\s*(?:true|false|null|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?|'[^'\n]*'|"[^"\n]*")\s*[;,]/g;
var S84_NAMES = null;
function s84Names(){ if (S84_NAMES) return S84_NAMES; var src = typeof builtSource === 'function' ? builtSource() : '', m, seen = {}; S84_NAMES = [];
  while ((m = S84_SCALAR_RE.exec(src))) if (!seen[m[1]]){ seen[m[1]] = 1; S84_NAMES.push(m[1]); } S84_NAMES.sort(); return S84_NAMES; }
function s84Plain(x){ return JSON.parse(JSON.stringify(x === undefined ? null : x)); }
/* Every setting in force, as plain data: the engine version; every top-level boolean, number and string constant of the engine (the switches and
 * default values, found in the engine's own source and read as they stand now); the objects the tools set (accounting rule and re-study switches,
 * the testbed profile, the labour response, the PTF framework, the pathway switches, the price-model defaults); and a SHA-256 of the whole CFG
 * (its scalar entries are also listed, so a changed constant shows by name). */
function releaseSettings(){
  var g = {}; s84Names().forEach(function(n){ try { var v = eval(n); if (typeof v === 'boolean' || typeof v === 'number' || typeof v === 'string') g[n] = v; } catch (e) { /* not in scope: left out */ } });
  var cfgScalars = {}; Object.keys(CFG).forEach(function(k){ var v = CFG[k]; if (typeof v === 'number' || typeof v === 'boolean' || typeof v === 'string') cfgScalars[k] = v; });
  return {
    version: (/var META = \{\s*VERSION:'([^']+)'/.exec(require('fs').readFileSync(require('path').join(__dirname, 'index.html'), 'utf8')) || [])[1] || null,
    engineSwitches: g,
    accounting: {SURPLUS_CONSUMPTION_SHARE: SURPLUS_CONSUMPTION_SHARE, SURPLUS_CONSUMPTION_BASE: SURPLUS_CONSUMPTION_BASE, THETA_GATE: THETA_GATE, PTH_MODE: PTH_MODE, DISC_BASE: DISC_BASE},
    testbedProfile: {FBS_BU_ONCE: FBS_BU_ONCE, PTH_APPR_CONSERVE: PTH_APPR_CONSERVE, N7_BLEI: N7_BLEI, SURP_CUT_MARKUP: SURP_CUT_MARKUP},
    tbRun: s84Plain(TB_RUN), laborDefaults: s84Plain(LABOR_DEFAULTS), fw: s84Plain(FW), pathwayOff: s84Plain(PATHWAY_OFF), pmDefaults: s84Plain(PM_DEFAULTS),
    spend: {SPEND_SOURCED: SPEND_SOURCED, SPEND_FROZEN: SPEND_FROZEN},
    cfgScalars: cfgScalars, cfgSha256: sha256Of(JSON.stringify(CFG)),
    node: process.version
  };
}
/* The main row's weights, summarised: how many adults stand for the top tail, how the weights are spread, the effective sample size and the largest
 * weight. Read from a one-seed, one-year run of the frozen main row in Reference (the weights are set from the household type and the tail layer, not
 * from the random draws, so they are the same in every seed and environment; weight_tests.js checks all three). */
function weightSummary(){
  var P = Object.assign({}, FULL_INTEGRATION, {years: 2, nAgents: 500}), W = null, J = null;
  REP_HOOK = function(agents, yr){ if (yr === 0 && !W){ W = agents.map(function(a){ return a._w === undefined ? 1 : +a._w; }); J = agents.map(function(a){ return a._wtJ > 0; }); } };
  try { tbStudy(r2FreezePair(P, 'rel'), 1, P, r2MainStudy()); } finally { REP_HOOK = null; }
  var d = weightDiag(W), tail = W.filter(function(w, i){ return J[i]; }), tw = tail.reduce(function(x, y){ return x + y; }, 0);
  return {adults: d.n, sum: d.sum, ess: d.ess, maxWeight: d.maxW, maxSharePct: d.maxShare*100, tailAdults: tail.length, tailBelowTenth: tail.filter(function(w){ return w < 0.1; }).length,
    tailAboveTwo: tail.filter(function(w){ return w > 2; }).length, tailWeightSharePct: tw/d.sum*100, others: d.n - tail.length,
    othersMin: Math.min.apply(null, W.filter(function(w, i){ return !J[i]; })), othersMax: Math.max.apply(null, W.filter(function(w, i){ return !J[i]; }))};
}
/* The release's published no-programme rows, seeds 1-20 (data/baseline.json, written by dev/tools/make_baseline.js from compassionism-sim-results). */
function baselineFile(){ return require('path').join(__dirname, 'data', 'baseline.json'); }
function checkBaselineWith(o){
  o = Object.assign({env: 'ref', seeds: 2}, o || {});
  var B = JSON.parse(require('fs').readFileSync(baselineFile(), 'utf8')), R = B.rows[o.env];
  if (!R) throw new Error('baseline check: no reference rows for environment ' + o.env);
  var N = Math.min(o.seeds, R.seeds), P = Object.assign({}, {ref: FULL_INTEGRATION, adv: ADVERSE_REFERENCE, st: STRESS_TEST}[o.env], {years: B.years, nAgents: 500});
  /* S93 (v5.9.22): the published rows in data/baseline.json are the v5.9 no-programme run, so the check runs the v5.9 row (r2FreezePair's third argument):
   * it still tests what it is for, that a study started with the release's settings. When the release's own main rows are published (the rerun of part M),
   * baseline.json is rewritten from them (dev/tools/make_baseline.js) and this goes back to r2FreezePair(P, 'rel'). */
  var v59 = !B.release || B.release === 'v5.9', out = tbStudy(r2FreezePair(P, 'rel', v59), N, P, r2MainStudy()), bad = [], n = 0;
  B.keys.forEach(function(k){ var a = Array.from(out[0]._s[k]); a.forEach(function(x, s){ n++; var y = R[k][s]; if (Math.abs(x - y) > 1e-9*Math.max(1, Math.abs(y))) bad.push(o.env + ' ' + k + ' seed ' + (s + 1) + ': ' + x + ' against the release ' + y); }); });
  if (bad.length){ var e = new Error('baseline check FAILED: the no-programme arm does not equal the release per seed, so the run stops (' + bad.length + ' of ' + n + ' values differ)\n  ' + bad.slice(0, 8).join('\n  ')); e.differences = bad; throw e; }
  return {checked: true, env: o.env, seeds: N, values: n, keys: B.keys, engine: B.engine, years: B.years};
}
/* The one start: the release's two global settings, applied and recorded. `restore()` puts both back. */
function startRelease(o){
  o = o || {};
  var svN = applyNR6(), svG = tbSetG(TB_PROFILE_G), S = {svN: svN, svG: svG, baseline: null};
  S.settings = releaseSettings(); S.settings.weights = weightSummary();
  S.restore = function(){ resetNR6(svN); tbSetG(svG); };
  S.checkBaseline = function(b){ S.baseline = checkBaselineWith(b); S.settings.baseline = S.baseline; return S.baseline; };
  S.withSettings = function(out){ if (!out || typeof out !== 'object' || Array.isArray(out)) return out;
    return Object.assign({}, out, {_settings: S.settings}); };
  if (o.baseline) S.checkBaseline(o.baseline === true ? {} : o.baseline);
  return S;
}
/* Weight diagnostics: n, total weight, effective sample size (sum w)^2 / sum w^2, the largest single weight and its share of the total, and
 * how many weights are zero. Used by the weight tests and available to any study that reports weighted figures. */
function weightDiag(w){ var n = w.length, s = 0, s2 = 0, mx = 0, z = 0, i; for (i = 0; i < n; i++){ var x = +w[i]; s += x; s2 += x*x; if (x > mx) mx = x; if (x === 0) z++; }
  return {n: n, sum: s, ess: s2 > 0 ? s*s/s2 : 0, maxW: mx, maxShare: s > 0 ? mx/s : 0, zeros: z}; }
Object.assign(module.exports, { startRelease, releaseSettings, checkBaselineWith, weightDiag, weightSummary, baselineFile });

/* ─── CLI modes ──────────────────────────────────────────────────────── */


if (require.main === module) {
  /* v4.21: `--agents=N` sets the population of every run in every mode (default 500, the page's
   * reference population). Seeds and agents are separate axes: the project's earlier "N=5,000"
   * studies were 5,000 seeds of 500 agents; `--agents` scales the population inside each run. */
  var AGENTS_ARG = process.argv.filter(function(a){ return /^--agents=\d+$/.test(a); })[0];
  process.argv = process.argv.filter(function(a){ return !/^--agents=/.test(a); });
  if (AGENTS_ARG){ var nAgArg = parseInt(AGENTS_ARG.split('=')[1], 10); [FULL_INTEGRATION, BASELINE, STRESS_TEST, ADVERSE_REFERENCE, HIGH_AUTOMATION, CCO_ONLY].forEach(function(q){ q.nAgents = nAgArg; }); }
  var AG = FULL_INTEGRATION.nAgents;
  var mode = process.argv[2] || 'validate';

  if (mode === 'validate') {
    /* v4.20: asserts, and exits 1 on any mismatch, so a CI job (see .github/workflows) fails on
     * a regression instead of printing it for someone to read. Checks the shipped engine against
     * the v4.20 figures, then the legacy automation sampler at the old 0.47 share against v4.19's,
     * which proves the before/after switch reproduces the previous release exactly. */
    CFG.WEALTH_FLOOR = -10000; // shipped default
    if (AG !== 500){ console.log('validate runs the documented 500-agent populations; --agents is ignored here'); [FULL_INTEGRATION, BASELINE, STRESS_TEST, ADVERSE_REFERENCE, HIGH_AUTOMATION, CCO_ONLY].forEach(function(q){ q.nAgents = 500; }); }
    var r = runScenario(FULL_INTEGRATION, 42);
    console.log('=== Validation: seed 42, Full Integration, 20yr, WEALTH_FLOOR=-10000 (shipped default) ===');
    console.log(JSON.stringify(r, null, 2));
    var KEYS = [['bleiMed','Median BLEI (d)'],['bleiPovPct','BLEI poverty (%)'],['wealth','Median wealth ($)'],['pov','Wealth poverty (%)'],
      ['gini','Net-wealth Gini'],['stab','System Stability (%)'],['avgEDC','Avg EDC (%)'],['fracAtFloor','Pinned at the floor (share)']];
    var DOC = {
      'v4.21 (shipped)': {bleiMed:1975, bleiPovPct:13.2, wealth:570661, pov:15.8, gini:0.518, stab:88.8, avgEDC:24.2, fracAtFloor:0.088},
      'v4.19 (legacy automation sampler, share 0.47)': {bleiMed:1965, bleiPovPct:13.6, wealth:559223, pov:16.6, gini:0.534, stab:88.5, avgEDC:24.9, fracAtFloor:0.106}
    };
    function check(label, got){
      var want = DOC[label], bad = [];
      console.log('\n' + label + ' (CONTRIBUTING.md regression table):');
      KEYS.forEach(function(k){ var ok = got[k[0]] === want[k[0]]; if (!ok) bad.push(label.split(' ')[0] + ' ' + k[1]);
        console.log('  ' + (ok ? 'ok  ' : 'FAIL') + '  ' + k[1] + ': ' + got[k[0]] + (ok ? '' : '  (documented ' + want[k[0]] + ')')); });
      return bad;
    }
    var fails = check('v4.21 (shipped)', r);
    var savedShare = CFG.AUTO_HIGH_SHARE; AUTOMATION_SAMPLER_LEGACY = true; CFG.AUTO_HIGH_SHARE = 0.47;
    var rl = runScenario(FULL_INTEGRATION, 42);
    AUTOMATION_SAMPLER_LEGACY = false; CFG.AUTO_HIGH_SHARE = savedShare;
    fails = fails.concat(check('v4.19 (legacy automation sampler, share 0.47)', rl));
    /* v4.21: stored seed-42 fixtures for every preset (the v4.12 test-hierarchy item's "regression
     * fixtures beyond the single seed-42 table"), and a check that RELIEF_PRICE_LEGACY reproduces
     * v4.20's two inflation presets, the only ones the v4.21 relief fix moves. */
    var PRESET_KEYS = [['pov','wealth poverty %'],['wealth','median wealth $'],['bleiMed','median BLEI d'],['gini','net-wealth Gini'],['bleiPovPct','BLEI poverty %']];
    var PRESET_DOC = [
      ['Full Integration', FULL_INTEGRATION, {pov:15.8, wealth:570661, bleiMed:1975, gini:0.518, bleiPovPct:13.2}],
      ['CCO Only', CCO_ONLY, {pov:24.8, wealth:427239, bleiMed:1283, gini:0.575, bleiPovPct:21}],
      ['Traditional Welfare Baseline (3%)', BASELINE, {pov:68.8, wealth:-10000, bleiMed:8, gini:0.824, bleiPovPct:67.6}],
      ['High Automation (25yr)', HIGH_AUTOMATION, {pov:27.8, wealth:382123, bleiMed:1351, gini:0.603, bleiPovPct:25.8}],
      ['Adverse Environment', ADVERSE_REFERENCE, {pov:36.8, wealth:205005, bleiMed:723, gini:0.658, bleiPovPct:32.4}],
      ['Stress Test', STRESS_TEST, {pov:59.8, wealth:-10000, bleiMed:16, gini:0.785, bleiPovPct:57.2}],
      ['Adverse Environment, RELIEF_PRICE_LEGACY (= v4.20)', ADVERSE_REFERENCE, {pov:35, wealth:218851, bleiMed:819, gini:0.646, bleiPovPct:31.2}, true],
      ['Stress Test, RELIEF_PRICE_LEGACY (= v4.20)', STRESS_TEST, {pov:59, wealth:-10000, bleiMed:16, gini:0.781, bleiPovPct:56.6}, true]];
    console.log('\nSeed-42 preset fixtures (v4.21):');
    PRESET_DOC.forEach(function(d){
      RELIEF_PRICE_LEGACY = !!d[3]; var g = runScenario(d[1], 42); RELIEF_PRICE_LEGACY = false;
      var bad = PRESET_KEYS.filter(function(k){ return g[k[0]] !== d[2][k[0]]; });
      if (bad.length) fails.push(d[0] + ': ' + bad.map(function(k){ return k[1] + ' ' + g[k[0]] + ' (documented ' + d[2][k[0]] + ')'; }).join('; '));
      console.log('  ' + (bad.length ? 'FAIL' : 'ok  ') + '  ' + d[0] + ': ' + PRESET_KEYS.map(function(k){ return g[k[0]]; }).join(' / '));
    });
    console.log(fails.length ? '\nVALIDATION FAILED: ' + fails.join(', ') : '\nVALIDATION PASSED: the documented regressions and all preset fixtures reproduce exactly.');
    if (fails.length) process.exitCode = 1;
  }

  if (mode === 'constants') {
    /* v5.2.2 (audit A3, Muse F3): the constants the pages quote, written for dev/tools/release_data.py (Python cannot read CFG) to dev/runs/constants.json, or
     * to --json=PATH. The release file's inputs and the cards' meanings are built from it, so no page types the wealth line by hand; domtest Phase 14 confirms
     * this command, the file and the release file agree. */
    var CJA = process.argv.filter(function(a){ return /^--json=/.test(a); })[0], CJP = CJA ? CJA.slice(7) : require('path').join(__dirname, 'dev', 'runs', 'constants.json');
    var CJT = JSON.stringify(pageConstants(), null, 1) + '\n';
    require('fs').writeFileSync(CJP, CJT); console.log('wrote ' + CJP + ': ' + CJT.replace(/\s+/g, ' ').trim());
  }

  if (mode === 'unit') {
    var UC = 0, ulog = console.log;  /* audit E6: count the tests run (PASS and FAIL lines; page-only SKIP lines are not tests run) */
    console.log = function(x){ if (typeof x === 'string' && /^  (PASS|FAIL)  /.test(x)) UC++; return ulog.apply(console, arguments); };
    /* v4.20: the pure-function suite against this file. domtest.js Phase 8 runs the same suite
     * against index.html, including the five page-only functions skipped here. */
    var U = unitSuite(unitTargets()), nf = 0;
    console.log('=== unitSuite() against harness.js ===');
    U.forEach(function(x){ if (!x.pass) nf++; console.log('  ' + (x.skipped ? 'SKIP' : x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + U.filter(function(x){ return !x.skipped; }).length + ' run, ' + U.filter(function(x){ return x.skipped; }).length + ' skipped (page-only), ' + nf + ' failed');
    /* Session 2: the price module's tests (harness-only; the page has none of these functions). */
    var PU = priceUnitSuite(), pf = 0;
    console.log('\n=== priceUnitSuite(): A2 price rule and the framework conversion model (harness-only) ===');
    PU.forEach(function(x){ if (!x.pass) pf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + PU.length + ' run, ' + pf + ' failed');
    /* Session 4: the labor module's tests (harness-only). */
    var LU = laborUnitSuite(), lf = 0;
    console.log('\n=== laborUnitSuite(): A3 labor supply and the UBI comparator (harness-only) ===');
    LU.forEach(function(x){ if (!x.pass) lf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + LU.length + ' run, ' + lf + ' failed');
    /* Session 5: the restudy switches (THETA_GATE, PTH_MODE, DISC_BASE), the joint run and the price-neutral search (harness-only). */
    var RU = s5UnitSuite(), rf = 0;
    console.log('\n=== s5UnitSuite(): session 5 restudy switches, joint price and labor run, price-neutral search (harness-only) ===');
    RU.forEach(function(x){ if (!x.pass) rf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + RU.length + ' run, ' + rf + ' failed');
    /* Session 6: the testbed (harness-only). */
    var TU = tbUnitSuite(), tf = 0;
    console.log('\n=== tbUnitSuite(): A4 testbed presets, uniform accounting and the financing switch (harness-only) ===');
    TU.forEach(function(x){ if (!x.pass) tf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + TU.length + ' run, ' + tf + ' failed');
    /* Session 15 (N1): project hiring (harness-only). */
    var JU = projUnitSuite(), jf = 0;
    console.log('\n=== projUnitSuite(): N1 project hiring paid in expired BU (harness-only) ===');
    JU.forEach(function(x){ if (!x.pass) jf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + JU.length + ' run, ' + jf + ' failed');
    /* Session 19 (N1, s38): ESP payroll (harness-only). */
    var EU = espUnitSuite(), ef = 0;
    console.log('\n=== espUnitSuite(): N1 ESP payroll in expired BU at workers\' own rates (harness-only) ===');
    EU.forEach(function(x){ if (!x.pass) ef++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + EU.length + ' run, ' + ef + ' failed');
    /* Session 21 (s41; i10-1): BLEI by group (harness-only reporting). */
    var BU_ = bleiUnitSuite(), bf = 0;
    console.log('\n=== bleiUnitSuite(): BLEI by group beside FGT2 (s41; reporting only) ===');
    BU_.forEach(function(x){ if (!x.pass) bf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + BU_.length + ' run, ' + bf + ' failed');
    var ZU = s34UnitSuite(), zf = 0;
    console.log('\n=== s34UnitSuite(): the damping off by default, the capacity term and the N1 rows in match (s34; harness-only) ===');
    ZU.forEach(function(x){ if (!x.pass) zf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + ZU.length + ' run, ' + zf + ' failed');
    var SU = surpUnitSuite(), sf = 0;
    console.log('\n=== surpUnitSuite(): plan step 1, the ESP surplus split (harness-only) ===');
    SU.forEach(function(x){ if (!x.pass) sf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + SU.length + ' run, ' + sf + ' failed');
    var PDU = prodUnitSuite(), pdf = 0;
    console.log('\n=== prodUnitSuite(): plan step 2, the production side (harness-only) ===');
    PDU.forEach(function(x){ if (!x.pass) pdf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + PDU.length + ' run, ' + pdf + ' failed');
    var SRU = srcUnitSuite(), srf = 0;
    console.log('\n=== srcUnitSuite(): plan step 3, the Source financing (harness-only) ===');
    SRU.forEach(function(x){ if (!x.pass) srf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + SRU.length + ' run, ' + srf + ' failed');
    var JNU = joinUnitSuite(), jnf = 0;
    console.log('\n=== joinUnitSuite(): plan step 4, joining and leaving (harness-only) ===');
    JNU.forEach(function(x){ if (!x.pass) jnf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + JNU.length + ' run, ' + jnf + ' failed');
    var CSU = costUnitSuite(), csf = 0;
    console.log('\n=== costUnitSuite(): plan step 5, PTF running costs and PTH capital (harness-only) ===');
    CSU.forEach(function(x){ if (!x.pass) csf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + CSU.length + ' run, ' + csf + ' failed');
    var OCU = octUnitSuite(), ocf = 0;
    console.log('\n=== octUnitSuite(): plan step 6, the octave rule (harness-only) ===');
    OCU.forEach(function(x){ if (!x.pass) ocf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + OCU.length + ' run, ' + ocf + ' failed');
    var SPU = spendUnitSuite(), spf = 0;
    console.log('\n=== spendUnitSuite(): plan step 7, the spending rule (harness-only) ===');
    SPU.forEach(function(x){ if (!x.pass) spf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + SPU.length + ' run, ' + spf + ' failed');
    var AVU = avoidUnitSuite(), avf = 0;
    console.log('\n=== avoidUnitSuite(): plan step 9, public costs of poverty avoided (harness-only) ===');
    AVU.forEach(function(x){ if (!x.pass) avf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + AVU.length + ' run, ' + avf + ' failed');
    var PVU = privUnitSuite(), pvf = 0;
    console.log('\n=== privUnitSuite(): plan step 14, private ESPs pass the premium to BU customers (harness-only) ===');
    PVU.forEach(function(x){ if (!x.pass) pvf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + PVU.length + ' run, ' + pvf + ' failed');
    var V5P = v5ProdUnitSuite(), v5f = 0;
    console.log('\n=== v5ProdUnitSuite(): plan step 15, creative output at market value and capacity within a year (harness-only) ===');
    V5P.forEach(function(x){ if (!x.pass) v5f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + V5P.length + ' run, ' + v5f + ' failed');
    var MLU = multUnitSuite(), mlf = 0;
    console.log('\n=== multUnitSuite(): plan step 16, the spending layer (harness-only) ===');
    MLU.forEach(function(x){ if (!x.pass) mlf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + MLU.length + ' run, ' + mlf + ' failed');
    var AWU = avoidWideUnitSuite(), awf = 0;
    console.log('\n=== avoidWideUnitSuite(): plan step 17, wider public costs avoided (harness-only) ===');
    AWU.forEach(function(x){ if (!x.pass) awf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + AWU.length + ' run, ' + awf + ' failed');
    var RPU = reportUnitSuite(), rpf = 0;
    console.log('\n=== reportUnitSuite(): audit F3 and E5, price-level median and percentiles in the panel, and its provenance manifest (harness-only) ===');
    RPU.forEach(function(x){ if (!x.pass) rpf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + RPU.length + ' run, ' + rpf + ' failed');
    var MXU = matrixUnitSuite(), mxf = 0;
    console.log('\n=== matrixUnitSuite(): audit V5-05, the feature matrix: framework alone, each module added, every module together (harness-only) ===');
    MXU.forEach(function(x){ if (!x.pass) mxf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + MXU.length + ' run, ' + mxf + ' failed');
    var V52U = v52UnitSuite(), v52f = 0;
    console.log('\n=== v52UnitSuite(): the v5.2 round (harness-only) ===');
    V52U.forEach(function(x){ if (!x.pass) v52f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + V52U.length + ' run, ' + v52f + ' failed');
    var HHU = hhUnitSuite(), hhf = 0;
    console.log('\n=== hhUnitSuite(): v5.3 B3, households (harness-only) ===');
    HHU.forEach(function(x){ if (!x.pass) hhf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + HHU.length + ' run, ' + hhf + ' failed');
    var ACU = acctUnitSuite(), acf = 0;
    console.log('\n=== acctUnitSuite(): v5.3 B2, the accounting identities over the release rows (harness-only) ===');
    ACU.forEach(function(x){ if (!x.pass) acf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + ACU.length + ' run, ' + acf + ' failed');
    var GCU = gateUnitSuite(), gcf = 0;
    console.log('\n=== gateUnitSuite(): audit V5-02, the BLEI gate reads this year\'s BU (harness-only) ===');
    GCU.forEach(function(x){ if (!x.pass) gcf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + GCU.length + ' run, ' + gcf + ' failed');
    var V54U = v54UnitSuite(), v54f = 0;
    console.log('\n=== v54UnitSuite(): the v5.4 round (harness-only) ===');
    V54U.forEach(function(x){ if (!x.pass) v54f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + V54U.length + ' run, ' + v54f + ' failed');
    var HLU = healthUnitSuite(), hlf = 0;
    console.log('\n=== healthUnitSuite(): health coverage and today\'s safety net (sessions 2a-2b; harness-only) ===');
    HLU.forEach(function(x){ if (!x.pass) hlf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + HLU.length + ' run, ' + hlf + ' failed');
    var BKU = bkmUnitSuite(), bkf = 0;
    console.log('\n=== bkmUnitSuite(): S51, backing as a mechanism (harness-only) ===');
    BKU.forEach(function(x){ if (!x.pass) bkf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + BKU.length + ' run, ' + bkf + ' failed');
    var FXU = fxUnitSuite(), fxf = 0;
    console.log('\n=== fxUnitSuite(): S47, the second implementation\'s fixes (harness-only) ===');
    FXU.forEach(function(x){ if (!x.pass) fxf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + FXU.length + ' run, ' + fxf + ' failed');
    var S68U = s68UnitSuite(), s68f = 0;
    console.log('\n=== s68UnitSuite(): S68, the financing identity, fx.fin, costs at the within-year price level, the per-run reset (harness-only) ===');
    S68U.forEach(function(x){ if (!x.pass) s68f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + S68U.length + ' run, ' + s68f + ' failed');
    var S72U = s72UnitSuite(), s72f = 0;
    console.log('\n=== s72UnitSuite(): S72, the government account, fx.fin debt and cap, the financing frontier (harness-only) ===');
    S72U.forEach(function(x){ if (!x.pass) s72f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + S72U.length + ' run, ' + s72f + ' failed');
    var S73U = s73UnitSuite(), s73f = 0;
    console.log('\n=== s73UnitSuite(): S73, yearly movement in and out of the labour force and the participation margin (harness-only) ===');
    S73U.forEach(function(x){ if (!x.pass) s73f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    var S73S = s73Stock(100); if (!S73S.pass) s73f++;
    console.log('  ' + (S73S.pass ? 'PASS' : 'FAIL') + '  S73: without ageing the stock-holding flows keep the out share: year 20 minus year 0 within 1 point (no programme, Reference, seeds 1-100)\n         ' + S73S.y0.toFixed(2) + '% -> ' + S73S.yL.toFixed(2) + '% (difference ' + S73S.m.toFixed(2) + ', standard error ' + S73S.se.toFixed(2) + ')');
    console.log('\n' + (S73U.length + 1) + ' run, ' + s73f + ' failed');
    var S74U = s74UnitSuite(), s74f = 0;
    console.log('\n=== s74UnitSuite(): S74, the history environment and the central bank (harness-only) ===');
    S74U.forEach(function(x){ if (!x.pass) s74f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + S74U.length + ' run, ' + s74f + ' failed');
    var S75U = s75UnitSuite(), s75f = 0;
    console.log('\n=== s75UnitSuite(): S75, the era paths and settings (harness-only) ===');
    S75U.forEach(function(x){ if (!x.pass) s75f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + S75U.length + ' run, ' + s75f + ' failed');
    var SXU = sxUnitSuite(), sxf = 0;
    console.log('\n=== sxUnitSuite(): S52, the outside supply shock (harness-only) ===');
    SXU.forEach(function(x){ if (!x.pass) sxf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + SXU.length + ' run, ' + sxf + ' failed');
    var SEU = secUnitSuite(), sef = 0;
    console.log('\n=== secUnitSuite(): S53, security outcomes and the S19 series (harness-only) ===');
    SEU.forEach(function(x){ if (!x.pass) sef++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + SEU.length + ' run, ' + sef + ' failed');
    var DMU = dmUnitSuite(), dmf = 0;
    console.log('\n=== dmUnitSuite(): S57, distribution measures (harness-only) ===');
    DMU.forEach(function(x){ if (!x.pass) dmf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + DMU.length + ' run, ' + dmf + ' failed');
    var LVU = lvUnitSuite(), lvf = 0;
    console.log('\n=== lvUnitSuite(): S54, the policy levers (harness-only) ===');
    LVU.forEach(function(x){ if (!x.pass) lvf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + LVU.length + ' run, ' + lvf + ' failed');
    var PAU = paUnitSuite(), paf = 0;
    console.log('\n=== paUnitSuite(): S55, open PTF access (harness-only) ===');
    PAU.forEach(function(x){ if (!x.pass) paf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + PAU.length + ' run, ' + paf + ' failed');
    var LFU = lfUnitSuite(), lff = 0;
    console.log('\n=== lfUnitSuite(): S61, baseline scope (harness-only) ===');
    LFU.forEach(function(x){ if (!x.pass) lff++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + LFU.length + ' run, ' + lff + ' failed');
    var RTU = rtUnitSuite(), rtf = 0;
    console.log('\n=== rtUnitSuite(): S59, wealth held by asset class (harness-only) ===');
    RTU.forEach(function(x){ if (!x.pass) rtf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + RTU.length + ' run, ' + rtf + ' failed');
    var WTU = wtUnitSuite(), wtf = 0;
    console.log('\n=== wtUnitSuite(): S59 part 2, the weighted top tail, business owners and capital income (harness-only) ===');
    WTU.forEach(function(x){ if (!x.pass) wtf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + WTU.length + ' run, ' + wtf + ' failed');
    var CRU = crUnitSuite(), crf = 0;
    console.log('\n=== crUnitSuite(): S71, a creditor side for fixed-rate debt (harness-only) ===');
    CRU.forEach(function(x){ if (!x.pass) crf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + CRU.length + ' run, ' + crf + ' failed');
    var BGU = bgUnitSuite(), bgf = 0;
    console.log('\n=== bgUnitSuite(): S60, bargaining power: a worker\'s outside option and an employer markdown (harness-only) ===');
    BGU.forEach(function(x){ if (!x.pass) bgf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + BGU.length + ' run, ' + bgf + ' failed');
    var POU = poUnitSuite(), pof = 0;
    console.log('\n=== poUnitSuite(): S62, PTF realism: running costs and who pays, PTF workers and wages, the density tests (harness-only) ===');
    POU.forEach(function(x){ if (!x.pass) pof++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + POU.length + ' run, ' + pof + ' failed');
    var MOU = moUnitSuite(), mof = 0;
    console.log('\n=== moUnitSuite(): the months inside the year: pay and payments that lag behind prices (harness-only) ===');
    MOU.forEach(function(x){ if (!x.pass) mof++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + MOU.length + ' run, ' + mof + ' failed');
    var RNU = rnUnitSuite(), rnf = 0;
    console.log('\n=== rnUnitSuite(): rents that outpace prices, held rent and landlords (harness-only) ===');
    RNU.forEach(function(x){ if (!x.pass) rnf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + RNU.length + ' run, ' + rnf + ' failed');
    var CTU = ctUnitSuite(), ctf = 0;
    console.log('\n=== ctUnitSuite(): a company tax as households meet it (harness-only) ===');
    CTU.forEach(function(x){ if (!x.pass) ctf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + CTU.length + ' run, ' + ctf + ' failed');
    var CLU = clUnitSuite(), clf = 0;
    console.log('\n=== clUnitSuite(): S94, the Creative Collectives\' lending to community businesses and charters of public operators (harness-only) ===');
    CLU.forEach(function(x){ if (!x.pass) clf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + CLU.length + ' run, ' + clf + ' failed');
    var PRU = prUnitSuite(), prf = 0;
    console.log('\n=== prUnitSuite(): S58, the capacity price rule and the money-flow table (harness-only) ===');
    PRU.forEach(function(x){ if (!x.pass) prf++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + PRU.length + ' run, ' + prf + ' failed');
    var S82U = s82UnitSuite(), s82f = 0;
    console.log('\n=== s82UnitSuite(): S82, the v6 readings: the BU\'s delay, the wage catch-up and the essentials supply limit (harness-only) ===');
    S82U.forEach(function(x){ if (!x.pass) s82f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + S82U.length + ' run, ' + s82f + ' failed');
    var S100U = s100UnitSuite(), s100f = 0;
    console.log('\n=== s100UnitSuite(): S100, earnings by household type and the child and dependent care credit (harness-only) ===');
    S100U.forEach(function(x){ if (!x.pass) s100f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + S100U.length + ' run, ' + s100f + ' failed');
    if (s100f) process.exitCode = 1;
    var S85U = s85UnitSuite(), s85f = 0;
    console.log('\n=== s85UnitSuite(): S85, output per hour and automation: the path, shorter hours, refusals, zero = identical, the identity, pairing, nesting, accounts and draws (harness-only) ===');
    S85U.forEach(function(x){ if (!x.pass) s85f++; console.log('  ' + (x.pass ? 'PASS' : 'FAIL') + '  ' + x.name + (x.detail ? '\n         ' + x.detail : '')); });
    console.log('\n' + S85U.length + ' run, ' + s85f + ' failed');
    if (clf || nf || pf || lf || rf || tf || jf || ef || bf || zf || sf || pdf || srf || jnf || csf || ocf || spf || avf || pvf || v5f || mlf || awf || gcf || rpf || mxf || v52f || acf || hhf || v54f || hlf || bkf || fxf || s68f || s72f || s73f || s74f || s75f || sxf || sef || lvf || paf || lff || dmf || prf || rtf || wtf || crf || bgf || pof || mof || rnf || ctf || s82f || s85f) process.exitCode = 1;
    console.log = ulog;
    var wc = process.argv.indexOf('--write-counts') >= 0, cc = docCounts('unit', UC, wc);  /* audit E6 */
    console.log('\n' + UC + ' unit tests run in all; ' + (cc.found.length === 0 ? 'FAIL  no <!-- count:unit --> marker in README.md or CONTRIBUTING.md' : cc.stale.length === 0 ? 'the number quoted in the docs (' + cc.found.length + ' places) is current' : wc ? 'FIXED  the number quoted in the docs was ' + cc.stale.join(', ') + '; rewritten' : 'FAIL  the number quoted in the docs is stale (' + cc.stale.join(', ') + '); run node harness.js unit --write-counts'));
    if (cc.found.length === 0 || (cc.stale.length > 0 && !wc)) process.exitCode = 1;
  }

  if (mode === 'automation') {
    /* v4.20: the calibration behind CFG.AUTO_*. Sections: fit | sweep (default: both).
     * Data: plotly/datasets job-automation-probability.csv — Frey & Osborne (2013)'s 702
     * occupations with May-2016 BLS OES employment (numbEmployed column); every row checked
     * against the paper's appendix (pp. 57-72) in v4.20 and matching on SOC code, rank and
     * probability. The distribution below is that file's employment-weighted histogram of
     * probabilities in tenths, so this mode needs no network access. */
    CFG.WEALTH_FLOOR = -10000;
    var nA = parseInt(process.argv[3] || '500', 10), secA = process.argv[4] || 'all';
    var EMP_HIST = [0.200, 0.059, 0.034, 0.033, 0.014, 0.050, 0.106, 0.066, 0.110, 0.328];
    var DATA = {mean:0.592, gt07:0.501, lt03:0.293, ge05:0.660};
    function mixCDF(x, pi, a, b){ return pi*Math.pow(x, a) + (1-pi)*(1 - Math.pow(1-x, b)); }
    var VARIANTS = [
      {l:'v4.19: share 0.47, rejection-sampled Beta(6,1)/Beta(1,6)', legacy:true, pi:0.47, a:6, b:6},
      {l:'share 0.47, inverse-CDF (isolates the sampler change)', pi:0.47, a:6, b:6},
      {l:'share 0.50 (F&O >0.7 band at 2016 employment)', pi:0.50, a:6, b:6},
      {l:'v4.20: share 0.63 (mean-matched)', pi:0.63, a:6, b:6},
      {l:'share 0.66 (employment-weighted MLE, shapes fixed)', pi:0.66, a:6, b:6},
      {l:'free-shape MLE: 0.706 Beta(4.02,1) / Beta(1,11.03)', pi:0.706, a:4.017, b:11.028}];
    if (secA === 'fit' || secA === 'all'){
      console.log('=== automationRisk mixture vs Frey & Osborne, employment-weighted (data: mean ' + DATA.mean + ', >0.7 ' + DATA.gt07 + ', <0.3 ' + DATA.lt03 + ', >=0.5 ' + DATA.ge05 + ') ===');
      console.log('variant | mean | >0.7 | <0.3 | >=0.5 | max gap to the data CDF at tenths');
      VARIANTS.forEach(function(v){
        var cum = 0, gap = 0;
        for (var i = 0; i < 10; i++){ cum += EMP_HIST[i]; gap = Math.max(gap, Math.abs(mixCDF((i+1)/10, v.pi, v.a, v.b) - cum)); }
        var m = v.pi*v.a/(v.a+1) + (1-v.pi)/(v.b+1);
        console.log(v.l + ' | ' + m.toFixed(3) + ' | ' + (1-mixCDF(0.7, v.pi, v.a, v.b)).toFixed(3) + ' | ' + mixCDF(0.3, v.pi, v.a, v.b).toFixed(3) + ' | ' + (1-mixCDF(0.5, v.pi, v.a, v.b)).toFixed(3) + ' | ' + gap.toFixed(3));
      });
    }
    if (secA === 'sweep' || secA === 'all'){
      var saveA = [CFG.AUTO_HIGH_SHARE, CFG.AUTO_HIGH_A, CFG.AUTO_LOW_B];
      console.log('=== Outcomes by variant: seeds 1-' + nA + ', ' + AG + ' agents (mean across runs, final year) ===');
      console.log('variant | scenario | wealth poverty % | BLEI poverty % | median wealth | median BLEI (d) | seed 42 wealth poverty % / median wealth');
      [['High Automation (25yr)', HIGH_AUTOMATION], ['Adverse Environment', ADVERSE_REFERENCE], ['Stress Test', STRESS_TEST], ['Full Integration (automation off)', FULL_INTEGRATION]].forEach(function(sc){
        VARIANTS.forEach(function(v){
          AUTOMATION_SAMPLER_LEGACY = !!v.legacy; CFG.AUTO_HIGH_SHARE = v.pi; CFG.AUTO_HIGH_A = v.a; CFG.AUTO_LOW_B = v.b;
          var rs = runMany(sc[1], nA), s42 = runScenario(sc[1], 42);
          console.log(v.l + ' | ' + sc[0] + ' | ' + mean(col(rs,'pov')).toFixed(2) + ' | ' + mean(col(rs,'bleiPovPct')).toFixed(2) + ' | $' + Math.round(mean(col(rs,'wealth'))).toLocaleString() +
            ' | ' + Math.round(mean(col(rs,'bleiMed'))) + ' | ' + s42.pov + '% / $' + s42.wealth.toLocaleString());
        });
      });
      AUTOMATION_SAMPLER_LEGACY = false; CFG.AUTO_HIGH_SHARE = saveA[0]; CFG.AUTO_HIGH_A = saveA[1]; CFG.AUTO_LOW_B = saveA[2];
    }
  }

  if (mode === 'sweep') {
    var nSeeds = parseInt(process.argv[3] || '500', 10);
    var baseSeed = 1;
    var floors = [0, -10000, -25000, -50000];
    var configs = { FullIntegration: FULL_INTEGRATION, Baseline: BASELINE };
    var t0 = Date.now();
    var out = {};
    floors.forEach(function(floor){
      CFG.WEALTH_FLOOR = floor;
      out[floor] = {};
      Object.keys(configs).forEach(function(cname){
        var p = configs[cname];
        var runs = [];
        for (var s = 0; s < nSeeds; s++){ runs.push(runScenario(p, baseSeed + s)); }
        out[floor][cname] = runs;
      });
    });
    var t1 = Date.now();
    console.error('sweep runtime: ' + ((t1-t0)/1000).toFixed(1) + 's for N=' + nSeeds + ' seeds x ' + floors.length + ' floors x 2 configs');

    function summarize(runs, key){
      var vals = runs.map(function(r){ return r[key]; });
      var n = vals.length;
      var mean = vals.reduce(function(s,x){return s+x;},0)/n;
      var sd = Math.sqrt(vals.reduce(function(s,x){return s+(x-mean)*(x-mean);},0)/Math.max(1,n-1));
      var sorted = vals.slice().sort(function(a,b){return a-b;});
      var median = n%2===0 ? (sorted[n/2-1]+sorted[n/2])/2 : sorted[Math.floor(n/2)];
      return {mean:mean, sd:sd, ci95:1.96*sd/Math.sqrt(n), median:median};
    }

    var KEYS = ['wealth','p10','p90','gini','pov','bleiMed','bleiPovPct','pctFlourishing','avgEDC','stab'];
    console.log('=== WEALTH_FLOOR sweep: N=' + nSeeds + ' seeds (1-' + nSeeds + '), 500 agents, 20yr, shock off ===');
    var summary = {};
    floors.forEach(function(floor){
      summary[floor] = {};
      Object.keys(configs).forEach(function(cname){
        var runs = out[floor][cname];
        console.log('--- floor=' + floor + ' / ' + cname + ' ---');
        var s = {};
        KEYS.forEach(function(k){
          s[k] = summarize(runs, k);
          console.log('  ' + k + ': mean=' + s[k].mean.toFixed(3) + ' median=' + s[k].median.toFixed(3) + ' sd=' + s[k].sd.toFixed(3) + ' ci95=\u00b1' + s[k].ci95.toFixed(3));
        });
        var fracAtFloorMean = runs.reduce(function(a,r){return a+r.fracAtFloor;},0)/runs.length;
        var pctMedianPinned = runs.filter(function(r){return r.medianPinned;}).length/runs.length*100;
        console.log('  fracAtFloor (mean across seeds, % of AGENTS pinned): ' + (fracAtFloorMean*100).toFixed(1) + '%');
        console.log('  seeds where the MEDIAN is pinned exactly at floor:  ' + pctMedianPinned.toFixed(1) + '%');
        s.fracAtFloorMean = fracAtFloorMean;
        s.pctMedianPinned = pctMedianPinned;
        summary[floor][cname] = s;
      });
    });
    console.log('\n=== RAW JSON (machine-readable) ===');
    console.log(JSON.stringify(summary));
  }

  if (mode === 'blei-components') {
    CFG.WEALTH_FLOOR = -10000;
    var rows = runScenarioWithComponents(FULL_INTEGRATION, 42);
    console.log('=== calcBLEIComponents() per year, seed 42, Full Integration, 20yr ===');
    console.log('yr\tcashDays\tincomeDays\tbenefitDays\tCCO participation frac');
    rows.forEach(function(r){ console.log(r.yr+'\t'+r.cash+'\t\t'+r.inc+'\t\t'+r.ben+'\t\t'+r.partFrac); });
  }

  /* v4.16: the two studies behind CONTRIBUTING.md's v4.16 Release Notes, so their tables can be
   * regenerated rather than taken on trust. Both hold shocks and automation off (the harness's
   * documented scope) and aggregate seeds 1..N at --agents (default 500) agents / 20 years. */
  function aggregate(p, N){
    var keys = ['pov','gini','wealth','bleiMed','bleiPovPct','fracAtFloor','incPov','incPovExt','basketPov','basketPovGross','stab','recessionYears'], s = {}, pinned = 0, medW = [];  // v4.17: +incPov, basketPov, stab, recessionYears
    keys.forEach(function(k){ s[k] = 0; });
    for (var seed = 1; seed <= N; seed++){
      var r = runScenario(p, seed);
      keys.forEach(function(k){ s[k] += r[k]; });
      if (r.medianPinned) pinned++;
      medW.push(r.wealth);
    }
    keys.forEach(function(k){ s[k] = +(s[k]/N).toFixed(3); });
    medW.sort(function(a,b){ return a-b; });
    s.medianOfMedianWealth = medW[Math.floor(N/2)];
    s.runsMedianPinned = +(pinned/N).toFixed(3);
    return s;
  }
  if (mode === 'infl-match') {
    CFG.WEALTH_FLOOR = -10000;
    var nI = parseInt(process.argv[3] || '500', 10);
    console.log('=== Baseline inflation asymmetry (v4.16): seeds 1-' + nI + ', ' + AG + ' agents, 20yr, shocks off ===');
    [['Baseline @ 3% (shipped default)', BASELINE],
     ['Baseline @ 0% (matched to Full Integration)', Object.assign({}, BASELINE, {inflRate:0})],
     ['Full Integration @ 0% (shipped default)', FULL_INTEGRATION],
     ['Full Integration @ 3% (matched to Baseline)', Object.assign({}, FULL_INTEGRATION, {inflRate:0.03})]
    ].forEach(function(c){ console.log(c[0] + '\n  ' + JSON.stringify(aggregate(c[1], nI))); });
    console.log('seed 42, Baseline @ 0%: ' + JSON.stringify(runScenario(Object.assign({}, BASELINE, {inflRate:0}), 42)));
  }
  if (mode === 'pth-accounting') {
    CFG.WEALTH_FLOOR = -10000;
    var nP = parseInt(process.argv[3] || '500', 10);
    var P50 = Object.assign({}, FULL_INTEGRATION, {pthUptake:0.5});
    console.log('=== PTH appreciation accounting (v4.16): current (full appr -> acreEquity) vs value-conserving ===');
    [false, true].forEach(function(cons){
      PTH_APPR_CONSERVE = cons;
      var lbl = cons ? 'conserving' : 'current   ';
      console.log(lbl + ' seed 42:  ' + JSON.stringify(runScenario(FULL_INTEGRATION, 42)));
      console.log(lbl + ' N=' + nP + ' FI: ' + JSON.stringify(aggregate(FULL_INTEGRATION, nP)));
      console.log(lbl + ' N=' + nP + ' FI, PTH 50%: ' + JSON.stringify(aggregate(P50, nP)));
    });
    PTH_APPR_CONSERVE = false;
  }

  /* ─── v4.17 modes: the studies behind CONTRIBUTING.md's v4.17 Release Notes ─── */
  function mean(arr){ return arr.reduce(function(a,b){ return a+b; }, 0)/arr.length; }
  function runMany(p, N){ var r = []; for (var sd = 1; sd <= N; sd++) r.push(runScenario(p, sd)); return r; }
  function col(runs, k){ return runs.map(function(r){ return r[k]; }); }
  function col0(runs, k){ return runs.map(function(r){ return r.yearZero[k]; }); }
  function f1(x){ return (x === null || x === undefined || isNaN(x)) ? '-' : x.toFixed(1); }

  if (mode === 'headline') {
    /* NEEC note 1: what poverty REDUCTION does the engine produce, against which comparator?
     * Reports ratio-of-means and mean-of-per-run reductions, since the two differ slightly. */
    CFG.WEALTH_FLOOR = -10000;
    var nH = parseInt(process.argv[3] || '500', 10);
    var FI = runMany(FULL_INTEGRATION, nH), FI3 = runMany(Object.assign({}, FULL_INTEGRATION, {inflRate:0.03}), nH);
    var B3 = runMany(BASELINE, nH), B0 = runMany(Object.assign({}, BASELINE, {inflRate:0}), nH);
    console.log('=== Poverty reduction by comparator (v4.17): seeds 1-' + nH + ', ' + AG + ' agents, 20yr, shocks off ===');
    console.log('comparator\tmeasure\tcomparator %\tFull Integration %\treduction (ratio of means)\treduction (mean of per-run)');
    [['pov','wealth poverty'],['bleiPovPct','BLEI poverty'],['incPov','relative income poverty (cash)'],['incPovExt','relative income poverty (incl. in-kind)'],['basketPov','basket poverty (net)'],['basketPovGross','basket poverty (gross)']].forEach(function(m){
      [['Baseline @3% (shipped)', B3, FI, false],['Baseline @0% (inflation-matched)', B0, FI, false],['Baseline @3% vs FI @3%', B3, FI3, false],['Year 0 (policy-neutral)', FI, FI, true]].forEach(function(c){
        var k0 = m[0] === 'pov' ? 'pov' : m[0] === 'bleiPovPct' ? 'bleiPovNeutral' : m[0];
        var cmp = c[3] ? col0(c[1], k0) : col(c[1], m[0]), fi = col(c[2], m[0]);
        var rm = (1 - mean(fi)/mean(cmp))*100;
        var pr = mean(cmp.map(function(v, i){ return v > 0 ? (1 - fi[i]/v)*100 : 0; }));
        console.log(c[0] + '\t' + m[1] + '\t' + f1(mean(cmp)) + '\t' + f1(mean(fi)) + '\t' + f1(rm) + '%\t' + f1(pr) + '%');
      });
    });
    /* S96: the fixed targets (TARGET_WEALTH, TARGET_POVERTY) are removed from CFG; the no-programme run is the comparison */
    console.log('FI median wealth (mean of run medians): $' + Math.round(mean(col(FI, 'wealth'))) + '; no programme (Baseline @3%) $' + Math.round(mean(col(B3, 'wealth'))));
  }

  if (mode === 'year0') {
    /* NEEC notes 3 and 4: the Baseline's deterioration and Full Integration's early rise. */
    CFG.WEALTH_FLOOR = -10000;
    var nY = parseInt(process.argv[3] || '500', 10), marks = [1,2,3,5,10,15,20];
    [['Baseline @3% (shipped)', BASELINE], ['Baseline @0%', Object.assign({}, BASELINE, {inflRate:0})], ['Full Integration', FULL_INTEGRATION]].forEach(function(c){
      var acc = {};
      for (var sd = 1; sd <= nY; sd++){
        var t = trajectory(c[1], sd, marks);
        Object.keys(t).forEach(function(y){ acc[y] = acc[y] || {}; Object.keys(t[y]).forEach(function(k){ if (t[y][k] !== null){ acc[y][k] = (acc[y][k] || 0) + t[y][k]/nY; } }); });
      }
      console.log('=== ' + c[0] + ': seeds 1-' + nY + ' (means). yr / wealthPov / BLEIpov (scenario rules) / BLEIpov CCO participants / BLEIpov non-participants / basketPov (net) / incomePov ===');
      Object.keys(acc).sort(function(a,b){ return a-b; }).forEach(function(y){ var r = acc[y]; console.log('  ' + y + '\t' + f1(r.pov) + '\t' + f1(r.bleiPov) + '\t' + f1(r.bleiPovPart) + '\t' + f1(r.bleiPovNonPart) + '\t' + f1(r.basketPov) + '\t' + f1(r.incPov)); });
    });
    var y0 = runScenario(FULL_INTEGRATION, 42).yearZero;
    console.log('seed 42 year 0: ' + JSON.stringify(y0));
    console.log('median year-0 wage income $' + Math.round(Math.exp(3.5)*12*CFG.WAGE_TO_USD) + ' vs LIVING_WAGE_ANNUAL $' + CFG.LIVING_WAGE_ANNUAL);
  }

  if (mode === 'stress') {
    /* NEEC notes 5 and 6: recessions in the harness; environment vs settings stress. */
    CFG.WEALTH_FLOOR = -10000;
    var nS = parseInt(process.argv[3] || '500', 10);
    console.log('=== Stress decomposition (v4.17): seeds 1-' + nS + ', ' + AG + ' agents, 20yr ===');
    [['Full Integration (reference environment)', FULL_INTEGRATION],
     ['Adverse Environment @ reference settings', ADVERSE_REFERENCE],
     ['Weaker settings @ reference environment', Object.assign({}, STRESS_TEST, {shock:false, automation:false, inflRate:0})],
     ['Stress Test (adverse environment + weaker settings)', STRESS_TEST],
     ['Baseline as compared with the adverse presets (shocks+AI, 3%)', baselineFor(ADVERSE_REFERENCE, false)]
    ].forEach(function(c){ var a = aggregate(c[1], nS); console.log(c[0] + '\n  ' + JSON.stringify(a)); });
    console.log('seed 42, Adverse Environment: ' + JSON.stringify(runScenario(ADVERSE_REFERENCE, 42)));
    console.log('seed 42, Stress Test:         ' + JSON.stringify(runScenario(STRESS_TEST, 42)));
  }

  if (mode === 'participation') {
    /* NEEC note 7: no dynamic in runYear() reads aggregate CCO participation, so nothing
     * happens at the papers' 55% "minimum viable" level. This sweep shows it directly. */
    CFG.WEALTH_FLOOR = -10000;
    var nPp = parseInt(process.argv[3] || '200', 10);
    console.log('=== CCO participation sweep, Full Integration otherwise: seeds 1-' + nPp + ' ===\npartRate\twealthPov\tBLEIpov');
    [0.45,0.50,0.54,0.55,0.56,0.60,0.65].forEach(function(pr){ var r = runMany(Object.assign({}, FULL_INTEGRATION, {partRate:pr}), nPp); console.log(pr.toFixed(2) + '\t\t' + f1(mean(col(r,'pov'))) + '\t\t' + f1(mean(col(r,'bleiPovPct')))); });
  }

  if (mode === 'extreme') {
    /* v4.18: extreme poverty (homeless; necessities via charity, if at all). Expected share,
     * an overlay on engine state — see extremePovertyOf(). Prints the release-notes tables and
     * how the constants move the result (the overlay is analytic, so this re-weights the same
     * runs rather than re-simulating). */
    CFG.WEALTH_FLOOR = -10000;
    var nE = parseInt(process.argv[3] || '500', 10);
    function f2(x){ return (x === null || x === undefined || isNaN(x)) ? '-' : (x*100).toFixed(1); }  /* percent -> per 10,000 */
    var SC = [['Baseline @3% (shipped)', BASELINE], ['Baseline @0% (inflation-matched)', Object.assign({}, BASELINE, {inflRate:0})],
      ['CCO Only', CCO_ONLY], ['Full Integration', FULL_INTEGRATION], ['Adverse Environment', ADVERSE_REFERENCE],
      ['Baseline under the adverse environment (3%)', baselineFor(ADVERSE_REFERENCE, false)], ['Stress Test', STRESS_TEST], ['CCO Only under the adverse environment', ccoOnlyFor(ADVERSE_REFERENCE)]];
    var RUNS = {};
    console.log('=== Extreme poverty overlay (v4.18): seeds 1-' + nE + ', ' + AG + ' agents, 20yr. Per 10,000 people (housing distress in %) ===');
    console.log('scenario\ttotal\teconomic\tSMI\tvoluntary\thousing distress\tdistress, CCO participants\tdistress, non-participants');
    SC.forEach(function(c){
      var r = runMany(c[1], nE); RUNS[c[0]] = r;
      console.log(c[0] + '\t' + f2(mean(col(r,'epTotal'))) + '\t' + f2(mean(col(r,'epEcon'))) + '\t' + f2(mean(col(r,'epSmi'))) + '\t' + f2(mean(col(r,'epVol'))) + '\t' + f1(mean(col(r,'distress'))) + '\t' + f1(mean(col(r,'distressPart').filter(function(v){return v!==null;}))) + '\t' + f1(mean(col(r,'distressNonPart').filter(function(v){return v!==null;}))));
    });
    var fi = RUNS['Full Integration'];
    console.log('year 0 (every scenario): total ' + f2(CFG.EP_Y0_RATE*100) + ' by construction, housing distress ' + f1(mean(col(fi,'distressY0'))));
    function red(a, b){ return f1((1 - a/b)*100) + '%'; }
    var FIt = mean(col(fi,'epTotal')), CCt = mean(col(RUNS['CCO Only'],'epTotal')), B3 = mean(col(RUNS['Baseline @3% (shipped)'],'epTotal')), B0 = mean(col(RUNS['Baseline @0% (inflation-matched)'],'epTotal')), Y0 = CFG.EP_Y0_RATE*100;
    console.log('reductions (ratio of means): FI vs year 0 ' + red(FIt, Y0) + ', vs Baseline@3% ' + red(FIt, B3) + ', vs Baseline@0% ' + red(FIt, B0) + ' | CCO Only vs year 0 ' + red(CCt, Y0) + ', vs Baseline@3% ' + red(CCt, B3) + ', vs Baseline@0% ' + red(CCt, B0));
    var s42 = runScenario(FULL_INTEGRATION, 42);
    console.log('seed 42, Full Integration, per 10,000: total ' + (s42.epTotal*100).toFixed(2) + ' econ ' + (s42.epEcon*100).toFixed(2) + ' smi ' + (s42.epSmi*100).toFixed(2) + ' vol ' + (s42.epVol*100).toFixed(2) + ' | housing distress %: ' + s42.distress.toFixed(1) + ' (year 0 ' + s42.distressY0.toFixed(1) + ') wz ' + s42.wz.toFixed(3));
    /* Sensitivity: each constant varied alone; same runs, re-weighted. */
    function recompute(runs, p, k){ return mean(runs.map(function(r){ var saved = {s:CFG.EP_SMI_SHARE, v:CFG.EP_VOL_SHARE, w:CFG.EP_WZ_EFFECT}; Object.assign(CFG, k); var e = extremePovertyOf(r.distress/100, r.distressY0/100, p).total; CFG.EP_SMI_SHARE = saved.s; CFG.EP_VOL_SHARE = saved.v; CFG.EP_WZ_EFFECT = saved.w; return e; })); }
    console.log('--- sensitivity (Full Integration and CCO Only final; year 0 is EP_Y0_RATE by construction) ---');
    console.log('constant\tvalue\tFI total\tFI vs year 0\tCCO Only total\tCCO Only vs year 0');
    [['EP_SMI_SHARE',[0.15,0.25,0.35]],['EP_VOL_SHARE',[0,0.02,0.05]],['EP_WZ_EFFECT',[0.30,0.50,0.65]]].forEach(function(k){
      k[1].forEach(function(v){ var o = {}; o[k[0]] = v; var a = recompute(fi, FULL_INTEGRATION, o), b = recompute(RUNS['CCO Only'], CCO_ONLY, o);
        console.log(k[0] + '\t' + v + '\t' + f2(a) + '\t' + red(a, Y0) + '\t' + f2(b) + '\t' + red(b, Y0)); });
    });
  }

  if (mode === 'stabilizer') {
    /* v4.19: the studies behind CONTRIBUTING.md's v4.19 Release Notes. Excess = recession years
     * minus the same seed with recessions off (CRN-paired). Sections: rules | neutral | decision
     * | cola | all (default). */
    CFG.WEALTH_FLOOR = -10000;
    var nS = parseInt(process.argv[3] || '300', 10), sec = process.argv[4] || 'all';
    var REC = Object.assign({}, FULL_INTEGRATION, {shock:true});
    function f2(x){ return (x < 0 ? '-' : '') + Math.abs(x).toFixed(2); }
    function line(lbl, a){ console.log([lbl, f2(a.partPP), f2(a.nonPartPP), f2(a.allPP), a.extremePer10k.toFixed(2), a.extraPctOfBase.toFixed(1) + '%'].join(' | ')); }
    var HDR = 'rule | participants: excess distress (pp) | non-participants (pp) | all (pp) | excess extreme poverty (per 10,000) | extra BU (% of base)';
    function arm(P, st){ return Object.assign({}, P, {stab:true, stabSev:false, stabMult:1, stabK:0, stabThresh:0, stabSusp:false, emerg:false, emergTakeup:0}, st); }
    function table(P, rules, N){
      var calm = [], acc = rules.map(function(){ return newShockAcc(); });
      for (var s = 1; s <= N; s++){
        var c = shockRun(Object.assign({}, P, {shock:false}), s), ref3 = null; calm[s] = c;
        rules.forEach(function(r, i){
          var o;
          if (r.p) o = shockRun(r.p, s);
          else if (r.budgetOf){ var b = ref3; o = shockRunWith(P, s, function(){ return 1 + b.extra/b.base; }); }
          else o = shockRunWith(P, s, r.mult);
          if (r.keep) ref3 = o;
          addShockAcc(acc[i], c, o);
        });
      }
      return acc.map(shockSummary);
    }
    if (sec === 'rules' || sec === 'all'){
      var lagFirst = function(m, lag){ return function(y, rp){ if(!rp[y].active) return 1; return (y > 0 && rp[y-1].active) ? m : 1 + (m-1)*(1-lag); }; };
      var R = [
        {l:'no stabilizer', p:Object.assign({}, REC, {stab:false})},
        {l:'hub protocol: x1.20 when income falls >=2%', p:arm(REC, {stabMult:1.2, stabThresh:0.02})},
        {l:'hub x1.20, 2-quarter detection lag (study only)', mult:lagFirst(1.2, 0.5)},
        {l:'fixed x1.1', p:arm(REC, {stabMult:1.1})}, {l:'fixed x1.3', p:arm(REC, {stabMult:1.3})}, {l:'fixed x1.35', p:arm(REC, {stabMult:1.35})},
        {l:'fixed x1.4', p:arm(REC, {stabMult:1.4})}, {l:'fixed x1.5', p:arm(REC, {stabMult:1.5}), keep:true}, {l:'fixed x2', p:arm(REC, {stabMult:2})},
        {l:'x1.35, one-year data lag (study only)', mult:function(y, rp){ return (y > 0 && rp[y-1].active) ? 1.35 : 1; }},
        {l:'x1.35, held one year after (study only)', mult:function(y, rp){ return (rp[y].active || (y > 0 && rp[y-1].active)) ? 1.35 : 1; }},
        {l:'x1.5 when income loss >=10%', p:arm(REC, {stabMult:1.5, stabThresh:0.10})}, {l:'x1.5 when income loss >=15%', p:arm(REC, {stabMult:1.5, stabThresh:0.15})},
        {l:'scaled, +2.5% per 1% loss', p:arm(REC, {stabSev:true, stabK:2.5})}, {l:'scaled, +2.75% per 1% loss', p:arm(REC, {stabSev:true, stabK:2.75})},
        {l:'scaled, +3% per 1% loss', p:arm(REC, {stabSev:true, stabK:3})},
        {l:'x1.35 + expiry suspended', p:arm(REC, {stabMult:1.35, stabSusp:true})},
        {l:'x1.35 + emergency enrollment, 50% take-up', p:arm(REC, {stabMult:1.35, emerg:true, emergTakeup:0.5})},
        {l:'x1.35 + emergency enrollment, 100% take-up', p:arm(REC, {stabMult:1.35, emerg:true, emergTakeup:1})},
        {l:'always-on raise, same 20-yr budget as x1.5 (study only)', budgetOf:true}];
      /* the engine's declared rule and the outside-runYear multiplier must agree exactly */
      var e1 = shockRun(arm(REC, {stabMult:1.35}), 7), e2 = shockRunWith(REC, 7, function(y, rp){ return rp[y].active ? 1.35 : 1; });
      console.log('engine rule = outside multiplier (seed 7, x1.35): ' + (JSON.stringify(e1.dAll) === JSON.stringify(e2.dAll) ? 'identical' : 'DIFFERENT'));
      console.log('=== Rules at the reference settings: Full Integration + recessions, seeds 1-' + nS + ', ' + AG + ' agents, 20yr ===');
      console.log(HDR);
      table(REC, R, nS).forEach(function(a, i){ line(R[i].l, a); });
    }
    if (sec === 'neutral' || sec === 'all'){
      console.log('=== Shock-neutral multiplier (in-page search algorithm), seeds 1-' + nS + ' ===');
      [['Full Integration + recessions', REC], ['Adverse Environment', ADVERSE_REFERENCE], ['CCO Only + recessions', Object.assign({}, CCO_ONLY, {shock:true})], ['Stress Test', STRESS_TEST]].forEach(function(c){
        var st = shockStudy(Object.assign({}, c[1], {stab:false}), nS);
        console.log(c[0] + ': no stabilizer ' + f2(st.none.partPP) + ' pp (participants), ' + f2(st.none.nonPartPP) + ' pp (non-participants); hub ' + f2(st.hub.partPP) +
          ' pp; neutral ' + (st.neutral.reached ? 'x' : '>x') + st.neutral.m.toFixed(2) + '  [points ' + st.points.map(function(q){ return 'x' + q.m.toFixed(2) + ':' + f2(q.partPP); }).join(', ') + ']');
      });
    }
    if (sec === 'decision' || sec === 'all'){
      console.log('=== Pending decision: how the BU amount reaches a household. Seed-42 regression and shock-neutral multiplier under each option (seeds 1-' + nS + ') ===');
      [['v4.18 engine (1 allocation/yr, flat 20% relief)', 1, true], ['A: 12 allocations/yr, flat relief (not adopted)', 12, true], ['B: relief scales with BU (shipped in v4.19)', 1, false]].forEach(function(o){
        BU_ALLOCATIONS_PER_YEAR = o[1]; CCO_RELIEF_FLAT = o[2];
        var r = runScenario(FULL_INTEGRATION, 42), st = shockStudy(Object.assign({}, REC, {stab:false}), nS);
        var so = runScenario(STRESS_TEST, 42);
        console.log(o[0] + ': seed 42 ' + r.pov + '% / $' + r.wealth.toLocaleString() + ' / ' + r.bleiMed + 'd / Gini ' + r.gini + ' (Stress Test ' + so.pov + '% / $' + so.wealth.toLocaleString() + ')' +
          '; recessions, no stabilizer: ' + f2(st.none.partPP) + ' pp; hub x1.2: ' + f2(st.hub.partPP) + ' pp; neutral ' + (st.neutral.reached ? 'x' : '>x') + st.neutral.m.toFixed(2));
      });
      BU_ALLOCATIONS_PER_YEAR = 1; CCO_RELIEF_FLAT = false;
    }
    if (sec === 'cola' || sec === 'all'){
      console.log('=== COLA: Adverse Environment (2% inflation) and 5% inflation, seeds 1-' + nS + ' (final year) ===');
      console.log('scenario | wealth poverty % | basket poverty (net) % | housing distress % | extreme poverty per 10,000 | median wealth');
      [['Adverse Environment', ADVERSE_REFERENCE], ['Adverse Environment at 5% inflation', Object.assign({}, ADVERSE_REFERENCE, {inflRate:0.05})], ['Full Integration at 5.5% inflation', Object.assign({}, FULL_INTEGRATION, {inflRate:0.055})]].forEach(function(c){
        [['no COLA', {}], ['COLA, always (threshold 0)', {cola:true, colaThresh:0}], ['COLA, hub trigger (>5%)', {cola:true, colaThresh:0.05}]].forEach(function(v){
          var rs = runMany(Object.assign({}, c[1], v[1]), nS);
          console.log(c[0] + ', ' + v[0] + ' | ' + mean(col(rs,'pov')).toFixed(2) + ' | ' + mean(col(rs,'basketPov')).toFixed(2) + ' | ' + mean(col(rs,'distress')).toFixed(2) + ' | ' + (mean(col(rs,'epTotal'))*100).toFixed(1) + ' | $' + Math.round(mean(col(rs,'wealth'))).toLocaleString());
        });
      });
    }
  }

  /* ─── v4.21 modes: the studies behind CONTRIBUTING.md's v4.21 Release Notes ─── */
  function tCI(arr){ var n = arr.length, m = mean(arr), v = 0; arr.forEach(function(x){ v += (x-m)*(x-m); }); var sd = n > 1 ? Math.sqrt(v/(n-1)) : 0, df = Math.max(1, n-1);
    return {m:m, h:(1.96 + 2.37/df)*sd/Math.sqrt(n), sd:sd, n:n}; }  // Cornish-Fisher t(0.975, df): within 0.002 of the exact value from df 30
  function fmtCI(arr, d){ var c = tCI(arr); return c.m.toFixed(d) + ' ±' + c.h.toFixed(d); }
  function trackRun(p, seed, ag0){  /* one run with the saving tallies; draws exactly as runScenario() does */
    RNG = mulberry32(seed + 700003);
    var ag = makeLatentPopulation(p.nAgents).map(function(l){ return instantiateAgent(l, p); });
    var rp = p.shock ? buildRecessionPath(p.years, seed) : null;
    RNG = mulberry32(seed);
    var inc = 0, net = 0;
    for (var y = 0; y < p.years; y++){
      runYear(ag, y, p, rp ? rp[y] : {active:false, incomeMultiplier:1.0, yearsLeft:0});
      ag.forEach(function(a){ var i = a.yrWageUSD + (a.yrConvUSD || 0); inc += i; net += i - a.yrCostUSD - SURPLUS_CONSUMPTION_SHARE*Math.max(0, a.yrWageUSD - a.yrCostUSD); });
    }
    var m = calcMetrics(ag, p.ccoOn, p.pth), b = bleiMetrics(ag, p.bu, p.ccoOn, p.pth, p.szh, p.szhCoh, p.ptf), ib = incomeBasketMetrics(ag);
    return {pov:m.pov*100, wealth:m.med, gini:m.gini, bleiPov:(b.tc[0]+b.tc[1])/b.n*100, bleiMed:b.med, basketPov:ib.basketPov, saveRate:net/inc*100, agents:ag};
  }

  if (mode === 'largen') {
    /* Large-N confirmation of the headline figures: `node harness.js largen <seeds> <section> --agents=N`.
     * Sections: headline (the v4.17 comparator table, with 95% CIs across runs), presets, popsize (Full
     * Integration at 250-20,000 agents, holding total agents per size fixed, to look for finite-population
     * effects), all. Optional --out=<file> writes every run's figures as JSON. */
    CFG.WEALTH_FLOOR = -10000;
    var OUT = process.argv.filter(function(a){ return /^--out=/.test(a); })[0];
    process.argv = process.argv.filter(function(a){ return !/^--out=/.test(a); });
    var nL = parseInt(process.argv[3] || '500', 10), secL = process.argv[4] || 'all', dump = {agents:AG, seeds:nL, version:'4.21'}, t0L = Date.now();
    var KL = [['pov','wealth poverty %',1],['bleiPovPct','BLEI poverty %',1],['basketPov','basket poverty (net) %',1],['basketPovGross','basket poverty (gross) %',1],['incPov','relative income poverty %',1],['incPovExt','… incl. in-kind %',1],
      ['wealth','median wealth $',0],['bleiMed','median BLEI d',0],['gini','Gini (EDC-adj.)',3],['epTotal','extreme poverty /10k',1],['distress','housing distress %',1],['fracAtFloor','pinned at floor %',1]];
    function lvl(runs, k){ return col(runs, k).map(function(v){ return k === 'epTotal' ? v*100 : k === 'fracAtFloor' ? v*100 : v; }); }
    function levels(name, runs){ console.log(name + ': ' + KL.map(function(k){ return k[1] + ' ' + fmtCI(lvl(runs, k[0]), k[2]); }).join(' | ')); }
    if (secL === 'headline' || secL === 'all'){
      var FIL = runMany(FULL_INTEGRATION, nL), FI3L = runMany(Object.assign({}, FULL_INTEGRATION, {inflRate:0.03}), nL), B3L = runMany(BASELINE, nL), B0L = runMany(Object.assign({}, BASELINE, {inflRate:0}), nL);
      dump.headline = {FI:FIL, FI3:FI3L, B3:B3L, B0:B0L};
      console.log('=== Headline (v4.21 large-N): seeds 1-' + nL + ', ' + AG + ' agents, 20yr, shocks off. Levels are means across runs ±95% CI ===');
      levels('Full Integration', FIL); levels('Baseline @3% (shipped)', B3L); levels('Baseline @0% (matched)', B0L); levels('Full Integration @3%', FI3L);
      console.log('year 0 (policy-neutral): wealth poverty ' + fmtCI(col0(FIL,'pov'),1) + ' | BLEI poverty ' + fmtCI(col0(FIL,'bleiPovNeutral'),1) + ' | basket poverty ' + fmtCI(col0(FIL,'basketPov'),1) + ' | relative income poverty ' + fmtCI(col0(FIL,'incPov'),1));
      console.log('comparator | measure | comparator % | Full Integration % | reduction (ratio of means) | reduction (mean of per-run)');
      [['pov','wealth poverty'],['bleiPovPct','BLEI poverty'],['incPov','relative income poverty (cash)'],['incPovExt','relative income poverty (incl. in-kind)'],['basketPov','basket poverty (net)'],['basketPovGross','basket poverty (gross)']].forEach(function(m){
        [['Baseline @3% (shipped)', B3L, FIL, false],['Baseline @0% (inflation-matched)', B0L, FIL, false],['Baseline @3% vs FI @3%', B3L, FI3L, false],['Year 0 (policy-neutral)', FIL, FIL, true]].forEach(function(c){
          var k0 = m[0] === 'pov' ? 'pov' : m[0] === 'bleiPovPct' ? 'bleiPovNeutral' : m[0];
          var cmp = c[3] ? col0(c[1], k0) : col(c[1], m[0]), fi = col(c[2], m[0]);
          var pr = mean(cmp.map(function(v, i){ return v > 0 ? (1 - fi[i]/v)*100 : 0; }));
          console.log(c[0] + ' | ' + m[1] + ' | ' + f1(mean(cmp)) + ' | ' + f1(mean(fi)) + ' | ' + f1((1 - mean(fi)/mean(cmp))*100) + '% | ' + f1(pr) + '%');
        });
      });
    }
    if (secL === 'presets' || secL === 'all'){
      console.log('=== Presets (v4.21 large-N): seeds 1-' + nL + ', ' + AG + ' agents. Means across runs ±95% CI ===');
      dump.presets = {};
      [['CCO Only', CCO_ONLY], ['High Automation (25yr)', HIGH_AUTOMATION], ['Adverse Environment', ADVERSE_REFERENCE], ['Stress Test', STRESS_TEST],
       ['Weaker settings @ reference environment', Object.assign({}, STRESS_TEST, {shock:false, automation:false, inflRate:0})],
       ['CCO Only, adverse environment', ccoOnlyFor(ADVERSE_REFERENCE)], ['Baseline, adverse environment (3%)', baselineFor(ADVERSE_REFERENCE, false)]].forEach(function(c){
        var rs = runMany(c[1], nL); dump.presets[c[0]] = rs; levels(c[0], rs);
      });
    }
    if (secL === 'popsize' || secL === 'all'){
      var totL = parseInt(process.argv[5] || '1250000', 10);
      console.log('=== Population size (v4.21): Full Integration, ~' + totL.toLocaleString() + ' agent-runs per size (seeds = total / agents). Means ±95% CI ===');
      console.log('agents | seeds | wealth poverty % | BLEI poverty % | basket poverty % | median wealth $ | median BLEI d | Gini | pinned at floor %');
      dump.popsize = {};
      [250, 500, 1000, 2000, 5000, 10000, 20000].forEach(function(nA){
        var sd = Math.max(30, Math.round(totL/nA)), rs = runMany(Object.assign({}, FULL_INTEGRATION, {nAgents:nA}), sd);
        dump.popsize[nA] = rs.map(function(r){ return {pov:r.pov, bleiPovPct:r.bleiPovPct, basketPov:r.basketPov, wealth:r.wealth, bleiMed:r.bleiMed, gini:r.gini, fracAtFloor:r.fracAtFloor}; });
        console.log(nA + ' | ' + sd + ' | ' + fmtCI(col(rs,'pov'),2) + ' | ' + fmtCI(col(rs,'bleiPovPct'),2) + ' | ' + fmtCI(col(rs,'basketPov'),2) + ' | ' + fmtCI(col(rs,'wealth'),0) + ' | ' + fmtCI(col(rs,'bleiMed'),0) + ' | ' + fmtCI(col(rs,'gini'),4) + ' | ' + fmtCI(lvl(rs,'fracAtFloor'),2));
      });
    }
    if (OUT) require('fs').writeFileSync(OUT.split('=')[1], JSON.stringify(dump));
    console.error('largen runtime ' + ((Date.now() - t0L)/1000).toFixed(0) + 's');
  }

  if (mode === 'pathways') {
    /* v4.14 good-first-issue (b): how much of Full Integration's result comes through each channel.
     * Each arm switches one channel off (PATHWAY_OFF), CRN-paired with the full run; the effect of a
     * channel is full minus arm. Channels interact (octave feeds both wages and conversion rates), so
     * the single effects need not sum to the combined one; the gap is reported as the interaction. */
    CFG.WEALTH_FLOOR = -10000;
    var nW = parseInt(process.argv[3] || '200', 10);
    var ARMS = [['CCO cost relief', ['relief']], ['conversion proceeds', ['conversion']], ['octave advancement', ['octave']], ['octave wage bonus', ['octaveWage']],
      ['BLEI-gated wage bonus', ['bleiWage']], ['PTH cost reduction (and the equity it funds)', ['pthCost']], ['PTH equity routing and appreciation', ['pthEquity']],
      ['all four CCO channels', ['relief','conversion','octave','octaveWage']]];
    function armRuns(off){ Object.keys(PATHWAY_OFF).forEach(function(k){ PATHWAY_OFF[k] = off.indexOf(k) >= 0; }); var r = runMany(FULL_INTEGRATION, nW); Object.keys(PATHWAY_OFF).forEach(function(k){ PATHWAY_OFF[k] = false; }); return r; }
    var FULLW = armRuns([]);
    function d(rs, k){ return fmtCI(col(FULLW, k).map(function(v, i){ return v - rs[i][k]; }), k === 'wealth' ? 0 : 2); }
    console.log('=== Pathway decomposition (v4.21): Full Integration, seeds 1-' + nW + ', ' + AG + ' agents. Contribution of each channel = full run minus the run without it (paired, ±95% CI) ===');
    console.log('full run: wealth poverty ' + f1(mean(col(FULLW,'pov'))) + '%, BLEI poverty ' + f1(mean(col(FULLW,'bleiPovPct'))) + '%, basket poverty ' + f1(mean(col(FULLW,'basketPov'))) + '%, median wealth $' + Math.round(mean(col(FULLW,'wealth'))).toLocaleString());
    console.log('channel | median wealth $ | wealth poverty pp | BLEI poverty pp | basket poverty pp');
    var single = 0;
    ARMS.forEach(function(a, i){ var rs = armRuns(a[1]); var dw = mean(col(FULLW,'wealth')) - mean(col(rs,'wealth')); if (i < 4) single += dw;
      console.log(a[0] + ' | ' + d(rs,'wealth') + ' | ' + d(rs,'pov') + ' | ' + d(rs,'bleiPovPct') + ' | ' + d(rs,'basketPov'));
      if (i === 7) console.log('interaction among the four CCO channels (median wealth): combined minus the sum of single effects = $' + Math.round(dw - single).toLocaleString()); });
  }

  if (mode === 'saving') {
    /* v4.21: agents consume exactly their own (discounted) basket, so every dollar above it is saved.
     * `decile` shows the saving rates that implies; `sweep` consumes a share of the surplus
     * (SURPLUS_CONSUMPTION_SHARE, harness-only) and shows what moves. */
    CFG.WEALTH_FLOOR = -10000;
    var nV = parseInt(process.argv[3] || '200', 10), secV = process.argv[4] || 'all';
    if (secV === 'decile' || secV === 'all'){
      var dec = []; for (var q = 0; q < 10; q++) dec.push({inc:0, cost:0, conv:0, w0:0, w20:0, n:0});
      for (var sV = 1; sV <= nV; sV++){
        RNG = mulberry32(sV + 700003); var agV = makeLatentPopulation(FULL_INTEGRATION.nAgents).map(function(l){ return instantiateAgent(l, FULL_INTEGRATION); });
        var w0V = agV.map(function(a){ return a.wealth; }), cumV = agV.map(function(){ return {inc:0, cost:0, conv:0}; });
        RNG = mulberry32(sV);
        for (var yV = 0; yV < FULL_INTEGRATION.years; yV++){ runYear(agV, yV, FULL_INTEGRATION, {active:false, incomeMultiplier:1, yearsLeft:0}); agV.forEach(function(a, i){ cumV[i].inc += a.yrWageUSD; cumV[i].cost += a.yrCostUSD; cumV[i].conv += a.yrConvUSD || 0; }); }
        agV.map(function(a, i){ return i; }).sort(function(i, j){ return agV[i].wealth - agV[j].wealth; }).forEach(function(i, r){ var b = dec[Math.min(9, Math.floor(r/agV.length*10))]; b.inc += cumV[i].inc; b.cost += cumV[i].cost; b.conv += cumV[i].conv; b.w0 += w0V[i]; b.w20 += agV[i].wealth; b.n++; });
      }
      console.log('=== Where Full Integration wealth comes from: final-wealth deciles, seeds 1-' + nV + ', ' + AG + ' agents (per agent, 20-year totals) ===');
      console.log('decile | wage income | own basket cost | conversion | starting wealth | final wealth | floor, PTH and other | 20-yr saving rate');
      dec.forEach(function(b, i){ var f = function(k){ return '$' + Math.round(b[k]/b.n).toLocaleString(); };
        console.log('D' + (i+1) + ' | ' + f('inc') + ' | ' + f('cost') + ' | ' + f('conv') + ' | ' + f('w0') + ' | ' + f('w20') + ' | $' + Math.round((b.w20 - b.w0 - (b.inc - b.cost + b.conv))/b.n).toLocaleString() + ' | ' + ((b.inc - b.cost + b.conv)/(b.inc + b.conv)*100).toFixed(0) + '%'); });
    }
    if (secV === 'sweep' || secV === 'all'){
      console.log('=== Consuming a share of the surplus above the basket (harness-only): seeds 1-' + nV + ', ' + AG + ' agents ===');
      console.log('share consumed | scenario | 20-yr saving rate % | wealth poverty % | BLEI poverty % | basket poverty % | median wealth $ | Gini');
      var keep = {};
      [0, 0.5, 0.75, 0.9].forEach(function(sh){
        SURPLUS_CONSUMPTION_SHARE = sh;
        [['Full Integration', FULL_INTEGRATION], ['Baseline @0% (matched)', Object.assign({}, BASELINE, {inflRate:0})], ['Baseline @3% (shipped)', BASELINE]].forEach(function(c){
          var rs = []; for (var s2 = 1; s2 <= nV; s2++){ var t = trackRun(c[1], s2); delete t.agents; rs.push(t); }
          keep[sh + c[0]] = rs;
          console.log(sh + ' | ' + c[0] + ' | ' + f1(mean(col(rs,'saveRate'))) + ' | ' + f1(mean(col(rs,'pov'))) + ' | ' + f1(mean(col(rs,'bleiPov'))) + ' | ' + f1(mean(col(rs,'basketPov'))) + ' | $' + Math.round(mean(col(rs,'wealth'))).toLocaleString() + ' | ' + mean(col(rs,'gini')).toFixed(3));
        });
        var fi = keep[sh + 'Full Integration'], b0 = keep[sh + 'Baseline @0% (matched)'];
        console.log('   reduction vs matched Baseline at share ' + sh + ': wealth poverty ' + f1((1 - mean(col(fi,'pov'))/mean(col(b0,'pov')))*100) + '%, BLEI poverty ' + f1((1 - mean(col(fi,'bleiPov'))/mean(col(b0,'bleiPov')))*100) + '%');
      });
      SURPLUS_CONSUMPTION_SHARE = 0;
    }
  }

  if (mode === 'ledger') {
    /* A1 issuance ledger (Next Round Plan, Sep 26 2026): `node harness.js ledger <seeds> [section]`.
     * Reporting only. Sums the money flows runYear() already computes (LEDGER, above) for every current
     * scenario: per person per year, per participant per year, 20-year cumulative per person, and as a
     * share of aggregate cash income (wage income + net conversion proceeds, the engine's own income
     * definition since v4.17). Dollar figures are in year-0 dollars (each year's flow divided by that
     * year's price index); shares are ratios of nominal sums. Sections: identity (LEDGER on vs off is
     * bit-identical on every scenario), scenarios, tiers, years, deciles, framework, all. */
    CFG.WEALTH_FLOOR = -10000;
    var nLd = parseInt(process.argv[3] || '500', 10), secLd = process.argv[4] || 'all';
    var SCN = [['Full Integration', FULL_INTEGRATION], ['CCO Only', CCO_ONLY], ['Baseline @3% (shipped comparator)', BASELINE],
      ['Baseline @0% (matched)', Object.assign({}, BASELINE, {inflRate:0})], ['High Automation (25 yr)', HIGH_AUTOMATION],
      ['Adverse Environment', ADVERSE_REFERENCE], ['Stress Test', STRESS_TEST]];
    function ledgerRun(p, seed){  /* draws exactly as runScenario() does; returns the agents for end-of-run stocks */
      RNG = mulberry32(seed + 700003);
      var ag = makeLatentPopulation(p.nAgents).map(function(l){ return instantiateAgent(l, p); });
      var nPTH0 = ag.filter(function(a){ return a.inPTH; }).length;
      var rp = p.shock ? buildRecessionPath(p.years, seed) : null;
      RNG = mulberry32(seed);
      for (var y = 0; y < p.years; y++) runYear(ag, y, p, rp ? rp[y] : {active:false, incomeMultiplier:1.0, yearsLeft:0});
      return {agents:ag, nPTH0:nPTH0};
    }
    function ledgerScenario(p, N){
      var L = newLedger(), outBU = 0, acre0 = 0, dec = []; for (var q = 0; q < 10; q++) dec.push({floor:0, n:0, w:0, hit:0});
      LEDGER = L;
      for (var sd = 1; sd <= N; sd++){
        var r = ledgerRun(p, sd), ag = r.agents;
        acre0 += 5000*r.nPTH0;
        ag.forEach(function(a){ outBU += a.buBalance || 0; });
        ag.map(function(a, i){ return i; }).sort(function(i, j){ return ag[i].wealth - ag[j].wealth; }).forEach(function(i, rk){
          var b = dec[Math.min(9, Math.floor(rk/ag.length*10))]; b.floor += ag[i]._ledFloor || 0; b.w += ag[i].wealth; b.n++; if (ag[i]._ledFloor) b.hit++; });
      }
      LEDGER = null;
      return {L:L, real:L.real, outBU:outBU, acre0:acre0, dec:dec, N:N, p:p};
    }
    function g(o, k){ return o[k] || 0; }
    function usd(x){ return (x < 0 ? '−$' : '$') + Math.round(Math.abs(x)).toLocaleString('en-US'); }
    function pct(x){ return (x*100).toFixed(1) + '%'; }
    var FLOWS = [
      ['buIssued', 'BU credited to the balance (engine: one allocation a year)', 'created'],
      ['buSpent', 'BU spent from the balance (= BU converted)', 'memo'],
      ['buExpired', 'BU expired unspent (destroyed)', 'memo'],
      ['ccoRelief', 'CCO cost relief (the engine\'s proxy for BU spent on essentials)', 'created'],
      ['emergRelief', 'Emergency-enrollment relief (stabilizer; off in every preset)', 'created'],
      ['convGross', 'Conversion, gross (BU × rate × CIP bonus × income shock)', 'memo'],
      ['convTax', 'Conversion-tax leakage (credited to no one)', 'memo'],
      ['convNet', 'Primary currency created by conversion (net of leakage)', 'created'],
      ['ptfRelief', 'PTF cost reduction (no balance sheet or capital cost in the engine)', 'unfunded'],
      ['pthRelief', 'PTH cost reduction (no balance sheet or capital cost in the engine)', 'unfunded'],
      ['pthEquityContrib', 'PTH equity routing (wealth → Acre Equity; an internal transfer)', 'transfer'],
      ['pthAppr', 'PTH appreciation, total (added to Acre Equity)', 'asset'],
      ['pthApprLiquid', '… of which credited to liquid wealth', 'asset'],
      ['floor', 'Wealth-floor absorption (deficits below −$10,000 written off)', 'created'],
      ['surplusConsumed', 'Memo: surplus consumed (only when SURPLUS_CONSUMPTION_SHARE > 0)', 'memo'],
      ['wage', 'Memo: wage income', 'memo'],
      ['cost', 'Memo: basket cost actually paid (after reductions)', 'memo']];

    if (secLd === 'identity' || secLd === 'all'){
      console.log('=== Ledger on vs off: runScenario() output compared field by field, seeds 1-5, every scenario ===');
      var allSame = true;
      SCN.forEach(function(c){ for (var sd = 1; sd <= 5; sd++){ LEDGER = null; var a0 = JSON.stringify(runScenario(c[1], sd)); LEDGER = newLedger(); var a1 = JSON.stringify(runScenario(c[1], sd)); LEDGER = null; if (a0 !== a1){ allSame = false; console.log('  DIFFERS: ' + c[0] + ' seed ' + sd); } } });
      console.log(allSame ? '  identical in all ' + SCN.length*5 + ' runs' : '  NOT IDENTICAL');
      if (!allSame) process.exitCode = 1;
    }
    var RES = {};
    function res(c){ return RES[c[0]] || (RES[c[0]] = ledgerScenario(c[1], nLd)); }

    if (secLd === 'scenarios' || secLd === 'all'){
      SCN.forEach(function(c){
        var R = res(c), T = R.L.tot, rl = R.real, ay = g(T,'agentYears'), py = g(T,'partYears'), nAg = ay/c[1].years, inc = g(T,'wage') + g(T,'convNet');
        console.log('\n=== Issuance ledger: ' + c[0] + ' — seeds 1-' + nLd + ', ' + c[1].nAgents + ' agents, ' + c[1].years + ' yr; participants ' + pct(py/ay) + ' of agent-years; year-0 dollars ===');
        console.log('| Flow | Per person per year | Per participant per year | ' + c[1].years + '-yr cumulative per person | Share of cash income |');
        console.log('|---|---|---|---|---|');
        FLOWS.forEach(function(f){ var v = g(rl, f[0]); if (!v && f[2] === 'memo' && f[0] === 'surplusConsumed') return;
          var pp = ['buIssued','buSpent','buExpired','ccoRelief','convGross','convTax','convNet'].indexOf(f[0]) >= 0 && py > 0 ? usd(v/py) : '—';
          console.log('| ' + f[1] + ' | ' + usd(v/ay) + ' | ' + pp + ' | ' + usd(v/nAg) + ' | ' + pct(g(T,f[0])/inc) + ' |'); });
        console.log('| BU outstanding at the end of the run (stock, per participant) | — | ' + (py ? usd(R.outBU/(py/c[1].years)) : '—') + ' | — | — |');
        console.log('| Acre Equity endowment at year 0 ($5,000 per PTH member; read by no metric) | — | — | ' + usd(R.acre0/nAg) + ' | — |');
        var created = g(T,'ccoRelief') + g(T,'emergRelief') + g(T,'convNet'), unf = g(T,'ptfRelief') + g(T,'pthRelief');
        console.log('Summary, shares of cash income: created by program design (CCO relief + conversion) ' + pct(created/inc) + '; unfunded cost reductions (PTF + PTH) ' + pct(unf/inc) + '; PTH liquid appreciation ' + pct(g(T,'pthApprLiquid')/inc) + '; wealth-floor absorption (unfinanced deficits, in every scenario including the Baseline) ' + pct(g(T,'floor')/inc) + '. Floor hit in ' + pct(g(T,'floorHits')/ay) + ' of agent-years. Last seed\'s final price index ' + (R.L.y[c[1].years-1].pIdx || 1).toFixed(3) + '.');
      });
    }
    if (secLd === 'tiers' || secLd === 'all'){
      ['Full Integration','CCO Only','Adverse Environment','Stress Test'].forEach(function(nm){
        var c = SCN.filter(function(x){ return x[0] === nm; })[0], R = res(c), tt = R.L.tiers, bu = tt.reduce(function(s,t){ return s + t.bu; }, 0), net = tt.reduce(function(s,t){ return s + t.net; }, 0);
        console.log('\n=== Conversion by rate tier: ' + nm + ' (all years; nominal) ===');
        console.log('| Rate tier | Share of conversion events | Share of BU converted | Mean rate | Share of net proceeds | Tax share of gross |');
        console.log('|---|---|---|---|---|---|');
        var lab = ['1–1.5×','1.5–3×','3–6×','6–9×','9× and up'], nEv = tt.reduce(function(s,t){ return s + t.n; }, 0);
        tt.forEach(function(t, i){ console.log('| ' + lab[i] + ' | ' + pct(t.n/nEv) + ' | ' + pct(t.bu/bu) + ' | ' + (t.bu ? (t.gross/t.bu).toFixed(2) + '×' : '—') + ' | ' + pct(t.net/net) + ' | ' + (t.gross ? pct(t.tax/t.gross) : '—') + ' |'); });
        console.log('Mean rate across all BU converted (rate × BU ÷ BU): ' + (g(R.L.tot,'convRateXspend')/g(R.L.tot,'buSpent')).toFixed(2) + '×; net proceeds per BU converted: ' + (net/bu).toFixed(2));
      });
    }
    if (secLd === 'years' || secLd === 'all'){
      ['Full Integration','Adverse Environment'].forEach(function(nm){
        var c = SCN.filter(function(x){ return x[0] === nm; })[0], R = res(c);
        console.log('\n=== By year: ' + nm + ' (share of that year\'s cash income; mean conversion rate) ===');
        console.log('| Year | CCO relief | Conversion (net) | Floor absorption | All created | Mean rate | Floor hits |');
        console.log('|---|---|---|---|---|---|---|');
        [0,4,9,14,19].forEach(function(y){ var Y = R.L.y[y], inc = g(Y,'wage') + g(Y,'convNet');
          console.log('| ' + (y+1) + ' | ' + pct(g(Y,'ccoRelief')/inc) + ' | ' + pct(g(Y,'convNet')/inc) + ' | ' + pct(g(Y,'floor')/inc) + ' | ' + pct((g(Y,'ccoRelief')+g(Y,'emergRelief')+g(Y,'convNet')+g(Y,'floor'))/inc) + ' | ' + (g(Y,'buSpent') ? (g(Y,'convRateXspend')/g(Y,'buSpent')).toFixed(2) + '×' : '—') + ' | ' + pct(g(Y,'floorHits')/g(Y,'agentYears')) + ' |'); });
      });
    }
    if (secLd === 'deciles' || secLd === 'all'){
      console.log('\n=== Wealth-floor absorption by final-wealth decile (per agent, 20-yr total, nominal) ===');
      console.log('| Decile | ' + ['Full Integration','CCO Only','Baseline @0% (matched)','Baseline @3% (shipped comparator)'].join(' | ') + ' |');
      console.log('|---|---|---|---|---|');
      var DS = ['Full Integration','CCO Only','Baseline @0% (matched)','Baseline @3% (shipped comparator)'].map(function(nm){ return res(SCN.filter(function(x){ return x[0] === nm; })[0]); });
      for (var q2 = 0; q2 < 10; q2++) console.log('| D' + (q2+1) + ' | ' + DS.map(function(R){ var b = R.dec[q2]; return usd(b.floor/b.n) + ' (' + pct(b.hit/b.n) + ' hit)'; }).join(' | ') + ' |');
    }
    if (secLd === 'consume'){
      /* The consumption-rule decision (v4.21, open): what each rule does to saving, to spending out of the flows the
       * system creates, to the floor, and to the headline figures. Paired seeds; not part of `all` (it reruns). */
      console.log('\n=== Consumption rule: seeds 1-' + nLd + ', ' + AG + ' agents, 20 yr (shares of cash income = wage + net conversion) ===');
      console.log('| Scenario | Rule | Saving rate, deficits as dissaving | Saving rate, floor write-offs as unmet need | Surplus consumed (share of income) | Floor absorption | Wealth poverty | BLEI poverty | Basket poverty | Median wealth |');
      console.log('|---|---|---|---|---|---|---|---|---|---|');
      var RULES = [[0,'wage','shipped: consume the basket, save the rest'],[0.5,'wage','v4.21 sweep: 0.5 of wage surplus'],[0.9,'wage','v4.21 sweep: 0.9 of wage surplus'],[0.5,'cash','0.5 of all cash surplus'],[0.75,'cash','0.75 of all cash surplus'],[0.9,'cash','0.9 of all cash surplus'],[0.95,'cash','0.95 of all cash surplus']];
      [['Full Integration', FULL_INTEGRATION], ['Baseline @0% (matched)', Object.assign({}, BASELINE, {inflRate:0})], ['Baseline @3% (shipped comparator)', BASELINE], ['Adverse Environment', ADVERSE_REFERENCE]].forEach(function(c){
        RULES.forEach(function(ru){
          SURPLUS_CONSUMPTION_SHARE = ru[0]; SURPLUS_CONSUMPTION_BASE = ru[1]; LEDGER = newLedger();
          var rs = []; for (var sd = 1; sd <= nLd; sd++) rs.push(runScenario(c[1], sd));
          var T = LEDGER.tot; LEDGER = null; SURPLUS_CONSUMPTION_SHARE = 0; SURPLUS_CONSUMPTION_BASE = 'wage';
          var inc = g(T,'wage') + g(T,'convNet'), cons = g(T,'surplusConsumed');
          var sr1 = (inc - g(T,'cost') - cons + g(T,'pthApprLiquid'))/inc, sr2 = (inc - (g(T,'cost') - g(T,'floor')) - cons + g(T,'pthApprLiquid'))/inc;
          function m(k){ return rs.reduce(function(a, r){ return a + r[k]; }, 0)/rs.length; }
          console.log('| ' + c[0] + ' | ' + ru[2] + ' | ' + pct(sr1) + ' | ' + pct(sr2) + ' | ' + pct(cons/inc) + ' | ' + pct(g(T,'floor')/inc) + ' | ' + m('pov').toFixed(1) + '% | ' + m('bleiPovPct').toFixed(1) + '% | ' + m('basketPov').toFixed(1) + '% | ' + usd(m('wealth')) + ' |');
        });
      });
    }
    if (secLd === 'framework' || secLd === 'all'){
      /* Derived, not simulated: the engine converts one allocation a year and nothing it counts as essentials
       * spending. The Research Hub describes businesses and creators converting every BU they accept. */
      var R2 = res(SCN[0]), T2 = R2.L.tot, py2 = g(T2,'partYears'), inc2 = g(T2,'wage') + g(T2,'convNet'), mr = g(T2,'convRateXspend')/g(T2,'buSpent'), taxS = g(T2,'convTax')/g(T2,'convGross');
      var reliefPP = g(T2,'ccoRelief')/py2, fwBU = FULL_INTEGRATION.bu*12;
      console.log('\n=== Derived scale check (Full Integration; arithmetic on the ledger, not a simulation result) ===');
      console.log('Framework issuance at $' + FULL_INTEGRATION.bu + '/month: ' + usd(fwBU) + ' per participant per year.');
      console.log('Engine: relief ' + usd(reliefPP) + ' + balance credit ' + usd(g(T2,'buIssued')/py2) + ' = ' + usd(reliefPP + g(T2,'buIssued')/py2) + ' per participant per year (' + pct((reliefPP + g(T2,'buIssued')/py2)/fwBU) + ' of framework issuance).');
      console.log('Engine conversion creates ' + usd(g(T2,'convNet')/py2) + ' per participant per year (' + pct(g(T2,'convNet')/inc2) + ' of cash income).');
      [['every BU issued, at par (1×)', fwBU, 1], ['every BU issued, at the engine\'s mean participant rate', fwBU, mr], ['the relief-BU only, at par', reliefPP, 1], ['the relief-BU only, at the engine\'s mean rate', reliefPP, mr]].forEach(function(z){
        var cr = z[1]*z[2]*(1-taxS);
        console.log('If receivers converted ' + z[0] + ' (' + z[2].toFixed(2) + '×, less the engine\'s ' + pct(taxS) + ' average tax): ' + usd(cr) + ' per participant per year, ' + pct(cr*py2/inc2) + ' of cash income.');
      });
    }
  }

  if (mode === 'price') {
    /* Session 2 (Next Round Plan A2, and decisions D1, D2, D4, N1-N10): `node harness.js price <seeds> [section]`.
     * Every section runs under the next round's rule (NEXT_ROUND, D1) and D6's COLA unless it says otherwise; each is
     * CRN-paired (the same seeds for every arm). Sections: basket | d1 | framework | ptf | breakeven | sens | all (session 2);
     * be | inert | sweep | corners | stab (session 3, not run by `all`; `sweep`, `inert`, `corners` and `be` take an optional
     * scenario list as the next argument: fi,adv,st). */
    CFG.WEALTH_FLOOR = -10000;
    var nP = parseInt(process.argv[3] || '200', 10), secP = process.argv[4] || 'all';
    var BASKET_LBL = {food:'Food', housing:'Housing (incl. utilities)', medical:'Medical', transport:'Transportation', civic:'Civic', internet:'Internet & mobile', other:'Other necessities', taxes:'Income and payroll taxes'};
    function pc(x, d){ return (x*100).toFixed(d === undefined ? 1 : d) + '%'; }
    function us(x){ return (x < 0 ? '−$' : '$') + Math.round(Math.abs(x)).toLocaleString('en-US'); }
    function meanOf(rs, k){ return rs.reduce(function(a, r){ return a + r[k]; }, 0)/rs.length; }
    var NEUTRAL = {a:1, pthUnmatched:false};   /* with S = null: prices never move, so a run is the plain engine plus unmet-need reporting */
    var ENVS = [['Full Integration', FULL_INTEGRATION], ['Adverse Environment', ADVERSE_REFERENCE], ['Stress Test', STRESS_TEST]];

    if (secP === 'basket' || secP === 'all'){
      var LW = CFG.LIVING_WAGE_ANNUAL, eS = CFG.ESSENTIALS.reduce(function(a, k){ return a + CFG.BASKET[k]; }, 0);
      console.log('=== N10: the living-wage basket by component (MIT LWC, Feb 15 2026, 1 adult 0 children; 8-state fit at $49,370) ===');
      console.log('| Component | Share | Dollars at $49,370 | Essential (BU, P_E) |'); console.log('|---|---|---|---|');
      CFG.BASKET_KEYS.forEach(function(k){ console.log('| ' + BASKET_LBL[k] + ' | ' + pc(CFG.BASKET[k]) + ' | ' + us(CFG.BASKET[k]*LW) + ' | ' + (CFG.ESSENTIALS.indexOf(k) >= 0 ? 'yes' : '—') + ' |'); });
      console.log('| Essentials | ' + pc(eS) + ' | ' + us(eS*LW) + ' | |');
      console.log('\nShipped cuts measured against the components they could plausibly act on (arithmetic):');
      [['PTF, shipped: 12% of the whole basket', 0.12*LW, 'food', CFG.BASKET.food*LW], ['PTF, shipped with SZH at 0.72: 14.9% of the basket', (0.12 + 0.72*0.04)*LW, 'food', CFG.BASKET.food*LW],
       ['PTH, shipped: 35% of the whole basket (non-PTF member)', 0.35*LW, 'housing', CFG.BASKET.housing*LW], ['PTH for a PTF member: 35% of the 88% basket', 0.35*0.88*LW, 'housing', CFG.BASKET.housing*LW],
       ['CCO relief at the $1,200 reference: 20% of the whole basket (non-member)', 0.20*LW, 'essentials', eS*LW]].forEach(function(z){
        console.log('  ' + z[0] + ': ' + us(z[1]) + ' = ' + pc(z[1]/z[3], 0) + ' of the ' + z[2] + ' component (' + us(z[3]) + ').'); });
      console.log('  Every shipped discount is taken on the whole basket, including its ' + pc(CFG.BASKET.taxes) + ' tax share (' + us(CFG.BASKET.taxes*LW) + '), which no price cut reduces.');
      console.log('  D4 settings as shares of the whole basket: food30 = ' + pc(0.30*CFG.BASKET.food) + ', food62 = ' + pc(0.62*CFG.BASKET.food) + ' (shipped 12%-14.9%).');
      console.log('  Framework BU budget, 12 x $1,200 = $14,400: ' + pc(14400/(eS*LW), 0) + ' of a non-member\'s essentials; a PTF+PTH member\'s essentials at shipped cuts cost ' + us(eS*LW*0.88*0.65) + ', so ' + us(14400 - eS*LW*0.88*0.65) + ' of the budget expires.');
    }

    if (secP === 'd1' || secP === 'all'){
      /* D1 before/after, no price module: shipped rule (save everything above the basket) vs the next round's rule. Lines nominal,
       * so the shipped column reproduces runScenario()'s figures. */
      var SC1 = [['Full Integration', FULL_INTEGRATION], ['CCO Only', CCO_ONLY], ['High Automation (25 yr)', HIGH_AUTOMATION], ['Adverse Environment', ADVERSE_REFERENCE],
        ['Stress Test', STRESS_TEST], ['Baseline @0% (matched)', Object.assign({}, BASELINE, {inflRate:0})], ['Baseline @3% (shipped comparator)', BASELINE]];
      console.log('\n=== D1: the consumption rule, before and after (seeds 1-' + nP + ', ' + AG + ' agents, CRN-paired; nominal lines; no price module) ===');
      console.log('| Scenario | Rule | Wealth poverty | BLEI poverty | Basket poverty | Median wealth | Unmet need, share of basket cost | Agent-years with unmet need |');
      console.log('|---|---|---|---|---|---|---|---|');
      var D1R = {};
      SC1.forEach(function(c){
        [['shipped (v4.21)', {SURPLUS_CONSUMPTION_SHARE:0, SURPLUS_CONSUMPTION_BASE:'wage'}, c[1]], ['D1: 0.9 of all cash surplus', NEXT_ROUND, nextRoundPreset(c[1])]].forEach(function(ru){
          var sv = applyRule(ru[1]), rs = []; for (var sd = 1; sd <= nP; sd++) rs.push(priceRun(ru[2], sd, Object.assign({lines:'nominal'}, NEUTRAL), null).res); applyRule(sv);
          D1R[c[0] + '|' + ru[0]] = rs;
          console.log('| ' + c[0] + ' | ' + ru[0] + ' | ' + meanOf(rs,'pov').toFixed(1) + '% | ' + meanOf(rs,'bleiPov').toFixed(1) + '% | ' + meanOf(rs,'basketPov').toFixed(1) + '% | ' + us(meanOf(rs,'medWealthReal')) + ' | ' + pc(meanOf(rs,'unmetShare')) + ' | ' + pc(meanOf(rs,'unmetYears')) + ' |');
        });
      });
      console.log('\nReduction against the matched Baseline under each rule (wealth / BLEI / basket poverty):');
      ['shipped (v4.21)', 'D1: 0.9 of all cash surplus'].forEach(function(ru){ var b = D1R['Baseline @0% (matched)|' + ru];
        ['Full Integration', 'CCO Only'].forEach(function(nm){ var r = D1R[nm + '|' + ru];
          console.log('  ' + ru + ', ' + nm + ': ' + ['pov','bleiPov','basketPov'].map(function(k){ return pc(1 - meanOf(r,k)/meanOf(b,k)); }).join(' / ')); }); });
    }

    if (secP === 'framework' || secP === 'all'){
      /* N1-N4: what the framework model moves, before any price feedback (a = 1, PTH matched, P_E held at 1). Ledger flows are
       * nominal; with no endogenous prices and 0% inflation in Full Integration they are also year-0 dollars. */
      console.log('\n=== N1-N4: engine vs framework conversion model (seeds 1-' + nP + '; D1 rule; no price feedback; FW = ' + JSON.stringify(FW) + ') ===');
      console.log('| Scenario | Model | Wealth poverty | BLEI poverty | Basket poverty | Unmet need | Median wealth (yr-0 $) | Relief (BU on essentials) per participant | BU expired per participant | Conversion net per participant | Conversion, share of cash income |');
      console.log('|---|---|---|---|---|---|---|---|---|---|---|');
      var svF = applyRule(NEXT_ROUND);
      ENVS.forEach(function(c){ var P = nextRoundPreset(c[1]);
        ['engine','framework'].forEach(function(cm){
          CONVERSION_MODEL = cm; LEDGER = newLedger(); var rs = []; for (var sd = 1; sd <= nP; sd++) rs.push(priceRun(P, sd, NEUTRAL, null).res);
          var T = LEDGER.real, py = LEDGER.tot.partYears || 1; LEDGER = null; CONVERSION_MODEL = 'engine';
          var conv = cm === 'engine' ? (T.convNet || 0) : (T.fwBizPayout || 0) + (T.fwProjNet || 0), expd = cm === 'engine' ? (T.buExpired || 0) : (T.fwBUExpired || 0);
          console.log('| ' + c[0] + ' | ' + cm + ' | ' + meanOf(rs,'pov').toFixed(1) + '% | ' + meanOf(rs,'bleiPov').toFixed(1) + '% | ' + meanOf(rs,'basketPov').toFixed(1) + '% | ' + pc(meanOf(rs,'unmetShare')) + ' | ' + us(meanOf(rs,'medWealthReal')) + ' | ' + us((T.ccoRelief || 0)/py) + ' | ' + us(expd/py) + ' | ' + us(conv/py) + ' | ' + pc(meanOf(rs,'convShare')) + ' |');
          if (cm === 'framework') console.log('|  | … of which business premium paid out ' + us((T.fwBizPayout || 0)/py) + ', projects ' + us((T.fwProjNet || 0)/py) + ' (mean project rate ' + ((T.fwProjRateXbu || 0)/Math.max(1, T.fwProjBU || 0)).toFixed(2) + '×; BU lost to octave caps ' + us((T.fwProjLost || 0)/py) + ') | | | | | | | | | |');
        });
      });
      applyRule(svF);
    }

    if (secP === 'ptf' || secP === 'all'){
      /* D4: three PTF settings on the split basket (engine model, D1 rule, no price feedback). */
      console.log('\n=== D4: PTF calibration settings (Full Integration, seeds 1-' + nP + ', engine model, D1 rule, no price feedback) ===');
      console.log('| PTF setting | Cut, share of a member\'s basket | PTF reduction per member-year | Wealth poverty | BLEI poverty | Basket poverty | Unmet need | Median wealth |');
      console.log('|---|---|---|---|---|---|---|---|');
      var svT = applyRule(NEXT_ROUND), P4 = nextRoundPreset(FULL_INTEGRATION);
      [['shipped', 'shipped: 12% + 4% × SZH on the whole basket'], ['food30', 'food30: the NYC pilot\'s promised 30%, food only'], ['food62', 'food62: the hub\'s ε_food = 2.64 (62%), food only']].forEach(function(m){
        PTF_MODE = m[0]; LEDGER = newLedger(); var ptfYears = 0, rs = [];
        for (var sd = 1; sd <= nP; sd++){ var rr = priceRun(P4, sd, NEUTRAL, null); rs.push(rr.res); ptfYears += rr.tot.ptfN; }
        var T = LEDGER.tot; LEDGER = null; PTF_MODE = 'shipped';
        var cutShare = m[0] === 'shipped' ? 0.12 + P4.szhCoh*0.04 : PTF_FOOD_CUT[m[0]]*CFG.BASKET.food;
        console.log('| ' + m[1] + ' | ' + pc(cutShare) + ' | ' + us((T.ptfRelief || 0)/ptfYears) + ' | ' + meanOf(rs,'pov').toFixed(1) + '% | ' + meanOf(rs,'bleiPov').toFixed(1) + '% | ' + meanOf(rs,'basketPov').toFixed(1) + '% | ' + pc(meanOf(rs,'unmetShare')) + ' | ' + us(meanOf(rs,'medWealthReal')) + ' |');
      });
      applyRule(svT);
    }

    var AGRID = [0, 0.2, 0.4, 0.6, 0.8, 0.9, 0.95, 1];
    if (secP === 'breakeven' || secP === 'all'){
      /* A2 headline, PRELIMINARY (session 3 sweeps the elasticities and PTF range): endogenous inflation against additionality a,
       * and the breakeven a at D3's tolerance (0.5 point a year) and at 1 point. Endogenous inflation is the annualized growth
       * of the endogenous basket index over the run (on top of any exogenous rate). The last row of each block holds a = 1 and
       * also counts PTH appreciation as matched, which leaves only the essentials channel. */
      var svB = applyRule(NEXT_ROUND);
      console.log('\n=== A2 breakeven additionality, PRELIMINARY (seeds 1-' + nP + '; D1, D2, D6; lamG ' + PM_DEFAULTS.lamG + '; theta ' + JSON.stringify(PM_DEFAULTS.theta) + '; ptfCap ' + PM_DEFAULTS.ptfCap + '; supply ' + PM_DEFAULTS.supply + ') ===');
      ENVS.forEach(function(c){ var P = nextRoundPreset(c[1]);
        ['engine','framework'].forEach(function(cm){
          CONVERSION_MODEL = cm;
          var grid = AGRID.map(function(a){ return {a:a}; }).concat([{a:1, pthUnmatched:false}, {a:1, supply:'baseline'}]), R = priceStudy(P, nP, grid, {});
          CONVERSION_MODEL = 'engine';
          var inf = R.slice(0, AGRID.length).map(function(r){ return r.endoAnn; });
          var b5 = breakevenA(AGRID, inf, 0.005), b10 = breakevenA(AGRID, inf, 0.010);
          console.log('\n' + c[0] + ', ' + cm + ' model: conversion ' + pc(R[0].convShare) + ' of cash income at a = 0. Breakeven a: ' + (b5 === null ? 'none (exceeds 0.5 pt even at a = 1)' : b5.toFixed(3)) + ' at 0.5 pt/yr; ' + (b10 === null ? 'none' : b10.toFixed(3)) + ' at 1 pt/yr.');
          console.log('| a | Endogenous inflation, mean pt/yr | Worst year | Endogenous index, yr 20 | P_G, yr 20 | Housing P_E, yr 20 | Real BU, yr 20 (yr-0 $) | Wealth poverty (D2) | BLEI poverty (D2) | Basket poverty | Unmet need |');
          console.log('|---|---|---|---|---|---|---|---|---|---|---|');
          R.forEach(function(r, i){ var lab = i < AGRID.length ? AGRID[i].toFixed(2) : i === AGRID.length ? '1.00, PTH matched' : '1.00, supply = Baseline same-year demand (upper bound)';
            console.log('| ' + lab + ' | ' + (r.endoAnn*100).toFixed(2) + ' | ' + (r.endoMax*100).toFixed(2) + ' | ' + r.endoIdx.toFixed(3) + ' | ' + r.PG.toFixed(3) + ' | ' + r.PEh.toFixed(3) + ' | ' + us(r.buReal) + ' | ' + r.pov.toFixed(1) + '% | ' + r.bleiPov.toFixed(1) + '% | ' + r.basketPov.toFixed(1) + '% | ' + pc(r.unmetShare) + ' |'); });
        });
      });
      applyRule(svB);
    }

    if (secP === 'sens' || secP === 'all'){
      /* A first look at how the breakeven moves with the two least-certain inputs (session 3 does the full sweep). */
      var svS = applyRule(NEXT_ROUND), P5 = nextRoundPreset(FULL_INTEGRATION);
      console.log('\n=== Breakeven a (0.5 pt / 1 pt) vs pass-through, Full Integration, seeds 1-' + nP + ' ===');
      console.log('| Model | lamG | Housing theta | Wage indexation | COLA (D6) | Supply | Breakeven at 0.5 pt | Breakeven at 1 pt | Inflation at a = 0 | Inflation at a = 1 |'); console.log('|---|---|---|---|---|---|---|---|---|---|');
      ['engine','framework'].forEach(function(cm){
        [[0.25, 0.6, 0, true, 'capacity'], [0.5, 0.6, 0, true, 'capacity'], [1, 0.6, 0, true, 'capacity'], [1, 0, 0, true, 'capacity'], [1, 0.78, 0, true, 'capacity'],
         [1, 0.6, 1, true, 'capacity'], [1, 0.6, 0, false, 'capacity'], [1, 0.6, 0, true, 'baseline']].forEach(function(z){
          CONVERSION_MODEL = cm; var Pz = Object.assign({}, P5, {cola:z[3]});
          var R = priceStudy(Pz, nP, AGRID.map(function(a){ return {a:a}; }), {lamG:z[0], theta:{housing:z[1]}, wIdx:z[2], supply:z[4]}); CONVERSION_MODEL = 'engine';
          var inf = R.map(function(r){ return r.endoAnn; }), b5 = breakevenA(AGRID, inf, 0.005), b10 = breakevenA(AGRID, inf, 0.010);
          console.log('| ' + cm + ' | ' + z[0] + ' | ' + z[1] + ' | ' + z[2] + ' | ' + (z[3] ? 'on (5%)' : 'off') + ' | ' + z[4] + ' | ' + (b5 === null ? 'none' : b5.toFixed(3)) + ' | ' + (b10 === null ? 'none' : b10.toFixed(3)) + ' | ' + (inf[0]*100).toFixed(2) + ' pt | ' + (inf[inf.length-1]*100).toFixed(2) + ' pt |');
        });
      });
      applyRule(svS);
    }

    /* ─── Session 3 sections (A2 sweeps and the breakeven report): be | inert | sweep [fi|adv|st] | corners | stab ───
     * Every section: D1 rule, D2 lines, D6 COLA (unless a row changes it), CRN-paired seeds 1-N. Endogenous inflation is the
     * annualized growth of the endogenous basket index over the run, on top of any exogenous rate. Breakevens come from
     * s3Breakeven (bracketed secant on the exact seed mean), with a 95% bootstrap interval over seeds and the share of seeds
     * whose own inflation exceeds the tolerance at that a. */
    function fmtB(b){ return b.be === null ? 'none' : b.be === 0 ? '0 (any a)' : b.be.toFixed(3) + ' [' + b.ci[0].toFixed(3) + '–' + b.ci[1].toFixed(3) + ']'; }
    function fmtA(b){ return b.be === null ? 'none' : b.be === 0 ? '0' : b.a90 === Infinity ? 'none (above 1)' : b.a90.toFixed(3); }
    function fmtS(b){ return b.be === null || b.be === 0 ? '—' : pc(b.above, 0); }
    function fmtN(n){ return n.an === null ? 'none up to ' + n.aMax : n.an.toFixed(3) + ' [' + n.ci[0].toFixed(3) + '–' + n.ci[1].toFixed(3) + ']'; }
    function pt(x){ return isFinite(x) && Math.abs(x) < 10 ? (x*100).toFixed(2) : 'diverges'; }
    var ENV3 = {fi:['Full Integration', FULL_INTEGRATION], adv:['Adverse Environment', ADVERSE_REFERENCE], st:['Stress Test', STRESS_TEST]};
    var envSel = (process.argv[5] || 'fi,adv,st').split(',');

    if (secP === 'be'){
      var svE = applyRule(NEXT_ROUND);
      console.log('\n=== A2 breakeven additionality, reference settings (seeds 1-' + nP + ', ' + AG + ' agents; D1, D2, D6; ' + S3_REF.lbl + ') ===');
      console.log('| Scenario | Model | Conversion, share of cash income (no feedback) | Inflation at a = 0 (pt/yr) | at a = 0.9 | at a = 1 | Breakeven a at 0.5 pt [95% CI] | Seeds above 0.5 pt there | a with 90% of seeds within 0.5 pt | Breakeven a at 1 pt [95% CI] | a with 90% of seeds within 1 pt | Price-neutral a (d18) [95% CI] | Points evaluated |');
      console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
      var BE = [];
      envSel.forEach(function(e){ var c = ENV3[e], P = nextRoundPreset(c[1]);
        ['engine','framework'].forEach(function(cm){
          var r = s3Config(P, Object.assign({}, S3_REF, {sw:{cm:cm}}), nP);
          if (r.b[0].be !== null){ var k = Math.round(r.b[0].be*1000)/1000; r.pBE = s3Config(P, Object.assign({}, S3_REF, {sw:{cm:cm}}), nP, {pts:r.pts, at:k}).pAt; r.kBE = k; }
          var sv0 = s3Set({cm:cm}); r.pNF = s3Point(P, {a:1, pthUnmatched:false}, 1, nP, false, true);
          r.n = s5Neutral(r.pts, function(a){ return s3Point(P, {}, a, nP); }); s3Reset(sv0);  /* session 5 (d18): the price-neutral point */
          BE.push([c[0], cm, r]);
          console.log('| ' + c[0] + ' | ' + cm + ' | ' + pc(r.pNF.m.convShare) + ' | ' + pt(r.p0.m.endoAnn) + ' | ' + pt(r.p09.m.endoAnn) + ' | ' + pt(r.p1.m.endoAnn) + ' | ' + fmtB(r.b[0]) + ' | ' + fmtS(r.b[0]) + ' | ' + fmtA(r.b[0]) + ' | ' + fmtB(r.b[1]) + ' | ' + fmtA(r.b[1]) + ' | ' + fmtN(r.n) + ' | ' + Object.keys(r.pts).length + ' |');
        });
      });
      console.log('\nPoverty under D2 (lines deflated by the full index): no price feedback, at the 0.5-pt breakeven, and at a = 1');
      console.log('| Scenario | Model | No feedback: wealth / BLEI / basket poverty | Unmet need | At breakeven (a) | Wealth / BLEI / basket poverty | Unmet need | Real BU, yr 20 (yr-0 $) | At a = 1: wealth / BLEI / basket | At a = 0: wealth / BLEI / basket |');
      console.log('|---|---|---|---|---|---|---|---|---|---|');
      BE.forEach(function(z){ var r = z[2], f = function(q){ return q.m.pov.toFixed(1) + '% / ' + q.m.bleiPov.toFixed(1) + '% / ' + q.m.basketPov.toFixed(1) + '%'; };
        console.log('| ' + z[0] + ' | ' + z[1] + ' | ' + f(r.pNF) + ' | ' + pc(r.pNF.m.unmetShare) + ' | ' + (r.pBE ? r.kBE.toFixed(3) : 'none') + ' | ' + (r.pBE ? f(r.pBE) : '—') + ' | ' + (r.pBE ? pc(r.pBE.m.unmetShare) : '—') + ' | ' + (r.pBE ? us(r.pBE.m.buReal) : '—') + ' | ' + f(r.p1) + ' | ' + f(r.p0) + ' |'); });
      applyRule(svE);
    }

    if (secP === 'inert'){
      /* Checks behind two shortcuts: (1) under capacity supply P_E never leaves 1, so theta and ptfCap cannot matter there
       * and the reference equals supply = baseline with theta 0; (2) the same holds with each stabilizer arm on. */
      var svI = applyRule(NEXT_ROUND);
      console.log('\n=== Capacity supply: does P_E ever move? (seeds 1-' + nP + '; a = 0 and a = 1; every stabilizer arm in the shock scenarios) ===');
      console.log('| Scenario | Model | Arm | Seed-years with essentials demand above capacity (a = 0 / a = 1) | Max P_E housing | Reference identical to supply = baseline with theta 0 |');
      console.log('|---|---|---|---|---|---|');
      envSel.forEach(function(e){ var c = ENV3[e], P0 = nextRoundPreset(c[1]);
        ['engine','framework'].forEach(function(cm){ var sv1 = s3Set({cm:cm});
          (c[1].shock ? s3StabArms() : [{id:'none', lbl:'—', preset:{}}]).forEach(function(arm){
            var P = Object.assign({}, P0, arm.preset), cnt = [0, 0], mx = 1, same = true;
            [0, 1].forEach(function(a, ai){
              for (var sd = 1; sd <= nP; sd++){ var S = s3BaseS(P, sd), r = priceRun(P, sd, {a:a}, S);
                r.path.forEach(function(q, t){ if (q.d > S[0] + 1e-12) cnt[ai]++; mx = Math.max(mx, q.PEh); });
                if (ai === 0 && arm.id === 'none'){ var r2 = priceRun(P, sd, {a:a, supply:'baseline', theta:{food:0, housing:0, medical:0}}, S); if (r2.res.endoAnn !== r.res.endoAnn || r2.res.pov !== r.res.pov) same = false; } }
            });
            console.log('| ' + c[0] + ' | ' + cm + ' | ' + arm.lbl + ' | ' + cnt[0] + ' / ' + cnt[1] + ' of ' + nP*P.years + ' | ' + mx.toFixed(4) + ' | ' + (arm.id === 'none' ? (same ? 'yes, bit-identical' : 'no') : '—') + ' |');
          });
          s3Reset(sv1); });
      });
      /* How much theta can move endogenous inflation under capacity supply (it replaces two sweep rows). */
      console.log('\nMean endogenous inflation (pt/yr) under capacity supply by essentials pass-through, seeds 1-' + nP + ':');
      console.log('| Scenario | Model | a | theta 0 (no essentials channel) | Reference (0 / 0.6 / 0.5) | theta high (0.2* / 0.78 / 1.0*) |'); console.log('|---|---|---|---|---|---|');
      envSel.forEach(function(e){ var c = ENV3[e], P = nextRoundPreset(c[1]);
        ['engine','framework'].forEach(function(cm){ var sv3 = s3Set({cm:cm});
          [0.9, 1].forEach(function(a){ var v = [{food:0, housing:0, medical:0}, {}, {food:0.2, housing:0.78, medical:1.0}].map(function(th){ return s3Point(P, {theta:th}, a, nP).m.endoAnn; });
            console.log('| ' + c[0] + ' | ' + cm + ' | ' + a + ' | ' + v.map(function(x){ return (x*100).toFixed(3); }).join(' | ') + ' |'); });
          s3Reset(sv3); });
      });
      applyRule(svI);
    }

    if (secP === 'sweep'){
      var svW = applyRule(NEXT_ROUND);
      envSel.forEach(function(e){ var c = ENV3[e], P = nextRoundPreset(c[1]), bp = baselineFor(P, true);
        var n5 = 0; for (var sd = 1; sd <= nP; sd++) n5 += priceRun(bp, sd, {floorUnmatched:true}, null).res.endoAnn/nP;
        console.log('\n=== A2 one-at-a-time sweep: ' + c[0] + ' (seeds 1-' + nP + ', ' + AG + ' agents; D1, D2) ===');
        console.log('N5 alternative, shown once: under it the matched Baseline (no program) has endogenous inflation of ' + pt(n5) + ' pt/yr from its own floor write-offs.');
        console.log('| Row | Group | Engine: breakeven at 0.5 pt [95% CI] | at 1 pt | Inflation at a = 0 / 1 (pt) | Framework: breakeven at 0.5 pt [95% CI] | at 1 pt | Inflation at a = 0 / 1 (pt) |');
        console.log('|---|---|---|---|---|---|---|---|');
        S3_ROWS.forEach(function(row){
          var cells = ['engine','framework'].map(function(cm){
            if (row.fwOnly && cm === 'engine') return ['n/a', 'n/a', '—'];
            var sw = Object.assign({}, row.sw || {}, {cm:cm}), r = s3Config(P, Object.assign({}, row, {sw:sw}), nP);
            return [fmtB(r.b[0]), fmtB(r.b[1]), pt(r.p0.m.endoAnn) + ' / ' + pt(r.p1.m.endoAnn)];
          });
          console.log('| ' + row.lbl + ' | ' + row.grp + ' | ' + cells[0].join(' | ') + ' | ' + cells[1].join(' | ') + ' |');
        });
      });
      applyRule(svW);
    }

    if (secP === 'corners'){
      /* The parameter envelope: every 'parameter' row of the sweep set at the end of its range that gave the higher (or lower)
       * breakeven in the one-at-a-time sweep, under the adopted structure (capacity supply, where theta and ptfCap are inert),
       * and the upper bound: the high corner plus the structural alternatives that raised the breakeven. */
      var svC = applyRule(NEXT_ROUND);
      var CORNERS = [
        {id:'lo', grp:'envelope', lbl:'Low corner: lamG 0.25, wIdx 1, aw 1; framework: bizRate 2', opts:{lamG:0.25, wIdx:1}, fw:{bizRate:2, bizCap:1}},
        {id:'hi', grp:'envelope', lbl:'High corner: lamG 1, wIdx 0, aw 0; framework: bizRate 4, bizCap 1', opts:{lamG:1, wIdx:0, aw:0}, fw:{bizRate:4, bizCap:1}},
        {id:'ub', grp:'upper bound', lbl:'High corner + Baseline same-year supply + theta high + floor write-offs unmatched', opts:{lamG:1, wIdx:0, aw:0, supply:'baseline', theta:{food:0.2, housing:0.78, medical:1.0}, floorUnmatched:true}, fw:{bizRate:4, bizCap:1}}];
      console.log('\n=== A2 envelope: breakeven a at the corners of the swept parameter ranges (seeds 1-' + nP + ', ' + AG + ' agents) ===');
      console.log('| Scenario | Corner | Engine: breakeven at 0.5 pt [95% CI] | at 1 pt | Inflation at a = 0 / 1 (pt) | Framework: breakeven at 0.5 pt [95% CI] | at 1 pt | Inflation at a = 0 / 1 (pt) |');
      console.log('|---|---|---|---|---|---|---|---|');
      envSel.forEach(function(e){ var c = ENV3[e], P = nextRoundPreset(c[1]);
        CORNERS.forEach(function(k){
          var cells = ['engine','framework'].map(function(cm){ var r = s3Config(P, {id:k.id, opts:k.opts, sw:{cm:cm, fw:cm === 'framework' ? k.fw : undefined}}, nP);
            return [fmtB(r.b[0]), fmtB(r.b[1]), pt(r.p0.m.endoAnn) + ' / ' + pt(r.p1.m.endoAnn)]; });
          console.log('| ' + c[0] + ' | ' + k.lbl + ' | ' + cells[0].join(' | ') + ' | ' + cells[1].join(' | ') + ' |');
        });
      });
      applyRule(svC);
    }

    if (secP === 'stab'){
      /* Plan A2: does raising BU in recessions produce endogenous inflation, and how much? Adverse Environment and Stress Test
       * (the reference environment has no recessions). Each arm vs no stabilizer, CRN-paired. Extra BU: BU issued (engine) or
       * the BU budget (framework), relative to no stabilizer, at a = 1. The year-after-recession rate pools the endogenous
       * year-on-year rate over years whose previous year was a recession (prices respond to last year's flows). */
      var svR = applyRule(NEXT_ROUND);
      console.log('\n=== Recession stabilizer under the price module (seeds 1-' + nP + ', ' + AG + ' agents; D1, D2, D6; reference settings) ===');
      console.log('| Scenario | Model | Arm | Extra BU (% of no stabilizer) | Inflation at a = 0 (pt/yr) | at a = 1 | Year after a recession, a = 0: rate (pt) | Difference vs none | Year after a recession, a = 1 | Difference vs none | Breakeven a at 0.5 pt [95% CI] | at 1 pt | Wealth / BLEI / basket poverty at a = 1 | Unmet need at a = 1 |');
      console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
      ['adv','st'].filter(function(e){ return envSel.indexOf(e) >= 0; }).forEach(function(e){ var c = ENV3[e], P0 = nextRoundPreset(c[1]);
        ['engine','framework'].forEach(function(cm){
          var ref = null;
          s3StabArms().forEach(function(arm){
            var P = Object.assign({}, P0, arm.preset), sv2 = s3Set({cm:cm}); LEDGER = newLedger();
            var p1 = s3Point(P, {}, 1, nP, true); var T = LEDGER.tot, iss = cm === 'engine' ? (T.buIssued || 0) : (T.fwBudget || 0); LEDGER = null; s3Reset(sv2);
            var r = s3Config(P0, {id:arm.id, preset:arm.preset, sw:{cm:cm}}, nP, {rec:true, pts:{'1.0000':p1}});
            var q = {iss:iss, post0:r.p0.rec.post/Math.max(1, r.p0.rec.postN), post1:r.p1.rec.post/Math.max(1, r.p1.rec.postN)};
            if (!ref) ref = q;
            console.log('| ' + c[0] + ' | ' + cm + ' | ' + arm.lbl + ' | ' + (arm.id === 'none' ? '—' : '+' + pc(q.iss/ref.iss - 1)) + ' | ' + pt(r.p0.m.endoAnn) + ' | ' + pt(r.p1.m.endoAnn) + ' | ' + pt(q.post0) + ' | ' + (arm.id === 'none' ? '—' : (q.post0 - ref.post0 >= 0 ? '+' : '') + pt(q.post0 - ref.post0)) + ' | ' + pt(q.post1) + ' | ' + (arm.id === 'none' ? '—' : (q.post1 - ref.post1 >= 0 ? '+' : '') + pt(q.post1 - ref.post1)) + ' | ' + fmtB(r.b[0]) + ' | ' + fmtB(r.b[1]) + ' | ' + r.p1.m.pov.toFixed(1) + '% / ' + r.p1.m.bleiPov.toFixed(1) + '% / ' + r.p1.m.basketPov.toFixed(1) + '% | ' + pc(r.p1.m.unmetShare) + ' |');
          });
        });
      });
      applyRule(svR);
    }
  }

  if (mode === 'labor') {
    /* Session 4 (A3): node harness.js labor [seeds] [head|sweep|all] [--agents=N]. head: CCO alone and Full Integration
     * against a UBI at matched gross cost, both conversion models, three environments, earnings response by channel.
     * sweep: one parameter at a time around the central values (LABOR_DEFAULTS), CCO alone, reference environment. */
    var LN = parseInt(process.argv[3], 10) || 500, LSEC = (process.argv[4] && process.argv[4].indexOf('--') !== 0) ? process.argv[4] : 'all', nA = FULL_INTEGRATION.nAgents;
    var ENVS = [['Reference', FULL_INTEGRATION], ['Adverse Environment', ADVERSE_REFERENCE], ['Stress Test', STRESS_TEST]];
    var ENVF = process.argv.filter(function(a){ return /^--env=/.test(a); })[0];  /* session 5: --env=ref,adv,st runs a subset */
    if (ENVF){ var envKeep = ENVF.split('=')[1].split(','), envKey = {ref:'Reference', adv:'Adverse Environment', st:'Stress Test'}; ENVS = ENVS.filter(function(E){ return envKeep.some(function(k){ return envKey[k] === E[0]; }); }); }
    function f0(x){ var v = Math.round(x); return v === 0 ? '0' : (v > 0 ? '+' : '') + v.toLocaleString('en-US'); }
    function pc(x){ return (x*100 >= 0 ? '+' : '') + (x*100).toFixed(2) + '%'; }
    function pv(r){ return r.pov.toFixed(1) + ' / ' + r.bleiPov.toFixed(1) + ' / ' + r.basketPov.toFixed(1); }
    function chan(r){ return 'raise ' + f0(r.raise) + ', BU ' + f0(-r.bu - r.buR) + ', cash ' + f0(-r.cash) + ', conv. rent ' + f0(-r.rent) + ', displaced ' + f0(-r.disp); }
    var svCM = CONVERSION_MODEL;
    console.log('=== A3 labor supply (session 4): seeds 1-' + LN + ', ' + nA + ' agents, D1 consumption rule, D6 COLA ===');
    console.log('Central: rho ' + LABOR_DEFAULTS.rho + ' (w32719, individual), rhoBU = rho (inframarginal BU act like cash), rhoR 0, eps ' + LABOR_DEFAULTS.eps + ' (Chetty 2012), raise exponent eps - rho, delta 0 (conversion as rent).');
    console.log('Earnings change = mean change in wage earnings per adult-year vs the same run with no labor response (hours x wage; wages per hour unchanged).');
    console.log('Poverty: wealth / BLEI / basket, % at year 20; "no response" is the same preset with LABOR off in effect (all coefficients 0).');
    if (LSEC === 'head' || LSEC === 'all') ['engine', 'framework'].forEach(function(cm){ CONVERSION_MODEL = cm;
      console.log('\n##### Conversion model: ' + cm + ' #####');
      ENVS.forEach(function(E){
        var P = Object.assign({}, E[1], {nAgents:nA}), C = ccoOnlyFor(P);
        var cz = laborStudy(C, LN, LAB_ZERO, true), cc = laborStudy(C, LN, LABOR_DEFAULTS), cd = laborStudy(C, LN, laborOpts({delta:1}));
        var U = Object.assign(ubiFor(P, cz.cost), {nAgents:nA}), uz = laborStudy(U, LN, LAB_ZERO), uc = laborStudy(U, LN, LABOR_DEFAULTS);
        var fz = laborStudy(P, LN, LAB_ZERO, true), fc = laborStudy(P, LN, LABOR_DEFAULTS), fd = laborStudy(P, LN, laborOpts({delta:1}));
        var B = Object.assign({}, baselineFor(P, true), {nAgents:nA}), bz = laborStudy(B, LN, LAB_ZERO);
        console.log('\n--- ' + E[0] + ' ---');
        console.log('  Gross cost per adult-year: CCO alone $' + Math.round(cz.cost).toLocaleString('en-US') + ' (BU spent on essentials $' + Math.round(cz.costU).toLocaleString('en-US') + ', conversion $' + Math.round(cz.costConv).toLocaleString('en-US') + '); Full Integration $' + Math.round(fz.cost).toLocaleString('en-US') + '. UBI matched to CCO alone: $' + Math.round(cz.cost).toLocaleString('en-US') + ' a year to every adult.');
        console.log('  Mean wage earnings with no response: CCO alone $' + Math.round(cz.E0).toLocaleString('en-US') + ', UBI $' + Math.round(uz.E0).toLocaleString('en-US') + ', Baseline $' + Math.round(bz.E0).toLocaleString('en-US'));
        [['CCO alone, delta 0 (rent)', cc, cz], ['CCO alone, delta 1 (dissipated)', cd, cz], ['UBI at matched cost', uc, uz], ['Full Integration, delta 0', fc, fz], ['Full Integration, delta 1', fd, fz]].forEach(function(row){
          console.log('  ' + (row[0] + '                                ').slice(0, 32) + ' earnings ' + pc(row[1].dE) + ', work time incl. projects ' + pc((row[1].E - row[1].E0 + row[1].disp)/Math.max(1, row[1].E0)) + ' ($' + f0(row[1].E - row[1].E0) + ': ' + chan(row[1]) + ')');
          console.log('  ' + '                                '.slice(0, 32) + ' poverty ' + pv(row[2]) + ' -> ' + pv(row[1]) + (row[1].zero > 0 ? '; earnings at zero in ' + (row[1].zero*100).toFixed(1) + '% of adult-years' : ''));
        });
        console.log('  Baseline (no program)            poverty ' + pv(bz));
        console.log('  CCO alone minus UBI, earnings: ' + ((cc.dE - uc.dE)*100 >= 0 ? '+' : '') + ((cc.dE - uc.dE)*100).toFixed(2) + ' points (delta 0), ' + ((cd.dE - uc.dE)*100 >= 0 ? '+' : '') + ((cd.dE - uc.dE)*100).toFixed(2) + ' points (delta 1)');
        var bd = cz.bound;
        var perPY = bd.expired/(cz.partShare*P.years*nA), rateBar = bd.convBU > 0 ? bd.conv/bd.convBU : 0;
        console.log('  Upper bound for a positive conversion channel: BU that expired unconverted, $' + Math.round(perPY).toLocaleString('en-US') + ' per participant-year (CCO alone), which at the mean net rate ' + rateBar.toFixed(2) + 'x could fund $' + Math.round(perPY*rateBar).toLocaleString('en-US') + ' of extra proceeds.');
      });
    });
    if (LSEC === 'sweep' || LSEC === 'all') ['engine', 'framework'].forEach(function(cm){ CONVERSION_MODEL = cm;
      var P = Object.assign({}, FULL_INTEGRATION, {nAgents:nA}), C = ccoOnlyFor(P), cz = laborStudy(C, LN, LAB_ZERO), Uc = Object.assign(ubiFor(P, cz.cost), {nAgents:nA});
      console.log('\n##### One-at-a-time sweep, reference environment, conversion model ' + cm + ' (CCO alone vs UBI at $' + Math.round(cz.cost).toLocaleString('en-US') + ') #####');
      var rows = [['central', {}], ['rho 0', {rho:0, rhoBU:0}], ['rho 0.10', {rho:0.10, rhoBU:0.10}], ['rho 0.28 (household)', {rho:0.28, rhoBU:0.28}], ['rho 0.30', {rho:0.30, rhoBU:0.30}],
        ['rhoBU 0.08 (mental accounting, half of rho)', {rhoBU:0.08}], ['UBI-equivalent toggle (every BU at rho, d2)', {rhoR:LABOR_DEFAULTS.rho}],
        ['eps 0', {eps:0}], ['eps 0.25 (extensive)', {eps:0.25}], ['eps 0.5 (placeholder high)', {eps:0.5}], ['raise channel off (eps = rho)', {eps:LABOR_DEFAULTS.rho}],
        ['delta 0.5', {delta:0.5}], ['delta 1', {delta:1}], ['octave wage bonus off (PATHWAY_OFF)', {}, null, {octaveWage:true}]];
      if (cm === 'framework') rows.push(['business rate 2x', {}, {bizRate:2}], ['business rate 4x', {}, {bizRate:4}]);
      rows.forEach(function(r){ var sv = Object.assign({}, FW), svP = Object.assign({}, PATHWAY_OFF); if (r[2]) Object.assign(FW, r[2]); if (r[3]) Object.assign(PATHWAY_OFF, r[3]);
        try { var L = laborOpts(r[1]), c = laborStudy(C, LN, L), u = laborStudy(Uc, LN, L), cz2 = (r[2] || r[3]) ? laborStudy(C, LN, LAB_ZERO) : cz;
          console.log('  ' + (r[0] + '                                              ').slice(0, 46) + ' CCO ' + pc(c.dE) + ' (work ' + pc((c.E - c.E0 + c.disp)/Math.max(1, c.E0)) + ')  UBI ' + pc(u.dE) + '  diff ' + ((c.dE - u.dE)*100).toFixed(2) + ' pt | CCO poverty ' + pv(cz2) + ' -> ' + pv(c) + (r[2] || r[3] ? ' (CCO cost here $' + Math.round(cz2.cost).toLocaleString('en-US') + '; UBI kept at the reference cost; mean earnings with no response $' + Math.round(cz2.E0).toLocaleString('en-US') + ' vs $' + Math.round(cz.E0).toLocaleString('en-US') + ')' : ''));
        } finally { Object.assign(FW, sv); Object.assign(PATHWAY_OFF, svP); } });
    });
    CONVERSION_MODEL = svCM;
  }

  if (mode === 'restudy') {
    /* Session 5 (dashboard s17): node harness.js restudy <seeds> <section> [fi,adv,st] [--agents=N]. Every section: D1 rule, D2
     * lines, D6 COLA, CRN-paired seeds 1-N. Sections:
     *  lam    lamG 0.25 and 1.41 against the reference 1: breakeven at 0.5 pt and the price-neutral point (Full Integration).
     *  grid   S5_ROWS x scenarios x both conversion models: breakeven at 0.5 pt, the price-neutral point (d18), inflation at
     *         a = 0 and 1, and poverty with no price feedback, at the breakeven and at a = 1; earnings change for joint rows.
     *  labor  prices off: CCO alone against a UBI at matched gross cost, and Full Integration, under each restudy switch. */
    CFG.WEALTH_FLOOR = -10000;
    var nR = parseInt(process.argv[3] || '500', 10), secR = process.argv[4] || 'grid', envR = (process.argv[5] || 'fi,adv,st').split(',');
    var ENV5 = {fi:['Full Integration', FULL_INTEGRATION], adv:['Adverse Environment', ADVERSE_REFERENCE], st:['Stress Test', STRESS_TEST]};
    function b5(b){ return b.be === null ? 'none' : b.be === 0 ? '0 (any a)' : b.be.toFixed(3) + ' [' + b.ci[0].toFixed(3) + '–' + b.ci[1].toFixed(3) + ']'; }
    function n5(n){ return n.an === null ? 'none up to ' + n.aMax : n.an.toFixed(3) + ' [' + n.ci[0].toFixed(3) + '–' + n.ci[1].toFixed(3) + ']'; }
    function p5(x){ return isFinite(x) && Math.abs(x) < 10 ? (x*100).toFixed(2) : 'diverges'; }
    function v5(q){ return q.m.pov.toFixed(1) + ' / ' + q.m.bleiPov.toFixed(1) + ' / ' + q.m.basketPov.toFixed(1); }
    var t0R = Date.now(), svR = applyRule(NEXT_ROUND);
    if (secR === 'lam'){
      console.log('=== Restudy: lamG and the price-neutral point (Full Integration, seeds 1-' + nR + ', ' + AG + ' agents) ===');
      console.log('| Model | lamG | Breakeven a at 0.5 pt [95% CI] | Price-neutral a [95% CI] | Inflation at a = 0 / 1 (pt/yr) | Points |'); console.log('|---|---|---|---|---|---|');
      ['engine','framework'].forEach(function(cm){ [0.25, 1, 1.41].forEach(function(lam){
        var r = s5Config(nextRoundPreset(FULL_INTEGRATION), {id:'lam', sw:{cm:cm}, opts:{lamG:lam}}, nR);
        console.log('| ' + cm + ' | ' + lam + ' | ' + b5(r.b[0]) + ' | ' + n5(r.n) + ' | ' + p5(r.p0.m.endoAnn) + ' / ' + p5(r.p1.m.endoAnn) + ' | ' + r.nEval + ' |'); }); });
    }
    if (secR === 'grid'){
      var rowSel = process.argv[6] ? process.argv[6].split(',') : null;
      console.log('=== Restudy grid (seeds 1-' + nR + ', ' + AG + ' agents; D1, D2, D6; reference settings, lamG 1; tolerance 0.5 pt, D3) ===');
      console.log('| Scenario | Model | Row | Breakeven a at 0.5 pt [95% CI] | Price-neutral a (d18) [95% CI] | Inflation at a = 0 / 1 (pt/yr) | Poverty, no price feedback (wealth / BLEI / basket %) | At the breakeven | At a = 1 | Earnings change at a = 1 | Points |');
      console.log('|---|---|---|---|---|---|---|---|---|---|---|');
      envR.forEach(function(e){ var c = ENV5[e], P = nextRoundPreset(c[1]);
        ['engine','framework'].forEach(function(cm){
          S5_ROWS.filter(function(row){ return !rowSel || rowSel.indexOf(row.id) >= 0; }).forEach(function(row){
            var rr = Object.assign({}, row, {sw:{cm:cm}}), r = s5Config(P, rr, nR);
            console.log('| ' + c[0] + ' | ' + cm + ' | ' + row.lbl + ' | ' + b5(r.b[0]) + ' | ' + n5(r.n) + ' | ' + p5(r.p0.m.endoAnn) + ' / ' + p5(r.p1.m.endoAnn) + ' | ' + v5(r.pNF) + ' | ' + (r.pBE ? v5(r.pBE) : '—') + ' | ' + v5(r.p1) + ' | ' + (row.opts && row.opts.labor ? (r.p1.m.dE*100).toFixed(2) + '%' : '—') + ' | ' + r.nEval + ' |');
          });
        });
      });
    }
    if (secR === 'labor'){
      console.log('=== Restudy, labor (prices off; seeds 1-' + nR + ', ' + AG + ' agents; reference environment; central rho 0.16, eps 0.33, delta 0) ===');
      console.log('Earnings change vs the same preset with no labor response. The UBI is matched to CCO alone\'s gross cost under each row.');
      console.log('| Model | Row | CCO alone: earnings | UBI at matched cost: earnings | CCO minus UBI (pt) | CCO alone gross cost / adult-yr | CCO alone poverty, response on (wealth / BLEI / basket) | UBI poverty | Full Integration: earnings | Full Integration poverty |');
      console.log('|---|---|---|---|---|---|---|---|---|---|');
      var LR = [{id:'central', lbl:'Central (shipped engine)'}, {id:'oct', lbl:'Octave wage bonus off (d19)', pw:{octaveWage:true}},
        {id:'tax', lbl:'Discounts skip the tax share (d5)', rs:{DISC_BASE:'pretax'}}, {id:'taxoct', lbl:'d5 and d19 together', rs:{DISC_BASE:'pretax'}, pw:{octaveWage:true}},
        {id:'theta', lbl:'Theta on realised PTF density (C08)', rs:{THETA_GATE:'density'}, fiOnly:true}, {id:'pth', lbl:'PTH housing only (d4)', rs:{PTH_MODE:'housing'}, fiOnly:true},
        {id:'r7', lbl:'C08 + d4 + d5 together', rs:{THETA_GATE:'density', PTH_MODE:'housing', DISC_BASE:'pretax'}, fiOnly:true}];
      function pv5(r){ return r.pov.toFixed(1) + ' / ' + r.bleiPov.toFixed(1) + ' / ' + r.basketPov.toFixed(1); }
      function pp(x){ return (x*100 >= 0 ? '+' : '') + (x*100).toFixed(2) + '%'; }
      ['engine','framework'].forEach(function(cm){ CONVERSION_MODEL = cm;
        LR.forEach(function(row){ var sv = s5Set(row);
          try {
            var P = FULL_INTEGRATION, fc = laborStudy(P, nR, LABOR_DEFAULTS), cell = ['—', '—', '—', '—', '—', '—'];
            if (!row.fiOnly){ var C = ccoOnlyFor(P), cz = laborStudy(C, nR, LAB_ZERO), cc = laborStudy(C, nR, LABOR_DEFAULTS), U = ubiFor(P, cz.cost), uc = laborStudy(U, nR, LABOR_DEFAULTS);
              cell = [pp(cc.dE), pp(uc.dE), ((cc.dE - uc.dE)*100).toFixed(2), '$' + Math.round(cz.cost).toLocaleString('en-US'), pv5(cc), pv5(uc)]; }
            console.log('| ' + cm + ' | ' + row.lbl + ' | ' + cell.join(' | ') + ' | ' + pp(fc.dE) + ' | ' + pv5(fc) + ' |');
          } finally { s5Reset(sv); } });
      });
      CONVERSION_MODEL = 'engine';
    }
    applyRule(svR);
    console.log('\n(' + ((Date.now() - t0R)/60000).toFixed(1) + ' min)');
  }

  if (mode === 'testbed') {
    /* Session 6 (A4; dashboard s11): node harness.js testbed <seeds> <section> [ref,adv,st] [--agents=N] [--pilot=N] [--models=engine,framework].
     * Every section: the NR6 profile (D1 rule; d22 corrections; d23 wage indexation), labor at central values, lines deflated (D2),
     * CRN-paired seeds 1-N, one cost ledger and one financing rule for every design (d24-d26).
     *  match     each Compassionism preset against UBI, NIT and asset endowment matched to its gross cost per adult-year, plus X-Cents
     *            and public grocery at their own cost; tax-financed and money-created (aT = 0; Compassionism also at a = 1); group check.
     *  frontier  cost against basket FGT2 per design family, tax-financed (and money-created with --fin=money).
     *  join      (plan step 4) joining and leaving on step 3's main row. Later steps add sections the same way (stepSection).
 *  fin       (plan step 3, Oct 1, 2026) the Source financing (BU issued by a Source; conversion paid by it; conversion tax and expired BU
 *            return to it) against the wage contribution, with H1 and the other readings as sensitivities. Framework model only.
 *  prod      (plan step 2, Oct 1, 2026) the production side (PTF capacity built by reinvestment; matched output) against the step-1
 *            row, under tax, hybrid and money financing. Framework model only.
 *  surp      (plan step 1, Oct 1, 2026) the ESP surplus split in the Hub-spec model against today's main row, its sensitivities, the
 *            page's other rows with it, and hybrid financing at a = 0 and 1. Framework model only.
 *  esp       (session 19, s38) ESP payroll in the Hub-spec model: today's main row against ESP payroll at the defaults, its
     *            sensitivities (d71-d75), the page's other rows with it, and hybrid financing at a = 0 and 1. Framework model only.
     *  Session 21 (s41; i10-1): esp, proj and projcore also print BLEI by group beside FGT2 (bleiTables): participants and adults
     *  who chose not to take part, on three readings of BLEI (design-neutral, the design's own, net of the contribution).
 *  Session 23 (s34; d86-d90): projcore, esp and match print the N1 rows (n1Row) with the PTF/PTH inflation damping off by default,
 *            one shaded row with both former stand-ins on (d88), and match's N1 rows under every financing; --damp=on prints the
 *            session 21 tables exactly. a5 and frontdoor keep their rows until s35. */
    CFG.WEALTH_FLOOR = -10000;
    var nT = parseInt(process.argv[3] || '500', 10), secT = process.argv[4] || 'match';
    var envT = (process.argv[5] && process.argv[5].indexOf('--') !== 0 ? process.argv[5] : 'ref').split(',');
    var PILOT = (process.argv.filter(function(a){ return /^--pilot=\d+$/.test(a); })[0] || '--pilot=60').split('=')[1] | 0;
    var MODELS = (process.argv.filter(function(a){ return /^--models=/.test(a); })[0] || '--models=engine,framework').split('=')[1].split(',');
    var FINS = (process.argv.filter(function(a){ return /^--fin=/.test(a); })[0] || (secT === 'frontier' ? '--fin=tax' : '--fin=tax,money')).split('=')[1].split(',');
    var XT = +((process.argv.filter(function(a){ return /^--X=\d+$/.test(a); })[0] || '--X=0').split('=')[1]);  /* d26: contribution threshold, year-0 dollars */
    var ENVT = {ref:['Reference (Full Integration settings)', FULL_INTEGRATION], adv:['Adverse Environment', ADVERSE_REFERENCE], st:['Stress Test', STRESS_TEST]};
    /* Session 33 (Oct 2, 2026; Duke's 40-year horizon): --years=N runs every environment for N years instead of the presets' 20. Without the
     * flag nothing changes. The adults do not age (the model has no ages), so a longer run follows the same working-age adults for longer. */
    var YRS = +((process.argv.filter(function(a){ return /^--years=\d+$/.test(a); })[0] || '--years=0').split('=')[1]);
    if (YRS > 0) Object.keys(ENVT).forEach(function(k){ ENVT[k][1] = Object.assign({}, ENVT[k][1], {years:YRS}); });
    /* Session 15 (Oct 15, 2026; study s171): --snab [--slope] on the match section puts today's safety net (and SNAP's work rule) in every arm of the six-design comparison,
     * as the release section does; reporting only (a config that already has sn keeps it). Without the flag nothing changes. */
    if (secT === 'match' && process.argv.indexOf('--snab') >= 0){ var SNM = {abawd:true}; if (process.argv.indexOf('--slope') >= 0) SNM.slope = true; var tbStudy0 = tbStudy;
      tbStudy = function(cfgs){ cfgs.forEach(function(c){ if (!c.sn) c.sn = Object.assign({}, SNM); }); return tbStudy0.apply(this, arguments); }; }
    var MLBL = {engine:'Compassionism: shipped (engine model)', framework:'Compassionism: hub spec (framework model)'};
    var t0T = Date.now(), svT = applyNR6(), svG = tbSetG(TB_PROFILE_G);  /* session 10 (d40): N7_BLEI on in the testbed profile */
    /* Session 23 (s34; d86): projcore, esp and match print the N1 rows with the PTF/PTH inflation damping off by default (n1Row);
     * --damp=on prints each exactly as session 21 did (the old rows, damping on). Other sections are unchanged. */
    var S34 = process.argv.indexOf('--damp=on') < 0 && /^(projcore|esp|match)$/.test(secT);
    if (S34) console.log('s34 (d86-d90): N1 rows, PTF/PTH inflation damping off by default; --damp=on prints the session 21 tables.');
    function $(x){ return (x < 0 ? '-$' : '$') + Math.round(Math.abs(x)).toLocaleString('en-US'); }
    function f1(x){ return x.toFixed(1); } function f2(x){ return x.toFixed(2); }
    function pinf(x){ return isFinite(x) && Math.abs(x) < 10 ? (x*100).toFixed(2) : 'diverges'; }
    function sg(x, d){ return (x >= 0 ? '+' : '') + x.toFixed(d === undefined ? 2 : d); }
    function grpCell(r, b){  /* resources change % and person-year FGT0 change (pt) vs the Baseline, per group */
      var q = [['part', r.gPartRes, b.gPartRes, r.gPartF0, b.gPartF0, r.gPartW, b.gPartW], ['non', r.gNonRes, b.gNonRes, r.gNonF0, b.gNonF0, r.gNonW, b.gNonW],
        ['PTH', r.gPthRes, b.gPthRes, r.gPthF0, b.gPthF0, r.gPthW, b.gPthW], ['low', r.gLowRes, b.gLowRes, r.gLowF0, b.gLowF0, r.gLowW, b.gLowW],
        ['top', r.gTopRes, b.gTopRes, r.gTopF0, b.gTopF0, r.gTopW, b.gTopW]], worse = [];
      /* worse off: resources down more than 0.5%, or person-year basket FGT0 or year-20 wealth poverty up more than 0.5 point */
      var txt = q.map(function(g){ var dr = (g[1]/g[2] - 1)*100, df = g[3] - g[4], dw = g[5] - g[6], why = [];
        if (dr < -0.5) why.push('r'); if (df > 0.5) why.push('i'); if (dw > 0.5) why.push('w'); if (why.length) worse.push(g[0] + ' (' + why.join('') + ')');
        return sg(dr, 1) + '% / ' + sg(df, 1) + ' / ' + sg(dw, 1); }).join('; ');
      return txt + ' | ' + (worse.length ? worse.join(', ') : 'none'); }
    /* Session 21 (s41; i10-1): BLEI by group beside FGT2, two tables. cmp(i) gives the index of row i's comparison row (today's
     * rule in esp, the raise-off row in projcore) or -1. Readings: N design-neutral (heads, d34), O the design's own, X net of the
     * contribution (tbBleiYear). Changes are paired over seeds, in points; negative = fewer adults below the line. */
    function bleiTables(R, lbl, B, cmp, cmpName){
      function k(d, g, m){ return 'b' + d + g + m; }
      function lv(r, d, m, all){ return (all ? f1(r[k(d, 'A', m)]) + ' / ' : '') + f1(r[k(d, 'P', m)]) + ' / ' + f1(r[k(d, 'N', m)]); }
      function dd(x, y, d, m, ci){ var a = tbDiff(x, y, k(d, 'P', m)), b = tbDiff(x, y, k(d, 'N', m));
        return ci ? sg(a.m) + ' [' + sg(a.lo) + ', ' + sg(a.hi) + '] / ' + sg(b.m) + ' [' + sg(b.lo) + ', ' + sg(b.hi) + ']' : sg(a.m) + ' / ' + sg(b.m); }
      function g2(x, y){ var a = tbDiff(x, y, 'gPartF2'), b = tbDiff(x, y, 'gNonF2'); return sg(a.m) + ' / ' + sg(b.m); }
      console.log('\nBLEI by group (s41), levels. Person-year shares over 20 years unless stated; part = participants, non = adults who chose not to take part (the same adults in every row). N = design-neutral BLEI (heads, d34); O = the design\'s own BLEI (the page\'s definition); X = N with income read as wage earnings net of the contribution. BLEI poverty = below 30 days (Crisis + Precarious); Crisis = below 7 days. Days at year-0 prices.');
      console.log('| Design | Adults: part / non | FGT2 x100: part / non | BLEI poverty N: all / part / non | Crisis N: part / non | BLEI poverty O: all / part / non | BLEI poverty X: all / part / non | Crisis X: part / non | Year 20, BLEI poverty N: part / non | Year 20, median BLEI N (days): part / non |');
      console.log('|' + Array(11).join('---|'));
      R.forEach(function(r, i){ console.log('| ' + lbl[i] + ' | ' + f1(r.gPartK) + ' / ' + f1(r.gNonK) + ' | ' + f2(r.gPartF2) + ' / ' + f2(r.gNonF2) + ' | ' + lv(r, 'N', 'Py', true) + ' | ' + lv(r, 'N', 'Cr') +
        ' | ' + lv(r, 'O', 'Py', true) + ' | ' + lv(r, 'X', 'Py', true) + ' | ' + lv(r, 'X', 'Cr') + ' | ' + lv(r, 'N', '20') + ' | ' + Math.round(r.bNPMd) + ' / ' + Math.round(r.bNNMd) + ' |'); });
      console.log('\nBLEI by group (s41), changes in points: part / non, paired over seeds [95% CI on the design-neutral reading]. Negative = fewer adults below the line.');
      console.log('| Design | vs Baseline: FGT2 x100 | vs Baseline: BLEI poverty N | vs Baseline: Crisis N | vs Baseline: BLEI poverty O | vs Baseline: BLEI poverty X | vs Baseline: Crisis X | vs ' + cmpName + ': FGT2 x100 | vs ' + cmpName + ': BLEI poverty N | vs ' + cmpName + ': Crisis N | vs ' + cmpName + ': BLEI poverty O | vs ' + cmpName + ': BLEI poverty X | vs ' + cmpName + ': Crisis X |');
      console.log('|' + Array(14).join('---|'));
      R.forEach(function(r, i){ if (!i) return; var j = cmp(i), C = j > 0 ? R[j] : null;
        console.log('| ' + lbl[i] + ' | ' + g2(r, B) + ' | ' + dd(r, B, 'N', 'Py', true) + ' | ' + dd(r, B, 'N', 'Cr') + ' | ' + dd(r, B, 'O', 'Py') + ' | ' + dd(r, B, 'X', 'Py') + ' | ' + dd(r, B, 'X', 'Cr') +
          ' | ' + (C ? g2(r, C) + ' | ' + dd(r, C, 'N', 'Py', true) + ' | ' + dd(r, C, 'N', 'Cr') + ' | ' + dd(r, C, 'O', 'Py') + ' | ' + dd(r, C, 'X', 'Py') + ' | ' + dd(r, C, 'X', 'Cr') : '— | — | — | — | — | —') + ' |'); });
    }
    console.log('=== A4 testbed (session 6): seeds 1-' + nT + ', ' + AG + ' agents; NR6 profile (D1; d22: theta on PTF density, PTH housing only, discounts skip the tax share; d23: wages indexed to P_G); labor at central values (rho 0.16, eps 0.33, delta 0); d40: N7_BLEI on (BLEI raise attributed to the design where its support carries the adult over the gate); lines deflated (D2); lamG 1 ===');
    console.log('Gross cost: every program dollar at face value per adult-year, year-0 dollars (cash, BU spent at face value, conversion net of tax, PTF/PTH/grocery price-cut dollars, capital, PTH liquid appreciation). Basket FGT: income incl. transfers, less the contribution, plus an endowment\'s annuity value, against own cost; x100.');
    /* Session 23 (s34; d90): match on the N1 rows. Each financing matches UBI, the NIT and the endowment to the N1 main row's gross cost
     * under that financing (pilot seeds); X-Cents and grocery at their own cost, as before. Rows: the N1 main row (damping off; ESP
     * payroll in the Hub-spec model), at a = 1 as well under money and hybrid financing, the shaded row, and the damping kept on.
     * Hybrid leaves only conversion rewards to money creation, so the comparators, which have none, are tax-financed there.
     * `--damp=on` prints session 21's match (the pre-N1 rows) instead. */
    if (S34 && secT === 'match') envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), infl = P.inflRate > 0;
      MODELS.forEach(function(cm){
        FINS.forEach(function(fin){ CONVERSION_MODEL = cm;
          var o = {fin:fin, aT:0, a:0, X:XT}, tgt = tbStudy([n1Row(PR, cm)], PILOT, P, o)[0].cost, lab = fin === 'tax' ? '' : ', a = 0';
          var mU = tbMatch('ubi', tgt, P, PILOT, o), mN = tbMatch('nit', tgt, P, PILOT, o), mE = tbMatch('endow', tgt, P, PILOT, o);
          var rows = [['Baseline (no program)', {p:PR.baseline()}], [MLBL[cm] + ', N1 main row (d88' + (cm === 'framework' ? ', ESP payroll' : '') + ')' + lab, n1Row(PR, cm)]];
          if (fin !== 'tax') rows.push([MLBL[cm] + ', N1 main row, a = 1 (H1: every reward dollar matched by output)', n1Row(PR, cm, {fin:fin, a:1})]);
          rows.push([MLBL[cm] + ', shaded: the two former stand-ins on' + lab, n1Row(PR, cm, {raise:true, damp:true})]);
          if (infl) rows.push([MLBL[cm] + ', N1 main row with the damping kept on (d86)' + lab, n1Row(PR, cm, {damp:true})]);
          rows.push(['UBI ' + $(mU) + '/yr (matched)', {p:PR.ubi(mU)}], ['NIT: G ' + $(mN) + ', t ' + TB_NIT_T + ' (matched)', {p:PR.nit(mN)}], ['Asset endowment ' + $(mE) + ' (wealth < $25,000; matched)', {p:PR.endow(mE)}],
            ['X-Cents, flat ($3,614/yr; own cost)', {p:PR.xc(0)}], ['X-Cents, community-work variant (delta 1; own cost)', {p:PR.xc(1)}], ['Public grocery, full coverage (15% off food; own cost)', {p:PR.groc(1)}]);
          var R = tbStudy(rows.map(function(r){ return r[1]; }), nT, P, o), B = R[0];
          console.log('\n--- match (N1, s34): ' + E[0] + ' | ' + MLBL[cm] + ' | ' + (fin === 'tax' ? 'tax-financed' : fin === 'money' ? 'money-created, aT = 0' : 'hybrid: transfers taxed, conversion rewards created') + (XT ? ', contribution on wages above ' + $(XT) : '') + ' | target ' + $(tgt) + '/adult-yr (pilot ' + PILOT + ' seeds) | seeds 1-' + nT + ' ---');
          console.log('| Design | Gross cost | Cash / BU / conv / cuts / PTH | Contribution rate (mean) | Endogenous inflation (pt/yr) | Price level yr 10 / yr 20 | Real value of $1 of cash or BU at yr 20 (after COLA) | Earnings | Wealth pov % | FGT0 / FGT2, person-years | FGT2 vs Baseline, yr 20 [95% CI] | PY FGT2 vs Baseline [95% CI] | Groups vs Baseline: resources % / PY FGT0 pt / wealth pov pt (participants; non-participants; PTH; bottom third by year-0 wage; top third) | Worse off (r resources, i income poverty, w wealth poverty) |');
          console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
          R.forEach(function(r, i){ var dF = tbDiff(R[i], B, 'fgt2'), dP = tbDiff(R[i], B, 'fgt2PY');
            console.log('| ' + rows[i][0] + ' | ' + $(r.cost) + ' | ' + [r.cCash + r.cEndow, r.cBU, r.cConv, r.cCut + r.cCap, r.cPth].map($).join(' / ') + ' | ' + (fin !== 'money' ? (r.tauMean*100).toFixed(1) + '%' : '—') +
              ' | ' + pinf(r.endoAnn) + ' | ' + r.pLev10.toFixed(3) + ' / ' + r.pLev20.toFixed(3) + ' | ' + (i ? '$' + r.realT.toFixed(3) : '—') + ' | ' + sg(r.dE*100) + '% | ' + f1(r.pov) + ' | ' + f1(r.fgt0PY) + ' / ' + f2(r.fgt2PY) +
              ' | ' + (i ? sg(dF.m) + ' [' + sg(dF.lo) + ', ' + sg(dF.hi) + ']' : '—') + ' | ' + (i ? sg(dP.m) + ' [' + sg(dP.lo) + ', ' + sg(dP.hi) + ']' : '—') + ' | ' + (i ? grpCell(r, B) : '— | —') + ' |'); });
          if (!infl) console.log(D33_NOTE);
          CONVERSION_MODEL = 'engine';
        });
      });
    });
    if (secT === 'match' && !S34) envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P);
      MODELS.forEach(function(cm){ CONVERSION_MODEL = cm;
        FINS.forEach(function(fin){
          var o = {fin:fin, aT:0, a:0, X:XT}, tgt = tbStudy([{p:PR.cco()}], PILOT, P, o)[0].cost;
          var mU = tbMatch('ubi', tgt, P, PILOT, o), mN = tbMatch('nit', tgt, P, PILOT, o), mE = tbMatch('endow', tgt, P, PILOT, o);
          var rows = [['Baseline (no program)', PR.baseline()], [MLBL[cm] + (fin === 'money' ? ', a = 0' : ''), PR.cco()]];
          rows.push([MLBL[cm] + (fin === 'money' ? ', a = 0' : '') + ', octave wage bonus off (d19)', PR.cco(), null, {octaveWage:true}]);
          if (P.inflRate > 0) rows.push([MLBL[cm] + (fin === 'money' ? ', a = 0' : '') + ', PTF/PTH inflation damping off (d33)', PR.cco(), {noDamp:true}],
            [MLBL[cm] + (fin === 'money' ? ', a = 0' : '') + ', octave raise and damping off (d19 + d33)', PR.cco(), {noDamp:true}, {octaveWage:true}]);  /* session 8 (s24) */
          if (fin === 'money') rows.push([MLBL[cm] + ', a = 1 (H1: every reward dollar matched by output)', PR.cco(), {a:1}]);
          rows.push(['UBI ' + $(mU) + '/yr', PR.ubi(mU)], ['NIT: G ' + $(mN) + ', t ' + TB_NIT_T, PR.nit(mN)], ['Asset endowment ' + $(mE) + ' (wealth < $25,000)', PR.endow(mE)],
            ['X-Cents, flat ($3,614/yr)', PR.xc(0)], ['X-Cents, community-work variant (delta 1)', PR.xc(1)], ['Public grocery, full coverage (15% off food)', PR.groc(1)]);
          var R = tbStudy(rows.map(function(r){ return {p:r[1], o:r[2] || undefined, pw:r[3]}; }), nT, P, o), B = R[0];
          console.log('\n--- ' + E[0] + ' | ' + MLBL[cm] + ' | ' + (fin === 'tax' ? 'tax-financed' + (XT ? ', contribution on wages above ' + $(XT) : '') : 'money-created, aT = 0') + ' | target ' + $(tgt) + '/adult-yr (pilot ' + PILOT + ' seeds) ---');
          console.log('| Design | Gross cost | Cash / BU / conv / cuts / PTH | Contribution rate (mean) | Treasury | Endogenous inflation (pt/yr) | Earnings | Wealth pov % | Basket FGT0 / FGT1 / FGT2 (yr 20) | FGT0 / FGT2, person-years | FGT2 vs Baseline [95% CI] | PY FGT2 vs Baseline [95% CI] | Groups vs Baseline: resources % / PY FGT0 pt / wealth pov pt (participants; non-participants; PTH; bottom third by year-0 wage; top third) | Worse off (r resources, i income poverty, w wealth poverty) |');
          console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
          R.forEach(function(r, i){ var dF = tbDiff(R[i], B, 'fgt2'), dP = tbDiff(R[i], B, 'fgt2PY');
            console.log('| ' + rows[i][0] + ' | ' + $(r.cost) + ' | ' + [r.cCash + r.cEndow, r.cBU, r.cConv, r.cCut + r.cCap, r.cPth].map($).join(' / ') + ' | ' + (fin === 'tax' ? (r.tauMean*100).toFixed(1) + '%' : '—') + ' | ' + (fin === 'tax' ? $(r.treas) : '—') +
              ' | ' + pinf(r.endoAnn) + ' | ' + sg(r.dE*100) + '% | ' + f1(r.pov) + ' | ' + f1(r.fgt0) + ' / ' + f2(r.fgt1) + ' / ' + f2(r.fgt2) + ' | ' + f1(r.fgt0PY) + ' / ' + f2(r.fgt2PY) +
              ' | ' + (i ? sg(dF.m) + ' [' + sg(dF.lo) + ', ' + sg(dF.hi) + ']' : '—') + ' | ' + (i ? sg(dP.m) + ' [' + sg(dP.lo) + ', ' + sg(dP.hi) + ']' : '—') + ' | ' + (i ? grpCell(r, B) : '— | —') + ' |'); });
          if (!(P.inflRate > 0)) console.log(D33_NOTE);
        });
      });
      CONVERSION_MODEL = 'engine';
    });
    if (secT === 'frontier') envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P);
      FINS.forEach(function(fin){ var o = {fin:fin, aT:0, a:0, X:XT}, cf = [];
        cf.push({f:'Baseline', l:'no program', p:PR.baseline()});
        [2000, 4000, 6000, 8000, 12000, 16000, 24000].forEach(function(x){ cf.push({f:'UBI', l:$(x), p:PR.ubi(x)}); });
        [5000, 10000, 15000, 20000, 30000].forEach(function(x){ cf.push({f:'NIT t 0.5', l:'G ' + $(x), p:PR.nit(x)}); });
        [10000, 20000].forEach(function(x){ [0.3, 0.7].forEach(function(tt){ cf.push({f:'NIT t ' + tt, l:'G ' + $(x), p:PR.nit(x, tt)}); }); });
        [25000, 50000, 100000, 200000, 400000].forEach(function(x){ cf.push({f:'Asset endowment', l:$(x), p:PR.endow(x)}); });
        [0.25, 0.5, 1].forEach(function(x){ cf.push({f:'Public grocery', l:'cover ' + (x*100) + '%', p:PR.groc(x)}); });
        cf.push({f:'Public grocery', l:'cover 100%, capital $0', p:PR.groc(1, 0)}, {f:'Public grocery', l:'cover 100%, capital $700', p:PR.groc(1, 700)});
        [0, 1].forEach(function(dl){ cf.push({f:'X-Cents', l:dl ? 'community-work variant (delta 1)' : 'flat', p:PR.xc(dl)}); });
        MODELS.forEach(function(cm){ (cm === 'engine' ? [600, 900, 1200, 1800] : [300, 600, 900, 1200]).forEach(function(bu){ cf.push({f:MLBL[cm], l:'BU ' + $(bu) + '/mo', p:PR.cco(bu), cm:cm}); });
          cf.push({f:MLBL[cm] + ', octave wage bonus off (d19)', l:'BU $1,200/mo', p:PR.cco(1200), cm:cm, pw:{octaveWage:true}});
          cf.push({f:MLBL[cm] + ', CCO alone', l:'BU $1,200/mo', p:PR.ccoAlone(1200), cm:cm});
          if (P.inflRate > 0) cf.push({f:MLBL[cm] + ', PTF/PTH inflation damping off (d33)', l:'BU $1,200/mo', p:PR.cco(1200), cm:cm, o:{noDamp:true}},
            {f:MLBL[cm] + ', octave raise and damping off (d19 + d33)', l:'BU $1,200/mo', p:PR.cco(1200), cm:cm, o:{noDamp:true}, pw:{octaveWage:true}}); });  /* session 8 (s24) */
        if (fin === 'money') MODELS.forEach(function(cm){ cf.push({f:MLBL[cm] + ', a = 1', l:'BU $1,200/mo', p:PR.cco(1200), cm:cm, o:{a:1}}); });
        var R = tbStudy(cf, nT, P, o), B = R[0];
        console.log('\n--- Frontier: ' + E[0] + ' | ' + (fin === 'tax' ? 'tax-financed' + (XT ? ', contribution on wages above ' + $(XT) : '') : 'money-created, aT = 0') + ' ---');
        console.log('| Family | Setting | Gross cost / adult-yr | Contribution rate | Endogenous inflation (pt/yr) | Earnings | Wealth pov % | Basket FGT0 / FGT2 (yr 20) | FGT2 person-years | FGT2 cut per $1,000 of cost: yr 20 / person-years | Groups vs Baseline |');
        console.log('|---|---|---|---|---|---|---|---|---|---|---|');
        R.forEach(function(r, i){ var per = r.cost > 1 ? (B.fgt2 - r.fgt2)/(r.cost/1000) : 0, perP = r.cost > 1 ? (B.fgt2PY - r.fgt2PY)/(r.cost/1000) : 0;
          console.log('| ' + cf[i].f + ' | ' + cf[i].l + ' | ' + $(r.cost) + ' | ' + (fin === 'tax' ? (r.tauMean*100).toFixed(1) + '%' : '—') + ' | ' + pinf(r.endoAnn) + ' | ' + sg(r.dE*100) + '% | ' + f1(r.pov) + ' | ' + f1(r.fgt0) + ' / ' + f2(r.fgt2) + ' | ' + f2(r.fgt2PY) + ' | ' + (i ? f2(per) + ' / ' + f2(perP) : '—') + ' | ' + (i ? grpCell(r, B).split(' | ')[1] : '—') + ' |'); });
        if (!(P.inflRate > 0)) console.log(D33_NOTE);
      });
    });
    /* Session 7 (dashboard s23): decompose Compassionism's per-dollar edge, tax-financed, BU $1,200. One channel off per arm, CRN-paired;
     * the BLEI-raise arms are paired with a Baseline whose BLEI raise is also off (the Baseline has that raise too). The i3 arms fix
     * FBS counting BU twice (FBS_BU_ONCE) and the PTH appreciation double-count (PTH_APPR_CONSERVE). */
    if (secT === 'decomp') envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT};
      var rows = [{l:'Baseline (no program)', p:PR.baseline(), b:0}, {l:'Baseline, BLEI raise off', p:PR.baseline(), pw:{bleiWage:true}, b:1}];
      MODELS.forEach(function(cm){ var q = PR.cco(), tag = cm === 'engine' ? 'engine' : 'framework';
        var arms = [['full design', {}], [cm === 'engine' ? 'CCO relief off' : 'BU purchases off (so no BU reaches producers or projects)', {pw:{relief:true}}], ['conversion off', {pw:{conversion:true}}], ['PTF off (cut, conversion bonus, damping)', {p:Object.assign({}, q, {ptf:false})}],
          ['PTF/PTH inflation damping off', {o:{noDamp:true}}], ['PTH cost cut off (and equity)', {pw:{pthCost:true}}], ['PTH equity routing and appreciation off', {pw:{pthEquity:true}}],
          ['octave advancement off', {pw:{octave:true}}], ['octave wage raise off (d19)', {pw:{octaveWage:true}}], ['BLEI raise off (both runs)', {pw:{bleiWage:true}, b:1}],
          ['all program raises off (both runs)', {pw:{octaveWage:true, bleiWage:true}, b:1}], ['i3-1: FBS counts BU once', {g:{FBS_BU_ONCE:true}}],
          ['i3-3: PTH appreciation conserved', {g:{PTH_APPR_CONSERVE:true}}], ['i3-1 + i3-3 + damping off', {g:{FBS_BU_ONCE:true, PTH_APPR_CONSERVE:true}, o:{noDamp:true}}],
          ['i3-1 + i3-3 + damping off + octave raise off', {g:{FBS_BU_ONCE:true, PTH_APPR_CONSERVE:true}, o:{noDamp:true}, pw:{octaveWage:true}}]];
        arms.forEach(function(A){ rows.push({l:tag + ': ' + A[0], p:A[1].p || q, pw:A[1].pw, g:A[1].g, o:A[1].o, cm:cm, b:A[1].b || 0, full:A[0] === 'full design'}); });
        CONVERSION_MODEL = cm; var tgt = tbStudy([{p:q}], PILOT, P, o)[0].cost, mU = tbMatch('ubi', tgt, P, PILOT, o); CONVERSION_MODEL = 'engine';
        rows.push({l:tag + ': matched UBI ' + $(mU) + '/yr', p:PR.ubi(mU), b:0});
      });
      var R = tbStudy(rows.map(function(r){ return {p:r.p, o:r.o, pw:r.pw, g:r.g, cm:r.cm}; }), nT, P, o), full = {};
      rows.forEach(function(r, i){ if (r.full) full[r.cm] = i; });
      console.log('\n--- Decomposition: ' + E[0] + ' | tax-financed | seeds 1-' + nT + ' ---');
      console.log('| Arm | Gross cost | BU relief / conversion / price cuts / PTH liq | Contribution | Earnings | Targeting share | Wealth pov % | FGT2 (yr 20) | FGT2 vs own Baseline [95% CI] | Cut per $1,000 | Cut lost vs full design (pt) | FGT2 person-years | PY FGT2 vs own Baseline [95% CI] | PY cut per $1,000 | PY cut lost (pt) | Worse off |');
      console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
      R.forEach(function(r, i){ var row = rows[i], B = R[row.b], d = i > 1 ? tbDiff(R[i], B, 'fgt2') : null, per = d && r.cost > 1 ? -d.m/(r.cost/1000) : 0;
        var dp = i > 1 ? tbDiff(R[i], B, 'fgt2PY') : null, perP = dp && r.cost > 1 ? -dp.m/(r.cost/1000) : 0;  /* session 8 (s18): person-year FGT2 beside year 20 */
        var fi = row.cm ? full[row.cm] : null, lost = (fi !== null && fi !== undefined && i !== fi) ? (-tbDiff(R[fi], R[rows[fi].b], 'fgt2').m) - (-d.m) : null;
        var lostP = (fi !== null && fi !== undefined && i !== fi) ? (-tbDiff(R[fi], R[rows[fi].b], 'fgt2PY').m) - (-dp.m) : null;
        console.log('| ' + row.l + ' | ' + $(r.cost) + ' | ' + [r.cBU, r.cConv, r.cCut, r.cPth].map($).join(' / ') + ' | ' + (r.tauMean*100).toFixed(1) + '% | ' + sg(r.dE*100) + '% | ' + (r.tgt*100).toFixed(1) + '% | ' + f1(r.pov) +
          ' | ' + f2(r.fgt2) + ' | ' + (d ? sg(d.m) + ' [' + sg(d.lo) + ', ' + sg(d.hi) + ']' : '—') + ' | ' + (d ? f2(per) : '—') + ' | ' + (lost === null ? '—' : sg(lost)) +
          ' | ' + f2(r.fgt2PY) + ' | ' + (dp ? sg(dp.m) + ' [' + sg(dp.lo) + ', ' + sg(dp.hi) + ']' : '—') + ' | ' + (dp ? f2(perP) : '—') + ' | ' + (lostP === null ? '—' : sg(lostP)) + ' | ' + (i > 1 ? grpCell(r, B).split(' | ')[1] : '—') + ' |'); });
    });
    /* Session 7: Duke's d24-d29 follow-ups, reference environment, side by side (CRN-paired within each model):
     *  d24 money-mode rules (a) default, (b) a also on a converted BU's face value, (c) the session 2-5 rule ('none': BU and cuts outside
     *  money creation); d25 in-kind income effect off; d26 hybrid financing; d28 the shipped BLEI gate, and BLEI poverty on both
     *  definitions; d29 group losses in dollars. */
    if (secT === 'alts') envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P);
      MODELS.forEach(function(cm){ CONVERSION_MODEL = cm;
        var oT = {fin:'tax', aT:0, a:0, X:XT}, oM = {fin:'money', aT:0, a:0, X:XT};
        var tgtT = tbStudy([{p:PR.cco()}], PILOT, P, oT)[0].cost, tgtM = tbStudy([{p:PR.cco()}], PILOT, P, oM)[0].cost;
        var uT = tbMatch('ubi', tgtT, P, PILOT, oT), nT_ = tbMatch('nit', tgtT, P, PILOT, oT), uM = tbMatch('ubi', tgtM, P, PILOT, oM), nM = tbMatch('nit', tgtM, P, PILOT, oM);
        var C = MLBL[cm], rows = [
          ['Baseline (no program)', PR.baseline(), oT, null, 'tax'],
          [C + ' [default: neutral gate, in-kind rho]', PR.cco(), oT, null, 'tax'],
          [C + ', octave wage raise off (d19)', PR.cco(), oT, {octaveWage:true}, 'tax'],
          ['UBI ' + $(uT) + '/yr', PR.ubi(uT), oT, null, 'tax'], ['NIT: G ' + $(nT_) + ', t 0.5', PR.nit(nT_), oT, null, 'tax'],
          ['Public grocery, full cover', PR.groc(1), oT, null, 'tax'],
          [C + ', d28 shipped BLEI gate', PR.cco(), Object.assign({}, oT, {neutralGate:false}), null, 'd28'],
          [C + ', d28 shipped gate, octave raise off', PR.cco(), Object.assign({}, oT, {neutralGate:false}), {octaveWage:true}, 'd28'],
          ['UBI ' + $(uT) + '/yr, d28 shipped gate', PR.ubi(uT), Object.assign({}, oT, {neutralGate:false}), null, 'd28'],
          ['NIT: G ' + $(nT_) + ', d28 shipped gate', PR.nit(nT_), Object.assign({}, oT, {neutralGate:false}), null, 'd28'],
          [C + ', d25 rho on cash and BU only', PR.cco(), Object.assign({}, oT, {inkindRho:false}), null, 'd25'],
          ['Public grocery, full cover, d25 rho on cash and BU only', PR.groc(1), Object.assign({}, oT, {inkindRho:false}), null, 'd25'],
          [C + ', d26 hybrid, a = 0', PR.cco(), Object.assign({}, oT, {fin:'hybrid', a:0}), null, 'd26'],
          [C + ', d26 hybrid, a = 1', PR.cco(), Object.assign({}, oT, {fin:'hybrid', a:1}), null, 'd26'],
          [C + ', d24 (a) default, a = 0', PR.cco(), oM, null, 'money'],
          [C + ', d24 (a) default, a = 1', PR.cco(), Object.assign({}, oM, {a:1}), null, 'money'],
          [C + ', d24 (b) a on face value too, a = 1', PR.cco(), Object.assign({}, oM, {a:1, buAtA:true}), null, 'money'],
          [C + ', d24 (c) session 2-5 rule, a = 0', PR.cco(), Object.assign({}, oM, {fin:'none', a:0}), null, 'money'],
          [C + ', d24 (c) session 2-5 rule, a = 1', PR.cco(), Object.assign({}, oM, {fin:'none', a:1}), null, 'money'],
          ['UBI ' + $(uM) + '/yr, money', PR.ubi(uM), oM, null, 'money'], ['NIT: G ' + $(nM) + ', t 0.5, money', PR.nit(nM), oM, null, 'money']];
        if (P.inflRate > 0) rows.push([C + ', PTF/PTH inflation damping off (d33)', PR.cco(), Object.assign({}, oT, {noDamp:true}), null, 'd33'],
          [C + ', octave raise and damping off (d19 + d33)', PR.cco(), Object.assign({}, oT, {noDamp:true}), {octaveWage:true}, 'd33']);  /* session 8 (s24) */
        var R = tbStudy(rows.map(function(r){ return {p:r[1], o:r[2], pw:r[3] || undefined}; }), nT, P, {}), B = R[0];
        console.log('\n--- Follow-ups d24-d29: ' + E[0] + ' | ' + C + ' | seeds 1-' + nT + ' | tax target ' + $(tgtT) + ', money target ' + $(tgtM) + ' ---');
        console.log('| Design | Set | Gross cost | Contribution (mean) | Treasury | Inflation (pt/yr) | Earnings | Wealth pov % | BLEI pov %, shipped def. | BLEI pov %, design-neutral | Targeting share | FGT0 / FGT2 (yr 20) | FGT2 vs Baseline [95% CI] | Cut per $1,000 | PY FGT2 vs Baseline [95% CI] | Worse off |');
        console.log('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
        R.forEach(function(r, i){ var d = i ? tbDiff(R[i], B, 'fgt2') : null, dp = i ? tbDiff(R[i], B, 'fgt2PY') : null, fin = rows[i][2].fin, tx = fin === 'tax' || fin === 'hybrid';
          console.log('| ' + rows[i][0] + ' | ' + rows[i][4] + ' | ' + $(r.cost) + ' | ' + (tx ? (r.tauMean*100).toFixed(1) + '%' : '—') + ' | ' + (tx ? $(r.treas) : '—') + ' | ' + pinf(r.endoAnn) + ' | ' + sg(r.dE*100) + '% | ' + f1(r.pov) +
            ' | ' + f1(r.bleiPov) + ' | ' + f1(r.nbleiPov) + ' | ' + (r.tgt*100).toFixed(1) + '% | ' + f1(r.fgt0) + ' / ' + f2(r.fgt2) + ' | ' + (d ? sg(d.m) + ' [' + sg(d.lo) + ', ' + sg(d.hi) + ']' : '—') +
            ' | ' + (d && r.cost > 1 ? f2(-d.m/(r.cost/1000)) : '—') + ' | ' + (dp ? sg(dp.m) + ' [' + sg(dp.lo) + ', ' + sg(dp.hi) + ']' : '—') + ' | ' + (i ? grpCell(r, B).split(' | ')[1] : '—') + ' |'); });
        if (!(P.inflRate > 0)) console.log(D33_NOTE);
        /* d29: how much worse off, in real dollars per adult-year and poverty points, per group (tax default rows) */
        console.log('\n  d29 group detail (tax-financed defaults; change vs Baseline: real resources $/adult-yr (%), person-year basket FGT0 pt, year-20 wealth poverty pt):');
        console.log('| Group | Baseline resources $/yr | ' + [1, 3, 4, 5].map(function(i){ return rows[i][0]; }).join(' | ') + ' |');
        console.log('|---|---|' + [1, 3, 4, 5].map(function(){ return '---|'; }).join(''));
        [['participants', 'gPart'], ['non-participants', 'gNon'], ['PTH members', 'gPth'], ['bottom third by year-0 wage', 'gLow'], ['top third by year-0 wage', 'gTop']].forEach(function(g){
          var b = B[g[1] + 'Res'];
          console.log('| ' + g[0] + ' | ' + $(b) + ' | ' + [1, 3, 4, 5].map(function(i){ var r = R[i], dr = r[g[1] + 'Res'] - b;
            return (dr >= 0 ? '+' : '-') + $(Math.abs(dr)).replace('$', '$') + ' (' + sg((r[g[1] + 'Res']/b - 1)*100, 1) + '%), ' + sg(r[g[1] + 'F0'] - B[g[1] + 'F0'], 1) + ' pt, ' + sg(r[g[1] + 'W'] - B[g[1] + 'W'], 1) + ' pt'; }).join(' | ') + ' |'); });
        console.log('  Not modeled (d29): public costs that poverty imposes on everyone, such as crime, homelessness services, incarceration, and emergency and');
        console.log('  institutional health care. The framework argues that removing poverty lowers them (Johnson, "Economic Liberation and Women\'s Autonomy",');
        console.log('  working paper). The model has no such costs, so these group losses are gross of any saving; a saving would follow any design in');
        console.log('  proportion to the poverty it removes, and sizing it needs primary sources verified in-session.');
      });
      CONVERSION_MODEL = 'engine';
    });
    /* Session 9 (dashboard i3-2): the N7 attribution of the BLEI-gated raise, off (through session 8) and on, for Compassionism and
     * the matched UBI and NIT, tax-financed; and Compassionism money-created at a = 1 with every program raise unmatched (aw 0),
     * where the attribution also reaches the price module. CRN-paired within each model. */
    if (secT === 'n7') envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT};
      var rows = [{l:'Baseline (no program)', p:PR.baseline()}];
      MODELS.forEach(function(cm){ CONVERSION_MODEL = cm; var q = PR.cco(), tgt = tbStudy([{p:q}], PILOT, P, o)[0].cost, mU = tbMatch('ubi', tgt, P, PILOT, o), mN = tbMatch('nit', tgt, P, PILOT, o), C = MLBL[cm]; CONVERSION_MODEL = 'engine';
        [[C, q], ['UBI ' + $(mU) + '/yr (matched, ' + cm + ')', PR.ubi(mU)], ['NIT: G ' + $(mN) + ', t 0.5 (matched, ' + cm + ')', PR.nit(mN)]].forEach(function(d){
          [false, true].forEach(function(on){ rows.push({l:d[0] + ', tax' + (on ? ', N7_BLEI on' : ''), p:d[1], cm:cm, g:{N7_BLEI:on}}); }); });
        [false, true].forEach(function(on){ rows.push({l:C + ', money, a = 1, aw 0' + (on ? ', N7_BLEI on' : ''), p:q, cm:cm, g:{N7_BLEI:on}, o:{fin:'money', a:1, aw:0}}); });
      });
      var R = tbStudy(rows.map(function(r){ return {p:r.p, o:r.o, cm:r.cm, g:r.g}; }), nT, P, o), B = R[0];
      console.log('\n--- i3-2, N7 attribution of the BLEI-gated raise: ' + E[0] + ' | seeds 1-' + nT + ' ---');
      console.log('| Design | Gross cost | Adult-years with a BLEI raise | ... of which the design\'s support carried over the gate | Hours vs no response | Earnings response | Inflation (pt/yr) | FGT2 vs Baseline: yr 20 / 20-yr avg | Change from switching N7_BLEI on: hours (pt) / FGT2 yr 20 / 20-yr avg / inflation (pt/yr) |');
      console.log('|---|---|---|---|---|---|---|---|---|');
      R.forEach(function(r, i){ var on = i && rows[i].g && rows[i].g.N7_BLEI, pr = on ? R[i - 1] : null;
        var dd = i ? sg(tbDiff(R[i], B, 'fgt2').m) + ' / ' + sg(tbDiff(R[i], B, 'fgt2PY').m) : '—';
        var ch = pr ? sg((r.hrs - pr.hrs)*100, 3) + ' / ' + sg(tbDiff(R[i], pr, 'fgt2').m, 3) + ' / ' + sg(tbDiff(R[i], pr, 'fgt2PY').m, 3) + ' / ' + sg((r.endoAnn - pr.endoAnn)*100, 3) : '—';
        console.log('| ' + rows[i].l + ' | ' + $(r.cost) + ' | ' + f1(r.bleiR) + '% | ' + (i ? f2(r.bleiP) + '%' : '—') + ' | ' + sg(r.hrs*100) + '% | ' + sg(r.dE*100) + '% | ' + pinf(r.endoAnn) + ' | ' + dd + ' | ' + ch + ' |'); });
    });
    /* Session 8 (A5, dashboard s18; d33 s24; d26 shown for Duke's call): the reporting upgrade. Tax-financed (d26 default) at matched
     * gross cost, design-neutral BLEI gate (d34), per environment and model: Compassionism with the octave wage raise (d19) and the
     * PTF/PTH inflation damping (d33) on and off, the d26 hybrid at a = 0 and a = 1 beside it, and the comparators. Four tables:
     * poverty (FGT0-2 at year 20 and over person-years, persistence and spells), cost and efficiency, prices, work and income
     * distribution, and the group check in dollars. --json=<path> writes the rows the page's front door reads (A6). */
    /* Session 11 (d39; the plan's N3): Compassionism with part of its flat BU moved to a needs-based top-up for participants
     * (max(0, G - 0.5 x wage earnings), paid in BU; the model treats it as cash), at the same total cost, beside Compassionism and
     * the matched NIT. Shares s = 0.25 and 0.5 of the BU. Tax-financed, design-neutral gate, as a5. */
    if (secT === 'topup') envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT};
      MODELS.forEach(function(cm){ CONVERSION_MODEL = cm; var tgt = tbStudy([{p:PR.cco()}], PILOT, P, o)[0].cost;
        var G25 = tbMatch('ccoTop', tgt, P, PILOT, o, 0.25), G50 = tbMatch('ccoTop', tgt, P, PILOT, o, 0.5), G10 = tbMatch('ccoTop', tgt, P, PILOT, o, 0.1), G25t = tbMatch('ccoTop', tgt, P, PILOT, o, {s:0.25, t:0.3}), mN = tbMatch('nit', tgt, P, PILOT, o);
        var rows = [{l:'Baseline', p:PR.baseline()}, {l:'Compassionism', p:PR.cco(), cm:cm}, {l:'Compassionism, theoretical mechanisms off', p:PR.cco(), cm:cm, pw:{octaveWage:true}, o:{noDamp:true}},
          {l:'Compassionism + top-up, s 0.25, G ' + $(G25), p:PR.ccoTop(G25, 0.25), cm:cm}, {l:'  same, theoretical mechanisms off', p:PR.ccoTop(G25, 0.25), cm:cm, pw:{octaveWage:true}, o:{noDamp:true}},
          {l:'Compassionism + top-up, s 0.5, G ' + $(G50), p:PR.ccoTop(G50, 0.5), cm:cm}, {l:'Compassionism + top-up, s 0.1, G ' + $(G10), p:PR.ccoTop(G10, 0.1), cm:cm},
          {l:'Compassionism + top-up, s 0.25, t 0.3, G ' + $(G25t), p:PR.ccoTop(G25t, 0.25, 0.3), cm:cm}, {l:'NIT matched, G ' + $(mN), p:PR.nit(mN)}];
        CONVERSION_MODEL = 'engine';
        var R = tbStudy(rows.map(function(r){ return {p:r.p, o:r.o, pw:r.pw, cm:r.cm}; }), nT, P, o), B = R[0];
        console.log('\n--- topup (d39/N3): ' + E[0] + ' | ' + cm + ' | target ' + $(tgt) + ' | seeds 1-' + nT + ' ---');
        console.log('| Design | Cost | FGT2 20-yr avg vs Baseline [95% CI] | FGT2 yr 20 vs Baseline | FGT0 20-yr avg | Hours | Contribution | vs Compassionism, FGT2 20-yr [95% CI] |');
        console.log('|---|---|---|---|---|---|---|---|');
        R.forEach(function(r, i){ var d = i ? tbDiff(R[i], B, 'fgt2PY') : null, dc = i > 1 ? tbDiff(R[i], R[1], 'fgt2PY') : null;
          console.log('| ' + rows[i].l + ' | ' + $(r.cost) + ' | ' + (d ? sg(d.m) + ' [' + sg(d.lo) + ', ' + sg(d.hi) + ']' : f2(r.fgt2PY)) + ' | ' + (i ? sg(tbDiff(R[i], B, 'fgt2').m) : f2(r.fgt2)) + ' | ' + f1(r.fgt0PY) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.tauMean*100).toFixed(1) + '% | ' + (dc ? sg(dc.m) + ' [' + sg(dc.lo) + ', ' + sg(dc.hi) + ']' : '—') + ' |'); });
      }); });
    /* Session 16 (issue i7): 'projcore' runs only the rows the page will carry (d65), each with the launch gift financed both ways
     * (d66): as you go (Duke's pick, the design as intended) and over the run (the endowment's rule, equal terms). */
    if (secT === 'proj' || (secT === 'projcore' && !S34)){  /* N1, session 15 (s33; d58-d65): project hiring paid in expired BU, in place of the octave wage raise */
      var PJROWS = [['Compassionism as it runs now (octave wage raise on)', null, null], ['octave wage raise off (d19)', {octaveWage:true}, null],
        ['PROJECT HIRING (defaults d59-d66), raise off', {octaveWage:true}, {}],
        ['  launch gift financed over the run, like the endowment (d66 alternative)', {octaveWage:true}, {giftFin:'run'}],
        ['  directed share 0.5 (d59)', {octaveWage:true}, {share:0.5}], ['  directed share 0: the launch gift only', {octaveWage:true}, {share:0}],
        ['  gift converted by each holder (d60 alternative)', {octaveWage:true}, {giftMode:'holder'}], ['  no launch gift', {octaveWage:true}, {giftMode:'none'}],
        ['  all participants, no willingness test (d61)', {octaveWage:true}, {alloc:'capqAll'}], ['  lowest wage first (d61)', {octaveWage:true}, {alloc:'low'}],
        ['  equal shares among the willing (d61)', {octaveWage:true}, {alloc:'equal'}], ['  own rate only (d62)', {octaveWage:true}, {rate:'own'}],
        ['  side hours, added on top (d63)', {octaveWage:true}, {hours:'side'}], ['  pay at the median wage, $19.20 an hour (d63)', {octaveWage:true}, {pay:19.20}],
        ['  project hiring with the octave wage raise kept on', null, {}]];
      var CORE = secT === 'projcore';
      if (CORE) PJROWS = [PJROWS[0], PJROWS[1], ['PROJECT HIRING, raise off; gift paid as you go (d66, the design as intended)', {octaveWage:true}, {}],
        ['PROJECT HIRING, raise off; gift financed over the run (d66 alternative: the endowment\'s rule)', {octaveWage:true}, {giftFin:'run'}],
        ['  project hiring with the raise kept on; gift as you go', null, {}], ['  project hiring with the raise kept on; gift over the run', null, {giftFin:'run'}]];
      envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, infl = P.inflRate > 0;
        MODELS.forEach(function(cm){
          var cfg = [{p:PR.baseline()}], lbl = ['No program (Baseline)'];
          PJROWS.forEach(function(r){ cfg.push({p:PR.cco(), cm:cm, pw:r[1], pj:r[2]}); lbl.push(r[0]); });
          if (infl){ cfg.push({p:PR.cco(), cm:cm, pw:{octaveWage:true}, o:{noDamp:true}}); lbl.push('octave raise and damping off (the page\'s mechanisms-off row)');
            cfg.push({p:PR.cco(), cm:cm, pw:{octaveWage:true}, pj:{}, o:{noDamp:true}}); lbl.push('PROJECT HIRING, raise and damping off' + (CORE ? '; gift as you go' : ''));
            if (CORE){ cfg.push({p:PR.cco(), cm:cm, pw:{octaveWage:true}, pj:{giftFin:'run'}, o:{noDamp:true}}); lbl.push('PROJECT HIRING, raise and damping off; gift over the run'); } }
          if (!CORE){ cfg.push({p:PR.cco(), cm:cm, pw:{octaveWage:true}, pj:{}, o:{fin:'hybrid', a:0}}); lbl.push('PROJECT HIRING, hybrid financing, a = 0');
          cfg.push({p:PR.cco(), cm:cm, pw:{octaveWage:true}, pj:{}, o:{fin:'hybrid', a:1}}); lbl.push('PROJECT HIRING, hybrid financing, a = 1 (H1)'); }
          var t0 = Date.now(), R = tbStudy(cfg, nT, P, o), B = R[0], OFF = R[2];
          console.log('\n--- ' + secT + ' (N1): ' + E[0] + ' | ' + MLBL[cm] + ' | tax-financed at own cost unless stated | seeds 1-' + nT + ' | ' + ((Date.now() - t0)/1000).toFixed(0) + ' s ---');
          console.log('| Design | Cost | FGT2 20-yr avg vs Baseline [95% CI] | vs raise off [95% CI] | FGT2 yr 20 vs Baseline | Per $1,000 | FGT0 20-yr | Wealth poverty yr 20 | Hours | Contribution | Endogenous inflation | Project net / participant-yr | Project hours / participant-yr | Share working | Contract rate | Pool (expired) / participant-yr | Groups: resources % / FGT0 pt / wealth pov pt (part; non; PTH; low; top) | Worse off |');
          console.log('|' + Array(19).join('---|'));
          R.forEach(function(r, i){ var d = i ? tbDiff(r, B, 'fgt2PY') : null, dO = (i && i !== 2) ? tbDiff(r, OFF, 'fgt2PY') : null;
            console.log('| ' + lbl[i] + ' | ' + $(r.cost) + ' | ' + (d ? sg(d.m) + ' [' + sg(d.lo) + ', ' + sg(d.hi) + ']' : f2(r.fgt2PY)) + ' | ' + (dO ? sg(dO.m) + ' [' + sg(dO.lo) + ', ' + sg(dO.hi) + ']' : '—') +
              ' | ' + (i ? sg(tbDiff(r, B, 'fgt2').m) : f2(r.fgt2)) + ' | ' + (i && r.cost > 0 ? sg(d.m/(r.cost/1000), 3) : '—') + ' | ' + f1(r.fgt0PY) + '% | ' + f1(r.pov) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.tauMean*100).toFixed(1) + '% | ' + pinf(r.endoAnn) +
              '% | ' + (r.pjNet || r.pjGift ? $(r.pjNet + r.pjGift) : '—') + ' | ' + (r.pjHrs ? f1(r.pjHrs) : '—') + ' | ' + (r.pjWork ? f1(r.pjWork) + '%' : '—') + ' | ' + (r.pjRc ? f2(r.pjRc) + 'x' : '—') + ' | ' + (r.pjExp ? $(r.pjExp) : '—') +
              ' | ' + (i ? grpCell(r, B) : '—') + ' |'); });
          bleiTables(R, lbl, B, function(i){ return i === 2 ? -1 : 2; }, 'raise off');  /* session 21 (s41) */
        }); });
    }
    if (secT === 'esp' && !S34){  /* N1, session 19 (s38; d70-d76; N1-design-esp-payroll.md, Section 8): ESP payroll in the Hub-spec model. Framework model only. */
      var ES_P = {octaveWage:true};
      var ESROWS = [['TODAY: Hub-spec main row (project hiring, raise off, gift as you go); flat 3x premium to every adult by wage', ES_P, {}, null],
        ['ESP PAYROLL at the defaults (lam 0.20, 23.0% of adults, own rate above par, cap on, rest as today)', ES_P, {}, {}],
        ['  today, gift financed over the run (the d67 row)', ES_P, {giftFin:'run'}, null], ['  ESP payroll, gift financed over the run (the d67 row)', ES_P, {giftFin:'run'}, {}],
        ['  lam 0.15 (d71, low end)', ES_P, {}, {lam:0.15}], ['  lam 0.26 (d71, high end)', ES_P, {}, {lam:0.26}], ['  lam 1: every BU accepted goes to workers (upper bound)', ES_P, {}, {lam:1}],
        ['  workforce 15.2%: no food services (d72)', ES_P, {}, {work:0.152}], ['  workforce: PTF members (d72)', ES_P, {}, {work:'ptf'}], ['  workforce: every adult (today\'s payout population; d72)', ES_P, {}, {work:'all'}],
        ['  BU pay only where the own rate beats the ESP\'s 3x (d73)', ES_P, {}, {take:'biz'}],
        ['  no octave cap (d74)', ES_P, {}, {cap:'none'}], ['  octave cap, excess saved for later years (d74, R6)', ES_P, {}, {cap:'save'}],
        ['  the ESP\'s own premium to its own workers (d75: worker cooperative)', ES_P, {}, {rest:'esp'}],
        ['  today, with the octave wage raise kept on', null, {}, null], ['  ESP payroll, with the octave wage raise kept on', null, {}, {}]];
      envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, infl = P.inflRate > 0, cm = 'framework';
        var cfg = [{p:PR.baseline()}], lbl = ['No program (Baseline)'];
        ESROWS.forEach(function(r){ cfg.push({p:PR.cco(), cm:cm, pw:r[1], pj:r[2], es:r[3]}); lbl.push(r[0]); });
        if (infl){ cfg.push({p:PR.cco(), cm:cm, pw:ES_P, pj:{}, o:{noDamp:true}}); lbl.push('  today, raise and damping off (the mechanisms-off row)');
          cfg.push({p:PR.cco(), cm:cm, pw:ES_P, pj:{}, es:{}, o:{noDamp:true}}); lbl.push('  ESP payroll, raise and damping off'); }
        [0, 1].forEach(function(a){ cfg.push({p:PR.cco(), cm:cm, pw:ES_P, pj:{}, o:{fin:'hybrid', a:a}}); lbl.push('  today, hybrid financing, a = ' + a + (a ? ' (H1)' : ''));
          cfg.push({p:PR.cco(), cm:cm, pw:ES_P, pj:{}, es:{}, o:{fin:'hybrid', a:a}}); lbl.push('  ESP payroll, hybrid financing, a = ' + a + (a ? ' (H1)' : '')); });
        var t0 = Date.now(), R = tbStudy(cfg, nT, P, o), B = R[0], TD = R[1];
        function vsT(i){ if (i < 2) return null; var j = lbl[i].indexOf('ESP payroll, with the octave') >= 0 ? lbl.indexOf('  today, with the octave wage raise kept on') :
          lbl[i].indexOf('ESP payroll, raise and damping') >= 0 ? lbl.indexOf('  today, raise and damping off (the mechanisms-off row)') :
          lbl[i].indexOf('ESP payroll, hybrid financing, a = 0') >= 0 ? lbl.indexOf('  today, hybrid financing, a = 0') :
          lbl[i].indexOf('ESP payroll, hybrid financing, a = 1') >= 0 ? lbl.indexOf('  today, hybrid financing, a = 1 (H1)') :
          lbl[i].indexOf('ESP payroll, gift financed over the run') >= 0 ? lbl.indexOf('  today, gift financed over the run (the d67 row)') : /^  today/.test(lbl[i]) ? -1 : 1;
          return j > 0 ? {j:j, d:tbDiff(R[i], R[j], 'fgt2PY')} : null; }
        console.log('\n--- esp (N1, s38): ' + E[0] + ' | ' + MLBL[cm] + ' | tax-financed at own cost unless stated | seeds 1-' + nT + ' | ' + ((Date.now() - t0)/1000).toFixed(0) + ' s ---');
        console.log('Poverty, money and work. "vs its today row": each ESP row against the same configuration with today\'s rule (the main row unless the label says otherwise).');
        console.log('| Design | Cost | FGT2 20-yr avg vs Baseline [95% CI] | vs its today row [95% CI] | FGT2 yr 20 vs Baseline | Per $1,000 | FGT0 20-yr | Wealth poverty yr 20 | Hours | Contribution | Endogenous inflation | Worse off |');
        console.log('|' + Array(13).join('---|'));
        R.forEach(function(r, i){ var d = i ? tbDiff(r, B, 'fgt2PY') : null, v = vsT(i);
          console.log('| ' + lbl[i] + ' | ' + $(r.cost) + ' | ' + (d ? sg(d.m) + ' [' + sg(d.lo) + ', ' + sg(d.hi) + ']' : f2(r.fgt2PY)) + ' | ' + (v ? sg(v.d.m) + ' [' + sg(v.d.lo) + ', ' + sg(v.d.hi) + ']' : '—') +
            ' | ' + (i ? sg(tbDiff(r, B, 'fgt2').m) : f2(r.fgt2)) + ' | ' + (i && r.cost > 0 ? sg(d.m/(r.cost/1000), 3) : '—') + ' | ' + f1(r.fgt0PY) + '% | ' + f1(r.pov) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.tauMean*100).toFixed(1) + '% | ' + pinf(r.endoAnn) +
            '% | ' + (i ? grpCell(r, B).split(' | ')[1] : '—') + ' |'); });
        console.log('\nPremium and groups. Premium columns: years 1-19 (year 0 pays none), year-0 dollars, per adult-year unless stated. Groups: change in real resources per adult-year, 20 years, vs the Baseline and vs today\'s main row (part = participants, non = non-participants, low / top = bottom / top third by year-0 wage).');
        console.log('| Design | ESP\'s own premium paid | Payroll premium | Total | Payroll premium per participating ESP worker-yr | Total per participant-yr / non-participant-yr | Payroll BU per ESP worker-yr | BU share of ESP pay | Mean payroll rate | Cap binds (% of participating ESP worker-yrs) | Groups vs Baseline: part / non / low / top | Groups vs today: part / non / low / top |');
        console.log('|' + Array(13).join('---|'));
        R.forEach(function(r, i){ if (!i) return; var g = function(x, y){ return [['gPartRes'], ['gNonRes'], ['gLowRes'], ['gTopRes']].map(function(k){ var dv = x[k[0]] - y[k[0]]; return (dv >= 0 ? '+' : '-') + $(Math.abs(dv)); }).join(' / '); };
          var es = r.esPrem > 0 || r.esBUW > 0;
          console.log('| ' + lbl[i] + ' | ' + $(r.bzPay) + ' | ' + (es ? $(r.esPrem) : '—') + ' | ' + $(r.bzPay + r.esPrem) + ' | ' + (es ? $(r.esPremW) : '—') + ' | ' + $(r.payPart) + ' / ' + $(r.payNon) +
            ' | ' + (es ? $(r.esBUW) : '—') + ' | ' + (es ? f1(r.esShare) + '%' : '—') + ' | ' + (es ? f2(r.esRate) + 'x' : '—') + ' | ' + (es ? r.esCapB.toFixed(2) + '%' : '—') + ' | ' + g(r, B) + ' | ' + (i > 1 ? g(r, TD) : '—') + ' |'); });
        bleiTables(R, lbl, B, function(i){ var v = vsT(i); return v ? v.j : -1; }, 'its today row');  /* session 21 (s41): the i10 question */
        if (!infl) console.log(D33_NOTE);
      });
    }
    /* Session 23 (s34; d86-d88; N1-design-damping-theta.md, Sections 4 and 7): projcore prints the rows the page carries after s34,
     * built by n1Row: the main row with the PTF/PTH inflation damping off (d86); the gift over the run beneath it (d67); one shaded
     * row with both former stand-ins on (d88); and sensitivities with the damping kept on, the octave raise kept on, and the capacity
     * term at 1 (d87). In the Hub-spec model every row carries ESP payroll (d76). `--damp=on` prints session 21's projcore instead. */
    if (S34 && secT === 'projcore'){
      envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, infl = P.inflRate > 0;
        MODELS.forEach(function(cm){
          var rows = [['MAIN (d88): project hiring, raise off, damping off, gift as you go' + (cm === 'framework' ? '; ESP payroll (d76)' : ''), {}],
            ['  the gift financed over the run (d67)', {gift:'run'}],
            ['  SHADED (d88): the two former stand-ins on, the octave wage raise and the inflation damping' + (infl ? '' : ' (no inflation here, so the raise alone)'), {raise:true, damp:true}]];
          if (infl) rows.push(['  sensitivity: the inflation damping kept on (d86; the session 16/19 main row)', {damp:true}], ['  sensitivity: the octave wage raise kept on, damping off', {raise:true}]);
          rows.push(['  sensitivity: the price module\'s capacity term at 1 (d87; the most the supply side could do)', {cap:1}]);
          var cfg = [{p:PR.baseline()}], lbl = ['No program (Baseline)'];
          rows.forEach(function(r){ cfg.push(n1Row(PR, cm, r[1])); lbl.push(r[0]); });
          var t0 = Date.now(), R = tbStudy(cfg, nT, P, o), B = R[0], M = R[1];
          console.log('\n--- projcore (N1, s34): ' + E[0] + ' | ' + MLBL[cm] + ' | tax-financed at own cost | seeds 1-' + nT + ' | ' + ((Date.now() - t0)/1000).toFixed(0) + ' s ---');
          console.log('| Design | Cost | FGT2 20-yr avg vs Baseline [95% CI] | vs main row [95% CI] | FGT2 yr 20 vs Baseline | Per $1,000 | FGT0 20-yr | Wealth poverty yr 20 | Hours | Contribution | Price level yr 20 | Project net / participant-yr | Groups: resources % / FGT0 pt / wealth pov pt (part; non; PTH; low; top) | Worse off |');
          console.log('|' + Array(15).join('---|'));
          R.forEach(function(r, i){ var d = i ? tbDiff(r, B, 'fgt2PY') : null, dM = i > 1 ? tbDiff(r, M, 'fgt2PY') : null;
            console.log('| ' + lbl[i] + ' | ' + $(r.cost) + ' | ' + (d ? sg(d.m) + ' [' + sg(d.lo) + ', ' + sg(d.hi) + ']' : f2(r.fgt2PY)) + ' | ' + (dM ? sg(dM.m) + ' [' + sg(dM.lo) + ', ' + sg(dM.hi) + ']' : '—') +
              ' | ' + (i ? sg(tbDiff(r, B, 'fgt2').m) : f2(r.fgt2)) + ' | ' + (i && r.cost > 0 ? sg(d.m/(r.cost/1000), 3) : '—') + ' | ' + f1(r.fgt0PY) + '% | ' + f1(r.pov) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.tauMean*100).toFixed(1) + '% | ' + r.pLev20.toFixed(3) +
              ' | ' + (r.pjNet || r.pjGift ? $(r.pjNet + r.pjGift) : '—') + ' | ' + (i ? grpCell(r, B) : '— | —') + ' |'); });
          bleiTables(R, lbl, B, function(i){ return i > 1 ? 1 : -1; }, 'main row');
        }); });
    }
    /* Session 23 (s34): esp with the damping off by default. Each ESP row is paired with the same row under the Hub-spec model's business
     * rule before ESP payroll ("today"), as in session 19; the ESP settings (d71-d75) are paired with today's main row, and the
     * capacity term row with the main row. `--damp=on` prints session 21's esp instead. */
    if (S34 && secT === 'esp'){
      envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, infl = P.inflRate > 0, cm = 'framework';
        var rows = [];
        function add(l, v, k, vs){ rows.push({l:l, v:v, k:k, vs:vs}); }
        add('MAIN (d76, d88): ESP payroll at the defaults; project hiring, raise off, damping off, gift as you go', {}, 'main', 'today');
        add('  today\'s rule (flat 3x premium to every adult by wage), same row', {esp:false}, 'today');
        add('  ESP payroll, gift financed over the run (d67)', {gift:'run'}, 'run', 'todayRun');
        add('  today, gift financed over the run', {gift:'run', esp:false}, 'todayRun');
        add('  SHADED (d88): ESP payroll with the two former stand-ins on (octave raise and damping)', {raise:true, damp:true}, 'shaded', 'todaySh');
        add('  today, the two former stand-ins on', {raise:true, damp:true, esp:false}, 'todaySh');
        if (infl){ add('  sensitivity: ESP payroll, damping kept on (d86; the session 19 main row)', {damp:true}, 'damp', 'todayDamp');
          add('  today, damping kept on (the session 19 today row)', {damp:true, esp:false}, 'todayDamp'); }
        add('  sensitivity: ESP payroll, capacity term at 1 (d87; paired with the main row)', {cap:1}, 'cap1', 'main');
        [['lam 0.15 (d71, low end)', {lam:0.15}], ['lam 0.26 (d71, high end)', {lam:0.26}], ['lam 1: every BU accepted goes to workers (upper bound)', {lam:1}],
          ['workforce 15.2%: no food services (d72)', {work:0.152}], ['workforce: PTF members (d72)', {work:'ptf'}], ['workforce: every adult (d72)', {work:'all'}],
          ['BU pay only where the own rate beats the ESP\'s 3x (d73)', {take:'biz'}], ['no octave cap (d74)', {cap:'none'}], ['octave cap, excess saved for later years (d74, R6)', {cap:'save'}],
          ['the ESP\'s own premium to its own workers (d75: worker cooperative)', {rest:'esp'}]].forEach(function(s){ add('  ESP ' + s[0], {es:s[1]}, 'sens', 'today'); });
        [0, 1].forEach(function(a){ add('  ESP payroll, hybrid financing, a = ' + a + (a ? ' (H1)' : ''), {fin:'hybrid', a:a}, 'hyb' + a, 'tHyb' + a);
          add('  today, hybrid financing, a = ' + a + (a ? ' (H1)' : ''), {fin:'hybrid', a:a, esp:false}, 'tHyb' + a); });
        var idx = {}; rows.forEach(function(r, i){ if (!(r.k in idx)) idx[r.k] = i + 1; });
        var cfg = [{p:PR.baseline()}], lbl = ['No program (Baseline)'];
        rows.forEach(function(r){ cfg.push(n1Row(PR, cm, r.v)); lbl.push(r.l); });
        function vsI(i){ var r = rows[i - 1]; return i && r.vs && idx[r.vs] !== i ? idx[r.vs] : -1; }
        var t0 = Date.now(), R = tbStudy(cfg, nT, P, o), B = R[0], TD = R[idx.today];
        console.log('\n--- esp (N1, s34): ' + E[0] + ' | ' + MLBL[cm] + ' | tax-financed at own cost unless stated | seeds 1-' + nT + ' | ' + ((Date.now() - t0)/1000).toFixed(0) + ' s ---');
        console.log('Poverty, money and work. "vs its pair": each ESP row against the same row under today\'s rule; the ESP settings against today\'s main row; the capacity-term row against the main row.');
        console.log('| Design | Cost | FGT2 20-yr avg vs Baseline [95% CI] | vs its pair [95% CI] | FGT2 yr 20 vs Baseline | Per $1,000 | FGT0 20-yr | Wealth poverty yr 20 | Hours | Contribution | Endogenous inflation | Price level yr 20 | Worse off |');
        console.log('|' + Array(14).join('---|'));
        R.forEach(function(r, i){ var d = i ? tbDiff(r, B, 'fgt2PY') : null, j = vsI(i), v = j > 0 ? tbDiff(r, R[j], 'fgt2PY') : null;
          console.log('| ' + lbl[i] + ' | ' + $(r.cost) + ' | ' + (d ? sg(d.m) + ' [' + sg(d.lo) + ', ' + sg(d.hi) + ']' : f2(r.fgt2PY)) + ' | ' + (v ? sg(v.m) + ' [' + sg(v.lo) + ', ' + sg(v.hi) + ']' : '—') +
            ' | ' + (i ? sg(tbDiff(r, B, 'fgt2').m) : f2(r.fgt2)) + ' | ' + (i && r.cost > 0 ? sg(d.m/(r.cost/1000), 3) : '—') + ' | ' + f1(r.fgt0PY) + '% | ' + f1(r.pov) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.tauMean*100).toFixed(1) + '% | ' + pinf(r.endoAnn) +
            '% | ' + r.pLev20.toFixed(3) + ' | ' + (i ? grpCell(r, B).split(' | ')[1] : '—') + ' |'); });
        console.log('\nPremium and groups. Premium columns: years 1-19 (year 0 pays none), year-0 dollars, per adult-year unless stated. Groups: change in real resources per adult-year, 20 years, vs the Baseline and vs today\'s main row.');
        console.log('| Design | ESP\'s own premium paid | Payroll premium | Total | Payroll premium per participating ESP worker-yr | Total per participant-yr / non-participant-yr | Payroll BU per ESP worker-yr | BU share of ESP pay | Mean payroll rate | Cap binds (% of participating ESP worker-yrs) | Groups vs Baseline: part / non / low / top | Groups vs today: part / non / low / top |');
        console.log('|' + Array(13).join('---|'));
        R.forEach(function(r, i){ if (!i) return; var g = function(x, y){ return ['gPartRes', 'gNonRes', 'gLowRes', 'gTopRes'].map(function(k){ var dv = x[k] - y[k]; return (dv >= 0 ? '+' : '-') + $(Math.abs(dv)); }).join(' / '); };
          var es = r.esPrem > 0 || r.esBUW > 0;
          console.log('| ' + lbl[i] + ' | ' + $(r.bzPay) + ' | ' + (es ? $(r.esPrem) : '—') + ' | ' + $(r.bzPay + r.esPrem) + ' | ' + (es ? $(r.esPremW) : '—') + ' | ' + $(r.payPart) + ' / ' + $(r.payNon) +
            ' | ' + (es ? $(r.esBUW) : '—') + ' | ' + (es ? f1(r.esShare) + '%' : '—') + ' | ' + (es ? f2(r.esRate) + 'x' : '—') + ' | ' + (es ? r.esCapB.toFixed(2) + '%' : '—') + ' | ' + g(r, B) + ' | ' + (i !== idx.today ? g(r, TD) : '—') + ' |'); });
        bleiTables(R, lbl, B, vsI, 'its pair');
        if (!infl) console.log(D33_NOTE);
      });
    }
    /* Plan step 1 (Oct 1, 2026): the ESP surplus split restudy (N1-design-esp-surplus.md, Section 8; dev/reports/01-esp-split.md). Hub-spec
     * model, tax-financed at each row's own cost unless stated, CRN-paired. "today" is the s34 main row (ESP payroll, the premium paid to every
     * adult by wage). Sensitivities vary one setting of the main row; the "each part alone" rows use one split for every ESP with the rest of
     * the premium paid as today, as the design's sizing did. Every row is compared on FGT2, basket poverty (person-year FGT0) and wealth poverty. */
    if (secT === 'surp'){
      envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, cm = 'framework';
        var rows = [], T3 = 1/3;
        function add(l, v, k, vs){ rows.push({l:l, v:v, k:k, vs:vs}); }
        add('TODAY: the s34 main row (ESP payroll; the ESP\'s premium paid to every adult by wage)', {}, 'today');
        add('MAIN: the ESP split; private ESPs\' owners keep their premium, PTFs split it (cuts to PTF members)', {sp:{}}, 'main', 'today');
        add('  one split for every ESP, cuts to every adult (the design\'s d98-d102 defaults)', {sp:{priv:'same'}}, 'same', 'today');
        add('  owners rule, PTF cuts to every adult (d98)', {sp:{cust:'all'}}, 's', 'main');
        add('  owners rule, PTF cuts to participants and PTF members', {sp:{cust:'pp'}}, 's', 'main');
        add('  owners rule, PTF cuts to participants', {sp:{cust:'part'}}, 's', 'main');
        add('  capacity K with health care ($28,113)', {sp:{K:28113}}, 's', 'main');
        add('  capacity K at half ($9,431)', {sp:{K:9431}}, 's', 'main');
        add('  capacity from year 1 (K = 0)', {sp:{K:0}}, 's', 'main');
        add('  capacity in year 5 (fixed)', {sp:{swYear:5}}, 's', 'main');
        add('  capacity in year 10 (fixed)', {sp:{swYear:10}}, 's', 'main');
        add('  capacity never reached (thirds throughout)', {sp:{K:Infinity}}, 's', 'main');
        add('  cuts on cash purchases only (d99)', {sp:{bu:'cash'}}, 's', 'main');
        add('  reinvestment\'s share spent as price cuts (d100)', {sp:{rv:'price'}}, 's', 'main');
        add('  phase-2 worker share 20% (d103)', {sp:{p2:[0.8, 0, 0.2]}}, 's', 'main');
        add('  phase-2 worker share 60% (d103)', {sp:{p2:[0.4, 0, 0.6]}}, 's', 'main');
        add('  profit share to participating ESP workers only (d104)', {sp:{wk:'espPart'}}, 's', 'main');
        add('  one split for every ESP: a third to price cuts alone, the rest paid as today', {sp:{priv:'same', p1:[T3, 0, 0], p2:[T3, 0, 0]}}, 's', 'today');
        add('  one split for every ESP: a third to reinvestment alone, the rest paid as today', {sp:{priv:'same', p1:[0, T3, 0], p2:[0, T3, 0]}}, 's', 'today');
        add('  one split for every ESP: a third to profit share alone, the rest paid as today', {sp:{priv:'same', p1:[0, 0, T3], p2:[0, 0, T3]}}, 's', 'today');
        add('  one split for every ESP, capacity never reached', {sp:{priv:'same', K:Infinity}}, 's', 'same');
        add('  one split for every ESP, capacity from year 1', {sp:{priv:'same', K:0}}, 's', 'same');
        add('  page row: the gift financed over the run (d67), split', {gift:'run', sp:{}}, 'run', 'todayRun');
        add('  today, the gift financed over the run', {gift:'run'}, 'todayRun');
        add('  page row: SHADED, split with the two former stand-ins on', {raise:true, damp:true, sp:{}}, 'shaded', 'todaySh');
        add('  today, the two former stand-ins on', {raise:true, damp:true}, 'todaySh');
        [0, 1].forEach(function(a){ add('  split, hybrid financing, a = ' + a + (a ? ' (H1)' : ''), {fin:'hybrid', a:a, sp:{}}, 'hyb' + a, 'tHyb' + a);
          add('  today, hybrid financing, a = ' + a + (a ? ' (H1)' : ''), {fin:'hybrid', a:a}, 'tHyb' + a); });
        var idx = {}; rows.forEach(function(r, i){ if (!(r.k in idx)) idx[r.k] = i + 1; });
        var cfg = [{p:PR.baseline()}], lbl = ['No program (Baseline)'];
        rows.forEach(function(r){ cfg.push(n1Row(PR, cm, r.v)); lbl.push(r.l); });
        function vsI(i){ var r = rows[i - 1]; return i && r.vs && idx[r.vs] !== i ? idx[r.vs] : -1; }
        var t0 = Date.now(), R = tbStudy(cfg, nT, P, o), B = R[0], TD = R[idx.today], MN = R[idx.main];
        function ci(d, n){ return sg(d.m, n) + ' [' + sg(d.lo, n) + ', ' + sg(d.hi, n) + ']'; }
        console.log('\n--- surp (plan step 1): ' + E[0] + ' | ' + MLBL[cm] + ' | tax-financed at own cost unless stated | seeds 1-' + nT + ' | ' + ((Date.now() - t0)/1000).toFixed(0) + ' s ---');
        console.log('Poverty, money and work. FGT2 = person-year basket FGT2 x100 (20-year average); basket poverty = person-year FGT0 (share of adult-years below the basket, %); wealth poverty = year-20 share below the wealth line (%). "vs pair": against the row named in the label\'s group (today, the main row, or the one-split row). Negative = less poverty.');
        console.log('| Design | Cost | FGT2 vs Baseline [95% CI] | FGT2 vs pair [95% CI] | Basket poverty vs pair [95% CI] | Wealth poverty vs pair [95% CI] | FGT2 vs today | FGT2 yr 20 vs Baseline | Basket poverty | Wealth poverty yr 20 | Hours | Contribution | Endogenous inflation | Price level yr 20 |');
        console.log('|' + Array(15).join('---|'));
        R.forEach(function(r, i){ var d = i ? tbDiff(r, B, 'fgt2PY') : null, j = vsI(i), C = j > 0 ? R[j] : null;
          console.log('| ' + lbl[i] + ' | ' + $(r.cost) + ' | ' + (d ? ci(d) : f2(r.fgt2PY)) + ' | ' + (C ? ci(tbDiff(r, C, 'fgt2PY')) + ' | ' + ci(tbDiff(r, C, 'fgt0PY')) + ' | ' + ci(tbDiff(r, C, 'pov')) : '— | — | —') +
            ' | ' + (i > 1 ? sg(tbDiff(r, TD, 'fgt2PY').m) : '—') + ' | ' + (i ? sg(tbDiff(r, B, 'fgt2').m) : f2(r.fgt2)) + ' | ' + f1(r.fgt0PY) + '% | ' + f1(r.pov) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.tauMean*100).toFixed(1) + '% | ' + pinf(r.endoAnn) + '% | ' + r.pLev20.toFixed(3) + ' |'); });
        console.log('\nThe split\'s flows. Years 1-19, year-0 dollars per adult-year unless stated. Pool: the ESP\'s own premium (today\'s payout). Cut: the uniform price cut on customers\' essentials, mean by phase. Switch year: first year of phase 2, mean over seeds (range; seeds where capacity is never reached). Reaching non-participants: share of the pool (cuts and dollars); for today, their share of the payout.');
        console.log('| Design | Pool | PTFs\' share | Owners\' dollars | Cut, phase 1 / phase 2 | Switch year | Cuts used | to non-participants | BU freed | Cash saved | Project net / participant-yr | Profit share / ESP worker-yr | Reinvestment | Capital / adult, yr 20 | Reaching non-participants |');
        console.log('|' + Array(16).join('---|'));
        R.forEach(function(r, i){ if (!i) return; var on = r.spPool > 0, sw = r._s.spSw, nv = 0, lo = 99, hi = 0, m = 0, k = 0;
          for (var q = 0; q < sw.length; q++){ if (sw[q] >= 99) nv++; else { m += sw[q]; k++; lo = Math.min(lo, sw[q]); hi = Math.max(hi, sw[q]); } }
          var nonT = (r.gNonK > 0 && r.bzPay > 0) ? r.payNon*r.gNonK/(r.gPartK + r.gNonK)/r.bzPay*100 : 0;
          console.log('| ' + lbl[i] + ' | ' + (on ? $(r.spPool) : $(r.bzPay)) + ' | ' + (on ? f1(r.spPtfS) + '%' : '—') + ' | ' + (on ? $(r.spOwn) : '—') + ' | ' + (on ? f1(r.spD1) + '% / ' + (r.spD2 > 0 ? f1(r.spD2) + '%' : '—') : '—') +
            ' | ' + (on ? (k ? f1(m/k) + ' (' + lo + '-' + hi + ')' : '—') + (nv ? '; never in ' + nv : '') : '—') + ' | ' + (on ? $(r.spCut) : '—') + ' | ' + (on ? $(r.spCutN) : '—') + ' | ' + (on ? $(r.spFreed) : '—') + ' | ' + (on ? $(r.spCash) : '—') +
            ' | ' + $(r.pjNet + r.pjGift) + ' | ' + (on ? $(r.spProfW) : '—') + ' | ' + (on ? $(r.spReinv) : '—') + ' | ' + (on ? $(r.spCap) : '—') + ' | ' + (on ? f1(r.spNon) : f1(nonT) + ' (today)') + '% |'); });
        console.log('\nGroups: change in real resources per adult-year over 20 years and person-year FGT2 x100, participants / non-participants / bottom third / top third by year-0 wage.');
        console.log('| Design | Resources vs Baseline | Resources vs today | FGT2 by group vs today: part / non | Worse off vs Baseline |');
        console.log('|---|---|---|---|---|');
        R.forEach(function(r, i){ if (!i) return; var g = function(x, y){ return ['gPartRes', 'gNonRes', 'gLowRes', 'gTopRes'].map(function(k){ var dv = x[k] - y[k]; return (dv >= 0 ? '+' : '-') + $(Math.abs(dv)); }).join(' / '); };
          console.log('| ' + lbl[i] + ' | ' + g(r, B) + ' | ' + (i !== idx.today ? g(r, TD) + ' | ' + sg(tbDiff(r, TD, 'gPartF2').m) + ' / ' + sg(tbDiff(r, TD, 'gNonF2').m) : '— | —') + ' | ' + grpCell(r, B).split(' | ')[1] + ' |'); });
        bleiTables(R, lbl, B, function(i){ return i > 1 ? idx.today : -1; }, 'today');
      });
    }
    /* Plan step 2 (Oct 1, 2026): the production side restudy (dev/reports/02-production-side.md). Hub-spec model, CRN-paired. Rows: today's
     * main row, the step-1 main row (the split), and the split with the production side, under tax financing (where only PTF capacity acts)
     * and under hybrid and money financing at a = 0 (where matched output lowers created money), with H1 (a = 1) as the sensitivity. */
    if (secT === 'prod'){
      envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, cm = 'framework';
        var rows = [];
        function add(l, v, k, vs){ rows.push({l:l, v:v, k:k, vs:vs}); }
        add('TODAY: the s34 main row (ESP payroll; the ESP\'s premium paid to every adult by wage)', {}, 'today');
        add('STEP 1: the ESP split (owners rule), PTF reach unlimited', {sp:{}}, 's1', 'today');
        add('MAIN: the ESP split with the production side (PTF capacity built by reinvestment; matched output)', {sp:{}, pd:{}}, 'main', 's1');
        add('  one split for every ESP, PTF reach unlimited', {sp:{priv:'same'}}, 'same', 'today');
        add('  one split for every ESP, with the production side', {sp:{priv:'same'}, pd:{}}, 's', 'same');
        add('  capacity K with health care ($28,113)', {sp:{K:28113}, pd:{}}, 's', 'main');
        add('  capacity K at half ($9,431)', {sp:{K:9431}, pd:{}}, 's', 'main');
        add('  the price module\'s capacity term at 1 (PTF cuts add essentials supply; d87)', {sp:{}, pd:{}, cap:1}, 's', 'main');
        [['hybrid', 0], ['hybrid', 1], ['money', 0]].forEach(function(f){ var tag = ', ' + f[0] + ' financing, a = ' + f[1] + (f[1] ? ' (H1)' : '');
          add('  step 1' + tag, {sp:{}, fin:f[0], a:f[1]}, 's1' + f[0] + f[1], 'today' + f[0] + f[1]);
          add('  production side' + tag, {sp:{}, pd:{}, fin:f[0], a:f[1]}, 'pd' + f[0] + f[1], 's1' + f[0] + f[1]);
          if (!f[1]) add('  production side, project hours at the worker\'s own wage' + tag, {sp:{}, pd:{match:'own'}, fin:f[0], a:f[1]}, 's', 'pd' + f[0] + f[1]);
          add('  today' + tag, {fin:f[0], a:f[1]}, 'today' + f[0] + f[1]); });
        var idx = {}; rows.forEach(function(r, i){ if (!(r.k in idx)) idx[r.k] = i + 1; });
        var cfg = [{p:PR.baseline()}], lbl = ['No program (Baseline)'];
        rows.forEach(function(r){ cfg.push(n1Row(PR, cm, r.v)); lbl.push(r.l); });
        function vsI(i){ var r = rows[i - 1]; return i && r.vs && idx[r.vs] !== i ? idx[r.vs] : -1; }
        var t0 = Date.now(), R = tbStudy(cfg, nT, P, o), B = R[0], TD = R[idx.today];
        function ci(d, n){ return sg(d.m, n) + ' [' + sg(d.lo, n) + ', ' + sg(d.hi, n) + ']'; }
        console.log('\n--- prod (plan step 2): ' + E[0] + ' | ' + MLBL[cm] + ' | tax-financed at own cost unless stated | seeds 1-' + nT + ' | ' + ((Date.now() - t0)/1000).toFixed(0) + ' s ---');
        console.log('FGT2 = person-year basket FGT2 x100; basket poverty = person-year FGT0 (%); wealth poverty = year-20 share below the wealth line (%). "vs pair": against the row named for it (today, step 1, the main row, or the same row without the production side). Negative = less poverty.');
        console.log('| Design | Cost | FGT2 vs Baseline [95% CI] | FGT2 vs pair [95% CI] | Basket poverty vs pair [95% CI] | Wealth poverty vs pair [95% CI] | FGT2 vs today | Basket poverty | Wealth poverty yr 20 | Hours | Contribution | Endogenous inflation | Price level yr 20 | PTF capacity yr 5 / 10 / 19 | PTF members yr 19 | Switch year | Matched output / conversion |');
        console.log('|' + Array(18).join('---|'));
        R.forEach(function(r, i){ var d = i ? tbDiff(r, B, 'fgt2PY') : null, j = vsI(i), C = j > 0 ? R[j] : null, sw = r._s.spSw, nv = 0, m = 0, k = 0;
          for (var q = 0; q < sw.length; q++){ if (sw[q] >= 99) nv++; else if (sw[q] > 0){ m += sw[q]; k++; } }
          console.log('| ' + lbl[i] + ' | ' + $(r.cost) + ' | ' + (d ? ci(d) : f2(r.fgt2PY)) + ' | ' + (C ? ci(tbDiff(r, C, 'fgt2PY')) + ' | ' + ci(tbDiff(r, C, 'fgt0PY')) + ' | ' + ci(tbDiff(r, C, 'pov')) : '— | — | —') +
            ' | ' + (i > 1 ? sg(tbDiff(r, TD, 'fgt2PY').m) : '—') + ' | ' + f1(r.fgt0PY) + '% | ' + f1(r.pov) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.fin !== 'money' ? (r.tauMean*100).toFixed(1) + '%' : '—') + ' | ' + pinf(r.endoAnn) + '% | ' + r.pLev20.toFixed(3) +
            ' | ' + (r.pdC19 > 0 ? f1(r.pdC5) + '% / ' + f1(r.pdC10) + '% / ' + f1(r.pdC19) + '%' : '—') + ' | ' + (r.pdC19 > 0 ? f1(r.pdMem19) + '%' : '—') + ' | ' + (r.spPool > 0 ? (k ? f1(m/k) : '—') + (nv ? '; never in ' + nv : '') : '—') + ' | ' + (r.pdMatch > 0 ? f1(r.pdMatch) + '%' : '—') + ' |'); });
        console.log('\nGroups: change in real resources per adult-year over 20 years, participants / non-participants / bottom third / top third by year-0 wage; and person-year FGT2 x100 by group.');
        console.log('| Design | Resources vs Baseline | Resources vs today | FGT2 by group vs today: part / non | Worse off vs Baseline |');
        console.log('|---|---|---|---|---|');
        R.forEach(function(r, i){ if (!i) return; var g = function(x, y){ return ['gPartRes', 'gNonRes', 'gLowRes', 'gTopRes'].map(function(k){ var dv = x[k] - y[k]; return (dv >= 0 ? '+' : '-') + $(Math.abs(dv)); }).join(' / '); };
          console.log('| ' + lbl[i] + ' | ' + g(r, B) + ' | ' + (i !== idx.today ? g(r, TD) + ' | ' + sg(tbDiff(r, TD, 'gPartF2').m) + ' / ' + sg(tbDiff(r, TD, 'gNonF2').m) : '— | —') + ' | ' + grpCell(r, B).split(' | ')[1] + ' |'); });
        bleiTables(R, lbl, B, function(i){ return i > 1 ? idx.today : -1; }, 'today');
      });
    }
    /* Plan step 3 (Oct 1, 2026): how Compassionism pays for itself (dev/reports/03a-financing-reading.md, 03-financing.md). Hub-spec model,
     * CRN-paired. The main row is step 2's row financed by the Source (S1-S6): every conversion paid by the Source, its net payout new money
     * less the output that backs it, the wage contribution left only for the PTF and PTH price cuts and PTH appreciation. */
    if (secT === 'fin'){
      envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, cm = 'framework';
        var rows = [], S2 = {sp:{}, pd:{}};
        function add(l, v, k, vs, extra){ rows.push({l:l, v:v, k:k, vs:vs, x:extra}); }
        add('TODAY: the s34 main row (wage contribution)', {}, 'today');
        add('STEP 1: the ESP split (wage contribution)', {sp:{}}, 's1', 'today');
        add('STEP 2: the split with the production side (wage contribution)', S2, 's2', 's1');
        add('MAIN: step 2 paid for by the Source (S1-S6; a = 0)', Object.assign({fin:'source', a:0}, S2), 'main', 's2');
        add('  Source, essentials bought with BU counted as backed by output', Object.assign({fin:'source', a:0}, S2), 's', 'main', {faceM:true});
        add('  Source, H1: every dollar the Source pays backed by output (a = 1)', Object.assign({fin:'source', a:1}, S2), 'h1', 'main');
        add('  Source, project hours at the worker\'s own wage', {sp:{}, pd:{match:'own'}, fin:'source', a:0}, 's', 'main');
        add('  Source, one split for every ESP', {sp:{priv:'same'}, pd:{}, fin:'source', a:0}, 's', 'main');
        add('  hybrid: conversion rewards new money, BU face value paid by the contribution (a = 0)', Object.assign({fin:'hybrid', a:0}, S2), 's', 'main');
        add('  today\'s row paid for by the Source (a = 0)', {fin:'source', a:0}, 'tsrc', 'today');
        add('  today\'s row paid for by the Source, H1 (a = 1)', {fin:'source', a:1}, 's', 'today');
        var idx = {}; rows.forEach(function(r, i){ if (!(r.k in idx)) idx[r.k] = i + 1; });
        var cfg = [{p:PR.baseline()}], lbl = ['No program (Baseline)'];
        rows.forEach(function(r){ var c = n1Row(PR, cm, r.v); if (r.x) Object.assign(c.o, r.x); cfg.push(c); lbl.push(r.l); });
        function vsI(i){ var r = rows[i - 1]; return i && r.vs && idx[r.vs] !== i ? idx[r.vs] : -1; }
        var t0 = Date.now(), R = tbStudy(cfg, nT, P, o), B = R[0], TD = R[idx.today];
        function ci(d, n){ return sg(d.m, n) + ' [' + sg(d.lo, n) + ', ' + sg(d.hi, n) + ']'; }
        console.log('\n--- fin (plan step 3): ' + E[0] + ' | ' + MLBL[cm] + ' | seeds 1-' + nT + ' | ' + ((Date.now() - t0)/1000).toFixed(0) + ' s ---');
        console.log('FGT2 = person-year basket FGT2 x100; basket poverty = person-year FGT0 (%); wealth poverty = year-20 share below the wealth line (%); lines move with the price level. "vs pair": against the row named for it. Negative = less poverty.');
        console.log('| Design | Cost | FGT2 vs Baseline [95% CI] | FGT2 vs pair [95% CI] | Basket poverty vs pair [95% CI] | Wealth poverty vs pair [95% CI] | FGT2 vs today | Basket poverty | Wealth poverty yr 20 | Hours | Contribution | Endogenous inflation | Price level yr 20 | Real value of $1 of BU, yr 20 | Median wealth, yr 20 (year-0 $) |');
        console.log('|' + Array(16).join('---|'));
        R.forEach(function(r, i){ var d = i ? tbDiff(r, B, 'fgt2PY') : null, j = vsI(i), C = j > 0 ? R[j] : null;
          console.log('| ' + lbl[i] + ' | ' + $(r.cost) + ' | ' + (d ? ci(d) : f2(r.fgt2PY)) + ' | ' + (C ? ci(tbDiff(r, C, 'fgt2PY')) + ' | ' + ci(tbDiff(r, C, 'fgt0PY')) + ' | ' + ci(tbDiff(r, C, 'pov')) : '— | — | —') +
            ' | ' + (i > 1 ? sg(tbDiff(r, TD, 'fgt2PY').m) : '—') + ' | ' + f1(r.fgt0PY) + '% | ' + f1(r.pov) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.tauMean*100).toFixed(1) + '% | ' + pinf(r.endoAnn) + '% | ' + r.pLev20.toFixed(3) +
            ' | ' + (i ? '$' + r.realT.toFixed(3) : '—') + ' | ' + $(r.medWealthReal) + ' |'); });
        console.log('\nThe Source\'s ledger, year-0 dollars per adult-year (all rows report it; it pays only where the row says the Source pays). Paid: BU face value spent at ESPs plus every conversion\'s proceeds. Tax kept: conversion tax withheld. Backed: output matched to the payout (step 2: reinvestment and project hours). New money: paid less backed, at a = 0.');
        console.log('| Design | BU issued | Paid | Tax kept | Tax kept / BU issued | Backed by output | New money (a = 0) | Wage contribution need |');
        console.log('|---|---|---|---|---|---|---|---|');
        R.forEach(function(r, i){ if (!i) return; console.log('| ' + lbl[i] + ' | ' + $(r.srcIss) + ' | ' + $(r.srcPay) + ' | ' + $(r.srcTax) + ' | ' + f1(r.srcCover) + '% | ' + $(r.srcM) + ' | ' + $(r.srcPay - r.srcM) + ' | ' + $(r.need) + ' |'); });
        console.log('\nGroups: change in real resources per adult-year over 20 years, participants / non-participants / bottom third / top third by year-0 wage; and person-year FGT2 x100 by group.');
        console.log('| Design | Resources vs Baseline | Resources vs today | FGT2 by group vs today: part / non | Worse off vs Baseline |');
        console.log('|---|---|---|---|---|');
        R.forEach(function(r, i){ if (!i) return; var g = function(x, y){ return ['gPartRes', 'gNonRes', 'gLowRes', 'gTopRes'].map(function(k){ var dv = x[k] - y[k]; return (dv >= 0 ? '+' : '-') + $(Math.abs(dv)); }).join(' / '); };
          console.log('| ' + lbl[i] + ' | ' + g(r, B) + ' | ' + (i !== idx.today ? g(r, TD) + ' | ' + sg(tbDiff(r, TD, 'gPartF2').m) + ' / ' + sg(tbDiff(r, TD, 'gNonF2').m) : '— | —') + ' | ' + grpCell(r, B).split(' | ')[1] + ' |'); });
        bleiTables(R, lbl, B, function(i){ return i > 1 ? idx.today : -1; }, 'today');
      });
    }
    /* Plans steps 4 onward (Oct 1, 2026): one printer for each step's restudy. rows: [{l, v (n1Row options; v.o merged into the row's options), k, vs}];
     * the first row must be 'today'. ext: extra columns [header, function(r) -> text]. Prints poverty (FGT2, basket and wealth poverty, each
     * against its pair with a 95% CI), money and work, the extra columns, groups and BLEI by group. */
    /* v5.2 round, step 2 (Oct 3, 2026): the panel's Year 7 and poverty-line block for one row (r) against no programme (B; null for the no-programme row itself), and its
     * printed table. Shares in percent, Ginis to 4 decimals; d* are paired changes against no programme with 95% intervals. */
    function path52(r, T){ var o = {}; TB_PATH_M.forEach(function(m){ var d = /^(f0|pov|bO)$/.test(m) ? 1 : 0; o[m] = []; for (var t = 0; t < Math.min(T, TB_PATH_N); t++) o[m].push(+(+r['p' + m + '_' + t]).toFixed(d)); }); return o; }  /* v5.2 step 8: the year-by-year path, means over seeds */
    function rep52Keys(r, B){ var K = {}, f = function(x, d){ return +(+x).toFixed(d); };
      ['y7', 'e'].forEach(function(t){ var q = K[t === 'y7' ? 'y7' : 'end'] = {};
        TB_REP_SNAP.forEach(function(k){ var key = t + k.charAt(0).toUpperCase() + k.slice(1); q[k] = /^gini/.test(k) ? f(r[key], 4) : f(r[key], k === 'ep' ? 3 : 1); }); });
      K.py = {fpl:f(r.fplPY, 1), fplX:f(r.fplXPY, 1), fplNom:f(r.fplNomPY, 1), bONom:f(r.bOAPyNom, 1), bNNom:f(r.bNAPyNom, 1)};
      if (B){ var d3 = function(k){ var x = tbDiff(r, B, k), q = /Gini/.test(k) ? 4 : 2; return [+x.m.toFixed(q), +x.lo.toFixed(q), +x.hi.toFixed(q)]; };
        K.d = {y7Fpl:d3('y7Fpl'), eFpl:d3('eFpl'), fplPY:d3('fplPY'), y7FplX:d3('y7FplX'), eFplX:d3('eFplX'), y7BO:d3('y7BO'), eBO:d3('eBO'), y7F0:d3('y7F0'), y7Pov:d3('y7Pov'), y7GiniD:d3('y7GiniD'), eGiniW:d3('eGiniW')}; }
      return K; }
    function rep52Print(R, lbl, envName, T){
      var p1 = function(x){ return (+x).toFixed(1) + '%'; }, g3 = function(x){ return (+x).toFixed(3); };
      console.log('\nv5.2 reporting (step 2): the Hub\'s Year 7 targets (poverty rate under 2%, from about 12%; Gini 0.25-0.30, from 0.48; the BLEI paper\'s wealth Gini target 0.25) against ' + envName + ', at Year 7 and year ' + T + '. Shares of adults in that year. Poverty line: the official threshold for one person ($' + CFG.POVERTY_THRESHOLD_ONE.toLocaleString('en-US') + ', 2025), moved with the price level; "money income" = earnings, conversion proceeds and cash transfers before tax; "SPM-style" = income after the contribution plus the value of BU and price cuts. Ginis carry the n/(n - 1) correction.');
      console.log('| Design | Below the poverty line, money income: yr 7 / yr ' + T + ' / person-years | SPM-style: yr 7 / yr ' + T + ' | Below the cost of living: yr 7 / yr ' + T + ' | BLEI under 30 days (paper; neutral): yr 7 / yr ' + T + ' | Too little wealth: yr 7 / yr ' + T + ' | Unhoused: yr 7 / yr ' + T + ' | Income Gini: yr 7 / yr ' + T + ' | Wealth Gini (debts as 0; debts kept): yr 7 / yr ' + T + ' |');
      console.log('|---|---|---|---|---|---|---|---|---|');
      R.forEach(function(r, i){ console.log('| ' + lbl[i] + ' | ' + p1(r.y7Fpl) + ' / ' + p1(r.eFpl) + ' / ' + p1(r.fplPY) + ' | ' + p1(r.y7FplX) + ' / ' + p1(r.eFplX) + ' | ' + p1(r.y7F0) + ' / ' + p1(r.eF0) + ' | ' + p1(r.y7BO) + '; ' + p1(r.y7BN) + ' / ' + p1(r.eBO) + '; ' + p1(r.eBN) +
        ' | ' + p1(r.y7Pov) + ' / ' + p1(r.ePov) + ' | ' + (+r.y7Ep).toFixed(2) + '% / ' + (+r.eEp).toFixed(2) + '% | ' + g3(r.y7GiniD) + ' / ' + g3(r.eGiniD) + ' | ' + g3(r.y7GiniW) + '; ' + g3(r.y7GiniWN) + ' / ' + g3(r.eGiniW) + '; ' + g3(r.eGiniWN) + ' |'); });
      console.log('\nFixed-dollar lines (not moved with prices; the main readings above move with the price level): too little wealth at year ' + T + ', BLEI under 30 days over the run (paper; neutral), below the poverty line at year ' + T + '.');
      console.log('| Design | Too little wealth: price-indexed / fixed | BLEI person-years, paper: indexed / fixed | neutral: indexed / fixed | Poverty line, money income: indexed / fixed |');
      console.log('|---|---|---|---|---|');
      R.forEach(function(r, i){ console.log('| ' + lbl[i] + ' | ' + p1(r.ePov) + ' / ' + p1(r.ePovNom) + ' | ' + p1(r.bOAPy) + ' / ' + p1(r.bOAPyNom) + ' | ' + p1(r.bNAPy) + ' / ' + p1(r.bNAPyNom) + ' | ' + p1(r.eFpl) + ' / ' + p1(r.eFplNom) + ' |'); });
    }
    function stepSection(tag, e, rows, ext, base){
      var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, cm = 'framework', idx = {};
      rows.forEach(function(r, i){ if (!(r.k in idx)) idx[r.k] = i + 1; });
      var cfg = [Object.assign({p:PR.baseline()}, base || {})], lbl = ['No program (Baseline)' + (base && typeof base.sc === 'number' ? ', spending share ' + base.sc : '')];
      rows.forEach(function(r){ var c = r.base ? Object.assign({p:PR.baseline()}, r.v) : n1Row(PR, cm, r.v); if (r.v.o) Object.assign(c.o || (c.o = {}), r.v.o); if (r.c22d) c22Design(c); cfg.push(c); lbl.push(r.l); });  /* S47: r.c22d, the C2.2 design */
      if (base && base.snAll){ delete cfg[0].snAll; cfg.forEach(function(c){ c.sn = Object.assign({}, base.snAll); }); }  /* session 7 (s165): --sn / --snab, today's safety net (and SNAP's work rule) in every run of the panel */
      if (base && base.frz){ delete cfg[0].frz; cfg.forEach(frozenRow); }  /* S47: --frozen, every run of the panel on the frozen engine (the no-programme runs too) */
      function vsI(i){ var r = rows[i - 1]; return i && r.vs && idx[r.vs] !== i ? idx[r.vs] : -1; }
      var t0 = Date.now(), R = tbStudy(cfg, nT, P, Object.assign({}, o, base && base.so || {}, base && typeof base.sc === 'number' ? {sc:base.sc} : {})), B = R[0], TD = R[idx.today];  /* v5.2: base.so = extra study-level options (the v5.2 reporting) */
      function ci(d, n){ return sg(d.m, n) + ' [' + sg(d.lo, n) + ', ' + sg(d.hi, n) + ']'; }
      console.log('\n--- ' + tag + ': ' + E[0] + ' | ' + MLBL[cm] + ' | seeds 1-' + nT + ' | ' + ((Date.now() - t0)/1000).toFixed(0) + ' s ---');
      /* Plan step 8 (Oct 1, 2026): BLEI leads. Days of basic living an adult's resources cover (20% of wealth + a share of a month's wage + a month of
       * BU used, over the daily basic cost), at year-0 prices. "Duke's BLEI" is the BLEI paper's definition (the page's: participants' wage share
       * 0.20 and the lower PTH daily cost); "design-neutral" applies the Baseline's rules to everyone plus one month of the design's regular support. */
      console.log('BLEI first (plan step 8). Days of basic living covered, year-0 prices. Duke\'s BLEI = the BLEI paper\'s definition (the page\'s); design-neutral = the Baseline\'s rules for everyone plus one month of the design\'s regular support. BLEI poverty = person-years below 30 days. Changes vs Baseline [95% CI]; negative = fewer below the line.');
      console.log('| Design | Duke\'s BLEI: median days, yr 20 | Duke\'s BLEI poverty (person-years) | vs Baseline [95% CI] | Design-neutral: median days, yr 20 | Design-neutral BLEI poverty | vs Baseline [95% CI] |');
      console.log('|---|---|---|---|---|---|---|');
      R.forEach(function(r, i){ var dO = i ? tbDiff(r, B, 'bOAPy') : null, dN = i ? tbDiff(r, B, 'bNAPy') : null;
        console.log('| ' + lbl[i] + ' | ' + Math.round(r.bOAMd) + ' | ' + f1(r.bOAPy) + '% | ' + (dO ? ci(dO) : '—') + ' | ' + Math.round(r.bNAMd) + ' | ' + f1(r.bNAPy) + '% | ' + (dN ? ci(dN) : '—') + ' |'); });
      console.log('');
      console.log('FGT2 = person-year basket FGT2 x100; basket poverty = person-year FGT0 (%); wealth poverty = year-20 share below the wealth line (%); lines move with the price level. "vs pair": against the row named for it. Negative = less poverty.');
      console.log('| Design | Cost | FGT2 vs Baseline [95% CI] | FGT2 vs pair [95% CI] | Basket poverty vs pair [95% CI] | Wealth poverty vs pair [95% CI] | FGT2 vs today | Basket poverty | Wealth poverty yr 20 | Hours | Contribution | Endogenous inflation | Price level yr 20 |' + ext.map(function(x){ return ' ' + x[0] + ' |'; }).join(''));
      console.log('|' + Array(14 + ext.length).join('---|'));
      R.forEach(function(r, i){ var d = i ? tbDiff(r, B, 'fgt2PY') : null, j = vsI(i), C = j > 0 ? R[j] : null; r._B = B;
        console.log('| ' + lbl[i] + ' | ' + $(r.cost) + ' | ' + (d ? ci(d) : f2(r.fgt2PY)) + ' | ' + (C ? ci(tbDiff(r, C, 'fgt2PY')) + ' | ' + ci(tbDiff(r, C, 'fgt0PY')) + ' | ' + ci(tbDiff(r, C, 'pov')) : '— | — | —') +
          ' | ' + (i > 1 ? sg(tbDiff(r, TD, 'fgt2PY').m) : '—') + ' | ' + f1(r.fgt0PY) + '% | ' + f1(r.pov) + '% | ' + sg(r.hrs*100, 1) + '% | ' + (r.tauMean*100).toFixed(1) + '% | ' + pinf(r.endoAnn) + '% | ' + r.pLev20.toFixed(3) + ' |' +
          ext.map(function(x){ return ' ' + (i ? x[1](r) : '—') + ' |'; }).join('')); });
      console.log('\nGroups: change in real resources per adult-year over 20 years, participants / non-participants (as at year 0) / bottom third / top third by year-0 wage; and person-year FGT2 x100 by group.');
      console.log('| Design | Resources vs Baseline | Resources vs today | FGT2 by group vs today: part / non | Worse off vs Baseline |');
      console.log('|---|---|---|---|---|');
      R.forEach(function(r, i){ if (!i) return; var g = function(x, y){ return ['gPartRes', 'gNonRes', 'gLowRes', 'gTopRes'].map(function(k){ var dv = x[k] - y[k]; return (dv >= 0 ? '+' : '-') + $(Math.abs(dv)); }).join(' / '); };
        console.log('| ' + lbl[i] + ' | ' + g(r, B) + ' | ' + (i !== idx.today ? g(r, TD) + ' | ' + sg(tbDiff(r, TD, 'gPartF2').m) + ' / ' + sg(tbDiff(r, TD, 'gNonF2').m) : '— | —') + ' | ' + grpCell(r, B).split(' | ')[1] + ' |'); });
      bleiTables(R, lbl, B, function(i){ return i > 1 ? idx.today : -1; }, 'today');
      return R;
    }
    /* Plan step 4 (Oct 1, 2026): joining and leaving (dev/reports/04-joining.md), on step 3's main row (the Source) and on the wage-contribution row. */
    if (secT === 'join') envT.forEach(function(e){ var S3 = {sp:{}, pd:{}, fin:'source', a:0}, J = function(x){ return Object.assign({}, S3, {jn:x}); };
      stepSection('join (plan step 4)', e, [
        {l:'TODAY: the s34 main row (wage contribution)', v:{}, k:'today'},
        {l:'STEP 3: split, production side, paid for by the Source', v:S3, k:'s3', vs:'today'},
        {l:'MAIN: step 3 with open enrolment (revealed cost, minimum stay 2 years)', v:J({}), k:'main', vs:'s3'},
        {l:'  taking part costs nothing (every adult joins)', v:J({cost:'none'}), k:'s', vs:'main'},
        {l:'  the cost of taking part fixed in dollars', v:J({cost:'nominal'}), k:'s', vs:'main'},
        {l:'  minimum stay 1 year', v:J({stay:1}), k:'s', vs:'main'},
        {l:'  minimum stay 5 years', v:J({stay:5}), k:'s', vs:'main'},
        {l:'  step 2 (wage contribution), fixed participation', v:{sp:{}, pd:{}}, k:'s2', vs:'today'},
        {l:'  step 2 (wage contribution) with open enrolment', v:{sp:{}, pd:{}, jn:{}}, k:'s', vs:'s2'},
        {l:'  step 2 (wage contribution), taking part costs nothing', v:{sp:{}, pd:{}, jn:{cost:'none'}}, k:'s', vs:'s2'}],
        [['Participation yr 5 / 10 / 19', function(r){ return r.jnP19 > 0 ? f1(r.jnP5) + '% / ' + f1(r.jnP10) + '% / ' + f1(r.jnP19) + '%' : '—'; }],
         ['Joins / leaves per 100 adults', function(r){ return r.jnP19 > 0 ? f1(r.jnJoin) + ' / ' + f1(r.jnLeave) : '—'; }],
         ['Real value of $1 of BU, yr 20', function(r){ return '$' + r.realT.toFixed(3); }]]);
    });
    /* Plan step 5 (Oct 1, 2026): PTF running costs and PTH capital (dev/reports/05-ptf-pth-costs.md), on step 4's main row. */
    if (secT === 'cost') envT.forEach(function(e){ var S4 = {sp:{}, pd:{}, fin:'source', a:0, jn:{}}, W = function(x){ return Object.assign({}, S4, x); };
      stepSection('cost (plan step 5)', e, [
        {l:'TODAY: the s34 main row (wage contribution)', v:{}, k:'today'},
        {l:'STEP 4: Source financing, open enrolment', v:S4, k:'s4', vs:'today'},
        {l:'MAIN: step 4 with PTF running costs from sourced figures', v:W({cs:{}}), k:'main', vs:'s4'},
        {l:'  price cuts free (every PTF and PTH cut counted as capacity, not a transfer)', v:W({cs:{}, o:{eP:1}}), k:'s', vs:'main'},
        {l:'  step 2 (wage contribution)', v:{sp:{}, pd:{}}, k:'s2', vs:'today'},
        {l:'  step 2 (wage contribution) with PTF running costs', v:{sp:{}, pd:{}, cs:{}}, k:'s', vs:'s2'},
        {l:'  step 2 (wage contribution), price cuts free', v:{sp:{}, pd:{}, cs:{}, o:{eP:1}}, k:'s', vs:'s2'}],
        [['Price cuts counted (PTF, PTH)', function(r){ return $(r.cCut); }], ['PTF discount funded by forgone profit', function(r){ return $(r.csFree); }],
         ['Contribution need', function(r){ return $(r.need); }], ['Participation yr 19', function(r){ return r.jnP19 > 0 ? f1(r.jnP19) + '%' : '—'; }]]);
    });
    /* Plan step 6 (Oct 1, 2026): the octave rule (dev/reports/06-octave-rule.md). Today's rule is kept (step 5's main row); slower advancement is the sensitivity. */
    if (secT === 'oct') envT.forEach(function(e){ var S5 = {sp:{}, pd:{}, fin:'source', a:0, jn:{}, cs:{}}, W = function(x){ return Object.assign({}, S5, x); };
      stepSection('oct (plan step 6)', e, [
        {l:'TODAY: the s34 main row (wage contribution)', v:{}, k:'today'},
        {l:'MAIN (= step 5): today\'s octave rule (advancement gated by financial stability)', v:S5, k:'main', vs:'today'},
        {l:'  at most one octave per 2 years', v:W({oc:{gap:2}}), k:'s', vs:'main'},
        {l:'  at most one octave per 3 years', v:W({oc:{gap:3}}), k:'s', vs:'main'},
        {l:'  at most one octave per 5 years', v:W({oc:{gap:5}}), k:'s', vs:'main'},
        {l:'  step 2 (wage contribution), today\'s rule', v:{sp:{}, pd:{}}, k:'s2', vs:'today'},
        {l:'  step 2 (wage contribution), one octave per 3 years', v:{sp:{}, pd:{}, oc:{gap:3}}, k:'s', vs:'s2'}],
        [['Mean octave of participants, yr 20', function(r){ return r.octMean.toFixed(2); }], ['Project net / participant-yr', function(r){ return $(r.pjNet + r.pjGift); }]]);
    });
    /* Plan step 7 (Oct 1, 2026): the spending rule (dev/reports/07-spending-rule.md). Every row at the sourced share unless stated, Baseline included;
     * the old placeholder (0.9) and the page's rule (0, save every dollar) as rows, each with its own Baseline row for reference. */
    if (secT === 'spend') envT.forEach(function(e){ var SC = SPEND_SOURCED, S6 = {sp:{}, pd:{}, fin:'source', a:0, jn:{}, cs:{}}, W = function(x){ return Object.assign({}, S6, x); };
      stepSection('spend (plan step 7)', e, [
        {l:'TODAY: the s34 main row (wage contribution), spending share ' + SC, v:{sc:SC}, k:'today'},
        {l:'STEP 6: step 6\'s main row at the old share (0.9)', v:W({sc:0.9}), k:'s6', vs:'today'},
        {l:'MAIN: step 6\'s main row at the sourced share (' + SC + ')', v:W({sc:SC}), k:'main', vs:'s6'},
        {l:'  share matching 2024\'s saving rate (' + SPEND_2024 + ')', v:W({sc:SPEND_2024}), k:'s', vs:'main'},
        {l:'  save every dollar above the cost of living (the page today, 0)', v:W({sc:0}), k:'s', vs:'main'},
        {l:'  H1 at the sourced share (every dollar the Source pays backed by output)', v:W({sc:SC, a:1}), k:'s', vs:'main'},
        {l:'  step 2 (wage contribution) at the sourced share', v:{sp:{}, pd:{}, sc:SC}, k:'s', vs:'today'},
        {l:'  [reference] no programme at the old share (0.9)', v:{sc:0.9}, base:true, k:'b9'},
        {l:'  [reference] no programme at 0 (save every dollar)', v:{sc:0}, base:true, k:'b0'}],
        [['Median wealth, yr 20 (year-0 $)', function(r){ return $(r.medWealthReal); }], ['Real value of $1 of BU, yr 20', function(r){ return '$' + r.realT.toFixed(3); }]], {sc:SC});
    });
    /* Plan step 8 (Oct 1, 2026): BLEI-led reporting (dev/reports/08-blei.md) on the combined row (steps 1-7), with the rows the release must show. */
    if (secT === 'blei') envT.forEach(function(e){ var SC = SPEND_SOURCED, ALL = {sp:{}, pd:{}, fin:'source', a:0, jn:{}, cs:{}, sc:SC}, W = function(x){ return Object.assign({}, ALL, x); };
      stepSection('blei (plan step 8)', e, [
        {l:'TODAY: the s34 main row (wage contribution)', v:{sc:SC}, k:'today'},
        {l:'MAIN: every mechanism (steps 1-7), paid for by the Source', v:ALL, k:'main', vs:'today'},
        {l:'  H1: every dollar the Source pays backed by output', v:W({a:1}), k:'s', vs:'main'},
        {l:'  essentials bought with BU counted as backed by output', v:W({o:{faceM:true}}), k:'s', vs:'main'},
        {l:'  paid for by the wage contribution', v:W({fin:'tax'}), k:'s', vs:'main'},
        {l:'  one split for every ESP', v:W({sp:{priv:'same'}}), k:'s', vs:'main'},
        {l:'  taking part costs nothing (every adult joins)', v:W({jn:{cost:'none'}}), k:'s', vs:'main'},
        {l:'  price cuts free', v:W({o:{eP:1}}), k:'s', vs:'main'}],
        [['Participation yr 19', function(r){ return r.jnP19 > 0 ? f1(r.jnP19) + '%' : '—'; }], ['Median wealth, yr 20 (year-0 $)', function(r){ return $(r.medWealthReal); }]], {sc:SC});
    });
    /* Plan step 9 (Oct 1, 2026): public costs of poverty avoided (dev/reports/09-avoided-costs.md) beside the programme's cost, on the combined row. */
    if (secT === 'avoid') envT.forEach(function(e){ var SC = SPEND_SOURCED, ALL = {sp:{}, pd:{}, fin:'source', a:0, jn:{}, cs:{}, sc:SC}, W = function(x){ return Object.assign({}, ALL, x); };
      function av(r){ return (r._B.epPY - r.epPY)/100; }  /* unhoused share of person-years avoided */
      stepSection('avoid (plan step 9)', e, [
        {l:'TODAY: the s34 main row (wage contribution)', v:{sc:SC}, k:'today'},
        {l:'MAIN: every mechanism (steps 1-7), paid for by the Source', v:ALL, k:'main', vs:'today'},
        {l:'  H1: every dollar the Source pays backed by output', v:W({a:1}), k:'s', vs:'main'},
        {l:'  paid for by the wage contribution', v:W({fin:'tax'}), k:'s', vs:'main'}],
        [['Unhoused, share of person-years', function(r){ return (r.epPY).toFixed(3) + '% (no programme ' + r._B.epPY.toFixed(3) + '%)'; }],
         ['Unhoused person-years avoided per 1,000 adults a year', function(r){ return f2(av(r)*1000); }],
         ['Public cost avoided per adult-year: low / high (2025 $)', function(r){ return $(av(r)*AVOID_HOMELESS.low) + ' / ' + $(av(r)*AVOID_HOMELESS.high); }],
         ['Programme cost per adult-year (year-0 $)', function(r){ return $(r.cost); }]], {sc:SC});
    });
    /* Plan step 11 (Oct 1, 2026): the restudy with every mechanism in (dev/reports/11-restudy.md). --json=FILE writes the page's precomputed
     * panel (design default 7): per environment, per row, the measures with 95% intervals against no programme, and the command. */
    if (secT === 'release'){ var RJ = {_meta:{engine:'release engine (harness.js testbed, section release)', manifest:runManifest(), seeds:nT, agents:AG, written:new Date().toISOString().slice(0, 10), years:YRS > 0 ? YRS : 20, command:'node harness.js testbed ' + nT + ' release ' + envT.join(',') + (YRS > 0 ? ' --years=' + YRS : '') + ' --json=dev/runs/release-panel' + (YRS > 0 ? '-' + YRS : '') + '.json'}, envs:{}},
      RPATH = (process.argv.filter(function(a){ return /^--json=/.test(a); })[0] || '').split('=')[1];
      /* v5.4 step 9 (DECISIONS Session 41): --part=I/K runs only the readings whose place in the panel's order is I modulo K (with the main and today rows, and the
       * no-programme pairs they need), so a long panel can run as pieces that survive a restart; dev/tools/merge_parts.py joins them into the whole panel, which
       * equals the panel run in one piece (every row is its own run on the same seeds; checked on 2 seeds, Adverse, 3 pieces: identical but for the command line). */
      var PART = (process.argv.filter(function(a){ return /^--part=\d+\/\d+$/.test(a); })[0] || '').replace('--part=', '').split('/').filter(Boolean).map(Number); PART = PART.length === 2 && PART[0] < PART[1] ? PART : null;
      var V52 = process.argv.indexOf('--v51') < 0, SO52 = V52 ? REL_V52_STUDY : {}, V54 = process.argv.indexOf('--v54') >= 0, V53 = V54 || process.argv.indexOf('--v53') >= 0;  /* v5.4 step 9: --v54 builds the v5.4 panel (releaseRowsV54: v5.3's, with the round's parts) */  /* v5.3 B10: --v53 builds the v5.3 panel (releaseRowsV53) */  /* v5.2: the round's reporting is on unless --v51 asks for the v5.1 panel exactly (the bit-identity check) */
      if (V52) RJ._meta.v52 = {report:Object.assign({}, SO52), thresholdOne2025:CFG.POVERTY_THRESHOLD_ONE};
      if (V53){ RJ._meta.v53 = {households:HH_V53, buScope:'hub', spendGrade:CFG.CE_SPEND_ELAST, corrections:ACCT_V53}; RJ._meta.command += V54 ? ' --v54' : ' --v53'; }
      if (V54) RJ._meta.v54 = {parts:V54_MAIN, empl:EMPL_DEFAULTS, pthb:PTHB_DEFAULTS, ptfs:PTFS_DEFAULTS, dis:DIS_DEFAULTS};
      var HRS_ON = process.argv.indexOf('--hours') >= 0;
      var SNALL = process.argv.indexOf('--snab') >= 0 ? {abawd:true} : process.argv.indexOf('--sn') >= 0 ? {} : null;  /* session 7 (s165): every run with today's safety net, and with --snab SNAP's work rule */
      if (SNALL && process.argv.indexOf('--slope') >= 0) SNALL.slope = true;  /* session 9 (i24-1): the safety net's marginal rate without SNAP's gross income cliff (SNET.slope) */
      if (SNALL){ RJ._meta.sn = Object.assign({}, SNET_DEFAULTS, SNALL); RJ._meta.command += (SNALL.abawd ? ' --snab' : ' --sn') + (SNALL.slope ? ' --slope' : ''); }
      /* S47 (research-update prereg/run-manifest.md, job R-panel): --frozen runs every row of the panel on the frozen engine (frozenRow: au and fx, the
       * no-programme runs included, so each row's supply path comes from its own no-programme testbed run, fx.sp) and adds the headline C2.2 design (c22Design)
       * as row 'c22', right after the release row, paired with the same no-programme run. Off, nothing here changes. */
      var FRZ = process.argv.indexOf('--frozen') >= 0;
      if (FRZ){ RJ._meta.frozen = {au:FROZEN.au, fx:FROZEN.fx, sc:FROZEN.sc, c22:{c22:{auto:true, idx:'needs'}, bu:c22NeedsBU()}}; RJ._meta.command += ' --frozen'; }
      envT.forEach(function(e){ var SC = SPEND_SOURCED;  /* plan step 18: v5.0 = session 30's release + steps 14-16 (REL_V5); the rows: releaseRows */
        /* v5.1 (audit F3): the exported panel carries the price level at the last year (20 or 40) as the mean over seeds (pLevEnd, once called pLev20 even at 40 years), the median over
         * seeds (pLevEndMed) and the 10th and 90th percentiles (pLevEndP10, pLevEndP90); quantileOf below. The engine's own key stays pLev20 (also the year-10 / year-20 tables). */
        function av(r){ return ((r._Bk || r._B).epPY - r.epPY)/100; }  /* v5.2: against the row's own no-programme pair where it has one */
        function aw(r){ var b = r._Bk || r._B; return avoidWide((b.fgt1PY - r.fgt1PY)/100*CFG.LIVING_WAGE_ANNUAL, (b.fgt0PY - r.fgt0PY)/100); }
        var rows = V54 ? releaseRowsV54(SC).filter(function(r){ return r.k !== 'a'; }) : V53 ? releaseRowsV53(SC).filter(function(r){ return r.k !== 'a'; }) : releaseRows(SC, !V52),  /* v5.3: the parts-removed rows run in dev/tools/attrib_check.js (paired against the main row), not in the panel */ bases = V54 ? releaseBasesV54(SC) : V53 ? releaseBasesV53(SC) : V52 ? releaseBases(SC) : [], nRel = rows.length;
        if (FRZ){ var rI = -1; rows.forEach(function(r, i){ if (r.j === 'release') rI = i; }); if (rI < 0) throw new Error('--frozen: no release row');
          var rR = rows[rI]; rows.splice(rI + 1, 0, {l:'C2.2 DESIGN (frozen engine): the BU at the cost of food, housing and medical care, indexed to those prices, paid automatically to every resident', v:rR.v, k:'c22', vs:rR.vs, j:'c22', bk:rR.bk, c22d:true}); }  /* S47 */
        if (PART){ RJ._meta.part = {i:PART[0], k:PART[1], rows:rows.map(function(r){ return r.j; }), bases:bases.map(function(b){ return b.j; })};  /* v5.4 step 9: a resumable part of the panel */
          rows = rows.filter(function(r, i){ return r.k === 'today' || r.k === 'main' || i % PART[1] === PART[0]; });
          var need = {}; rows.forEach(function(r){ if (r.bk) need[r.bk] = 1; }); bases = bases.filter(function(b){ return need[b.j]; }); }
        rows = rows.concat(bases.map(function(b){ return {l:b.l, v:b.v, base:true, k:'b' + b.j, j:b.j}; }));  /* v5.2: the no-programme rows that some readings are paired with (printed last) */
        var R = stepSection('release (plan step 11)', e, rows,
          [['Unhoused person-years avoided per 1,000 adults a year', function(r){ return f2(av(r)*1000); }],
           ['Public cost avoided per adult-year, low / high', function(r){ return $(av(r)*AVOID_HOMELESS.low) + ' / ' + $(av(r)*AVOID_HOMELESS.high); }],
           ['Prisons, hospitals and psychiatric care avoided per adult-year: main (prisons + health) / high', function(r){ var w = aw(r); return $(w.main) + ' (' + $(w.jail) + ' + ' + $(w.health) + ') / ' + $(w.high); }],
           ['Source: paid / tax kept / backed', function(r){ return $(r.srcPay) + ' / ' + $(r.srcTax) + ' / ' + $(r.srcM); }],
           ['Participation yr 19', function(r){ return r.jnP19 > 0 ? f1(r.jnP19) + '%' : '—'; }],
           ['Median wealth yr 20 (year-0 $)', function(r){ return $(r.medWealthReal); }]], Object.assign({sc:SC, so:SO52}, V53 ? {hh:HH_V53, sg:true, g:ACCT_V53, em:true, fb:true} : {}, V54 ? {v54:V54_MAIN} : {}, SNALL ? {snAll:SNALL} : {}, FRZ ? {frz:true} : {}));
        var B = R[0], E = ENVT[e], out = {name:E[0], base:{fgt2PY:B.fgt2PY, fgt0PY:B.fgt0PY, pov:B.pov, bOAPy:B.bOAPy, bNAPy:B.bNAPy, bOAMd:B.bOAMd, bNAMd:B.bNAMd, epPY:B.epPY, giniD:B.giniD, giniX:B.giniX}, rows:{}};  /* v5.1 (audit E1): + giniD, giniX */
        if (V52){ rep52Print(R, ['No programme'].concat(rows.map(function(rw){ return rw.l.trim(); })), E[0], YRS > 0 ? YRS : 20); out.base.rep = rep52Keys(B, null); out.base.path = path52(B, YRS > 0 ? YRS : 20); }
        var BX = {}; rows.forEach(function(rw, i){ if (rw.base) BX[rw.j] = R[i + 1]; });  /* v5.2: the paired no-programme rows */
        function d3(r, k){ var x = tbDiff(r, r._Bk || B, k); return [+x.m.toFixed(2), +x.lo.toFixed(2), +x.hi.toFixed(2)]; }
        if (bases.length){ out.bases = {}; bases.forEach(function(b){ var x = BX[b.j]; out.bases[b.j] = {label:b.l.replace(/^\[reference\] /, ''), fgt2PY:x.fgt2PY, fgt0PY:x.fgt0PY, pov:x.pov, bOAPy:x.bOAPy, bNAPy:x.bNAPy, bOAMd:x.bOAMd, bNAMd:x.bNAMd, epPY:x.epPY, giniD:x.giniD, giniX:x.giniX, svInt:Math.round(x.svInt), svIntR:Math.round(x.svIntR), agRet:+x.agRet.toFixed(1), agAge:+x.agAge.toFixed(1), rep:V52 ? rep52Keys(x, null) : undefined}; }); }
        rows.forEach(function(rw, i){ if (rw.base) return; var r = R[i + 1]; r._Bk = rw.bk ? BX[rw.bk] : null; out.rows[rw.j] = {label:rw.l.trim(), vsBase:rw.bk || undefined, svInt:rw.v.sv ? Math.round(r.svInt) : undefined, svIntR:rw.v.sv ? Math.round(r.svIntR) : undefined, agRet:rw.v.ag ? +r.agRet.toFixed(1) : undefined, agAge:rw.v.ag ? +r.agAge.toFixed(1) : undefined, bkA:V52 && (rw.v.aK || rw.j === 'release' || rw.j === 'h1') ? +r.bkA.toFixed(1) : undefined, bkPY:V52 && (rw.v.aK || rw.j === 'release') ? +r.bkPY.toFixed(1) : undefined, mlNT:rw.v.ml && rw.v.ml.nt ? Math.round(r.mlNT) : undefined, hcM:rw.v.hc ? +r.hcM.toFixed(2) : undefined, rvX:rw.v.rv ? Math.round(r.rvX) : undefined, rvC:rw.v.rv ? Math.round(r.rvC) : undefined, taxAvg:V52 && rw.v.fin === 'tax' ? +r.taxAvg.toFixed(1) : undefined, taxCover:V52 && rw.v.fin === 'tax' && r.need > 0 ? +Math.min(100, r.tax/r.need*100).toFixed(1) : undefined, cost:Math.round(r.cost), tau:+(r.tauMean*100).toFixed(1), infl:+(r.endoAnn*100).toFixed(1), pLevEnd:+r.pLev20.toFixed(3), pLevEndMed:+quantileOf(r._s.pLev20, 0.5).toFixed(3), pLevEndP10:+quantileOf(r._s.pLev20, 0.1).toFixed(3), pLevEndP90:+quantileOf(r._s.pLev20, 0.9).toFixed(3),
          giniD:+r.giniD.toFixed(4), giniX:+r.giniX.toFixed(4), epPY:+r.epPY.toFixed(3),  /* v5.1 (audit E1): Gini of disposable income (and with in-kind price cuts) at the last year, mean over seeds; unhoused share of person-years (the model's extreme-poverty figure) */
          hrs:+(r.hrs*100).toFixed(1), fgt2PY:+r.fgt2PY.toFixed(2), fgt0PY:+r.fgt0PY.toFixed(1), pov:+r.pov.toFixed(1), bOAPy:+r.bOAPy.toFixed(1), bNAPy:+r.bNAPy.toFixed(1), bOAMd:Math.round(r.bOAMd), bNAMd:Math.round(r.bNAMd),
          dFgt2:d3(r, 'fgt2PY'), dF0:d3(r, 'fgt0PY'), dPov:d3(r, 'pov'), dBO:d3(r, 'bOAPy'), dBN:d3(r, 'bNAPy'),
          grp:{part:Math.round(r.gPartRes - (r._Bk || B).gPartRes), non:Math.round(r.gNonRes - (r._Bk || B).gNonRes), low:Math.round(r.gLowRes - (r._Bk || B).gLowRes), top:Math.round(r.gTopRes - (r._Bk || B).gTopRes)}, worse:grpCell(r, r._Bk || B).split(' | ')[1],
          unhousedAvoided:+(av(r)*1000).toFixed(2), avoidLo:Math.round(av(r)*AVOID_HOMELESS.low), avoidHi:Math.round(av(r)*AVOID_HOMELESS.high), avoidW:Math.round(aw(r).main), avoidWHi:Math.round(aw(r).high), avoidJail:Math.round(aw(r).jail), avoidHealth:Math.round(aw(r).health), srcPay:Math.round(r.srcPay), srcTax:Math.round(r.srcTax), srcM:Math.round(r.srcM), part19:+r.jnP19.toFixed(1), medWealth:Math.round(r.medWealthReal)};
          if (V53) Object.assign(out.rows[rw.j], rel53Keys(r, r._Bk || B), {kind:rw.k}, rw.j === 'release' ? {paired:pairedShares(r, B)} : {});
          if (V54) Object.assign(out.rows[rw.j], rel54Keys(r, r._Bk || B));
          if (HRS_ON) Object.assign(out.rows[rw.j], {pjHrs:+r.pjHrs.toFixed(2), pjWork:+r.pjWork.toFixed(2), pjDisp:+r.pjDisp.toFixed(2), pjHrsD:d3(r, 'pjHrs'), pjWorkD:d3(r, 'pjWork'), pjDispD:d3(r, 'pjDisp')});  /* study s171: --hours adds the community-project hours (per participant-year; share of participants who took project work, %; hours taken from paid work) */
          if (V52) out.rows[rw.j].rep = rep52Keys(r, r._Bk || B); if (V52 && (rw.j === 'release' || rw.j === 'h1' || rw.j === 'mid' || rw.j === 'c22')) out.rows[rw.j].path = path52(r, YRS > 0 ? YRS : 20); });
        if (V53){ Object.assign(out.base, rel53Keys(B, null)); if (out.bases) bases.forEach(function(b){ Object.assign(out.bases[b.j], rel53Keys(BX[b.j], null)); }); }
        if (V54){ Object.assign(out.base, rel54Keys(B, null)); if (out.bases) bases.forEach(function(b){ Object.assign(out.bases[b.j], rel54Keys(BX[b.j], null)); }); }
        RJ.envs[e] = out; });
      if (RPATH){ require('fs').writeFileSync(RPATH, JSON.stringify(RJ, null, 1)); console.log('\nwrote ' + RPATH); }
    }
    /* Audit E2 (v5.1; Oct 3, 2026): the backing-share curve. The page's decisive unknown is how much of what the Source pays out new output backs (the release row says none, H1 says all; the
     * harness parameter a is the fractional share, (1 - a) of the Source's net payout being new money). This runs the release row at a = 0, 0.25, 0.5, 0.75, 1 on the same paired seeds,
     * so the two end points are the panel's own release and H1 rows (the writer checks that they equal them to the last digit when a panel file is given with --check=FILE), and
     * --json=FILE writes the points with 95% intervals against no programme. One process per environment (node harness.js testbed 500 backing ref --json=...), merged by dev/tools/backing_chart.py. */
    if (secT === 'backing'){ var BJ = {_meta:{engine:'release engine (harness.js testbed, section backing)', manifest:runManifest(), seeds:nT, agents:AG, written:new Date().toISOString().slice(0, 10), years:YRS > 0 ? YRS : 20, shares:[0, 0.25, 0.5, 0.75, 1],
        command:'node harness.js testbed ' + nT + ' backing ' + envT.join(',') + (YRS > 0 ? ' --years=' + YRS : '') + (process.argv.indexOf('--v54') >= 0 ? ' --v54' : process.argv.indexOf('--v53') >= 0 ? ' --v53' : '') + ' --json=dev/runs/backing-share-ENV.json'}, envs:{}},
      BPATH = (process.argv.filter(function(a){ return /^--json=/.test(a); })[0] || '').split('=')[1];
      var B54 = process.argv.indexOf('--v54') >= 0, B53 = B54 || process.argv.indexOf('--v53') >= 0, BSN = process.argv.indexOf('--snab') >= 0 ? {abawd:true} : process.argv.indexOf('--sn') >= 0 ? {} : null;  /* session 7: --sn / --snab as in the release section */
      if (BSN && process.argv.indexOf('--slope') >= 0) BSN.slope = true;  /* session 9 (i24-1): SNET.slope, as in the release section */
      if (BSN){ BJ._meta.sn = Object.assign({}, SNET_DEFAULTS, BSN); BJ._meta.command += (BSN.abawd ? ' --snab' : ' --sn') + (BSN.slope ? ' --slope' : ''); }  /* v5.3 B10: the sweep on the v5.3 main row and its no-programme run; v5.4 step 9: --v54 on v5.4's */
      envT.forEach(function(e){ var SC = SPEND_SOURCED, ALL = Object.assign({fin:'source', a:0, jn:{}, cs:{}, sc:SC}, REL_V5, B53 ? REL_V53 : {}, B54 ? REL_V54 : {}), W = function(x){ return Object.assign({}, ALL, x); };
        var rows = BJ._meta.shares.map(function(a, i){ return {l:'a = ' + a + (a === 0 ? ' (the release row: nothing the Source pays is backed by new output)' : a === 1 ? ' (H1: every Source dollar backed by new output)' : ''), v:W({a:a}), k:i === 0 ? 'today' : 's', vs:'today', j:'a' + Math.round(a*100)}; });  /* the release row (a = 0) is the comparison row every other point is read against */
        var R = stepSection('backing share (E2)', e, rows, [['Price level, last year (median over seeds)', function(r){ return quantileOf(r._s.pLev20, 0.5).toFixed(2); }]], Object.assign({sc:SC}, B53 ? {hh:REL_V53.hh, sg:REL_V53.sg, g:REL_V53.g} : {}, B54 ? REL_V54 : {}, BSN ? {snAll:BSN} : {}));
        var B = R[0], E = ENVT[e], out = {name:E[0], base:{fgt0PY:B.fgt0PY, pov:B.pov, bOAPy:B.bOAPy, bNAPy:B.bNAPy, epPY:B.epPY}, rows:{}};
        function d3(r, k){ var x = tbDiff(r, B, k); return [+x.m.toFixed(2), +x.lo.toFixed(2), +x.hi.toFixed(2)]; }
        function d3p(r, k){ var x = tbDiff(r, B, k); return [+(x.m*100).toFixed(2), +(x.lo*100).toFixed(2), +(x.hi*100).toFixed(2)]; }  /* a rate as percentage points a year */
        rows.forEach(function(rw, i){ var r = R[i + 1]; out.rows[rw.j] = {a:BJ._meta.shares[i], pov:+r.pov.toFixed(1), fgt0PY:+r.fgt0PY.toFixed(1), bOAPy:+r.bOAPy.toFixed(1), bNAPy:+r.bNAPy.toFixed(1), infl:+(r.endoAnn*100).toFixed(1),
          pLevEnd:+r.pLev20.toFixed(3), pLevEndMed:+quantileOf(r._s.pLev20, 0.5).toFixed(3), pLevEndP10:+quantileOf(r._s.pLev20, 0.1).toFixed(3), pLevEndP90:+quantileOf(r._s.pLev20, 0.9).toFixed(3),
          cost:Math.round(r.cost), srcPay:Math.round(r.srcPay), srcM:Math.round(r.srcM), dPov:d3(r, 'pov'), dF0:d3(r, 'fgt0PY'), dBO:d3(r, 'bOAPy'), dBN:d3(r, 'bNAPy'), dInfl:d3p(r, 'endoAnn')}; });
        BJ.envs[e] = out; });
      if (BPATH){ require('fs').writeFileSync(BPATH, JSON.stringify(BJ, null, 1)); console.log('\nwrote ' + BPATH); }
    }
    /* Plan steps 14-17 (Oct 2, 2026; Duke's four items before v5.0; dev/reports/v5-1 to v5-4): each new mechanism against the session-30
     * release row (k 'today' here), with its sensitivity rows against the new main row. Rows are added step by step. */
    if (secT === 'v5') envT.forEach(function(e){ var SC = SPEND_SOURCED, ALL = {sp:{}, pd:{}, fin:'source', a:0, jn:{}, cs:{}, sc:SC}, W = function(x){ return Object.assign({}, ALL, x); };
      var V14 = {sp:{priv:'prices'}}, V15 = {sp:{priv:'prices'}, pd:{match:'market', speed:'oneyear'}}, V16 = Object.assign({ml:{}}, V15);
      function av(r){ return (r._B.epPY - r.epPY)/100; }
      stepSection('v5 (plan steps 14-17)', e, [
        {l:'RELEASE (session 30): private ESP owners keep the premium', v:ALL, k:'today'},
        {l:'STEP 14: private ESPs pass the premium to BU customers as lower prices; workers matched (d140)', v:W(V14), k:'main', vs:'today'},
        {l:'  the whole private premium to prices (no workers\' match)', v:W({sp:{priv:'prices', privWk:'none'}}), k:'s', vs:'main'},
        {l:'  H1: every dollar the Source pays backed by new output', v:W(Object.assign({a:1}, V14)), k:'s', vs:'main'},
        {l:'STEP 15: + creative output at market value, capacity within a year (d137-d139)', v:W(V15), k:'s', vs:'main'},
        {l:'  other reading: creative output at the cost of its hours (session 30 rule)', v:W({sp:V15.sp, pd:{match:'face', speed:'oneyear'}}), k:'s', vs:'main'},
        {l:'  other reading: capacity only as reinvestment pays for it (the 5-year rule)', v:W({sp:V15.sp, pd:{match:'market', speed:'reinvest'}}), k:'s', vs:'main'},
        {l:'STEP 16: + the spending layer (recession multiplier 1.5)', v:W(V16), k:'s', vs:'main'},
        {l:'  low multiplier (0.8)', v:W(Object.assign({}, V15, {ml:{m:0.8}})), k:'s', vs:'main'},
        {l:'  high multiplier (2.2)', v:W(Object.assign({}, V15, {ml:{m:2.2}})), k:'s', vs:'main'}],
        [['Prices: rise a year from the programme', function(r){ return f1(r.endoAnn*100) + '%'; }],
         ['Source: paid / tax kept / backed', function(r){ return $(r.srcPay) + ' / ' + $(r.srcTax) + ' / ' + $(r.srcM); }],
         ['Public cost avoided per adult-year (homelessness), low / high', function(r){ return $(av(r)*AVOID_HOMELESS.low) + ' / ' + $(av(r)*AVOID_HOMELESS.high); }],
         ['Step 17: prisons, hospitals and psychiatric care avoided per adult-year, low / main / high (main: prisons + health)', function(r){ var w = avoidWide((r._B.fgt1PY - r.fgt1PY)/100*CFG.LIVING_WAGE_ANNUAL, (r._B.fgt0PY - r.fgt0PY)/100);
           return $(w.low) + ' / ' + $(w.main) + ' (' + $(w.jail) + ' + ' + $(w.health) + ') / ' + $(w.high); }],
         ['All public costs avoided (main, with homelessness low-high), share of programme cost', function(r){ var w = avoidWide((r._B.fgt1PY - r.fgt1PY)/100*CFG.LIVING_WAGE_ANNUAL, (r._B.fgt0PY - r.fgt0PY)/100), lo = w.main + av(r)*AVOID_HOMELESS.low, hi = w.main + av(r)*AVOID_HOMELESS.high;
           return $(lo) + '-' + $(hi) + ' (' + (r.cost > 0 ? (lo/r.cost*100).toFixed(1) + '-' + (hi/r.cost*100).toFixed(1) + '%' : '—') + ')'; }],
         ['Participation yr 19', function(r){ return r.jnP19 > 0 ? f1(r.jnP19) + '%' : '—'; }],
         ['Median wealth yr 20 (year-0 $)', function(r){ return $(r.medWealthReal); }]], {sc:SC});
    });
    if (secT === 'a5'){ var JS = {}, JPATH = (process.argv.filter(function(a){ return /^--json=/.test(a); })[0] || '').split('=')[1];
      envT.forEach(function(e){ var E = ENVT[e], P = Object.assign({}, E[1]), PR = tbPresets(P), o = {fin:'tax', aT:0, a:0, X:XT}, infl = P.inflRate > 0;
        var rows = [{l:'Baseline (no program)', p:PR.baseline(), k:'base'}], tg = {};
        MODELS.forEach(function(cm){ CONVERSION_MODEL = cm; var q = PR.cco(), tgt = tbStudy([{p:q}], PILOT, P, o)[0].cost;
          var mU = tbMatch('ubi', tgt, P, PILOT, o), mN = tbMatch('nit', tgt, P, PILOT, o), mE = tbMatch('endow', tgt, P, PILOT, o), C = MLBL[cm];
          var gT = tbMatch('ccoTop', tgt, P, PILOT, o, {s:TB_TOPUP_S_A5, t:TB_NIT_T});  /* session 11 (d39, d44): the top-up variant at the same cost */
          CONVERSION_MODEL = 'engine'; tg[cm] = tgt;
          rows.push({l:C, p:q, cm:cm, k:'cco', m:cm}, {l:C + ', octave wage raise off (d19)', p:q, cm:cm, pw:{octaveWage:true}, k:'d19', m:cm});
          if (infl) rows.push({l:C + ', PTF/PTH inflation damping off (d33)', p:q, cm:cm, o:{noDamp:true}, k:'d33', m:cm},
            {l:C + ', octave raise and damping off (d19 + d33)', p:q, cm:cm, o:{noDamp:true}, pw:{octaveWage:true}, k:'d19d33', m:cm});
          rows.push({l:C + ', d26 hybrid, a = 0', p:q, cm:cm, o:{fin:'hybrid', a:0}, k:'hyb0', m:cm}, {l:C + ', d26 hybrid, a = 1 (H1)', p:q, cm:cm, o:{fin:'hybrid', a:1}, k:'hyb1', m:cm},
            {l:'UBI ' + $(mU) + '/yr (matched, ' + cm + ')', p:PR.ubi(mU), k:'ubi', m:cm, amt:mU}, {l:'NIT: G ' + $(mN) + ', t 0.5 (matched, ' + cm + ')', p:PR.nit(mN), k:'nit', m:cm, amt:mN},
            {l:'Asset endowment ' + $(mE) + ', wealth < $25,000 (matched, ' + cm + ')', p:PR.endow(mE), k:'endow', m:cm, amt:mE},
            {l:C + ' with a needs-based top-up (s ' + TB_TOPUP_S_A5 + ', G ' + $(gT) + ', t 0.5; same cost)', p:PR.ccoTop(gT, TB_TOPUP_S_A5), cm:cm, k:'top', m:cm, amt:gT},
            {l:C + ' with the top-up, theoretical mechanisms off (d19 + d33)', p:PR.ccoTop(gT, TB_TOPUP_S_A5), cm:cm, o:{noDamp:true}, pw:{octaveWage:true}, k:'topc', m:cm});
        });
        /* session 11: grocery at full scale (cover 1) and as planned (five stores); X-Cents with Power of 1 (k 'xc') and the exchange alone
         * ('xc0'); each comparator at its proposers' size (d45) */
        rows.push({l:'Public grocery, full cover (own cost)', p:PR.groc(1), k:'groc'}, {l:'Public grocery, five stores (cover ' + (TB_GROC_PILOT*100).toFixed(1) + '%; own cost)', p:PR.grocPilot(), k:'grocP'},
          {l:'X-Cents, exchange $3,614/yr + Power of 1 on food, one day a week (own cost)', p:PR.xcFull(1), k:'xc'}, {l:'X-Cents, Power of 1 with no shift in shopping (f = 1/7; own cost)', p:PR.xcFull(1/7), k:'xc7'},
          {l:'X-Cents, flat $3,614/yr (own cost)', p:PR.xc(0), k:'xc0'}, {l:'X-Cents, Power of 1 on food and housing, one day a week (own cost)', p:PR.xcFull(1, true), k:'xcH'},
          {l:'UBI $12,000/yr (proposed size)', p:PR.ubi(TB_UBI_PROP), k:'ubiP'}, {l:'NIT: G $15,960 (poverty guideline), t 0.5 (proposed size)', p:PR.nit(TB_NIT_PROP), k:'nitP'},
          {l:'Stakeholder grant $154,594 once, wealth < $25,000 (proposed size)', p:PR.endow(TB_ENDOW_PROP), k:'endowP'});
        var R = tbStudy(rows.map(function(r){ return {p:r.p, o:r.o, pw:r.pw, cm:r.cm}; }), nT, P, o), B = R[0];
        function ci(d){ return sg(d.m) + ' [' + sg(d.lo) + ', ' + sg(d.hi) + ']'; }
        function cpp(r, k){ var cut = B[k] - r[k]; return r.cost > 1 ? (cut > 0.005 ? $(r.cost/cut) : 'no cut') : '—'; }
        var hdr = '\n--- A5: ' + E[0] + ' | tax-financed at matched cost (d26 default) | design-neutral BLEI gate (d34) | seeds 1-' + nT + ' | targets ' + MODELS.map(function(cm){ return cm + ' ' + $(tg[cm]); }).join(', ') + '/adult-yr ---';
        console.log(hdr + '\n\nA5-1 Poverty. Basket FGT x 100 (income incl. transfers less the contribution, against own cost). Person-years: the 20-year mean, i.e. the area under the poverty curve / 20.');
        console.log('| Design | Gross cost | FGT0 / FGT1 / FGT2, yr 20 | FGT0 / FGT1 / FGT2, person-years | Years poor per adult (of 20) | Ever poor % | Mean spell (yrs) | Poor 10+ of 20 yrs % | Wealth pov % | FGT2 vs Baseline, yr 20 [95% CI] | FGT2 vs Baseline, person-years [95% CI] |');
        console.log('|---|---|---|---|---|---|---|---|---|---|---|');
        R.forEach(function(r, i){ console.log('| ' + rows[i].l + ' | ' + $(r.cost) + ' | ' + f1(r.fgt0) + ' / ' + f2(r.fgt1) + ' / ' + f2(r.fgt2) + ' | ' + f1(r.fgt0PY) + ' / ' + f2(r.fgt1PY) + ' / ' + f2(r.fgt2PY) +
          ' | ' + f2(r.pyPoor) + ' | ' + f1(r.everPoor) + ' | ' + f2(r.spellMean) + ' | ' + f1(r.chronic) + ' | ' + f1(r.pov) + ' | ' + (i ? ci(tbDiff(R[i], B, 'fgt2')) : '—') + ' | ' + (i ? ci(tbDiff(R[i], B, 'fgt2PY')) : '—') + ' |'); });
        console.log('\nA5-2 Cost and efficiency. Cost per point: gross cost per adult-year / points of poverty removed against the Baseline.');
        console.log('| Design | Gross cost | Contribution (mean) | Targeting share | Cut per $1,000: FGT2 yr 20 / FGT2 person-years | Cost per point removed: FGT0 person-years / FGT2 person-years | Worse off (r resources, i income poverty, w wealth poverty) |');
        console.log('|---|---|---|---|---|---|---|');
        R.forEach(function(r, i){ var per = r.cost > 1 ? f2((B.fgt2 - r.fgt2)/(r.cost/1000)) + ' / ' + f2((B.fgt2PY - r.fgt2PY)/(r.cost/1000)) : '—';
          console.log('| ' + rows[i].l + ' | ' + $(r.cost) + ' | ' + (r.tauMean*100).toFixed(1) + '% | ' + (r.cost > 1 ? (r.tgt*100).toFixed(1) + '%' : '—') + ' | ' + per + ' | ' + cpp(r, 'fgt0PY') + ' / ' + cpp(r, 'fgt2PY') + ' | ' + (i ? grpCell(r, B).split(' | ')[1] : '—') + ' |'); });
        console.log('\nA5-3 Prices, work and income distribution. Hours: earnings over the same adult\'s earnings with no labor response (hours at a fixed wage), adult-year mean. Earnings response: the aggregate version (the earlier tables\' "Earnings"). Real wage earnings: before the contribution, in year-1 dollars. Income Gini at year 20: disposable income, OECD definition (the Hub\'s C30: wages + conversion + cash transfers - contribution); and with in-kind cuts added.');
        console.log('| Design | Endogenous inflation (pt/yr) | Price level yr 10 / yr 20 (yr 1 = 1) | Real value of $1 of cash or BU at yr 20 | Employed (% of adult-years) | Hours vs no response | Earnings response | Real wage earnings vs Baseline | Income Gini yr 20: disposable / incl. in-kind |');
        console.log('|---|---|---|---|---|---|---|---|---|');
        R.forEach(function(r, i){ console.log('| ' + rows[i].l + ' | ' + pinf(r.endoAnn) + ' | ' + r.pLev10.toFixed(3) + ' / ' + r.pLev20.toFixed(3) + ' | ' + (/^(cco|d19|d33|d19d33|hyb0|hyb1|ubi|nit|xc|top|topc|ubiP|nitP|xc0|xc7)$/.test(rows[i].k) ? '$' + r.realT.toFixed(3) : '—') +
          ' | ' + f1(r.emp) + ' | ' + sg(r.hrs*100) + '% | ' + sg(r.dE*100) + '% | ' + sg((r.Er/B.Er - 1)*100) + '% | ' + r.giniD.toFixed(3) + ' / ' + r.giniX.toFixed(3) + ' |'); });
        console.log('\nA5-4 Groups (d29): change vs Baseline in real resources per adult-year (%), person-year basket FGT0 (pt), year-20 wealth poverty (pt).');
        var GK = [['participants', 'gPart'], ['non-participants', 'gNon'], ['PTH members', 'gPth'], ['bottom third by year-0 wage', 'gLow'], ['top third by year-0 wage', 'gTop']];
        var gi = []; R.forEach(function(r, i){ if (i && /^(cco|d19|d19d33|hyb1|ubi|nit|groc|top|xc|ubiP|nitP)$/.test(rows[i].k)) gi.push(i); });
        console.log('| Design | ' + GK.map(function(g){ return g[0]; }).join(' | ') + ' |'); console.log('|---|' + GK.map(function(){ return '---|'; }).join(''));
        console.log('| Baseline resources $/adult-yr | ' + GK.map(function(g){ return $(B[g[1] + 'Res']); }).join(' | ') + ' |');
        gi.forEach(function(i){ var r = R[i]; console.log('| ' + rows[i].l + ' | ' + GK.map(function(g){ var b = B[g[1] + 'Res'], dr = r[g[1] + 'Res'] - b;
          return (dr >= 0 ? '+' : '-') + $(Math.abs(dr)) + ' (' + sg((r[g[1] + 'Res']/b - 1)*100, 1) + '%), ' + sg(r[g[1] + 'F0'] - B[g[1] + 'F0'], 1) + ', ' + sg(r[g[1] + 'W'] - B[g[1] + 'W'], 1); }).join(' | ') + ' |'); });
        if (!infl) console.log(D33_NOTE);
        console.log('  Not modeled (d29): public costs of poverty (crime, homelessness services, incarceration, emergency and institutional health care); group losses are gross of any saving.');
        /* JSON for the front door (A6): one record per row */
        JS[e] = {env:E[0], seeds:nT, agents:AG, targets:tg, rows:R.map(function(r, i){ var d2 = i ? tbDiff(R[i], B, 'fgt2') : null, dp = i ? tbDiff(R[i], B, 'fgt2PY') : null, d0 = i ? tbDiff(R[i], B, 'fgt0PY') : null;
          var worse = i ? grpCell(r, B).split(' | ')[1] : 'none';
          return {k:rows[i].k, m:rows[i].m || null, l:rows[i].l, cost:+r.cost.toFixed(0), tau:+(r.tauMean*100).toFixed(1), infl:+(r.endoAnn*100).toFixed(2),
            fgt0PY:+r.fgt0PY.toFixed(2), fgt2PY:+r.fgt2PY.toFixed(3), fgt2:+r.fgt2.toFixed(3), pyPoor:+r.pyPoor.toFixed(2), spell:+r.spellMean.toFixed(2), wpov:+r.pov.toFixed(1),
            d2:d2 ? [+d2.m.toFixed(2), +d2.lo.toFixed(2), +d2.hi.toFixed(2)] : null, dp:dp ? [+dp.m.toFixed(2), +dp.lo.toFixed(2), +dp.hi.toFixed(2)] : null, d0:d0 ? [+d0.m.toFixed(2), +d0.lo.toFixed(2), +d0.hi.toFixed(2)] : null,
            hrs:+(r.hrs*100).toFixed(2), giniD:+r.giniD.toFixed(3), tgt:+(r.tgt*100).toFixed(1), worse:worse,
            grp:GK.map(function(g){ return [g[0], Math.round(r[g[1] + 'Res'] - B[g[1] + 'Res']), +(r[g[1] + 'F0'] - B[g[1] + 'F0']).toFixed(1)]; })}; })};
      });
      if (JPATH){ var prev = {}; try { prev = JSON.parse(require('fs').readFileSync(JPATH, 'utf8')); } catch (x) {}
        Object.keys(JS).forEach(function(k){ prev[k] = JS[k]; }); prev._meta = {engine:(require('fs').readFileSync(require('path').join(__dirname, 'index.html'), 'utf8').match(/VERSION:'([^']+)'/) || [0, '?'])[1], cmd:'node harness.js testbed <seeds> a5 <env> --json=' + JPATH, written:new Date().toISOString().slice(0, 10)};
        require('fs').writeFileSync(JPATH, JSON.stringify(prev)); console.log('\nwrote ' + JPATH); }
    }
    tbSetG(svG); resetNR6(svT);
    console.log('\n(' + ((Date.now() - t0T)/60000).toFixed(1) + ' min)');
  }

  if (mode === 'frontdoor') {
    /* Session 8 (A6): node harness.js frontdoor <a5.json> [index.html]. Builds the front door's comparison from the testbed's a5
     * JSON (written by `testbed <seeds> a5 <envs> --json=<a5.json>`) and writes it into the page's #fd-data block. Reporting only:
     * no run, no engine change. Row order per environment and model: the Baseline; Compassionism; Compassionism with its two
     * unsourced mechanisms off (d19 octave raise + d33 damping; at the reference, with no inflation, the damping has no effect);
     * sensitivity rows (each mechanism alone, d26 hybrid at a = 0 and a = 1); then the comparators. */
    var fsF = require('fs'), pathF = require('path'), SRC = process.argv[3], PAGE = process.argv[4] || pathF.join(__dirname, 'index.html');
    var A = JSON.parse(fsF.readFileSync(SRC, 'utf8')), OUT = {_meta:{engine:A._meta ? A._meta.engine : '?', agents:500, written:A._meta ? A._meta.written : ''}, envs:{}};
    var ENVF = {ref:['Reference: Full Integration settings, no recessions, no inflation', FULL_INTEGRATION], adv:['Adverse Environment: reference settings with recessions, 2% inflation and AI automation', ADVERSE_REFERENCE],
      st:['Stress Test: the adverse environment with weaker settings (40% participation, $900 BU)', STRESS_TEST]};
    var GN = {participants:'participants', 'non-participants':'adults who chose not to take part',  /* session 11: participation is open to all; not taking part is a choice */
      'PTH members':'PTH members', 'bottom third by year-0 wage':'bottom third by wage', 'top third by year-0 wage':'top third by wage'};
    var FK = {part:'participants', non:'non-participants', PTH:'PTH members', low:'bottom third by year-0 wage', top:'top third by year-0 wage'};
    function mon(x){ return '<span style="white-space:nowrap">' + (x < 0 ? '\u2212$' : '+$') + Math.round(Math.abs(x)).toLocaleString('en-US') + ' a year</span>'; }
    function amt(l){ var m = l.match(/\$(\d[\d,]*\d)/); return m ? '$' + m[1] : ''; }
    function worse(r, w, cco){ if (!r.worse || r.worse === 'none') return 'No group'; var fl = {}; r.worse.split(', ').forEach(function(x){ var m = x.match(/^(\w+) \((\w+)\)$/); if (m) fl[FK[m[1]]] = m[2]; });
      var G = {}; r.grp.forEach(function(g){ G[g[0]] = g; }); function one(n){ var f = fl[n], g = G[n]; return GN[n] + (f.indexOf('r') >= 0 ? ' (' + mon(g[1]) + ')' : ' (more poverty)'); }
      var out = [];
      if (cco) Object.keys(GN).forEach(function(n){ if (fl[n]) out.push(one(n)); });
      else { if (fl.participants && fl['non-participants']){ var av = w*G.participants[1] + (1 - w)*G['non-participants'][1]; out.push('most adults (' + (av < 0 ? 'about ' + mon(av) : 'more poverty') + ')'); }
        ['bottom third by year-0 wage', 'top third by year-0 wage'].forEach(function(n){ if (fl[n]) out.push(one(n)); });
        if (!out.length) Object.keys(GN).forEach(function(n){ if (fl[n]) out.push(one(n)); }); }
      var s0 = out.join('; '); return s0.charAt(0).toUpperCase() + s0.slice(1); }
    Object.keys(ENVF).forEach(function(e){ if (!A[e]) return; var X = A[e], w = ENVF[e][1].partRate, rows = {};
      function find(k, m){ return X.rows.filter(function(r){ return r.k === k && (m === null ? true : r.m === m); })[0]; }
      /* Session 11 (d45): two views. 'rows' (equal cost): the basic income, NIT and asset endowment matched to Compassionism's cost.
       * 'prop' (proposed size): each comparator at its proposers' size. Grocery and X-Cents run at their own cost in both, and the
       * Compassionism rows are the same in both. Each view keeps the Baseline first and the mechanisms-off row directly beneath Compassionism. */
      var prop = {};
      ['engine', 'framework'].forEach(function(m){ var C = m === 'engine' ? 'Compassionism, as coded' : 'Compassionism, as specified on the Hub';
        function build(view){ var L = [];
        function add(k, r, label, o){ if (!r) return; o = o || {}; var cco = /^(cco|corr|d19|d33|hyb0|hyb1|top|topc)$/.test(k);
          L.push({k:k, label:label, note:o.note || '', sens:!!o.sens, cost:r.cost, tau:r.tau, infl:r.infl, dp:r.dp, d2:r.d2, fgt2PY:r.fgt2PY, fgt2:r.fgt2, f0:r.fgt0PY, hrs:r.hrs, worse:k === 'base' ? '' : worse(r, w, cco)}); }
        add('base', find('base', null), 'No program (Baseline)');
        add('cco', find('cco', m), C);
        var corr = find('d19d33', m);
        if (corr) add('corr', corr, C + ', without its two theoretical mechanisms', {note:'octave wage raise and PTF/PTH inflation damping off (theoretical, yet to be empirically tested)'});
        else add('corr', find('d19', m), C + ', without its two theoretical mechanisms', {note:'octave wage raise off (theoretical, yet to be empirically tested); with no inflation the damping has no effect'});
        var tp = find('top', m), tc = find('topc', m);
        if (tp) add('top', tp, C + ', with a needs-based top-up', {note:'same cost; a tenth of the flat allowance moved to extra BU for low earners, reduced by 50 cents per dollar earned' + (tc && tc.dp ? '; with the two theoretical mechanisms off: ' + (tc.dp[0] > 0 ? '+' : '\u2212') + Math.abs(tc.dp[0]).toFixed(2) : '')});
        if (corr){ add('d19', find('d19', m), 'octave wage raise off only', {sens:true}); add('d33', find('d33', m), 'inflation damping off only', {sens:true}); }
        add('hyb0', find('hyb0', m), 'conversion rewards paid as new money, no matching output (a = 0)', {sens:true, note:'transfers still paid by the contribution'});
        add('hyb1', find('hyb1', m), 'conversion rewards paid as new money, fully matched by new output (a = 1)', {sens:true, note:'assumes H1, which the model cannot test'});
        if (view === 'cost'){ var u = find('ubi', m), n = find('nit', m), en = find('endow', m);
          if (u) add('ubi', u, 'Basic income, ' + amt(u.l) + ' a year to every adult', {note:'same cost as the Compassionism row'});
          if (n) add('nit', n, 'Negative income tax, ' + amt(n.l) + ' guarantee, 50% phase-out', {note:'same cost; means-tested'});
          if (en) add('endow', en, 'Asset endowment, ' + amt(en.l) + ' once to adults with under $25,000', {note:'same cost; baby-bond-style, but the model has no children'}); }
        else {
          add('ubi', find('ubiP', null), 'Basic income, $12,000 a year to every adult', {note:'its proposed size: $1,000 a month'});
          add('nit', find('nitP', null), 'Negative income tax, $15,960 guarantee, 50% phase-out', {note:'its proposed size: the guarantee at the 2026 poverty guideline for one adult'});
          add('endow', find('endowP', null), 'Stakeholder grant, $154,594 once to adults with under $25,000', {note:'its proposed size: $80,000 in 1999 dollars; the model has no young adults, so it goes to adults with little wealth'}); }
        add('groc', find('groc', null), 'Public grocery network at full scale, 15% off food for every adult', {note:'its own cost; enough stores to serve everyone'});
        add('grocP', find('grocP', null), 'Public grocery network as planned: five stores', {note:'its own cost; serves about 0.5% of shoppers'});
        add('xc', find('xc', null), 'X-Cents: the adult exchange plus Power of 1', {note:'its own cost; one day a week, coins buy food at $1 each'});
        add('xc0', find('xc0', null), 'X-Cents adult exchange only, $3,614 a year', {sens:true});
        add('xcH', find('xcH', null), 'X-Cents with Power of 1 on food and housing', {sens:true, note:'assumes landlords and utilities accept coins at $1 on the designated day'});
        return L; }
        rows[m] = build('cost'); prop[m] = build('prop'); });
      OUT.envs[e] = {name:ENVF[e][0], seeds:X.seeds, rows:rows, prop:prop, cmd:'node harness.js testbed ' + X.seeds + ' a5 ' + e,
        caption:'Tax-financed: each design is paid for by a flat contribution on wages set to cover its cost. Shaded row: the Compassionism design with its two theoretical mechanisms, yet to be empirically tested, switched off. Worse off: each group is compared with itself under no program, and the losses come from the contribution that pays for each design; under Compassionism they fall mainly on adults who chose not to take part, who pay the contribution and receive no BU. Participation is open to every adult; in the model each adult\'s choice is set at the start and kept for 20 years. The comparison runs on the testbed\'s profile, which the live scenarios do not use, so their figures differ; among its differences, PTH cuts housing costs only, discounts skip the tax share of the basket, wages follow prices, and adults adjust how much they work.' +
          (ENVF[e][1].inflRate > 0 ? ' Amounts in the labels are nominal. With 2% inflation, below the 5% cost-of-living trigger, a dollar of cash is worth 0.686 year-1 dollars by year 20, so the costs, which are in year-1 dollars, are lower.' : '')};
    });
    var html = fsF.readFileSync(PAGE, 'utf8'), re = /(<script type="application\/json" id="fd-data">)[\s\S]*?(<\/script>)/;
    if (!re.test(html)) throw new Error('frontdoor: no #fd-data block in ' + PAGE);
    html = html.replace(re, function(m0, a, b){ return a + JSON.stringify(OUT).replace(/</g, '\\u003c') + b; });
    fsF.writeFileSync(PAGE, html);
    console.log('frontdoor: wrote ' + Object.keys(OUT.envs).join(', ') + ' (' + JSON.stringify(OUT).length + ' bytes) into ' + PAGE);
  }

  if (mode === 'v421') {
    /* The investigation behind CONTRIBUTING.md's v4.21 Release Notes: why several v4.19/v4.20
     * figures read counter-intuitively. Sections: hump | margin | neutralbu | relief | lines | ha42 | all. */
    CFG.WEALTH_FLOOR = -10000;
    var nQ = parseInt(process.argv[3] || '200', 10), secQ = process.argv[4] || 'all';
    var CALM = {active:false, incomeMultiplier:1, yearsLeft:0};
    function popFor(P, s){ RNG = mulberry32(s + 700003); return makeLatentPopulation(P.nAgents).map(function(l){ return instantiateAgent(l, P); }); }
    function poorB(a, P){ return agentBLEI(a, P.bu, P.ccoOn, P.pth, P.szh, P.szhCoh, P.ptf) < CFG.BLEI_PRECARIOUS_MAX; }
    function poorN(a){ return agentBLEI(a, 0, false, false, false, 0, false) < CFG.BLEI_PRECARIOUS_MAX; }
    if (secQ === 'hump' || secQ === 'all'){
      var YQ = 40, PQ = Object.assign({}, FULL_INTEGRATION, {years:YQ}), tr = [], cells = {}, tot = 0, trans = {pp:0, pn:0, np:0, nn:0};
      for (var yq = 0; yq <= YQ; yq++) tr.push({all:0, neu:0, part:0, non:0, wpov:0});
      for (var sq = 1; sq <= nQ; sq++){
        var agQ = popFor(PQ, sq), p0 = agQ.map(poorN), nq = agQ.length;
        var recQ = function(y){ var t = tr[y], a = 0, ne = 0, pa = 0, pn = 0, no = 0, nn = 0, wp = 0;
          agQ.forEach(function(x){ var b = poorB(x, PQ); a += b; ne += poorN(x); if (x.inCCO){ pa += b; pn++; } else { no += b; nn++; } wp += x.wealth < CFG.POVERTY_LINE; });
          t.all += a/nq/nQ*100; t.neu += ne/nq/nQ*100; t.part += pa/pn/nQ*100; t.non += no/nn/nQ*100; t.wpov += wp/nq/nQ*100; };
        recQ(0); RNG = mulberry32(sq);
        for (var y2 = 0; y2 < YQ; y2++){ runYear(agQ, y2, PQ, CALM); recQ(y2+1);
          if (y2+1 === 20) agQ.forEach(function(x, i){ var b = poorB(x, PQ), g = (x.inCCO ? 'CCO participant' : 'non-participant') + (x.inPTH ? ', PTH member' : ', not in PTH'); tot++;
            cells['n|'+g] = (cells['n|'+g] || 0) + 1; if (b){ cells['p|'+g] = (cells['p|'+g] || 0) + 1; cells.poor = (cells.poor || 0) + 1; if (x.wealth <= CFG.WEALTH_FLOOR + 1e-6) cells.floor = (cells.floor || 0) + 1; if (x.yrWageUSD + (x.yrConvUSD || 0) < x.yrCostUSD) cells.deficit = (cells.deficit || 0) + 1; }
            trans[(p0[i] ? 'p' : 'n') + (b ? 'p' : 'n')]++; }); }
      }
      console.log('=== BLEI poverty over 40 years, Full Integration: seeds 1-' + nQ + ', ' + AG + ' agents ===');
      console.log('year | BLEI poverty (scenario rules) | (policy-neutral rules) | CCO participants | non-participants | wealth poverty');
      [0,1,2,3,5,7,10,15,20,22,24,25,30,35,40].forEach(function(y){ var t = tr[y]; console.log(y + ' | ' + [t.all, t.neu, t.part, t.non, t.wpov].map(function(v){ return v.toFixed(1); }).join(' | ')); });
      var cross = null; for (var y3 = 1; y3 <= YQ; y3++){ if (tr[y3].all < tr[0].neu && tr[y3-1].all >= tr[0].neu){ cross = y3; } }
      console.log('first year after the peak at or below the year-0 policy-neutral level (' + tr[0].neu.toFixed(1) + '%): year ' + cross);
      console.log('Year 20, BLEI poverty by group:');
      Object.keys(cells).filter(function(k){ return k.indexOf('n|') === 0; }).sort().forEach(function(k){ var g = k.slice(2); console.log('  ' + g + ': ' + ((cells['p|'+g] || 0)/cells[k]*100).toFixed(1) + '% (population share ' + (cells[k]/tot*100).toFixed(1) + '%, contributes ' + ((cells['p|'+g] || 0)/tot*100).toFixed(2) + ' pp)'); });
      console.log('  of the BLEI-poor at year 20: at the wealth floor ' + (cells.floor/cells.poor*100).toFixed(1) + '%, cash deficit in year 20 ' + (cells.deficit/cells.poor*100).toFixed(1) + '%');
      console.log('  year 0 (policy-neutral) -> year 20: poor at both ' + (trans.pp/tot*100).toFixed(2) + '%, poor at year 0 only ' + (trans.pn/tot*100).toFixed(2) + '%, poor at year 20 only ' + (trans.np/tot*100).toFixed(2) + '%');
      console.log('  CCO+PTH floor: one month of BU food value (BU x 990/1200) / CCO_PTH_DAILY_COST = ' + (FULL_INTEGRATION.bu*990/1200/CFG.CCO_PTH_DAILY_COST).toFixed(1) + ' days at $' + FULL_INTEGRATION.bu + '; >= 30 days from BU $' + Math.ceil(30*CFG.CCO_PTH_DAILY_COST*1200/990));
    }
    if (secQ === 'margin' || secQ === 'all'){
      console.log('=== Excess recession distress vs how many participants are near the margin: seeds 1-' + nQ + ', ' + AG + ' agents ===');
      console.log('environment | participants in distress, calm arm (recession years) | within one recession of distress | excess distress (pp) | excess as share of calm distress');
      [['Full Integration + recessions', Object.assign({}, FULL_INTEGRATION, {shock:true})], ['Adverse Environment', ADVERSE_REFERENCE], ['CCO Only + recessions', Object.assign({}, CCO_ONLY, {shock:true})], ['Stress Test', STRESS_TEST]].forEach(function(c){
        var P = c[1], dC = 0, band = 0, ex = 0, n = 0;
        for (var s = 1; s <= nQ; s++){
          var rp = buildRecessionPath(P.years, s), calmP = Object.assign({}, P, {shock:false});
          var a1 = popFor(P, s), a2 = popFor(P, s), p1 = a1.filter(function(a){ return a.inCCO; }), p2 = a2.filter(function(a){ return a.inCCO; });
          var R1 = mulberry32(s), R2 = mulberry32(s);
          for (var y = 0; y < P.years; y++){
            RNG = R1; runYear(a1, y, calmP, CALM); RNG = R2; runYear(a2, y, P, rp[y]);
            if (rp[y].active){ var L = 1 - rp[y].incomeMultiplier, d = 0, b = 0;
              p1.forEach(function(a){ var inc = a.yrWageUSD + (a.yrConvUSD || 0), h = inc + Math.max(0, a.yrWealthStartUSD) - a.yrCostUSD; if (h < 0) d++; else if (h < L*inc) b++; });
              dC += d/p1.length; band += b/p1.length; ex += housingDistressOf(p2) - housingDistressOf(p1); n++; }
          }
        }
        console.log(c[0] + ' | ' + (dC/n*100).toFixed(1) + '% | ' + (band/n*100).toFixed(1) + '% | ' + (ex/n*100).toFixed(2) + ' | ' + (ex/dC*100).toFixed(0) + '%');
      });
    }
    if (secQ === 'neutralbu' || secQ === 'all'){
      console.log('=== Shock-neutral multiplier vs BU amount: Full Integration + recessions, seeds 1-' + nQ + ', ' + AG + ' agents ===');
      console.log('BU | no stabilizer (pp) | neutral multiplier | extra BU at neutrality ($/month) | extra relief (% of basket)');
      [900, 1200, 1500, 1800].forEach(function(bu){
        var st = shockStudy(Object.assign({}, FULL_INTEGRATION, {shock:true, bu:bu, stab:false}), nQ), pts = st.points, lo = null, hi = null;
        pts.forEach(function(q){ if (q.partPP > 0){ if (!lo || q.m > lo.m) lo = q; } else if (!hi || q.m < hi.m) hi = q; });
        var mu = lo && hi ? lo.m + (hi.m - lo.m)*lo.partPP/(lo.partPP - hi.partPP) : st.neutral.m;
        console.log('$' + bu + ' | ' + st.none.partPP.toFixed(2) + ' | x' + st.neutral.m.toFixed(2) + ' (x' + mu.toFixed(3) + ' unrounded) | $' + Math.round((mu - 1)*bu) + ' | ' + (CFG.CCO_RELIEF_AT_REF*(mu - 1)*bu/CFG.CCO_RELIEF_REF_BU*100).toFixed(1) + '%');
      });
    }
    if (secQ === 'relief' || secQ === 'all'){
      var ADVC = Object.assign({}, ADVERSE_REFERENCE, {shock:false});
      console.log('=== CCO relief share under inflation (Adverse Environment settings, recessions off, seed 1): a participant outside PTF and PTH, years 1 / 5 / 10 / 15 / 20 ===');
      [['v4.20, no COLA', true, {}], ['v4.20, COLA', true, {cola:true, colaThresh:0}], ['v4.21, no COLA', false, {}], ['v4.21, COLA', false, {cola:true, colaThresh:0}]].forEach(function(v){
        RELIEF_PRICE_LEGACY = v[1]; var P = Object.assign({}, ADVC, v[2]), ag = popFor(P, 1), out = []; RNG = mulberry32(1);
        for (var y = 0; y < P.years; y++){ runYear(ag, y, P, CALM); var a = ag.filter(function(x){ return x.inCCO && !x.inPTF && !x.inPTH; })[0]; out.push(1 - a.yrCostUSD/a.yrBasketUSD); }
        console.log(v[0] + ': ' + [0,4,9,14,19].map(function(i){ return (out[i]*100).toFixed(1) + '%'; }).join(' / '));
      });
      RELIEF_PRICE_LEGACY = false;
      console.log('=== v4.20 vs v4.21 wherever inflation and CCO are both on: seeds 1-' + nQ + ', ' + AG + ' agents (final year) ===');
      console.log('scenario | version | wealth poverty % | BLEI poverty % | basket poverty (net) % | housing distress % | extreme /10k | median wealth $ | median BLEI d');
      [['Adverse Environment', ADVERSE_REFERENCE], ['Stress Test', STRESS_TEST], ['CCO Only, adverse environment', ccoOnlyFor(ADVERSE_REFERENCE)],
       ['Adverse Environment + COLA', Object.assign({}, ADVERSE_REFERENCE, {cola:true, colaThresh:0})], ['Adverse Environment at 5%', Object.assign({}, ADVERSE_REFERENCE, {inflRate:0.05})],
       ['Adverse Environment at 5% + COLA', Object.assign({}, ADVERSE_REFERENCE, {inflRate:0.05, cola:true, colaThresh:0})], ['Full Integration at 5.5%', Object.assign({}, FULL_INTEGRATION, {inflRate:0.055})],
       ['Full Integration at 5.5% + COLA', Object.assign({}, FULL_INTEGRATION, {inflRate:0.055, cola:true, colaThresh:0})], ['Full Integration @3%', Object.assign({}, FULL_INTEGRATION, {inflRate:0.03})]].forEach(function(c){
        [true, false].forEach(function(leg){ RELIEF_PRICE_LEGACY = leg; var rs = runMany(c[1], nQ); RELIEF_PRICE_LEGACY = false;
          console.log(c[0] + ' | ' + (leg ? 'v4.20' : 'v4.21') + ' | ' + mean(col(rs,'pov')).toFixed(2) + ' | ' + mean(col(rs,'bleiPovPct')).toFixed(2) + ' | ' + f1(mean(col(rs,'basketPov'))) + ' | ' + f1(mean(col(rs,'distress'))) + ' | ' + f1(mean(col(rs,'epTotal'))*100) + ' | $' + Math.round(mean(col(rs,'wealth'))).toLocaleString() + ' | ' + Math.round(mean(col(rs,'bleiMed')))); });
      });
    }
    if (secQ === 'lines' || secQ === 'all'){
      console.log('=== Poverty lines under inflation (measurement only): seeds 1-' + nQ + ', ' + AG + ' agents ===');
      console.log('scenario | final price index | wealth poverty, nominal $25,000 | $25,000 in year-0 dollars | BLEI poverty, year-0 daily cost | current daily cost');
      [['Baseline @3% (shipped comparator)', BASELINE], ['Adverse Environment (2%)', ADVERSE_REFERENCE], ['Stress Test (2%)', STRESS_TEST], ['Full Integration @3%', Object.assign({}, FULL_INTEGRATION, {inflRate:0.03})], ['Full Integration @0% (reference)', FULL_INTEGRATION]].forEach(function(c){
        var P = c[1], acc = {P:0, wn:0, wr:0, bn:0, br:0};
        for (var s = 1; s <= nQ; s++){ var ag = popFor(P, s), rp = P.shock ? buildRecessionPath(P.years, s) : null; RNG = mulberry32(s);
          for (var y = 0; y < P.years; y++) runYear(ag, y, P, rp ? rp[y] : CALM);
          var Pi = ag[0].yrBasketUSD/CFG.LIVING_WAGE_ANNUAL, n = ag.length; acc.P += Pi/nQ;
          ag.forEach(function(a){ var d = agentBLEI(a, P.bu, P.ccoOn, P.pth, P.szh, P.szhCoh, P.ptf); acc.wn += (a.wealth < CFG.POVERTY_LINE)/n/nQ*100; acc.wr += (a.wealth < CFG.POVERTY_LINE*Pi)/n/nQ*100; acc.bn += (d < 30)/n/nQ*100; acc.br += (d/Pi < 30)/n/nQ*100; }); }
        console.log(c[0] + ' | ' + acc.P.toFixed(3) + ' | ' + acc.wn.toFixed(1) + ' | ' + acc.wr.toFixed(1) + ' | ' + acc.bn.toFixed(1) + ' | ' + acc.br.toFixed(1));
      });
    }
    if (secQ === 'ha42' || secQ === 'all'){
      console.log('=== Seed 42, High Automation: the v4.20 regression row, split into its two steps ===');
      var saveS = CFG.AUTO_HIGH_SHARE, rowHA = function(l){ var x = runScenario(HIGH_AUTOMATION, 42); console.log(l + ': ' + x.pov + '% / $' + x.wealth.toLocaleString() + ' / ' + x.bleiMed + 'd'); };
      AUTOMATION_SAMPLER_LEGACY = true; CFG.AUTO_HIGH_SHARE = 0.47; rowHA('v4.19 (legacy sampler, share 0.47)');
      AUTOMATION_SAMPLER_LEGACY = false; rowHA('new sampler, share 0.47 (new population realisation only)');
      CFG.AUTO_HIGH_SHARE = 0.63; rowHA('new sampler, share 0.63 (v4.20 and v4.21)');
      var down = 0; for (var s4 = 1; s4 <= nQ; s4++){ CFG.AUTO_HIGH_SHARE = 0.47; var a4 = runScenario(HIGH_AUTOMATION, s4).pov; CFG.AUTO_HIGH_SHARE = 0.63; if (runScenario(HIGH_AUTOMATION, s4).pov < a4) down++; }
      CFG.AUTO_HIGH_SHARE = saveS;
      console.log('seeds 1-' + nQ + ', same sampler: wealth poverty lower at share 0.63 than at 0.47 in ' + down + ' seeds');
    }
  }
}
