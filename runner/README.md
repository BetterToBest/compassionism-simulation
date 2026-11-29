# The study job scripts

These are the scripts that ran the simulation's 500-seed studies. Each one is a Node program run from an engine checkout: it takes an environment, a horizon and a seed range, runs every row of its study's design, and writes one JSON file of per-seed values (the "shard" files in the published results folders).

## Where they come from

The scripts were first kept in a separate results repository, which GitHub disabled on November 26, 2026. They were recovered from a session clone and published in the study results record on Zenodo as `runner.tar.gz` (DOI 10.5281/zenodo.24615619, and every later version of that record). The files here, except `vm/` (added later), are that archive unpacked, byte for byte: the archive's SHA-256 is `a20c12d6e2e9bb0931f9bd08e55b6564d0d9a90128d08537096247761389b799` (also in `data/results-manifest.json`, under `code`). They are the state of the scripts on November 23, 2026. Their comments still describe the old setup (paths such as `RESULTS/runner/jobs/...` and the workflow that ran them); the commands themselves are unchanged.

## How to run one

1. Read the results folder's `run.txt`. It names the engine commit and the command each shard ran.
2. Make a clean copy of the engine at that commit (for example `git worktree add ../engine-COMMIT COMMIT`, or `git archive COMMIT index.html harness.js package.json data dev/tools` into an empty folder).
3. Put this `runner/` folder inside that copy and run the command from the copy's top folder, with the seed range you want, for example:

   `node runner/jobs/r2.js --part=M --env=ref --years=20 --procs=4 --seeds=1-5 --out=check.json`

4. Compare with the published shards, every row, key and seed, exactly: `node dev/tools/sample_compare.js check.json shard-0000.json.gz` (run from a checkout of this repository; it matches values by seed number, so a few seeds can be checked against a shard of many). `runner/compare-shards.js` compares two files that hold the same seeds.

Studies run on the session machine or on a paid machine with a recorded cost decision. **None runs on GitHub Actions**, and this folder holds no workflow. `vm/run-shards.sh` runs a whole study folder on any Linux machine (Node at the pinned version, a clean engine checkout, the shard checks, `run.txt` and `SHA256SUMS`); see `vm/README.md`.

## What is here

- `jobs/*.js`: one script per study (the round-two readings, the supply and indexing study, the round-two screen, the programme pilots and their full runs, the backing, shock, security and levers studies, the yardstick and series studies, the private price at the sale, and the later release runs). Each script's header says which preregistration it follows and how it is run.
- `jobs/beforeit/`: the Julia environment for the comparison with the BeforeIT model.
- `check-shards.js`, `compare-shards.js`, `s93-checks.js`: checks on a finished folder, an exact comparison of two shard files, and the checks run before any figure of a rerun is read.

## How they were checked

Each script was run again on its own engine for a sample of seeds and compared with the published per-seed values, key by key. The results are listed in `CHECKS.md` in this folder.
