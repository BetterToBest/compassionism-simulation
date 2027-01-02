#!/usr/bin/env python3
"""The tables of the payment raises study (research-update prereg/2027-01-payment-raises.md), by its analysis and decision rules.

    python3 dev/tools/payment_raises_tables.py DIR --out=FILE.json [--rerun=DIR2]

DIR: the study's pieces (praise-{env}-{years}-{seed}.json.gz, any subfolder); it stops if a cell or a seed is missing. DIR2: pieces run again elsewhere, which must hold the
same values. Written before any result was read, and tested on made-up numbers (--selftest). Paired differences, 95% intervals from 10,000 resamples of seeds (seed 1761), two-sided
paired t p-values, Holm across primary outcomes, comparisons and settings of each question within environment and length. Differences are first row minus second; lower is better in every primary outcome."""
import glob, gzip, json, os, re, sys
os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")      # one thread: the sums are small, and threads wait on each other on a busy machine
import numpy as np
from scipy import stats

PRIMARY = ["fgt0PY", "pov", "hhCostKidPY", "bNAPy"]
NAMED = ["cost", "medWealthReal", "emp", "paSh", "endoAnn", "payLast", "fgt1PY", "f0First5", "f0Last5", "povFirst5", "povLast5"]
CELLS = [("ref", 20), ("adv", 20), ("str", 20), ("his", 21), ("ref", 40), ("adv", 40), ("str", 40)]
ROWS = ["none", "t5", "t3", "now", "qtr", "yr", "yr.low", "t5.high", "ubi.t5", "ubi.yr"]
Q = {"Q1": [("yr", "t5"), ("t3", "t5"), ("qtr", "t5"), ("now", "t5")], "Q2": [("yr.low", "t5"), ("yr", "t5.high")], "Q3": [("qtr", "yr")], "Q4": [("t5", "ubi.t5"), ("yr", "ubi.yr")]}
EQUAL = [("yr.low", "t5"), ("yr", "t5.high"), ("t5", "ubi.t5"), ("yr", "ubi.yr")]
IDX = np.random.default_rng(1761).integers(0, 500, (10000, 500))
W = np.array([np.bincount(i, minlength=500) for i in IDX], float)      # how often each seed is drawn in each resample


def sets(e, y): return ["us"] if e == "his" else ["own", "f4"] if y == 40 else ["own", "f4"] + ([] if e == "ref" else ["w2"]) + ["half", "tax"]


def load(folder):
    at = {}
    for f in sorted(glob.glob(os.path.join(folder, "**", "praise-*.json.gz"), recursive=True)):
        m = re.fullmatch(r"praise-(ref|adv|str|his)-(20|21|40)-(\d+)\.json\.gz", os.path.basename(f)); d = json.load(gzip.open(f)); c = at.setdefault((m[1], int(m[2])), {}); a = int(m[3])
        assert d["_meta"]["seeds"] == [a, a + 49] and (a not in c or c[a] == d["rows"]), f
        c[a] = d["rows"]
    out = {}
    for c in CELLS:
        assert sorted(at.get(c, {})) == list(range(1, 501, 50)), (c, "pieces missing")
        P = [at[c][a] for a in sorted(at[c])]; assert len(P[0]) == 10 * len(sets(*c)), c
        out[c] = {r: {k: np.array(sum((p[r][k] for p in P), []), float) for k in P[0][r]} for r in P[0]}
    return out


def boot(d):
    d = np.asarray(d, float); ok = np.isfinite(d)
    if not ok.any(): return None      # participation, where there is nothing to take part in
    b = W @ d / 500 if ok.all() else W @ np.where(ok, d, 0) / (W @ ok)      # a seed with no value is left out
    x = d[ok]; p = 1.0 if np.ptp(x) == 0 and x[0] == 0 else 0.0 if np.ptp(x) == 0 else float(stats.ttest_1samp(x, 0).pvalue)
    return {"est": float(x.mean()), "lo": float(np.percentile(b, 2.5)), "hi": float(np.percentile(b, 97.5)), "p": p, "sd": float(x.std())}


def holm(ts):
    run = 0
    for i, t in enumerate(sorted(ts, key=lambda t: t["p"])):
        run = max(run, min(1, t["p"] * (len(ts) - i))); t["holm"] = run
        t["verdict"] = (-1 if t["est"] < 0 else 1) if run < .05 and not t["lo"] <= 0 <= t["hi"] and abs(t["est"]) >= 1 else 0      # -1 materially better, 1 materially worse


