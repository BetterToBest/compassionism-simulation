#!/usr/bin/env python3
"""The tables of the conversion fee study (research-update prereg/2026-12-conversion-fee-options.md), by its analysis and decision rules.

    python3 dev/tools/fee_options_tables.py DIR [--out=FILE] [--partial]
    python3 dev/tools/fee_options_tables.py --selftest      (made-up numbers with known answers; reads no result)

Written before any result of the study was read. DIR holds what runner/kaggle/fee-options/manage.py --collect saved: fee-{env}-{years}-{seed}.json.gz and
rates-{env}-{years}.json, in any subfolder. Paired differences over seeds 1-500; intervals by paired bootstrap (2,000 resamples, seed 6301); two-sided paired t
p-values, Holm within each family. Rule 7 is checked first: the no-programme and published rows must equal data/studies/r2-effects.json, otherwise it stops.

Where the plan leaves a detail open, this is how it is read:
- "Within the same cell" is one design, way of paying, environment and horizon. Each family below is adjusted inside its cell.
- "Every row against no programme" and "every schedule against the example" are each a family per cell (schedules x 5 primary outcomes).
- Rule 4 needs every pair of schedules in a cell; those pairs are one further family. A schedule leaves the list when another is better on at least one primary
  outcome and worse on none, by rule 1. "Not worse" means not shown to be worse, so the list is what the evidence cannot rule out. Small differences can add up along a row of rates, so "beaten by" is published with it.
- The group and children's outcomes have the 1-point materiality of shares of people. Inequality, participation, hours, employment and the fee's own ledger have
  no materiality in the plan, so they get an estimate and an interval and no verdict.
- Participants and non-participants are the engine's fixed groups, drawn before the fee is known, so a fee does not change who is in them."""
import glob, gzip, itertools, json, os, re, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from compare_parts_tables import PRIMARY, ROOT, UNIT, boot, floor, holm  # noqa: E402

ENVS, DESIGNS = {"Reference": "ref", "Adverse": "adv", "Stress": "str"}, ["c22", "rel"]
FLAT = [f"flat{x}" for x in (0, 4, 8, 12, 16, 20, 30, 40, 60)]
SHAPES = ["rise2", "rise3", "rise8", "start0", "cap20", "cap30", "cap40"]
SAME = ["eqflat", "eqrise8", "eqcap25", "eqbiz", "eqpeople"]
ALL = ["main"] + FLAT + SHAPES + SAME
WHO = {k: -1 for k in ("gPartF0", "gPartW", "gNonF0", "gNonW", "hhCostKidPY", "hhBleiKidPY", "hhWlthKidEnd")}
LEDGER = ["mfCvN", "mfTax", "mfTaxSh", "cost", "tauMean", "gvDebtY", "giniD", "lvJm", "jnP5", "jnP10", "jnP19", "emp", "hrs"]
BETTER = {**PRIMARY, **WHO}
WORDS = ("better", "worse", "no material difference")
pays = lambda y: ["a1", "tax"] if y == 40 else ["a1", "a0.5", "a0", "tax"]


def load(folder, n=500):
    """{(env, years): (rows, rates)}: {row: {key: values of seeds 1..n}}, complete cells only"""
    pieces, out = {}, {}
    for f in sorted(glob.glob(os.path.join(folder, "**", "fee-*.json.gz"), recursive=True)):
        env, y, a = re.search(r"fee-(ref|adv|str)-(20|40)-(\d+)\.json\.gz$", f).groups()
        d = json.load(gzip.open(f))
        m = d["_meta"]
        assert (m["env"], m["years"], m["seeds"][0]) == (env, int(y), int(a)), f
        pieces.setdefault((env, int(y)), {})[int(a)] = d
    for c, p in pieces.items():
        P = [p[a] for a in sorted(p)]
        seeds = [s for d in P for s in range(d["_meta"]["seeds"][0], d["_meta"]["seeds"][1] + 1)]
        if seeds != list(range(1, n + 1)):
            print("incomplete, left out:", c, len(seeds), "seeds")
            continue
        # pieces made by different notebooks must have found the same rates, run the same code and hold the same rows
        for d in P[1:]:
            assert d["_meta"]["rates"] == P[0]["_meta"]["rates"], f"{c}: rates differ between pieces"
            assert d["_meta"]["manifest"] == P[0]["_meta"]["manifest"], f"{c}: manifest differs between pieces"
            assert d["rows"].keys() == P[0]["rows"].keys(), f"{c}: rows differ between pieces"
        rows = {r: {k: np.array(sum((d["rows"][r][k] for d in P), []), float) * UNIT.get(k, 1) for k in v} for r, v in P[0]["rows"].items()}
        out[c] = rows, P[0]["_meta"]["rates"]
    return out


