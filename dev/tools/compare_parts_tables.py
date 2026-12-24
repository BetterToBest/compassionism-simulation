#!/usr/bin/env python3
"""The tables of the equal-cost and parts study (research-update prereg/2026-12-equal-cost-and-parts.md), by its analysis and decision rules.

    python3 dev/tools/compare_parts_tables.py DIR [--replace=DIR2] [--second=DIR3] [--out=FILE] [--partial]

DIR holds the pieces the Kaggle notebooks saved ({part}-{env}-{years}-{seed}.json.gz, any subfolder) and amounts-{env}-{years}.json.
Paired differences over seeds 1-500; intervals by paired bootstrap (2,000 resamples, seed 6301); two-sided paired t p-values, Holm within the families the preregistration names. Rule 6 is checked
first: the rows the two parts share must be equal, and the main effects must equal data/studies/r2-effects.json; otherwise it stops.
A cash design whose cost is not within 0.3% of its target (the preregistration's tolerance) is listed as not matched and gets no verdict.
Amendment 2 (Dec 24, 2026): --replace gives the partly backed cash rows run again with their payments counted as income (runner --yc=cash); they and their amounts take the place of the first ones,
whose means are kept under "superseded". --second gives the reading that also counts the Basic Units spent (--yc=all): differences and intervals only, never a verdict."""
import glob, gzip, itertools, json, math, os, re, sys
import numpy as np
from scipy import stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PRIMARY = {"bNAPy": -1, "fgt0PY": -1, "ppovA": -1, "wtMedE": 1, "endoAnn": -1}      # the direction that is better
CHILDREN = {"hhCostKidPY": -1, "hhBleiKidPY": -1, "hhWlthKidEnd": -1}
UNIT = {"endoAnn": 100}      # the engine gives inflation as a fraction; the plan and the published tables use points a year
BETTER = {**PRIMARY, **CHILDREN}
DESIGNS, PAYS, CASH, LET = ["c22", "rel"], ["a1", "a0.5", "a0", "tax"], ["ubi", "nit", "ubiF", "nitF"], "CFHZI"
RNG = np.random.default_rng(6301)
TOL = 0.003      # as in runner/jobs/compare-parts.js


def unmatched(folder):
    """{(env, years): {row: cost / target}} for the cash designs whose amount search did not reach the tolerance"""
    out = {}
    for f in sorted(glob.glob(os.path.join(folder, "**", "amounts-*.json"), recursive=True)):
        costs = json.load(open(f))["cost"]
        for name, cost in costs.items():
            env, years, rest = name.split(".", 2)
            row, arm = rest.rsplit(".", 1)
            if arm == "cco":
                continue
            target = costs[f"{env}.{years}.{row}.cco"]["bu" if arm.endswith("F") else "all"]
            miss = out.setdefault((env, int(years)), {})
            if abs(cost - target) > TOL * target:
                miss[rest] = cost / target
    return out


def load(folder, n=500):
    """{(part, env, years): {row: {key: values of seeds 1..n}}}, complete cells only"""
    cells = {}
    for f in sorted(glob.glob(os.path.join(folder, "**", "*.json.gz"), recursive=True)):
        m = re.search(r"([CP])-(ref|adv|str)-(20|40)-(\d+)\.json\.gz$", f)
        if m:
            d = json.load(gzip.open(f))
            assert d["_meta"]["seeds"][0] == int(m[4]), f
            cells.setdefault((m[1], m[2], int(m[3])), {})[int(m[4])] = d
    out = {}
    for c, pieces in cells.items():
        seeds = [s for a in sorted(pieces) for s in range(pieces[a]["_meta"]["seeds"][0], pieces[a]["_meta"]["seeds"][1] + 1)]
        if seeds != list(range(1, n + 1)):
            print("incomplete, left out:", c, len(seeds), "seeds")
            continue
        P = [pieces[a]["rows"] for a in sorted(pieces)]
        out[c] = {r: {k: np.array(sum((p[r][k] for p in P), []), float) * UNIT.get(k, 1) for k in P[0][r]} for r in P[0]}
    return out


class Boot:
    """one set of resamples per number of seeds, so every interval uses the same draws"""
    idx = {}

    def __call__(self, d):
        n = len(d)
        if n not in self.idx:
            self.idx[n] = RNG.integers(0, n, (2000, n))
        lo, hi = np.percentile(d[self.idx[n]].mean(1), [2.5, 97.5])
        sd = d.std(ddof=1)
        p = 1.0 if sd == 0 and d.mean() == 0 else 0.0 if sd == 0 else float(stats.ttest_1samp(d, 0).pvalue)
        return {"est": float(d.mean()), "lo": float(lo), "hi": float(hi), "p": p}


boot = Boot()


def holm(tests):
    run = 0.0
    for i, t in enumerate(sorted(tests, key=lambda t: t["p"])):
        run = max(run, min(1.0, (len(tests) - i) * t["p"]))
        t["holm"] = run


