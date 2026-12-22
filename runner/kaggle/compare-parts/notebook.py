# Kaggle notebook (script) for one slice of the equal-cost and parts study (research-update prereg/2026-12-equal-cost-and-parts.md):
# one part, environment and horizon, in pieces of 50 seeds. It stops itself after LIMIT hours so finished pieces are saved to
# /kaggle/working. manage.py fills the @VALUES@ below. Part C finds the comparators' amounts first (costs only, seeds 1-20).
import os, platform, shutil, subprocess, sys, time
PART, ENV, YEARS, FIRST, RUNNER, LIMIT = "@PART@", "@ENV@", "@YEARS@", int("@FIRST@"), "@RUNNER@", float("@LIMIT@") * 3600
ENGINE = "50bc51d1d551697232fdaa74421325ce66432de6"
NODE, SHA = "node-v22.22.0-linux-x64", "9aa8e9d2298ab68c600bd6fb86a6c13bce11a4eca1ba9b39d79fa021755d7c37"
T0, OUT, W = time.time(), "/kaggle/working", "/tmp/cp"


def sh(cmd, **kw):
    print("+", cmd, flush=True)
    subprocess.run(["bash", "-euo", "pipefail", "-c", cmd], check=True, **kw)


assert platform.machine() == "x86_64"
os.makedirs(W + "/eng", exist_ok=True)
sh(f"""cd {W}; nproc; grep -m1 'model name' /proc/cpuinfo
curl -fsSL --retry 6 --retry-delay 20 --retry-all-errors https://nodejs.org/dist/v22.22.0/{NODE}.tar.xz -o node.tar.xz
echo '{SHA}  node.tar.xz' | sha256sum -c --quiet; tar -xJf node.tar.xz
git init -q git; git -C git fetch -q --depth=1 https://github.com/BetterToBest/compassionism-simulation {ENGINE} {RUNNER}
git -C git archive {ENGINE} index.html harness.js package.json data dev/tools | tar -x -C eng
git -C git archive {RUNNER} runner/jobs | tar -x -C eng
echo 'engine {ENGINE} runner {RUNNER}' > {OUT}/run.txt; sha256sum eng/index.html eng/harness.js eng/runner/jobs/compare-parts.js >> {OUT}/run.txt""")
os.environ["PATH"] = f"{W}/{NODE}/bin:" + os.environ["PATH"]
tag, extra = f"{PART}-{ENV}-{YEARS}", ""
if PART == "C":
    sh(f"cd {W}/eng && node runner/jobs/compare-parts.js --match --env={ENV} --years={YEARS} --procs=4 --out={OUT}/amounts-{ENV}-{YEARS}.json")
    extra = f" --amounts={OUT}/amounts-{ENV}-{YEARS}.json"
longest = 0
for a in range(FIRST, 501, 50):
    if time.time() - T0 + 1.3 * longest > LIMIT:
        print("time limit: stopping before seeds", a)
        break
    t = time.time()
    name = f"{tag}-{a:03d}.json"
    try:
        sh(f"cd {W}/eng && node runner/jobs/compare-parts.js --part={PART} --env={ENV} --years={YEARS} --seeds={a}-{a + 49} --procs=4 --out={W}/{name}{extra} && gzip -n {W}/{name}",
           timeout=max(60, LIMIT - (time.time() - T0)))
    except subprocess.TimeoutExpired:
        print("time limit reached inside a piece; it is not saved")
        break
    shutil.move(f"{W}/{name}.gz", OUT)
    longest = max(longest, time.time() - t)
    print(f"piece {name} {time.time() - t:.0f} s", flush=True)
sh(f"cd {OUT} && sha256sum *.gz *.json run.txt 2>/dev/null > SHA256SUMS || true; ls -la {OUT}")