def rule7(cells):
    bad, m = [], 0
    d = json.load(open(os.path.join(ROOT, "data/studies/r2-effects.json")))
    pub = dict(zip(d["columns"], d["data"]))
    names = {"basic": "bNAPy", "cost": "fgt0PY", "wealth": "ppovA", "median": "wtMedE", "programme": "endoAnn"}
    for i, o in enumerate(pub["outcome"]):
        c = ENVS[pub["environment"][i]], pub["years"][i]
        if c not in cells:
            continue
        R, k, dn = cells[c][0], names[o.split()[0]], "c22" if pub["design"][i] == "C2.2" else "rel"
        for row, v in (("none", pub["no programme"][i]), (dn + ".a1.published", pub["programme"][i])):
            x = R[row][k].mean()
            m += 1
            if abs(x - v) > 1e-6 * max(1, abs(v)):
                bad.append(f"{c} {row} {k}: published {v}, here {x:.6f}")
    return bad, m


def verdict(t, k, none):
    """rule 1"""
    sure = t["holm"] < 0.05 and (t["lo"] > 0 or t["hi"] < 0) and abs(t["est"]) >= floor(k, none)
    return WORDS[2] if not sure else WORDS[0] if t["est"] * BETTER[k] > 0 else WORDS[1]


def family(pairs, keys, none):
    """{(name of A, name of B, outcome): A minus B}, adjusted together; pairs: [(name, row, name, row)]"""
    fam = {(a, b, k): boot(A[k] - B[k]) for a, A, b, B in pairs for k in keys}
    for (a, b, k), t in fam.items():
        assert np.isfinite(t["est"]), f"missing values: {a} {b} {k}"
    holm(list(fam.values()))
    for (_, _, k), t in fam.items():
        t["verdict"] = verdict(t, k, none)
    return fam


def frontier(names, fam):
    """rule 4: the schedules no other schedule beats on one primary outcome without losing on another"""
    flip = {WORDS[0]: WORDS[1], WORDS[1]: WORDS[0], WORDS[2]: WORDS[2]}
    v = lambda a, b, k: fam[a, b, k]["verdict"] if (a, b, k) in fam else flip[fam[b, a, k]["verdict"]]
    beaten = {}
    for s in names:
        by = [t for t in names if t != s and (w := [v(t, s, k) for k in PRIMARY]) and WORDS[0] in w and WORDS[1] not in w]
        if by:
            beaten[s] = by
    return [s for s in names if s not in beaten], beaten


