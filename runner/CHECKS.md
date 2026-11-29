# How the job scripts were checked (Nov 29, 2026)

Each script in this folder was run again on the engine commit of a published results folder, for a sample of seeds, with that folder's own command (from its `run.txt`). Its output was compared with the published shards, every row, key and seed, exactly (`dev/tools/sample_compare.js`). The published shards were made on GitHub's machines (most likely AMD processors: a build for AMD Zen 3 reproduces their outside-engine digits); these reruns ran on an Intel machine. The simulation engine gave identical digits on both.

**Result: every script reproduces its published values; none had to be rebuilt.** 79 folders were compared value by value, 4,903,877 values in all, and every one is equal. Two exceptions are listed at the end of the second table: the outside engine (BeforeIT, written in Julia), which does not repeat a run exactly on another processor and was checked by its estimates; and one early pilot whose engine is older than the script.

## The studies the audit of the record studies reruns

Seeds 1-5, except the round-two screen (seeds 1-2: one whole published shard, every design point).

| Published folder | Script | Engine | Seeds | Rows | Values compared | Result |
|---|---|---|---|---|---|---|
| `r2-m-ref-20-104691f` | `r2.js` | `104691f` | 1-5 | 6 | 29310 | equal |
| `r2-m-ref-40-104691f` | `r2.js` | `104691f` | 1-5 | 6 | 29310 | equal |
| `r2-m-adv-20-104691f` | `r2.js` | `104691f` | 1-5 | 6 | 29310 | equal |
| `r2-m-adv-40-104691f` | `r2.js` | `104691f` | 1-5 | 6 | 29310 | equal |
| `r2-m-str-20-104691f` | `r2.js` | `104691f` | 1-5 | 6 | 29310 | equal |
| `r2-m-str-40-104691f` | `r2.js` | `104691f` | 1-5 | 6 | 29310 | equal |
| `r2-b-ref-20-104691f` | `r2.js` | `104691f` | 1-5 | 3 | 14655 | equal |
| `r2-b-ref-40-104691f` | `r2.js` | `104691f` | 1-5 | 3 | 14655 | equal |
| `r2-b-adv-20-104691f` | `r2.js` | `104691f` | 1-5 | 3 | 14655 | equal |
| `r2-b-adv-40-104691f` | `r2.js` | `104691f` | 1-5 | 3 | 14655 | equal |
| `r2-b-str-20-104691f` | `r2.js` | `104691f` | 1-5 | 3 | 14655 | equal |
| `r2-b-str-40-104691f` | `r2.js` | `104691f` | 1-5 | 3 | 14655 | equal |
| `r2-s-ref-20-104691f` | `r2.js` | `104691f` | 1-5 | 296 | 44340 | equal |
| `r2-s-ref-40-104691f` | `r2.js` | `104691f` | 1-5 | 296 | 47300 | equal |
| `r2-s-adv-20-104691f` | `r2.js` | `104691f` | 1-5 | 296 | 44340 | equal |
| `r2-s-adv-40-104691f` | `r2.js` | `104691f` | 1-5 | 296 | 47300 | equal |
| `r2-s-str-20-104691f` | `r2.js` | `104691f` | 1-5 | 296 | 44340 | equal |
| `r2-s-str-40-104691f` | `r2.js` | `104691f` | 1-5 | 296 | 47300 | equal |
| `r2-f-ref-20-104691f` | `r2.js` | `104691f` | 1-5 | 366 | 54700 | equal |
| `r2-f-ref-40-104691f` | `r2.js` | `104691f` | 1-5 | 366 | 58360 | equal |
| `r2-f-adv-20-104691f` | `r2.js` | `104691f` | 1-5 | 366 | 54700 | equal |
| `r2-f-adv-40-104691f` | `r2.js` | `104691f` | 1-5 | 366 | 58360 | equal |
| `r2-f-str-20-104691f` | `r2.js` | `104691f` | 1-5 | 366 | 54700 | equal |
| `r2-f-str-40-104691f` | `r2.js` | `104691f` | 1-5 | 366 | 58360 | equal |
| `s82-v6-ref-20-aa2a4e0` | `s82.js` | `aa2a4e0` | 1-5 | 231 | 88935 | equal |
| `s82-v6-ref-40-aa2a4e0` | `s82.js` | `aa2a4e0` | 1-5 | 231 | 91245 | equal |
| `s82-v6-adv-20-aa2a4e0` | `s82.js` | `aa2a4e0` | 1-5 | 231 | 88935 | equal |
| `s82-v6-adv-40-aa2a4e0` | `s82.js` | `aa2a4e0` | 1-5 | 231 | 91245 | equal |
| `s82-v6-str-20-aa2a4e0` | `s82.js` | `aa2a4e0` | 1-5 | 231 | 88935 | equal |
| `s82-v6-str-40-aa2a4e0` | `s82.js` | `aa2a4e0` | 1-5 | 231 | 91245 | equal |
| `s70-screen-s-8b96cdd` | `s70-screen.js` | `8b96cdd` | 1-2 | 4080 | 81600 | equal |
| `s70-screen-f-8b96cdd` | `s70-screen.js` | `8b96cdd` | 1-2 | 3024 | 60480 | equal |