def tables(D):
    means, diff, cost = {}, {}, {}
    for (e, y), R in D.items():
        c = f"{e}.{y}"; means[c] = {r: {k: float(np.nanmean(v)) if np.isfinite(v).any() else None for k, v in R[r].items()} for r in R}
        for q, pairs in Q.items():
            fam = []
            for a, b in pairs:
                for s in sets(e, y):
                    A, B = R[f"{a}.{s}"], R[f"{b}.{s}"]; o = diff.setdefault(c, {}).setdefault(f"{a} - {b}", {})[s] = {k: boot(A[k] - B[k]) for k in PRIMARY + NAMED}
                    fam += [o[k] for k in PRIMARY]
            holm(fam)
        for s in sets(e, y):      # what the design's lead over a basic income does when both are raised every year
            diff[c].setdefault("(yr - ubi.yr) - (t5 - ubi.t5)", {})[s] = {k: boot(R["yr." + s][k] - R["ubi.yr." + s][k] - R["t5." + s][k] + R["ubi.t5." + s][k]) for k in PRIMARY}
            for a, b in EQUAL:
                r = means[c][f"{a}.{s}"]["cost"] / means[c][f"{b}.{s}"]["cost"]; cost[f"{c}.{s}.{a}/{b}"] = r
                if abs(r - 1) > .01:      # no verdict
                    for k in PRIMARY: diff[c][f"{a} - {b}"][s][k]["verdict"] = None
    v = lambda c, pair, s, k: diff[c][pair][s][k]["verdict"]
    every = [(f"{e}.{y}", s) for e, y in CELLS for s in sets(e, y)]
    def good(pair, cells, ks, how=all): return all(how(v(c, pair, s, k) == -1 for k in ks) for c, s in cells)
    def harm(pair, cells): return [[c, s, k] for c, s in cells for k in PRIMARY if v(c, pair, s, k) == 1]
    def judge(pair, cells, ks, how): h = harm(pair, every); return {"holds": good(pair, cells, ks, how) and not h, "better_where_asked": good(pair, cells, ks, how), "materially_worse_at": h}
    r1 = {s: judge("yr - t5", [("adv.20", s), ("str.20", s), ("his.21", "us")], ["fgt0PY", "pov"], all) for s in ("own", "w2")}
    r2 = {p: {f"{s}.{y}": judge(p, [(f"adv.{y}", s), (f"str.{y}", s)], ["fgt0PY", "pov"], any) for s, y in [("own", 20), ("f4", 20), ("w2", 20), ("half", 20), ("tax", 20), ("own", 40), ("f4", 40)]} for p in ("yr.low - t5", "yr - t5.high")}
    return {"rules": {"1_yearly_protects_better": r1, "2_raising_beats_starting_higher": r2, "3_quarterly_materially_better_at": [[c, s, k] for c, s in every for k in PRIMARY if v(c, "qtr - yr", s, k) == -1],
                      "cost_off_by_more_than_1pct": {k: r for k, r in cost.items() if abs(r - 1) > .01}}, "cost_ratio": cost, "means": means, "differences": diff}


def made_up():
    rng = np.random.default_rng(1); D = {}; gain = {"yr": -5, "qtr": -5.3, "now": -6, "t3": -2, "t5.high": -5}
    for c in CELLS:
        D[c] = {}
        for s in sets(*c):
            z = {k: rng.normal(50, 5, 500) for k in PRIMARY + NAMED}
            for r in ROWS: D[c][f"{r}.{s}"] = {k: x + rng.normal(0, .5, 500) + (gain.get(r, 0) if k in PRIMARY else 0) for k, x in z.items()}
            for r in ('none', 'ubi.t5', 'ubi.yr'): D[c][f'{r}.{s}']['paSh'] = np.full(500, np.nan)
    D[("ref", 40)]["yr.low.f4"]["cost"] *= 1.05
    return D


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]; o = dict(x[2:].split("=", 1) for x in sys.argv[1:] if x.startswith("--") and "=" in x)
    if "--selftest" in sys.argv:
        T = tables(made_up()); r = T["rules"]
        assert r["1_yearly_protects_better"]["own"]["holds"] and not any(x["holds"] for p in r["2_raising_beats_starting_higher"].values() for x in p.values()) and not r["3_quarterly_materially_better_at"], r
        assert list(r["cost_off_by_more_than_1pct"]) == ["ref.40.f4.yr.low/t5"] and T["differences"]["ref.40"]["yr.low - t5"]["f4"]["pov"]["verdict"] is None
        sys.exit(print("PASS"))
    if "rerun" in o:
        n = 0
        for f in glob.glob(os.path.join(o["rerun"], "**", "praise-*.json.gz"), recursive=True):
            own = glob.glob(os.path.join(a[0], "**", os.path.basename(f)), recursive=True)
            if not own or json.load(gzip.open(own[0]))["rows"] != json.load(gzip.open(f))["rows"]: sys.exit("stopped: " + os.path.basename(f) + " run again differs")
            n += 1
        print(n, "pieces run again, all identical")
        if n < 3: sys.exit("stopped: the plan asks for three")
    json.dump(tables(load(a[0])), open(o["out"], "w"), indent=1)