def cell(R, rates, env, years, d, pay):
    none, base = R["none.tax" if pay == "tax" else "none"], f"{d}.{pay}."
    S = {s: R[base + s] for s in ALL if base + s in R}
    absent = [s for s in ALL if s not in S]
    # only a same-revenue schedule may be absent, and only where the search recorded that it cannot raise the revenue
    for s in SAME:
        assert (rates[f"{env}.{years}.{base}{s}"] is None) == (s in absent), f"{env} {years} {base}{s}: row and rate disagree"
    assert set(absent) <= set(SAME), f"{env} {years} {base}: missing {absent}"
    who = [k for k in WHO if all(S[s][k].any() for s in S)]      # the engine gives 0 for a group with nobody in it
    pair = lambda a, b: (a, S[a], b, S[b])
    main = S["main"]
    q1 = family([pair(f, e) for f in FLAT[1:-1] for e in (FLAT[0], FLAT[-1])], PRIMARY, none)
    q2 = family([pair(a, b) for a, b in itertools.combinations([s for s in SAME if s in S] + ["main"], 2)], PRIMARY, none)
    every = family([pair(a, b) for a, b in itertools.combinations(S, 2)], PRIMARY, none)
    stay, beaten = frontier(list(S), every)
    fams = {
        "against no programme": family([(s, S[s], "none", none) for s in S], PRIMARY, none),
        "against the example": family([pair(s, "main") for s in S if s != "main"], PRIMARY, none),
        "Q1 flat rates against the ends": q1,
        "Q2 same revenue": q2,
        "rising and capped against the example": family([pair(s, "main") for s in SHAPES], PRIMARY, none),
        "Q3 groups and children against the example": family([pair(s, "main") for s in S if s != "main"], who, none),
        "every pair": every,
    }
    ends = {k: boot(S[FLAT[0]][k] - S[FLAT[-1]][k]) for k in PRIMARY}
    out = {
        "rates": {s: rates[f"{env}.{years}.{base}{s}"] for s in SAME}, "not reachable": absent,
        "revenue against the example": {s: float(S[s]["mfTax"].mean() / main["mfTax"].mean()) for s in S},
        "Q1 a best rate in between": {k: [f for f in FLAT[1:-1] if all(q1[f, e, k]["verdict"] == WORDS[0] for e in (FLAT[0], FLAT[-1]))] for k in PRIMARY},
        "Q1 0% minus 60% (no verdict)": ends,
        "Q2 the shape matters": {k: sorted(f"{a} {t['verdict']} than {b}" for (a, b, q), t in q2.items() if q == k and t["verdict"] != WORDS[2]) for k in PRIMARY},
        "not beaten by any other": stay, "beaten by": beaten,
        "ledger": {s: {k: boot(S[s][k]) for k in LEDGER if k in S[s] and np.isfinite(S[s][k]).all()} for s in S},
        "ledger against the example": {s: {k: boot(S[s][k] - main[k]) for k in LEDGER if k in S[s] and k in main and np.isfinite(S[s][k] - main[k]).all()} for s in S if s != "main"},
        "families": {f: {"|".join(q): t for q, t in x.items()} for f, x in fams.items()},
    }
    if pay == "a1":      # the levers study's joining rule against today's, for the example schedule
        out["the example minus the published row"] = {k: boot(main[k] - R[base + "published"][k]) for k in PRIMARY}
    return out


def everywhere(res):
    """rule 5: per way of paying, each comparison whose verdict is the same in both designs, all three environments and every horizon run"""
    out = {}
    for pay in pays(20):
        want = {(e, y, d) for y in (20, 40) if pay in pays(y) for e in ENVS.values() for d in DESIGNS}
        seen = {}
        for name, r in res.items():
            e, y, d, p = name.split("|")
            if p != pay:
                continue
            for f, fam in r["families"].items():
                for q, t in fam.items():
                    seen.setdefault((f, q), {})[e, int(y), d] = t["verdict"]
        out[pay] = {f"{f}|{q}": next(iter(v.values())) for (f, q), v in seen.items() if set(v) == want and len(set(v.values())) == 1}
    return out


def analyse(cells):
    res = {}
    for (env, y), (R, rates) in sorted(cells.items()):
        for d in DESIGNS:
            for pay in pays(y):
                res[f"{env}|{y}|{d}|{pay}"] = cell(R, rates, env, y, d, pay)
                print("done", env, y, d, pay, flush=True)
    means = {f"{e}|{y}": {r: {k: float(v.mean()) for k, v in x.items() if np.isfinite(v).all()} for r, x in R.items()} for (e, y), (R, _) in cells.items()}
    return {"means": means, "cells": res, "holds everywhere": everywhere(res)}