## The other scripts

One folder per script and engine. Where the published shard is small, its exact seed range; dry-run folders (one shard each) whole. Two older folders hold fewer rows than the script now runs (rows were added to the script later): every published row was compared.

| Published folder | Script | Engine | Seeds | Rows | Values compared | Result |
|---|---|---|---|---|---|---|
| `s51-backing-6428b96` | `backing.js` | `6428b96` | 1-2 | 1050 published (script: 1398) | 69756 | equal |
| `s52-shock-98b6100` | `shock.js` | `98b6100` | 1-5 | 210 | 103950 | equal |
| `s53-security-f15eaf6` | `security.js` | `f15eaf6` | 1-10 | 30 published (script: 36) | 71700 | equal |
| `s54-levers1-e6da050` | `levers.js` | `e6da050` | 1-2 | 1560 | 102432 | equal |
| `s54-levers2-e6da050` | `levers.js` | `e6da050` | 1-1 | 3492 | 48840 | equal |
| `s54-levers3-e6da050` | `levers.js` | `e6da050` | 51-52 | 750 | 49236 | equal |
| `pilot-k-395dd5b` | `c22.js` | `395dd5b` | 1-4 | 156 | 29328 | equal |
| `pilot-k-3e79adb` | `c22.js` | `3e79adb` | 1-4 | 156 | 29328 | equal |
| `pilot-l-f66dc67` | `lw.js` | `f66dc67` | 1-10 | 54 | 27000 | equal |
| `s33-smoke-d33de07` | `release-pair.js` | `d33de07` | 1-2 | 2 | 2324 | equal |
| `dry-a-ce8d030` | `program.js` | `ce8d030` | 1-2 | 216 | 23760 | equal |
| `dry-a50-ce8d030` | `program.js` | `ce8d030` | 1-2 | 36 | 3960 | equal |
| `dry-b-ce8d030` | `program.js` | `ce8d030` | 1-2 | 1152 | 126720 | equal |
| `dry-b10-ce8d030` | `program.js` | `ce8d030` | 1-2 | 192 | 21120 | equal |
| `dry-c-ce8d030` | `program.js` | `ce8d030` | 1-2 | 72 | 11856 | equal |
| `dry-d-ce8d030` | `program.js` | `ce8d030` | 1-2 | 276 | 30360 | equal |
| `dry-d10-ce8d030` | `program.js` | `ce8d030` | 1-2 | 36 | 3960 | equal |
| `dry-f-ce8d030` | `program.js` | `ce8d030` | 1-2 | 72 | 7920 | equal |
| `dry-g-ce8d030` | `program.js` | `ce8d030` | 1-2 | 216 | 26784 | equal |
| `dry-g10-ce8d030` | `program.js` | `ce8d030` | 1-2 | 96 | 11904 | equal |
| `dry-h-ce8d030` | `program.js` | `ce8d030` | 1-2 | 108 | 13392 | equal |
| `dry-i-ce8d030` | `program.js` | `ce8d030` | 1-2 | 72 | 8928 | equal |
| `dry-j-ce8d030` | `program.js` | `ce8d030` | 1-2 | 24 | 2976 | equal |
| `dry-k-ce8d030` | `c22.js` | `ce8d030` | 1-2 | 156 | 14664 | equal |
| `dry-l-ce8d030` | `lw.js` | `ce8d030` | 1-2 | 54 | 5400 | equal |
| `dry-m-ce8d030` | `backing.js` | `ce8d030` | 1-2 | 1398 | 89940 | equal |
| `dry-n1-ce8d030` | `levers.js` | `ce8d030` | 1-2 | 1560 | 139872 | equal |
| `s93dry-69e8953` | `s93-dry.js` | `69e8953` | 1-1 | whole file | the result fields in `_meta` (unit, commands, exits, 6 calls, pass) | equal except process ids |
| `s100-ref-20-e50a3b3` | `s100.js` | `e50a3b3` | 1-5 | 22 | 109135 | equal |
| `s94-ref-20-c5682f9` | `s94.js` | `c5682f9` | 1-5 | 31 | 219995 | equal |
| `s90-sale-ref-20-b8ccd8d` | `s90.js` | `b8ccd8d` | 1-5 | 5 | 24520 | equal |
| `s85-ref-20-503fa48` | `s85.js` | `503fa48` | 1-5 | 179 | 911915 | equal |
| `s82-v6-age-str-20-ab11c05` | `s82.js` | `ab11c05` | 1-5 | 3 | 935 | equal |
| `s82-screen-ft-eb0969c` | `s70-screen.js` | `eb0969c` | 1-2 | 4752 | 95040 | equal |
| `prog-t-0c93593` | `program.js` | `0c93593` | 1-5 | 24 | 8640 | equal |
| `pilot55-t-0c93593` | `program.js` | `0c93593` | 1-5 | 12 | 4320 | equal |
| `dry-x-ce8d030` | `series.js` | `ce8d030` | 1-1 | whole file | 38274 | equal |
| `dry-r-ce8d030` | `program.js` | `ce8d030` | 1-2 | 252 | 194040 | equal |
| `dry-panel-frz-ce8d030` | `panel.js` | `ce8d030` | 1-1 | whole file | 16190 | equal |
| `dry-panel-ce8d030` | `panel.js` | `ce8d030` | 1-1 | whole file | 15822 | equal |
| `dry-p-ce8d030` | `security.js` | `ce8d030` | 1-2 | 36 | 18288 | equal |
| `dry-o-ce8d030` | `shock.js` | `ce8d030` | 1-2 | 210 | 245700 | equal |
| `dry-n3x-ce8d030` | `levers.js` | `ce8d030` | 501-502 | 750 | 67236 | equal |
| `dry-n3-ce8d030` | `levers.js` | `ce8d030` | 501-502 | 750 | 67236 | equal |
| `dry-n2-ce8d030` | `levers.js` | `ce8d030` | 1-2 | 3492 | 125616 | equal |
| `x2-5b62481` | `series-r2.js` | `5b62481` | 1-1 | whole file | 38274 | equal |
| `x3-6d095a1` | `series-r2.js` | `6d095a1` | 1-1 | whole file | 20927 | equal |
| `x4-a60bd3e` | `series-r2.js` | `a60bd3e` | 1-1 | whole file | 43854 | equal |
| `s39-path-ce8d030` (ref, adv, st) | `s39-path.js` | `ce8d030` | 1-5 | 6 each | 810 each | equal |
| `dry-s39-ce8d030` | `beforeit.js` | `ce8d030` | 1-13 | 1 | 832 | equal when compiled for AMD Zen 3; differs from quarter 3 compiled for this machine |
| `s39-k1-ce8d030` | `beforeit.js` | `ce8d030` | 1-1300 (all) | 13 shards | 44 estimates | single runs part after quarter 5-13; all 44 estimates inside the published 95% intervals |
| `pilot-a-70d23be` | `program.js` | `70d23be` | 1-2 | | | not runnable: the script calls an engine function added after this engine |

For the outside engine, the 1,300 runs at 1:1000 were repeated in full and read with `dev/tools/s39_crosscheck.py`: see the dated note in `dev/reports/s39-outside-crosscheck.md` and `dev/runs/s39-crosscheck/rerun-2026-11-29/`. The full record of these checks: research-update `audits/2026-11-29-s108-job-scripts.md`.
