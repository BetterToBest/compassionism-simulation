#!/usr/bin/env python3
"""The tables of the company tax study of households (research-update prereg/2027-01-company-tax-households.md), by its analysis and decision rules.

    python3 dev/tools/company_tax_tables.py DIR --out=FILE.json [--rerun=DIR2]

DIR: the study's pieces (ctax-{part}-{env}-{seed}.json.gz, any subfolder); it stops if a cell or a seed is missing. DIR2: pieces run again elsewhere, which must
hold the same values. Written before any result was read, and tested on made-up numbers (--selftest). Bootstrap and Holm are those of compare_parts_tables.py."""
import glob, gzip, json, os, re, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import compare_parts_tables as base

base.RNG = np.random.default_rng(9171)
PRIMARY = ["bNAPy", "pov", "hhCostKidPY", "medWealthReal", "emp"]
SECOND = ["fgt1PY", "fgt2PY", "hrs", "giniD", "wtT1E", "wtT10E", "wtB50E", "plv_19", "cost", "finTax", "rtYkE", "hhWlthKidEnd", "wealth1", "wealth2", "wealth3", "wealth4", "wealth5"]
BETTER_LOW = {"bNAPy", "pov", "hhCostKidPY"}
ENVS, DESIGNS = ["ref", "adv", "str"], ["none", "c22", "rel"]
SAME, MORE = ["profit9", "value4", "revenue1"], ["profit17", "value7", "revenue2", "revenue10"]


def load(folder, n=500):
    cells = {}
    for f in sorted(glob.glob(os.path.join(folder, "**", "*.json.gz"), recursive=True)):
        m = re.fullmatch(r"ctax-([MS])-(ref|adv|str)-(\d+)\.json\.gz", os.path.basename(f))
        if m:
            d, at, a = json.load(gzip.open(f)), cells.setdefault(m.groups()[:2], {}), int(m[3])
            assert d["_meta"]["seeds"][0] == a and (a not in at or at[a]["rows"] == d["rows"]), f
            at[a] = d
    out = {}
    for c in [(p, e) for p in "MS" for e in ENVS]:
        P = [cells[c][a] for a in sorted(cells[c])]
        assert [s for p in P for s in range(p["_meta"]["seeds"][0], p["_meta"]["seeds"][1] + 1)] == list(range(1, n + 1)), (c, "seeds missing or doubled")
        R = {r: {k: np.array(sum((p["rows"][r][k] for p in P), []), float) for k in P[0]["rows"][r]} for r in P[0]["rows"]}
        for v in R.values():      # real wealth in the last year by fifth of starting wealth
            for q in "12345": v["wealth" + q] = v["rtE" + q] + v["rtV" + q] + v["rtS" + q]
        out.setdefault(c[1], {}).update(R)
    return out


def worse(k, t, ref):
    """rule 2: True if the interval does not rule out harm beyond the margin"""
    if k in BETTER_LOW: return t["hi"] >= .5
    return t["lo"] <= (-.5 if k == "emp" else -.01 * ref)


def tables(D):
    T, harm = {}, {}
    for e in ENVS:
        for d in DESIGNS:
            R, today = D[e], D[e][d + ".today"]
            names = [r[len(d) + 1:] for r in R if r.startswith(d + ".") and r != d + ".today"]
            fam = {(v, k): base.boot(R[d + "." + v][k] - today[k]) for v in names for k in PRIMARY}
            main = [u for u in fam if ".w0" not in u[0] and ".w50" not in u[0]]
            order, run = sorted(main, key=lambda u: fam[u]["p"]), 0
            for i, u in enumerate(order):
                run = max(run, min(1, fam[u]["p"] * (len(order) - i))); fam[u]["holm"] = run
            for (v, k), t in fam.items():
                ref = float(np.nanmean(today[k])); t["today"] = ref
                t["effect"] = "holm" in t and t["holm"] < .05 and not t["lo"] <= 0 <= t["hi"]
                T.setdefault(e, {}).setdefault(d, {}).setdefault(v, {})[k] = t
                if worse(k, t, ref): harm.setdefault(v.split(".w")[0], []).append([e, d, v, k])
            for v in names:
                for k in SECOND:
                    t = base.boot(R[d + "." + v][k] - today[k]); t["today"] = float(np.nanmean(today[k])); T[e][d][v][k] = t
            if d != "none":      # does the design change the effect
                for v in names:
                    for k in PRIMARY:
                        T[e][d][v][k]["design_changes_it"] = base.boot((R[d + "." + v][k] - today[k]) - (R["none." + v][k] - R["none.today"][k]))
    opts = SAME + [m + x for m in MORE for x in (".keep", ".back")]
    rules = {"no_worse_for_households": {o: {"holds": o not in harm, "fails_at": harm.get(o, [])} for o in opts},
             "850_helps_poorer_households": {m: all(T[e][d][m + ".back"][k]["effect"] and T[e][d][m + ".back"][k]["est"] < 0 for e in ENVS for d in DESIGNS for k in ("bNAPy", "pov")) for m in MORE}}
    return {"rules": rules, "tables": T}


def made_up():
    rng = np.random.default_rng(1); D = {}
    for e in ENVS:
        R = D[e] = {}
        for d in DESIGNS:
            z = {k: rng.normal(50, 5, 500) for k in PRIMARY + SECOND}
            for v in ["today"] + SAME + [m + x for m in MORE for x in (".keep", ".back")]:
                R[d + "." + v] = {k: x + (2 if v == "revenue10.keep" and k == "pov" else -2 if v == "profit17.back" and k in ("pov", "bNAPy") else 0) + rng.normal(0, .5, 500) * (v != "today") for k, x in z.items()}
    return D


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]; o = dict(x[2:].split("=", 1) for x in sys.argv[1:] if x.startswith("--") and "=" in x)
    if "--selftest" in sys.argv:
        r = tables(made_up())["rules"]
        h = r["no_worse_for_households"]; assert h["profit9"]["holds"] and not h["revenue10.keep"]["holds"] and r["850_helps_poorer_households"] == {"profit17": True, "value7": False, "revenue2": False, "revenue10": False}, r
        sys.exit(print("PASS"))
    if "rerun" in o:
        n = 0
        for f in glob.glob(os.path.join(o["rerun"], "**", "ctax-*.json.gz"), recursive=True):
            own = glob.glob(os.path.join(a[0], "**", os.path.basename(f)), recursive=True)
            if not own or json.load(gzip.open(own[0]))["rows"] != json.load(gzip.open(f))["rows"]: sys.exit("stopped: " + os.path.basename(f) + " run again differs")
            n += 1
        print(n, "pieces run again, all identical")
        if n < 3: sys.exit("stopped: the plan asks for three")
    json.dump(tables(load(a[0])), open(o["out"], "w"), indent=1)