def floor(key, none):
    return 0.05 * abs(none["wtMedE"].mean()) if key == "wtMedE" else 1.0


def judge(t, key, none, words):
    """rule 1: Holm below 0.05, the interval excludes zero, and the difference is material"""
    sure = t["holm"] < 0.05 and (t["lo"] > 0 or t["hi"] < 0) and abs(t["est"]) >= floor(key, none)
    t["verdict"] = words[2] if not sure else words[0] if t["est"] * BETTER[key] > 0 else words[1]


def part_c(R, miss):
    """miss: the cash rows that were not matched. They stay in their Holm families, so the families keep the size the plan gives them"""
    out = {}

    def strike(t, row):
        if row in miss:
            t["verdict"] = "not matched, no verdict"
    for d in DESIGNS:
        for y in PAYS:
            none = R["none.tax" if y == "tax" else "none"]
            base = f"{d}.{y}."
            fam = {(k, c): boot(R[base + "cco"][k] - R[base + c][k]) for c in CASH for k in PRIMARY}
            holm(list(fam.values()))
            for (k, c), t in fam.items():
                judge(t, k, none, ("better", "worse", "no material difference"))
                strike(t, base + c)
            out[base[:-1]] = {c: {k: fam[k, c] for k in PRIMARY} for c in CASH}
    kids = {}
    for y in PAYS:
        none = R["none.tax" if y == "tax" else "none"]
        fam = {}
        for d in DESIGNS:
            for c in ["cco"] + CASH:
                for k in CHILDREN:
                    fam[d, c, "against none", k] = boot(R[f"{d}.{y}.{c}"][k] - none[k])
                    if c != "cco":
                        fam[d, c, "design minus cash", k] = boot(R[f"{d}.{y}.cco"][k] - R[f"{d}.{y}.{c}"][k])
        holm(list(fam.values()))
        for q, t in fam.items():
            judge(t, q[3], none, ("better", "worse", "no material difference"))
            strike(t, f"{q[0]}.{y}.{q[1]}")
        kids[y] = {"|".join(q): t for q, t in fam.items()}
    # Amendment 1: the design at full backing against cash that is backed by half or not at all (its own Holm family per design)
    uneven = {}
    for d in DESIGNS:
        fam = {(k, y, c): boot(R[d + ".a1.cco"][k] - R[f"{d}.{y}.{c}"][k]) for y in ("a0.5", "a0") for c in CASH for k in PRIMARY}
        holm(list(fam.values()))
        for (k, y, c), t in fam.items():
            judge(t, k, R["none"], ("better", "worse", "no material difference"))
            strike(t, f"{d}.{y}.{c}")
        uneven[d] = {"|".join(q): t for q, t in fam.items()}
    return {"design minus cash": out, "design at full backing minus cash at less": uneven, "children": kids}


def swap(cells, miss, folder):
    """Amendment 2: the corrected rows in place of the first ones; returns the first ones' means"""
    new, m2, old = load(folder), unmatched(folder), {}
    for (part, env, y), R in cells.items():
        if part != "C":
            continue
        N = new[part, env, y]
        want = {f"{d}.{p}.{c}" for d in DESIGNS for p in ("a0.5", "a0") for c in CASH}
        assert set(N) == want, (env, y, set(N) ^ want)
        old[env, y] = {r: {k: float(R[r][k].mean()) for k in R[r]} for r in N}
        R.update(N)
        miss[env, y] = {**{r: x for r, x in miss[env, y].items() if r not in want}, **m2[env, y]}
    return old


def second(folder):
    """Amendment 2, item 5: the design minus cash with every dollar of support counted as income, and the rows' means"""
    out = {}
    for (_, env, y), R in load(folder).items():
        out[f"{env}-{y}"] = {"means": {r: {k: float(v.mean()) for k, v in R[r].items()} for r in R}, "not matched": unmatched(folder)[env, y],
                             "design minus cash": {f"{d}.{p}": {c: {k: {q: t for q, t in boot(R[f"{d}.{p}.cco"][k] - R[f"{d}.{p}.{c}"][k]).items() if q != "p"} for k in BETTER} for c in CASH}
                                                   for d in DESIGNS for p in ("a0.5", "a0")}}
    return out


