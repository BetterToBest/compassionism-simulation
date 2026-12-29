#!/usr/bin/env python3
"""The tables of the lagging-pay study (research-update prereg/2026-12-lagging-pay.md with its Amendment 1), by its analysis and decision rules.

    python3 dev/tools/lagging_pay_tables.py DIR --out=FILE.json [--rerun=DIR2]

DIR: the study's pieces (lag-{part}-{env}-{years}-{seed}.json.gz, any subfolder) and amounts-{part}-{env}-{years}.json. All 160 must be there: it stops if a cell
or a seed is missing. DIR2: pieces run again elsewhere (rule 7), which must hold the same values; it stops on a difference.
Written before any result was read, and tested on made-up numbers. The bootstrap, the Holm adjustment and the verdict words are those of compare_parts_tables.py."""
import glob, gzip, json, os, re, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import compare_parts_tables as base

base.RNG = np.random.default_rng(6302)
PRIMARY, CHILDREN = ["moF0", "moB30W", "fgt0PY", "ppovA", "moInt", "endoAnn"], ["moKF0", "moKB30W", "hhCostKidPY", "hhWlthKidEnd"]
BESIDE = ["moP30W", "moB30", "moBW", "bNAPy", "moF0Y", "moF0E", "wtMedE"]      # shown with intervals, never tested; moP30W always beside moB30W
UNIT = {"endoAnn": 100}      # the engine gives inflation as a fraction; the plan uses points a year
DESIGNS, ENVS = ["c22", "rel"], ["ref", "adv", "str"]
SETTINGS = {"M": ["now4", "yr2", "yr4", "yr8", "late4", "nev4"], "D": ["qtr4", "mon4"], "H": ["nowh", "yrh", "lateh", "nevh"]}
CELLS = [(p, e, y) for p in "MD" for e in ENVS for y in ("20", "40")] + [("S", e, "20") for e in ENVS] + [("H", "his", "21")]
PAIRS = {"held - pct": ("held", "pct"), "held - pctcash": ("held", "pctcash"), "ubiheld - ubi": ("ubiheld", "ubi"), "ubiheldbu - ubibu": ("ubiheldbu", "ubibu"), "held - ubi": ("held", "ubi")}
RULE2 = ["held - pctcash", "ubiheld - ubi", "ubiheldbu - ubibu"]
READINGS = {"reach75 - cash": ("reach75", "reach75cash"), "reach100 - cash": ("reach100", "reach100cash"), "reach100 - ubi": ("reach100", "ubi100"), "ubiheld100 - ubi100": ("ubiheld100", "ubi100"),
            "alltransport - cash": ("alltransport", "alltransportcash"), "swings: held - pct": ("swheld", "swpct"), "swings: held - cash": ("swheld", "swcash"), "swings: held - ubi": ("swheld", "swubi"),
            "half matched: held - pct": ("halfheld", "halfpct"), "half matched: held - cash": ("halfheld", "halfcash"), "half matched: held - ubi": ("halfheld", "halfubi")}
NOT_MATCHED = "not matched, no verdict"


def load(folder, n=500):
    """{(part, env, years): {row: {key: values of seeds 1..n}}}; the same piece twice must hold the same values; a missing seed stops the run"""
    cells = {}
    for f in sorted(glob.glob(os.path.join(folder, "**", "*.json.gz"), recursive=True)):
        m = re.fullmatch(r"lag-([MSHD])-(ref|adv|str|his)-(20|40|21)-(\d+)\.json\.gz", os.path.basename(f))
        if m:
            d, at = json.load(gzip.open(f)), cells.setdefault(m.groups()[:3], {})
            a = int(m[4])
            assert d["_meta"]["seeds"][0] == a and (a not in at or at[a]["rows"] == d["rows"]), f
            at[a] = d
    out = {}
    for c, P in cells.items():
        P = [P[a] for a in sorted(P)]
        if n:
            assert [s for p in P for s in range(p["_meta"]["seeds"][0], p["_meta"]["seeds"][1] + 1)] == list(range(1, n + 1)), (c, "seeds missing or doubled")
        out[c] = {r: {k: np.array(sum((p["rows"][r][k] for p in P), []), float) * UNIT.get(k, 1) for k in P[0]["rows"][r]} for r in P[0]["rows"]}
    return out


def rerun(folder, again):
    """rule 7: pieces run elsewhere against the study's own"""
    n = 0
    for f in sorted(glob.glob(os.path.join(again, "**", "lag-*.json.gz"), recursive=True)):
        own = glob.glob(os.path.join(folder, "**", os.path.basename(f)), recursive=True)
        if not own or json.load(gzip.open(own[0]))["rows"] != json.load(gzip.open(f))["rows"]:
            sys.exit(f"stopped: {os.path.basename(f)} run again differs; the cause must be found first")
        n += 1
    print(f"rule 7: {n} pieces run again, all identical")
    if n < 3:
        sys.exit("stopped: the plan asks for three")
    return n


def interval(x):
    return {k: v for k, v in base.boot(x).items() if k != "p"}


def verdict(t, key, none):
    """rule 1: adjusted p below 0.05, the interval excludes zero, and the difference is material; fewer or less is better in every outcome but children's wealth"""
    material = 0.1 * abs(np.nanmean(none["moInt"])) if key == "moInt" else 1.0
    t["material"] = float(material)
    if t["holm"] >= 0.05 or t["lo"] <= 0 <= t["hi"]:
        t["verdict"] = "no material difference"
    elif abs(t["est"]) < material:
        t["verdict"], t["small"] = "no material difference", True      # rule 4: real, but below the material size
    else:
        t["verdict"] = "better" if t["est"] < 0 else "worse"


