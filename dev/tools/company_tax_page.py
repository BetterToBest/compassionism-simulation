#!/usr/bin/env python3
"""The published tables of the company tax study of households, written from its results (no number is typed by hand).

    python3 dev/tools/company_tax_page.py TABLES.json INDEXCHECK_DIR [--check]

TABLES.json: output of company_tax_tables.py. INDEXCHECK_DIR: idx-ref.json, idx-adv.json, idx-str.json from company_tax_index_check.js.
Writes data/studies/ctax-main.json and dev/reports/company-tax-tables.md; --check compares and writes nothing."""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ENV = {"ref": "Reference", "adv": "Adverse", "str": "Stress"}
DESIGN = {"none": "No programme", "c22": "Full-coverage design", "rel": "Opt-in design"}
OPT = {"profit9": "8.58% of every corporation's profit", "value4": "3.74% of value added", "revenue1": "1.13% of revenue", "profit17": "17.0% of every corporation's profit",
       "value7": "7.08% of value added", "revenue2": "2.15% of revenue", "revenue10": "10% of revenue"}
PRIM = {"bNAPy": "below 30 days of basic living", "pov": "too little wealth", "hhCostKidPY": "children below the cost of living", "medWealthReal": "median wealth ($)", "emp": "employment"}
SEC = {"fgt1PY": "depth of poverty", "fgt2PY": "depth of poverty, squared", "hrs": "hours (change, share of full time)", "giniD": "inequality of income (Gini)", "wtT1E": "wealth share of the top 1%", "wtT10E": "wealth share of the top 10%",
       "wtB50E": "wealth share of the bottom half", "plv_19": "price level, year 20 (start = 1)", "cost": "programme cost, per adult a year ($)", "finTax": "conversion tax", "rtYkE": "income from shares and business",
       "hhWlthKidEnd": "children in families with too little wealth, last year", "wealth1": "real wealth, poorest fifth ($)", "wealth2": "real wealth, second fifth ($)", "wealth3": "real wealth, middle fifth ($)", "wealth4": "real wealth, fourth fifth ($)", "wealth5": "real wealth, richest fifth ($)"}
CHECKS = {"bNAPy": "below 30 days of basic living", "pov": "too little wealth", "hhCostKidPY": "children below the cost of living"}
DOLLAR = {"medWealthReal", "cost", "finTax", "wealth1", "wealth2", "wealth3", "wealth4", "wealth5", "rtYkE"}
FINE = {"giniD", "plv_19", "hrs"}


def split(v):
    w = "0%" if v.endswith(".w0") else "50%" if v.endswith(".w50") else "25%"
    p = v.split(".")
    return p[0], "kept" if "keep" in p else "returned" if "back" in p else "none added", w


def num(k, x, sign=True):
    s = "+" if sign and x > 0 else ""
    return s + (f"{x:,.0f}" if k in DOLLAR else f"{x:.4f}" if k in FINE else f"{x:.2f}").replace("-0.00", "0.00" if abs(x) < .005 else "-0.00")