def part_p(R):
    out = {}
    none = R["none"]
    for d in DESIGNS:
        name = lambda s: (d if "C" in s else "any") + "." + "".join(x if x in s else "-" for x in LET)
        V = lambda s, k: R[name(s)][k]
        subsets = lambda pool: [set(c) for n in range(len(pool) + 1) for c in itertools.combinations(pool, n)]
        res = {"last in": {}, "alone": {}, "shapley": {}, "interaction": {}}
        for k in BETTER:
            for x in LET:
                rest = [q for q in LET if q != x]
                res["last in"][x, k] = boot(V(set(LET), k) - V(set(rest), k))
                res["alone"][x, k] = boot(V({x}, k) - V(set(), k))
                w = lambda s: math.factorial(len(s)) * math.factorial(4 - len(s)) / 120
                res["shapley"][x, k] = boot(sum(w(s) * (V(s | {x}, k) - V(s, k)) for s in subsets(rest)))
            for a, b in itertools.combinations(LET, 2):
                rest = [q for q in LET if q not in (a, b)]
                res["interaction"][a + b, k] = boot(sum(V(s | {a, b}, k) - V(s | {a}, k) - V(s | {b}, k) + V(s, k) for s in subsets(rest)) / 8)
        for kind, tests in res.items():
            for fam in (PRIMARY, CHILDREN):
                holm([t for (_, k), t in tests.items() if k in fam])
            words = ("synergy", "overlap", "neither") if kind == "interaction" else ("adds", "takes away", "no measurable effect")
            for (_, k), t in tests.items():
                judge(t, k, none, words)
        total = {k: float((V(set(LET), k) - V(set(), k)).mean()) for k in BETTER}
        for (x, k), t in res["shapley"].items():
            t["share"] = t["est"] / total[k] if abs(total[k]) >= floor(k, none) else None
        out[d] = {"total": total, **{kind: {f"{x}|{k}": t for (x, k), t in tests.items()} for kind, tests in res.items()}}
    return out


def rule6(cells):
    """the shared rows, and the published main effects (values are stored to seven digits)"""
    bad, n = [], 0
    for (part, env, y), R in cells.items():
        P = cells.get(("P", env, y))
        if part == "C" and P:
            for a, b in (("none", "none"), ("c22.a1.cco", "c22.CFHZI"), ("rel.a1.cco", "rel.CFHZI"), ("none", "any.-----")):
                for k in R[a]:
                    n += 1
                    if k in P[b] and not np.array_equal(R[a][k], P[b][k]):
                        bad.append(f"{env} {y} {a} = {b}: {k}")
    d = json.load(open(os.path.join(ROOT, "data/studies/r2-effects.json")))
    pub, names = dict(zip(d["columns"], d["data"])), {"basic": "bNAPy", "cost": "fgt0PY", "wealth": "ppovA", "median": "wtMedE", "programme": "endoAnn"}
    envs, m = {"Reference": "ref", "Adverse": "adv", "Stress": "str"}, 0
    for i, key in enumerate(pub["outcome"]):
        R = cells.get(("C", envs[pub["environment"][i]], pub["years"][i])) or cells.get(("P", envs[pub["environment"][i]], pub["years"][i]))
        if not R:
            continue
        k, dn = names[key.split()[0]], "c22" if pub["design"][i] == "C2.2" else "rel"
        row = R.get(dn + ".a1.cco") or R[dn + ".CFHZI"]
        for x, v in ((R["none"][k].mean(), pub["no programme"][i]), (row[k].mean(), pub["programme"][i])):
            m += 1
            if abs(x - v) > 1e-6 * max(1, abs(v)):
                bad.append(f"published {pub['design'][i]} {pub['environment'][i]} {pub['years'][i]} {k}: {v}, here {x:.6f}")
    return bad, n, m


if __name__ == "__main__":
    folder = sys.argv[1]
    opt = lambda k: next((a[len(k) + 3:] for a in sys.argv if a.startswith(f"--{k}=")), None)
    out = opt("out")
    cells = load(folder)
    bad, n, m = rule6(cells)
    print(f"shared rows compared: {n} series; published means compared: {m}; differing {len(bad)}", *bad[:5], sep="\n  ")
    if bad:
        sys.exit("rule 6: stopped")
    if len(cells) < 12 and "--partial" not in sys.argv:
        sys.exit(f"{len(cells)} of 12 cells complete; --partial checks what is there and writes no table")
    miss = unmatched(folder)
    for (part, env, y) in cells:
        if part == "C" and (env, y) not in miss:
            sys.exit(f"no amounts file for {env} {y}")
    old = swap(cells, miss, opt("replace")) if opt("replace") else {}
    for q, rows in sorted(miss.items()):
        for row, x in rows.items():
            print(f"not matched, no verdict: {q[0]} {q[1]} {row}, cost {100 * (x - 1):+.1f}% from its target")
    res = {}
    for (part, env, y), R in sorted(cells.items()):
        t = {"means": {r: {k: float(v.mean()) for k, v in R[r].items()} for r in R}}
        t.update(part_c(R, miss[env, y]) if part == "C" else part_p(R))
        if part == "C":
            t["not matched"] = miss[env, y]
            if old:
                t["superseded"] = old[env, y]
        res[f"{part}-{env}-{y}"] = t
    if opt("second"):
        res["second reading"] = second(opt("second"))
    if out and len(cells) == 12:
        json.dump(res, open(out, "w"), indent=1)
        print("wrote", out)