def family(R, tests, keys, none, missed):
    """tests {name: (row, row)}: paired differences, one Holm family over tests x keys; none(name) the no-programme row"""
    u = {(t, k): base.boot(R[a][k] - R[b][k]) for t, (a, b) in tests.items() for k in keys}
    base.holm(list(u.values()))
    for (t, k), v in u.items():
        verdict(v, k, none(t))
        if set(tests[t]) & missed:
            v["verdict"] = NOT_MATCHED
    return {t: {k: u[t, k] for k in keys} for t in tests}


def main():
    folder, opt = sys.argv[1], dict(a[2:].split("=", 1) for a in sys.argv[2:])
    X = load(folder)
    if set(X) != set(CELLS):
        sys.exit(f"stopped: missing {sorted(set(CELLS) - set(X))}")
    gaps = sorted({k for R in X.values() for q in R.values() for k in PRIMARY + CHILDREN + BESIDE if np.isnan(q[k]).any()})
    if gaps:
        sys.exit(f"stopped: missing values in {gaps}")
    missed = set()
    for f in glob.glob(os.path.join(folder, "**", "amounts-*.json"), recursive=True):
        missed |= set(json.load(open(f)).get("missed", []))
    print("cash rows not matched:", sorted(missed) or "none")
    out = {"missed": sorted(missed), "rerun": rerun(folder, opt["rerun"]) if "rerun" in opt else 0, "means": {}, "main": {}, "readings": {}, "lag": {}, "rule 2": {}, "rule 3": {}}
    for (p, e, y), R in sorted(X.items()):
        cell, miss = f"{e}.{y}", {m.split(".", 2)[2] for m in missed if m.startswith(f"{e}.{y}.")}
        out["means"].setdefault(cell, {}).update({r: {k: float(np.nanmean(v)) for k, v in q.items() if not np.all(np.isnan(v))} for r, q in R.items()})
        if p == "S":
            both = {**X["M", e, y], **R}
            for d in DESIGNS:
                for s in ("yr4", "late4"):
                    none = lambda t: both[f"none.{s}.sw" if t.startswith("swings") else f"none.{s}"]
                    t = {n: (f"{d}.{s}.{a}", f"{d}.{s}.{b}") for n, (a, b) in READINGS.items()}
                    out["readings"][f"{cell}.{d}.{s}"] = {"primary": family(both, t, PRIMARY, none, miss), "beside": {n: {k: interval(both[a][k] - both[b][k]) for k in BESIDE} for n, (a, b) in t.items()}}
            continue
        for d in DESIGNS:
            for s in SETTINGS[p]:
                t = {n: (f"{d}.{s}.{a}", f"{d}.{s}.{b}") for n, (a, b) in PAIRS.items()}
                none = lambda _: R[f"none.{s}"]
                out["main"][f"{cell}.{d}.{s}"] = {"primary": family(R, t, PRIMARY, none, miss), "children": family(R, t, CHILDREN, none, miss),
                    "beside": {n: {k: interval(R[a][k] - R[b][k]) for k in BESIDE} for n, (a, b) in t.items()},
                    "against none": {r: {k: interval(R[f"{d}.{s}.{r}"][k] - R[f"none.{s}"][k]) for k in PRIMARY + CHILDREN + ["moP30W"]} for r in MAIN_ROWS}}
    # Q4: how each comparison changes from the settings where pay and payments keep up
    for (p, e, y), R in sorted(X.items()):
        if p == "S":
            continue
        now, N = ("nowh", R) if p == "H" else ("now4", X["M", e, y])
        for s in [s for s in SETTINGS[p] if s not in (now, "yr2", "yr8")]:
            for d in DESIGNS:
                out["lag"][f"{e}.{y}.{d}.{s}"] = {n: {k: interval((R[f"{d}.{s}.{a}"][k] - R[f"{d}.{s}.{b}"][k]) - (N[f"{d}.{now}.{a}"][k] - N[f"{d}.{now}.{b}"][k])) for k in PRIMARY + ["moP30W"]} for n, (a, b) in PAIRS.items()}
    bad = lambda v: v["verdict"] in ("worse", NOT_MATCHED)
    for t in RULE2:
        for d in DESIGNS:
            for s in SETTINGS["M"] + SETTINGS["D"]:
                v = [out["main"][f"{e}.{y}.{d}.{s}"]["primary"][t] for e in ENVS for y in ("20", "40")]
                out["rule 2"][f"{t}.{d}.{s}"] = all((c["moF0"]["verdict"] == "better" or c["fgt0PY"]["verdict"] == "better") and not any(bad(q) for q in c.values()) for c in v)
    for t in PAIRS:
        for d in DESIGNS:
            for s in ("mon4", "qtr4", "yr4", "late4", "nev4"):
                for y in ("20", "40"):
                    v = [out["lag"][f"{e}.{y}.{d}.{s}"][t] for e in ENVS]
                    out["rule 3"][f"{t}.{d}.{s}.{y}"] = {k: "grows" if all(c[k]["hi"] < 0 for c in v) else "shrinks" if all(c[k]["lo"] > 0 for c in v) else "neither" for k in PRIMARY}
    with open(opt["out"], "w") as f:
        json.dump(out, f)
    print("written", opt["out"], "; rule 2 passes:", [k for k, v in out["rule 2"].items() if v] or "nowhere")


MAIN_ROWS = ["pct", "held", "pctcash", "ubi", "ubiheld", "ubibu", "ubiheldbu"]
if __name__ == "__main__":
    main()