def selftest():
    """a made-up cell whose answers are known: basket poverty is lowest at a flat 20%, wealth falls with the fee, nothing else moves; businesses-only is not reachable"""
    g, n = np.random.default_rng(1), 500
    seed = {k: g.normal(0, 1, n) for k in [*BETTER, *LEDGER]}
    rate = {"main": .2, "rise2": .2, "rise3": .2, "rise8": .2, "start0": .2, "cap20": .2, "cap30": .2, "cap40": .2, **{s: .2 for s in SAME}, **{f: int(f[4:]) / 100 for f in FLAT}}
    def row(r, poverty=0.0):
        v = {k: 50 + seed[k] + g.normal(0, .1, n) for k in [*BETTER, *LEDGER]}
        v["fgt0PY"] += 100 * (r - .2) ** 2 + poverty
        v["wtMedE"] = 1000 * (50 - 40 * r) + 100 * v["wtMedE"]
        v["mfTax"] = 1000 * r + 1 + g.normal(0, .1, n)
        v["gNonF0"] = v["gNonW"] = np.zeros(n)
        return v
    R = {"none": row(0, 30), "none.tax": row(0, 30), "c22.a1.published": row(.2)}
    R.update({f"c22.a1.{s}": row(rate[s], 5 if s == "eqpeople" else 0) for s in ALL if s != "eqbiz"})
    x = cell(R, {f"ref.20.c22.a1.{s}": None if s == "eqbiz" else .2 for s in SAME}, "ref", 20, "c22", "a1")
    q3, bad = x["families"]["Q3 groups and children against the example"], 0
    for ok, t in (
        (x["Q1 a best rate in between"]["fgt0PY"] == FLAT[1:7], "a best rate in between is found where there is one (4 to 30%, each at least 1 point below both ends)"),
        (not any(x["Q1 a best rate in between"][k] for k in PRIMARY if k != "fgt0PY"), "and nowhere else"),
        (all(len(v) == (4 if k == "fgt0PY" else 0) for k, v in x["Q2 the shape matters"].items()), "a shape matters only where one was made to"),
        (x["not reachable"] == ["eqbiz"] and not any("eqbiz" in q for q in q3), "a schedule that is not reachable is reported and left out"),
        ("flat60" in x["beaten by"] and "eqpeople" in x["beaten by"] and "flat12" in x["beaten by"]["main"] and "flat8" in x["not beaten by any other"], "rule 4 drops the beaten schedules and keeps a trade-off (8%: more wealth, more poverty than 20%)"),
        (not any("gNon" in q for q in q3) and any("gPart" in q for q in q3), "a group with nobody in it is left out"),
        (len(x["families"]["Q1 flat rates against the ends"]) == 70 and len(x["families"]["Q2 same revenue"]) == 50 and len(x["families"]["rising and capped against the example"]) == 35, "families have the planned sizes"),
    ):
        bad += not ok
        print("PASS " if ok else "FAIL ", t)
    fake = lambda v: {"families": {"F": {"a|b|k": {"verdict": v}}}}
    grid = {f"{e}|{y}|{d}|a1": fake("better") for e in ENVS.values() for y in (20, 40) for d in DESIGNS}
    ok = everywhere(grid)["a1"] == {"F|a|b|k": "better"}
    grid["str|40|rel|a1"] = fake("worse")
    ok = ok and everywhere(grid)["a1"] == {}
    grid.pop("str|40|rel|a1")
    ok = ok and everywhere(grid)["a1"] == {}
    print("PASS " if ok else "FAIL ", "rule 5 needs every setting present and in agreement")
    return bad + (not ok)


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(1 if selftest() else 0)
    out = next((a[6:] for a in sys.argv if a.startswith("--out=")), None)
    cells = load(sys.argv[1])
    bad, m = rule7(cells)
    print(f"published means compared: {m}; differing {len(bad)}", *bad[:5], sep="\n  ")
    if bad:
        sys.exit("rule 7: stopped")
    if len(cells) < 6:
        if "--partial" not in sys.argv:
            sys.exit(f"{len(cells)} of 6 cells complete; --partial checks what is there and writes no table")
        sys.exit(0)
    res = analyse(cells)
    if out:
        json.dump(res, open(out, "w"), indent=1)
        print("wrote", out)
