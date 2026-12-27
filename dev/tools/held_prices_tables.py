#!/usr/bin/env python3
"""The tables of the held-prices study (research-update prereg/2026-12-held-prices.md), by its analysis and decision rules.

    python3 dev/tools/held_prices_tables.py DIR --check=DIR2 --out=FILE.json

DIR: the study's pieces (held-{part}-{env}-{years}-{seed}.json.gz, any subfolder) and amounts-{part}-{env}-{years}.json. DIR2: the equal-cost study's
pieces ({C}-{env}-{years}-{seed}.json.gz), whose no-programme and design rows this study must repeat exactly (rule 6): checked first; it stops on a difference.
Written before any result was read. Intervals, tests and verdict words are those of compare_parts_tables.py."""
import glob, gzip, json, os, re, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from compare_parts_tables import PRIMARY, CHILDREN, UNIT, boot, holm, judge

DESIGNS, SETTINGS, SENS = ["c22", "rel"], ["a1", "a0.5", "a0", "o4", "o8"], ["a0.5", "o4"]
PAIRS = {"held - pct": ("held", "pct"), "held - pctcash": ("held", "pctcash"), "ubiheld - ubi": ("ubiheld", "ubi"), "held - ubi": ("held", "ubi")}
SHOWN = {"held - nop": ("held", "nop"), "pct - nop": ("pct", "nop")}
CASH = {"alltransport": "alltransportcash", "reach75": "reach75cash", "reach100": "reach100cash", "incheld": "incpctcash"}
READINGS = ["half", "notransit", "alltransport", "reach75", "reach100", "backed", "taxpaid", "incheld"]
WORDS = ("better", "worse", "no material difference")
none_of = lambda s: "none." + (s if s[0] == "o" else "own")


def load(folder, pattern, n=500):
    """{groups of the file name but the seed: {row: {key: values of seeds 1..n}}}; a cell with missing seeds stops the run"""
    cells = {}
    for f in glob.glob(os.path.join(folder, "**", "*.json.gz"), recursive=True):
        m = re.fullmatch(pattern, os.path.basename(f))
        if m:
            cells.setdefault(m.groups()[:-1], {})[int(m.groups()[-1])] = json.load(gzip.open(f))
    out = {}
    for c, P in cells.items():
        seeds = [s for a in sorted(P) for s in range(P[a]["_meta"]["seeds"][0], P[a]["_meta"]["seeds"][1] + 1)]
        assert seeds == list(range(1, n + 1)), (c, "seeds missing or doubled")
        P = [P[a]["rows"] for a in sorted(P)]
        out[c] = {r: {k: np.array(sum((p[r][k] for p in P), []), float) for k in P[0][r]} for r in P[0]}
    return out


def family(R, tests, keys, none, missed):
    """tests {name: (row, row)}: paired differences, one Holm family over tests x keys"""
    u = {(t, k): boot((R[a][k] - R[b][k]) * UNIT.get(k, 1)) for t, (a, b) in tests.items() for k in keys}
    holm(list(u.values()))
    for (t, k), v in u.items():
        judge(v, k, none, WORDS)
        if set(tests[t]) & missed:
            v["verdict"] = "not matched, no verdict"
    return {t: {k: u[t, k] for k in keys} for t in tests}


def main():
    folder, opt = sys.argv[1], dict(a[2:].split("=", 1) for a in sys.argv[2:])
    X = load(folder, r"held-([MS])-(ref|adv|str)-(20|40)-(\d+)\.json\.gz")
    old = load(opt["check"], r"C-(ref|adv|str)-(20|40)-(\d+)\.json\.gz")
    n = bad = 0
    for (p, e, y), R in X.items():
        if p == "M":
            for a, b in [("none.own", "none")] + [(f"{d}.{s}.pct", f"{d}.{s}.cco") for d in DESIGNS for s in ("a1", "a0.5", "a0")]:
                for k in set(R[a]) & set(old[e, y][b]):
                    n += 1
                    bad += not np.array_equal(R[a][k], old[e, y][b][k], equal_nan=True)
    print(f"rule 6: {n} series compared with the equal-cost study's rows, {bad} differ")
    if bad or not n:
        sys.exit("stopped: the cause must be found first")
    missed = set()
    for f in glob.glob(os.path.join(folder, "**", "amounts-*.json"), recursive=True):
        missed |= set(json.load(open(f)).get("missed", []))
    print("cash rows not matched:", sorted(missed) or "none")
    out = {"missed": sorted(missed), "means": {}, "main": {}, "readings": {}}
    for (p, e, y), R in sorted(X.items()):
        cell = f"{e}.{y}"
        out["means"].setdefault(cell, {}).update({r: {k: float(np.nanmean(v) * UNIT.get(k, 1)) for k, v in q.items()} for r, q in R.items()})
        miss = {m.split(".", 2)[2] for m in missed if m.startswith(f"{e}.{y}.")}
        if p == "M":
            for d in DESIGNS:
                for s in SETTINGS:
                    none, row = {k: v * UNIT.get(k, 1) for k, v in R[none_of(s)].items()}, lambda q: {t: (f"{d}.{s}.{a}", f"{d}.{s}.{b}") for t, (a, b) in q.items()}
                    out["main"][f"{cell}.{d}.{s}"] = {"primary": family(R, row(PAIRS), PRIMARY, none, miss), "children": family(R, row(PAIRS), CHILDREN, none, miss),
                        "shown": {t: {k: boot((R[a][k] - R[b][k]) * UNIT.get(k, 1)) for k in {**PRIMARY, **CHILDREN}} for t, (a, b) in row(SHOWN).items()}}
        else:
            M = X["M", e, y]
            for d in DESIGNS:
                for s in SENS:
                    both = {**M, **R}
                    t = {r + " - pct": (f"{d}.{s}.{r}", f"{d}.{s}.pct") for r in READINGS}
                    t.update({f"{r} - {c}": (f"{d}.{s}.{r}", f"{d}.{s}.{c}") for r, c in CASH.items()})
                    out["readings"][f"{cell}.{d}.{s}"] = family(both, t, PRIMARY, M[none_of(s)], miss)
    # decision rule 2: every environment and both horizons
    for t in ("held - pctcash", "ubiheld - ubi"):
        for d in DESIGNS:
            for s in SETTINGS:
                v = [out["main"][f"{e}.{y}.{d}.{s}"]["primary"][t] for e in ("ref", "adv", "str") for y in ("20", "40")]
                ok = all((c["fgt0PY"]["verdict"] == "better" or c["bNAPy"]["verdict"] == "better") and not any(q["verdict"] in ("worse", "not matched, no verdict") for q in c.values()) for c in v)
                out.setdefault("rule 2", {})[f"{t}.{d}.{s}"] = ok
    json.dump(out, open(opt["out"], "w"))
    print("written", opt["out"], "; rule 2 passes:", [k for k, v in out["rule 2"].items() if v] or "nowhere")


if __name__ == "__main__":
    main()
