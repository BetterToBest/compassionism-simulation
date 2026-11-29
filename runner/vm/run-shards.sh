#!/usr/bin/env bash
# Run a study's shards on any plain Linux machine (x86-64), check them, and write the folder's SHA256SUMS.
# No GitHub Actions: this is for the session machine or a rented machine (see runner/vm/README.md).
#
#   runner/vm/run-shards.sh --engine=SHA --study=NAME --seeds=1-500 --shards=N --out=DIR \
#       --cmd='node runner/jobs/r2.js --env=ref --years=20 --part=M --procs=4 --gzip' [--hours=11] [--repo=URL]
#
# --cmd is the folder's per-shard command from run.txt without --seeds and --out (the runner adds them).
# Each shard runs in a clean copy of the engine at --engine, with this checkout's runner/ beside it.
# The whole run stops after --hours (default 11), whatever is unfinished; a stopped shard is reported, not kept.
set -euo pipefail
NODE_VERSION=22.22.0
NODE_SHA256=9aa8e9d2298ab68c600bd6fb86a6c13bce11a4eca1ba9b39d79fa021755d7c37   # node-v22.22.0-linux-x64.tar.xz, nodejs.org SHASUMS256.txt
REPO=https://github.com/BetterToBest/compassionism-simulation
HOURS=11; ENGINE=; STUDY=; SEEDS=; SHARDS=1; OUT=; CMD=
for a in "$@"; do case "$a" in
  --engine=*) ENGINE=${a#*=};; --study=*) STUDY=${a#*=};; --seeds=*) SEEDS=${a#*=};; --shards=*) SHARDS=${a#*=};;
  --out=*) OUT=${a#*=};; --cmd=*) CMD=${a#*=};; --hours=*) HOURS=${a#*=};; --repo=*) REPO=${a#*=};;
  *) echo "unknown option $a" >&2; exit 2;; esac; done
[[ $ENGINE =~ ^[0-9a-f]{40}$ && -n $STUDY && $SEEDS =~ ^([0-9]+)-([0-9]+)$ && -n $OUT && -n $CMD ]] || { sed -n 2,10p "$0" >&2; exit 2; }
LO=${BASH_REMATCH[1]}; HI=${BASH_REMATCH[2]}
case "$CMD" in *--seeds=*|*--out=*) echo "--cmd must not carry --seeds or --out" >&2; exit 2;; esac
HERE=$(cd "$(dirname "$0")/../.." && pwd); RUNNER_COMMIT=$(git -C "$HERE" rev-parse HEAD 2>/dev/null || echo unknown)
WORK=${WORK:-$(mktemp -d)}; mkdir -p "$WORK" "$OUT"; OUT=$(cd "$OUT" && pwd)
DEADLINE=$(( $(date +%s) + HOURS * 3600 ))

# 1. Node at the checks' version, verified against its published hash.
if [[ "$(node -v 2>/dev/null)" != "v$NODE_VERSION" ]]; then
  t=node-v$NODE_VERSION-linux-x64.tar.xz
  [[ -x $WORK/node/bin/node ]] || { curl -fsSL "https://nodejs.org/dist/v$NODE_VERSION/$t" -o "$WORK/$t"
    echo "$NODE_SHA256  $WORK/$t" | sha256sum -c --quiet; mkdir -p "$WORK/node"; tar -xJf "$WORK/$t" -C "$WORK/node" --strip-components=1; }
  export PATH=$WORK/node/bin:$PATH
fi
[[ "$(node -v)" == "v$NODE_VERSION" ]] || { echo "node $(node -v), expected v$NODE_VERSION" >&2; exit 1; }

# 2. A clean checkout of the engine commit (the engine records its commit and whether tracked files differ), with runner/ beside it.
ENG=$WORK/engine-${ENGINE:0:7}
if [[ ! -f $ENG/harness.js ]]; then
  git init -q "$ENG"; git -C "$ENG" fetch -q --depth=1 "$REPO" "$ENGINE"; git -C "$ENG" -c advice.detachedHead=false checkout -q "$ENGINE"