def build(path, idx):
    J = json.load(open(path)); T = J["tables"]; rows = []; cols = ["environment", "design", "option", "added money", "share of every tax borne by pay", "outcome", "with today's tax", "effect", "lo95", "hi95", "Holm p", "effect found", "design's change to the effect", "design change lo95", "design change hi95"]
    for e in ENV:
        for d in DESIGN:
            for v in sorted(T[e][d], key=lambda v: (list(OPT).index(split(v)[0]), split(v)[1], split(v)[2])):
                o, m, w = split(v)
                for k, name in {**PRIM, **SEC}.items():
                    t = T[e][d][v][k]; c = t.get("design_changes_it") or {}
                    f = lambda x: None if x is None or x != x else float("%.5g" % x)
                    rows.append([ENV[e], DESIGN[d], OPT[o], m, w, name, f(t["today"]), f(t["est"]), f(t["lo"]), f(t["hi"]), f(t.get("holm")), t.get("effect"), f(c.get("est")), f(c.get("lo")), f(c.get("hi"))])
    meta = {"id": "ctax-main", "title": "A company tax as households meet it: every option against today's tax", "prereg": "prereg/2027-01-company-tax-households.md with Amendments 1 and 2 (research-update)", "report": "dev/reports/company-tax.md",
            "engine": "0268eb3", "seeds": 500, "rows": "three environments, 20 years, 66 rows", "command": "node runner/jobs/company-tax.js, then python3 dev/tools/company_tax_tables.py DIR --out=TABLES.json",
            "intervals": "95% paired-bootstrap intervals over seeds 1-500; the model's randomness only. Holm-adjusted p within each design and environment (five main outcomes, 25% of the tax borne by pay)",
            "limit": "the division of the tax between buyers, workers and owners is an input; companies do not invest less, close, move or hire differently; Stress without a programme is the same runs as Adverse", "n": len(rows)}
    out = {"data/studies/ctax-main.json": json.dumps({"meta": meta, "columns": cols, "data": [list(c) for c in zip(*rows)]}, separators=(",", ":"), ensure_ascii=False) + "\n"}
    L = ["# Tables of the company tax study of households", "", "Written by `dev/tools/company_tax_page.py`; the reading is in `company-tax.md`. Every figure is the option less today's company tax, in the same setting, over 20 years, as a mean of 500 paired runs with its 95% interval. Poverty and employment are in percentage points. "
         "**Bold**: an effect by the rule fixed beforehand (corrected for the number of tests). A quarter of every tax is borne by pay unless a table says otherwise. Without a programme, Stress is the same runs as Adverse, because Stress only weakens the programme. Secondary outcomes and every cell: `data/studies/ctax-main.json`.", ""]
    table = lambda head, body: L.extend(["|" + "|".join(head) + "|", "|" + "---|" * len(head)] + ["|" + "|".join(r) + "|" for r in body] + [""])
    cell = lambda k, t, bold=True: ("**" if bold and t.get("effect") else "") + num(k, t["est"]) + ("**" if bold and t.get("effect") else "") + f" ({num(k, t['lo'])} to {num(k, t['hi'])})"
    L += ["## Which options are no worse for households", "", "By decision rule 2, in every environment and design and at every division between pay and owners that was run.", ""]
    table(["Option", "Added money", "No worse for households", "Where it fails"], [[OPT[o.split(".")[0]], split(o)[1], "yes" if r["holds"] else "no",
          "; ".join(sorted({PRIM[x[3]] + ", " + DESIGN[x[1]].lower() for x in r["fails_at"]})) or "nowhere"] for o, r in J["rules"]["no_worse_for_households"].items()])
    L += ["## Does raising $850 billion and returning it help poorer households", "", "By decision rule 4: the shares below 30 days of basic living and with too little wealth both fall in every environment and design.", ""]
    table(["Option", "Helps"], [[OPT[o], "yes" if r else "no"] for o, r in J["rules"]["850_helps_poorer_households"].items()])
    for d in DESIGN:
        for e in ENV:
            if d == "none" and e == "str": continue
            t0 = T[e][d]["profit9"]
            L += [f"## {DESIGN[d]}, {ENV[e]}" + (" and Stress" if d == "none" and e == "adv" else ""), "", "With today's tax: " + "; ".join(f"{n} {num(k, t0[k]['today'], False)}" + ("" if k in DOLLAR else "%") for k, n in PRIM.items()) + ".", ""]
            table(["Option", "Added money", "Pay bears"] + list(PRIM.values()), [[OPT[split(v)[0]], split(v)[1], split(v)[2]] + [cell(k, T[e][d][v][k]) for k in PRIM]
                  for v in sorted(T[e][d], key=lambda v: (split(v)[2] != "25%", split(v)[2], list(OPT).index(split(v)[0]), split(v)[1]))])
    L += ["## Real wealth after 20 years, by fifth of starting wealth", "", "Dollars per adult, the option less today's tax.", ""]
    for d in DESIGN:
        for e in ("ref", "adv"):
            L += [f"### {DESIGN[d]}, {ENV[e]}", ""]
            table(["Option", "Added money", "Poorest fifth", "Second", "Middle", "Fourth", "Richest fifth"], [[OPT[split(v)[0]], split(v)[1]] + [num("cost", T[e][d][v][f"wealth{q}"]["est"]) + f" ({100*T[e][d][v][f'wealth{q}']['est']/T[e][d][v][f'wealth{q}']['today']:+.1f}%)" for q in range(1, 6)]
                  for v in sorted((v for v in T[e][d] if split(v)[2] == "25%"), key=lambda v: (list(OPT).index(split(v)[0]), split(v)[1]))])
    L += ["## Added check: payments that follow prices every year (opt-in design)", "", "Added after the results were read, so it gives no verdict (Amendment 2). Seeds 1-100. The design's own rule raises payments only after a year in which prices rose more than 5%.", ""]
    for e in ENV:
        D = json.load(open(os.path.join(idx, f"idx-{e}.json")))
        L += [f"### {ENV[e]}", ""]
        table(["Option", "Added money"] + [f"{n}, {'design rule' if 'design' in r else 'every year'}" for n in CHECKS.values() for r in D["rules"]],
              [[OPT[v.split(".")[0]], split(v)[1]] + ["%+.2f (%+.2f to %+.2f)" % tuple(D["rules"][r][v][k]) for k in CHECKS for r in D["rules"]] for v in D["rules"]["every year"] if v != "today"])
    out["dev/reports/company-tax-tables.md"] = "\n".join(L).rstrip() + "\n"
    return out


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]; bad = 0
    for f, s in build(a[0], a[1]).items():
        p = os.path.join(ROOT, f)
        if "--check" in sys.argv:
            ok = os.path.exists(p) and open(p, encoding="utf-8").read() == s; bad += not ok; print("PASS" if ok else "FAIL", f)
        else: open(p, "w", encoding="utf-8").write(s); print("wrote", f, len(s))
    sys.exit(1 if bad else 0)
