# Running a study on any Linux machine

`run-shards.sh` runs a study's shards on a plain x86-64 Linux machine: the session machine, a rented machine (RunPod) or any other server whose terms allow long batch computing. It does not use GitHub Actions, and no study may run there.

What it does, in order:

1. Uses Node 22.22.0, the version the checks and the published studies used. If the machine has another version, it downloads 22.22.0 from nodejs.org and checks the download against the SHA-256 that nodejs.org publishes (pinned in the script).
2. Makes a clean checkout of the engine commit, puts this repository's `runner/` beside it (unless that commit carries its own), and refuses to run if any tracked file differs.
3. Cuts the seed range into the requested number of contiguous shards and runs them one after another. Each shard uses the machine's cores through the job's own `--procs`. A hard time limit (`--hours`, default 11) stops the whole run, and a shard stopped by it is reported and not kept.
4. Checks the folder with `runner/check-shards.js` (each file covers exactly its seed range, records the engine commit and a clean engine, one value per seed), and fails if any job records `_meta.pass` as false.
5. Compresses the shard files as the published folders hold them, writes `run.txt` (engine, job scripts, machine, command, checks, result) and `SHA256SUMS`, and checks the sums.

It exits 0 only if every check passed. Deposit the folder with `dev/tools/deposit.py` afterwards, and compare it with any published folder of the same engine and command using `dev/tools/sample_compare.js`.

## Example

The published folder `r2-m-ref-20-50bc51d` holds one shard of seeds 1-500. To run it again:

```
runner/vm/run-shards.sh --engine=50bc51d1d551697232fdaa74421325ce66432de6 --study=r2-m-ref-20-50bc51d \
  --seeds=1-500 --shards=1 --out=../r2-m-ref-20-50bc51d \
  --cmd='node runner/jobs/r2.js --env=ref --years=20 --part=M --procs=4'
node dev/tools/sample_compare.js ../r2-m-ref-20-50bc51d/shard-0000.json.gz PUBLISHED/shard-0000.json.gz
```

`--cmd` is the per-shard command from the folder's `run.txt`, without `--seeds`, `--out` and `--gzip` (the runner adds the first two and compresses the files itself). Set `WORK=DIR` to keep the downloaded Node and the engine checkout between runs.

## On a rented machine (RunPod)

Every paid batch first gets a cost decision with its estimate, and nothing paid runs before that decision is answered.

1. In the RunPod console, deploy a CPU pod (any Ubuntu image with `git`, `curl` and `python3`), with HTTP port 8000 exposed. The console shows the hourly price before you deploy.
2. In the pod's web terminal:

   ```
   git clone --depth 1 https://github.com/BetterToBest/compassionism-simulation && cd compassionism-simulation
   runner/vm/run-shards.sh ...the options above... ; cd .. && python3 -m http.server 8000
   ```

3. The session then fetches the folder from the pod's address (`https://POD_ID-8000.proxy.runpod.net/`), checks `SHA256SUMS`, and compares it with the published shards.
4. Stop and delete the pod in the console as soon as the files are fetched. A stopped pod still bills for its disk.