fi
[[ "$(git -C "$ENG" rev-parse HEAD)" == "$ENGINE" && -z "$(git -C "$ENG" status --porcelain --untracked-files=no)" ]] || { echo "engine copy is not clean at $ENGINE" >&2; exit 1; }
if [[ -d $ENG/runner/jobs ]] && git -C "$ENG" ls-files --error-unmatch runner/jobs >/dev/null 2>&1; then RUNNER_FROM="the engine commit's own runner/"
else rm -rf "$ENG/runner"; cp -r "$HERE/runner" "$ENG/runner"; rm -rf "$ENG/runner/vm"; grep -qx "runner/" "$ENG/.git/info/exclude" || echo "runner/" >> "$ENG/.git/info/exclude"
  RUNNER_FROM="runner/ of BetterToBest/compassionism-simulation at $RUNNER_COMMIT"; fi

# 3. Cut LO-HI into SHARDS contiguous ranges and run them one after another (each uses the cores through its own --procs).
N=$((HI - LO + 1)); plan='{"include":['; status=0; machine="$(nproc) cores, $(awk '/MemTotal/{printf "%.0f GB", $2/1048576}' /proc/meminfo), $(grep -m1 'model name' /proc/cpuinfo | cut -d: -f2 | xargs)"
for ((s = 0; s < SHARDS; s++)); do
  a=$((LO + s * N / SHARDS)); b=$((LO + (s + 1) * N / SHARDS - 1)); nn=$(printf %04d $s)
  plan+="$( (( s > 0 )) && echo , || true){\"shard\":$s,\"from\":$a,\"to\":$b}"
  left=$((DEADLINE - $(date +%s))); [[ $left -gt 60 ]] || { echo "time limit reached before shard $s" >&2; status=1; break; }
  { echo "shard $s seeds $a-$b; $machine; node $(node -v); $(date -u +%FT%TZ)"; } > "$OUT/shard-$nn.log"
  if ( cd "$ENG" && timeout "$left" $CMD --seeds=$a-$b --out="$OUT/shard-$nn.json" ) >> "$OUT/shard-$nn.log" 2>&1; then
    echo "ended $(date -u +%FT%TZ)" >> "$OUT/shard-$nn.log"
  else echo "shard $s failed or was stopped at the time limit (log: $OUT/shard-$nn.log)" >&2; status=1; rm -f "$OUT/shard-$nn.json" "$OUT/shard-$nn.json.gz"; fi
done
plan+=']}'

# 4. Checks: seed ranges, engine commit and clean engine (check-shards.js reads plain JSON, so unzip a copy), then _meta.pass where a job records it.
if [[ $status -eq 0 ]]; then
  CHK=$WORK/check; rm -rf "$CHK"; mkdir -p "$CHK"
  for f in "$OUT"/shard-*; do case "$f" in *.json.gz) gzip -dc "$f" > "$CHK/$(basename "${f%.gz}")";; *) cp "$f" "$CHK/";; esac; done
  node "$ENG/runner/check-shards.js" "$CHK" "$plan" "$ENGINE" || status=1
  node -e 'const fs=require("fs");let bad=0;for(const f of fs.readdirSync(process.argv[1]).filter(f=>/^shard-\d+\.json$/.test(f))){const m=JSON.parse(fs.readFileSync(process.argv[1]+"/"+f)).
_meta||{};if(m.pass===false){console.error(f+": _meta.pass is false");bad=1;}}process.exit(bad)' "$CHK" || status=1
fi

# 5. Compress the shard files as the published folders hold them (after the checks), then run.txt and SHA256SUMS (which does not list itself).
for f in "$OUT"/shard-*.json; do if [[ -f $f && $f != *.timing.json ]]; then gzip -n -f "$f"; fi; done
cat > "$OUT/run.txt" <<TXT
study $STUDY; engine $ENGINE; job scripts: $RUNNER_FROM; run by runner/vm/run-shards.sh at $RUNNER_COMMIT; node $(node -v); $machine, $SHARDS shard(s); $(date -u +%FT%TZ)
command per shard (in a clean copy of the engine commit, runner/ beside it): $CMD --seeds=A-B --out=shard-NNNN.json   (seeds $LO-$HI cut into $SHARDS contiguous ranges)
checks: every shard file covers exactly its seed range, records the engine commit and a clean engine; the ranges cover $LO-$HI once; no job reports _meta.pass false
result: $([[ $status -eq 0 ]] && echo "all checks passed" || echo "FAILED (see the shard logs)")
TXT
( cd "$OUT" && ls | grep -v '^SHA256SUMS$' | xargs sha256sum > SHA256SUMS && sha256sum -c --quiet SHA256SUMS )
[[ $status -eq 0 ]] && echo "done: $OUT (deposit with dev/tools/deposit.py)" || echo "FAILED: $OUT" >&2
exit $status
