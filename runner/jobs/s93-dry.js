#!/usr/bin/env node
/* S93 part 2 (Nov 21, 2026; research-update prereg/2026-11-s90-private-price-at-sale.md, Amendment 3 section D item 2): the dry run of every rerun
 * job on the release engine, before any rerun is dispatched. Run by the run-study workflow: its "seed range" 1-57 indexes units, one unit per shard.
 *   units 1-54: job x cell. Jobs (in this order): r2.js --part=M, --part=S, --part=F, --part=B, s82.js, s85.js, s85.js --sec, s94.js, s100.js;
 *               cells (in this order): ref 20, ref 40, adv 20, adv 40, str 20, str 40. Each runs the job exactly as its published run.txt records
 *               (--procs=4 and, for r2.js, --gzip), seeds 1-2, every row, with every call of the harness's tbStudy replaced by acctDrawCheck on the
 *               same rows, seeds and study options: the money accounts (MODEL_SPEC section 11), eight main-stream draws per adult-year and finite
 *               outputs, per call. acctDrawCheck returns tbStudy's own result (reporting only), so the job's output is the run's seeds 1-2.
 *   unit 55:    every job's --check (the design against its preregistration).
 *   unit 56:    r2.js --selftest.      unit 57: s82.js --selftest.
 * The wrapper reaches child processes (the jobs' --procs) through NODE_OPTIONS=--require. This script changes no job script and no engine line.
 *   node RESULTS/runner/jobs/s93-dry.js --seeds=I-I --out=FILE      (in a clean checkout of the engine commit)
 * FILE: _meta (seeds [I, I], the engine manifest, the unit, its command, exit code, one acctDrawCheck summary per call, pass); the job's own output
 * file is kept beside it, gzipped, as FILE without .json plus .job.json.gz. The shard exits 0 whatever the checks find (the record is the file);
 * it exits 1 only if it cannot write the record. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), zlib = require('zlib'), os = require('os');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const JOBS = [['r2.js', ['--part=M', '--gzip']], ['r2.js', ['--part=S', '--gzip']], ['r2.js', ['--part=F', '--gzip']], ['r2.js', ['--part=B', '--gzip']],
  ['s82.js', []], ['s85.js', []], ['s85.js', ['--sec']], ['s94.js', []], ['s100.js', []]];
const CELLS = [['ref', 20], ['ref', 40], ['adv', 20], ['adv', 40], ['str', 20], ['str', 40]];
const CHECKS = ['r2.js', 's82.js', 's85.js', 's94.js', 's100.js'];

/* ---- the preloaded wrapper (NODE_OPTIONS=--require this file, S93_DRY_LOG set) ---- */
if (process.env.S93_DRY_LOG && require.main !== module) {
  const hp = path.join(process.cwd(), 'harness.js');
  if (fs.existsSync(hp)) {
    const H = require(hp), t0 = H.tbStudy;
    H.tbStudy = function (cfgs, N, P, so, lo) {
      if (lo !== undefined && lo !== 1) throw new Error('s93-dry: the dry run uses seeds from 1 (got ' + lo + ')');
      const A = H.acctDrawCheck(cfgs, N, P, so);
      fs.appendFileSync(process.env.S93_DRY_LOG, JSON.stringify({pid: process.pid, rows: cfgs.length, seeds: N, years: P.years, adults: P.nAgents,
        pass: A.pass, acct: {n: A.acct.n, nFail: A.acct.nFail, byId: A.acct.byId, fails: A.acct.fails}, draws: A.draws, nonFinite: A.nonFinite.slice(0, 10)}) + '\n');
      return A.R;
    };
    H.tbStudy.unwrapped = t0;
  }
  return;
}

/* ---- the shard ---- */
const m = /^(\d+)-(\d+)$/.exec(arg('seeds', '')), out = arg('out', '');
if (!m || m[1] !== m[2] || +m[1] < 1 || +m[1] > 57 || !out) { console.error('usage: s93-dry.js --seeds=I-I --out=FILE   (I in 1..57)'); process.exit(1); }
const I = +m[1], t0 = Date.now(), here = __dirname, tmp = fs.mkdtempSync(path.join(process.env.RUNNER_TEMP || os.tmpdir(), 's93dry-'));
const H = require(path.join(process.cwd(), 'harness.js'));
const meta = {what: 'S93 part 2 dry run on the release engine (research-update prereg/2026-11-s90-private-price-at-sale.md, Amendment 3 D2)', seeds: [I, I],
  manifest: H.runManifest(), unit: null, commands: [], exits: [], calls: [], pass: null};
const run = (job, a, dryLog) => {
  const cmd = ['node', 'runner/jobs/' + job].concat(a.map(x => x.startsWith('--out=') ? '--out=FILE' : x)).join(' ');
  const env = Object.assign({}, process.env);
  if (dryLog) { env.S93_DRY_LOG = dryLog; env.NODE_OPTIONS = ((env.NODE_OPTIONS || '') + ' --require ' + __filename).trim(); }
  const r = cp.spawnSync(process.execPath, [path.join(here, job)].concat(a), {stdio: ['ignore', 'inherit', 'inherit'], env});
  meta.commands.push(cmd); meta.exits.push(r.status === null ? 'signal ' + r.signal : r.status);
  console.error('[s93-dry] ' + cmd + ' exited ' + meta.exits[meta.exits.length - 1]);
  return r.status;
};
let job = null;
if (I <= 54) {
  const [j, extra] = JOBS[Math.floor((I - 1)/6)], [env, years] = CELLS[(I - 1) % 6], log = path.join(tmp, 'calls.jsonl'), jf = path.join(tmp, 'job.json');
  meta.unit = {job: j, args: extra, env, years, seeds: '1-2'};
  run(j, extra.concat(['--env=' + env, '--years=' + years, '--procs=4', '--seeds=1-2', '--out=' + jf]), log);
  if (fs.existsSync(log)) meta.calls = fs.readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
  if (fs.existsSync(jf)) job = fs.readFileSync(jf);
  meta.pass = meta.exits[0] === 0 && meta.calls.length > 0 && meta.calls.every(c => c.pass) && !!job;
} else if (I === 55) {
  meta.unit = {checks: CHECKS.map(j => j + ' --check')};
  CHECKS.forEach(j => run(j, ['--check']));
  meta.pass = meta.exits.every(x => x === 0);
} else {
  const j = I === 56 ? 'r2.js' : 's82.js';
  meta.unit = {selftest: j};
  run(j, ['--selftest']);
  meta.pass = meta.exits[0] === 0;
}
meta.nCalls = meta.calls.length; meta.nCallsFailing = meta.calls.filter(c => !c.pass).length;
fs.mkdirSync(path.dirname(path.resolve(out)), {recursive: true});
fs.writeFileSync(out, JSON.stringify({_meta: meta}));
if (job) fs.writeFileSync(out.replace(/\.json$/, '') + '.job.json.gz', zlib.gzipSync(job, {level: 9}));
const secs = (Date.now() - t0)/1000;
fs.writeFileSync(out.replace(/\.json$/, '') + '.timing.json', JSON.stringify({unit: I, seconds: +secs.toFixed(2), secondsPerSeed: +secs.toFixed(2), peakRssMB: null, node: process.version}));
console.error('[s93-dry] unit ' + I + ': ' + (meta.pass ? 'PASS' : 'FAIL') + ' (' + meta.nCalls + ' runs checked, ' + meta.nCallsFailing + ' failing) in ' + secs.toFixed(0) + ' s');
