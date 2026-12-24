#!/usr/bin/env python3
"""Everything published from the equal-cost and parts study, written from its tables (no number is typed by hand).

    python3 dev/tools/compare_parts_page.py TABLES.json DIR [--check]

TABLES.json is the output of compare_parts_tables.py; DIR holds the runs, read here only for the matched payments (amounts-*.json). Writes data/studies/cp-cost.json, cp-parts.json, cp-children.json and
cp-means.json (every estimate; the findings page lists them), dev/reports/equal-cost-and-parts-tables.md, and the block of compare.html between the two EQUAL-COST markers. --check compares and writes nothing."""
import glob, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ENV = {"ref": "Reference", "adv": "Adverse", "str": "Stress"}
CELLS = [(e, y) for e in ENV for y in (20, 40)]
DESIGN = {"c22": "C2.2", "rel": "release design"}      # the names in the other study files; the findings page shows them as below
SHOWN = {"c22": "Full-coverage design", "rel": "Opt-in design"}
PAY = {"a1": "new money, fully backed", "a0.5": "new money, half backed", "a0": "new money, not backed", "tax": "a contribution"}
CASH = {"ubi": "Basic income, same total cost", "nit": "Negative income tax, same total cost", "ubiF": "Basic income, cost of the Basic Units only", "nitF": "Negative income tax, cost of the Basic Units only"}
PART = {"C": "Basic Units and conversion", "F": "Public Trust Foundations", "H": "Public Trust Housing", "Z": "Social Zone Harmonization", "I": "Citizens Internet Portal"}
OUT = {"bNAPy": "below 30 days of basic living (points)", "fgt0PY": "below the cost of living (points)", "ppovA": "too little wealth (points)", "wtMedE": "median real wealth (dollars)", "endoAnn": "inflation (points a year)"}
KIDS = {"hhCostKidPY": "children below the cost of living (points)", "hhBleiKidPY": "children below 30 days of basic living (points)", "hhWlthKidEnd": "children in families with too little wealth, last year (points)"}
KIND = {"alone": "alone", "last in": "added last", "shapley": "average over all orders", "interaction": "pair"}
META = {"prereg": "prereg/2026-12-equal-cost-and-parts.md (research-update; Amendments 1 and 2)", "report": "dev/reports/equal-cost-and-parts.md", "engine": "50bc51d", "seeds": 500,
        "rows": "three environments, 20 and 40 years", "resultsFolders": "cparts-<part>-<env>-<years>-50bc51d", "deposit": "deposit reserved as DOI 10.5281/zenodo.25592678",
        "command": "node runner/jobs/compare-parts.js, then python3 dev/tools/compare_parts_tables.py DIR --out=TABLES.json",
        "intervals": "95% paired-bootstrap intervals over seeds 1-500 (2,000 replicates); the model's randomness only. Holm-adjusted p within the preregistered families",
        "limit": "giving cash and the programme the same backed share is an assumption made so that they can be compared, not a finding; so is the programme's own backing; rows with cash half backed or not backed were run again on Dec 24, 2026 with the payments counted as income (Amendment 2), and the first ones are kept in cp-means as 'equal cost, first published (superseded)'"}


def num(k, v):
    return f"${v:,.0f}" if k == "wtMedE" else f"{v:.1f}" if abs(v) >= 0.05 else "0.0"


def signed(k, v):
    s = f"{abs(v):,.0f}" if k == "wtMedE" else f"{abs(v):.2f}"
    return ("" if float(s.replace(",", "")) == 0 else "+" if v > 0 else "−") + ("$" if k == "wtMedE" else "") + s


def columns(ident, title, cols, rows):
    return json.dumps({"meta": dict(META, id=ident, title=title, n=len(rows)), "columns": cols, "data": [list(c) for c in zip(*rows)]}, ensure_ascii=False, separators=(",", ":"))


def est(t):
    return [float(f"{t[k]:.6g}") for k in ("est", "lo", "hi", "holm")] + [t["verdict"]]


def tally(ts):
    """one word for the six cells of a comparison, or the counts where they differ"""
    n = {}
    for t in ts:
        n[t["verdict"]] = n.get(t["verdict"], 0) + 1
    if len(n) == 1:
        return f"{next(iter(n))} (all {len(ts)})"
    return ", ".join(f"{w} {n[w]}" for w in ("better", "no material difference", "worse", "not matched, no verdict") if w in n)


def build(R, amounts):
    C = {c: R[f"C-{c[0]}-{c[1]}"] for c in CELLS if f"C-{c[0]}-{c[1]}" in R}
    P = {c: R[f"P-{c[0]}-{c[1]}"] for c in CELLS if f"P-{c[0]}-{c[1]}" in R}
    S = {c: R["second reading"][f"{c[0]}-{c[1]}"] for c in CELLS if "second reading" in R}      # Amendment 2, item 5
    files, head = {}, ["environment", "years"]
    tail = ["difference", "lo95", "hi95", "adjusted p", "verdict"]
    rows = [[ENV[e], y, DESIGN[d], PAY[p], PAY[p], CASH[c], OUT[k]] + est(t) for (e, y), r in C.items() for d in DESIGN for p in PAY for c in CASH for k in OUT for t in [r["design minus cash"][f"{d}.{p}"][c][k]]]
    rows += [[ENV[e], y, DESIGN[d], PAY["a1"], PAY[p], CASH[c], OUT[k]] + est(r["design at full backing minus cash at less"][d][f"{k}|{p}|{c}"]) for (e, y), r in C.items() for d in DESIGN for p in ("a0.5", "a0") for c in CASH for k in OUT]
    files["data/studies/cp-cost.json"] = columns("cp-cost", "The design minus a cash design of the same cost", head + ["design", "design paid for by", "cash paid for by", "compared with", "outcome"] + tail, rows)
    rows = [[ENV[e], y, DESIGN[d], KIND[kind], " with ".join(PART[x] for x in q.split("|")[0]), {**OUT, **KIDS}[q.split("|")[1]]] + est(t) for (e, y), r in P.items() for d in DESIGN for kind in KIND for q, t in r[d][kind].items()]
    files["data/studies/cp-parts.json"] = columns("cp-parts", "What each of the five parts adds, and how pairs of parts work together", head + ["design", "measure", "part", "outcome", "effect"] + tail[1:], rows)
    rows = []
    for (e, y), r in C.items():
        for p in PAY:
            for q, t in r["children"][p].items():
                d, c, what, k = q.split("|")
                rows.append([ENV[e], y, DESIGN[d], PAY[p], "the design" if c == "cco" else CASH[c], "no programme" if what == "against none" else "the design minus this cash design", KIDS[k]] + est(t))
    files["data/studies/cp-children.json"] = columns("cp-children", "Children under each design", head + ["design", "paid for by", "row", "compared with", "outcome"] + tail, rows)
    keys = [k for k in next(iter(C.values()))["means"]["none"]]
    rows = []
    for part, cells in (("equal cost", C), ("five parts", P)):
        for (e, y), r in cells.items():
            for name, m in r["means"].items():
                rows.append([part, ENV[e], y, name, amounts.get(f"{e}.{y}.{name}")] + [float(f"{m[k]:.7g}") if k in m and m[k] == m[k] else None for k in keys])
    for (e, y), r in C.items():
        for name, m in r.get("superseded", {}).items():
            rows.append(["equal cost, first published (superseded)", ENV[e], y, name, None] + [float(f"{m[k]:.7g}") if k in m and m[k] == m[k] else None for k in keys])
    for (e, y), r in S.items():
        for name, m in r["means"].items():
            rows.append(["equal cost, all support counted as income (second reading)", ENV[e], y, name, None] + [float(f"{m[k]:.7g}") if k in m and m[k] == m[k] else None for k in keys])
    files["data/studies/cp-means.json"] = columns("cp-means", "The mean of every row and every outcome recorded", ["part", *head, "row", "payment per adult a year"] + keys, rows)

    # the tables, once as Markdown for the report and once as HTML for the page
    T = []      # (level, title, open, columns, rows)
    for d in DESIGN:
        T.append(("Against cash, all six cells: " + SHOWN[d].lower(), True, ["Paid for by", "Cash design"] + [v.split(" (")[0] for v in OUT.values()],
                  [[PAY[p], CASH[c]] + [tally([r["design minus cash"][f"{d}.{p}"][c][k] for r in C.values()]) for k in OUT] for p in PAY for c in CASH]))
    for d in DESIGN:
        T.append(("Fully backed design against cash with less backing: " + SHOWN[d].lower(), False, ["Cash paid for by", "Cash design"] + [v.split(" (")[0] for v in OUT.values()],
                  [[PAY[p], CASH[c]] + [tally([r["design at full backing minus cash at less"][d][f"{k}|{p}|{c}"] for r in C.values()]) for k in OUT] for p in ("a0.5", "a0") for c in CASH]))
    for d in DESIGN:
        for p in ("a1", "tax"):
            for (e, y), r in C.items():
                m, none = r["means"], "none.tax" if p == "tax" else "none"
                line = lambda name, row: [name, f"${m[row]['cost']:,.0f}"] + [num(k, m[row][k]) for k in OUT]
                body = [line("No programme", none), line(SHOWN[d], f"{d}.{p}.cco")]
                for c in CASH:
                    x = line(CASH[c], f"{d}.{p}.{c}")
                    for i, k in enumerate(OUT):
                        v = r["design minus cash"][f"{d}.{p}"][c][k]["verdict"]
                        x[2 + i] += {"better": " (design better)", "worse": " (cash better)", "not matched, no verdict": " (not matched)"}.get(v, "")
                    body.append(x)
                T.append((f"{SHOWN[d]}, paid for by {PAY[p]}: {ENV[e]}, {y} years", False, ["", "Cost per adult a year"] + list(OUT.values()), body))
    for (e, y), r in C.items():
        if "superseded" not in r:
            continue
        m, old, two = r["means"], r["superseded"], S.get((e, y), {}).get("means")
        body = []
        for d in DESIGN:
            for p in ("a0.5", "a0"):
                g = m[f"{d}.{p}.cco"]
                body.append([SHOWN[d], PAY[p].split(", ")[1], "", num("endoAnn", g["endoAnn"])] + ([num("endoAnn", two[f"{d}.{p}.cco"]["endoAnn"])] if two else []) + [num("ppovA", g["ppovA"]), num("fgt0PY", g["fgt0PY"]), "", num("wtMedE", g["wtMedE"])])
                for c in CASH:
                    o, n, v = old[f"{d}.{p}.{c}"], m[f"{d}.{p}.{c}"], r["design minus cash"][f"{d}.{p}"][c]
                    mark = lambda k: {"better": " (design better)", "worse": " (cash better)", "not matched, no verdict": " (not matched)"}.get(v[k]["verdict"], "")
                    body.append([CASH[c], PAY[p].split(", ")[1], num("endoAnn", o["endoAnn"]), num("endoAnn", n["endoAnn"]) + mark("endoAnn")] + ([num("endoAnn", two[f"{d}.{p}.{c}"]["endoAnn"])] if two else [])
                                + [num("ppovA", n["ppovA"]) + mark("ppovA"), num("fgt0PY", n["fgt0PY"]) + mark("fgt0PY"), num("wtMedE", o["wtMedE"]), num("wtMedE", n["wtMedE"]) + mark("wtMedE")])
        T.append((f"Half backed and not backed, corrected: {ENV[e]}, {y} years", False, ["", "Backing", "Inflation, first published (points a year)", "Inflation, corrected"] + (["Inflation, if Basic Units count as income too"] if two else [])
                  + ["too little wealth (points)", "below the cost of living (points)", "Median real wealth, first published", "Median real wealth, corrected"], body))
    for d in DESIGN:
        for (e, y), r in P.items():
            T.append((f"What each part adds, {SHOWN[d].lower()}: {ENV[e]}, {y} years", False, ["Part", "Measure"] + list(OUT.values()),
                      [[PART[x], KIND[kind]] + [f"{signed(k, r[d][kind][f'{x}|{k}']['est'])}" + {"adds": " (adds)", "takes away": " (takes away)"}.get(r[d][kind][f"{x}|{k}"]["verdict"], "") for k in OUT] for x in PART for kind in ("alone", "last in")]))
    for (e, y), r in C.items():
        m = r["means"]
        T.append((f"Children, paid for by new money, fully backed: {ENV[e]}, {y} years", False, [""] + list(KIDS.values()),
                  [["No programme"] + [num(k, m["none"][k]) for k in KIDS]] + [[name] + [num(k, m[f"{d}.a1.{c}"][k]) for k in KIDS] for d in DESIGN for c, name in [("cco", SHOWN[d])] + [(c, CASH[c] + " as the " + SHOWN[d].lower()) for c in CASH]]))
    files["dev/reports/equal-cost-and-parts-tables.md"] = "# Tables of the equal-cost and parts study\n\nWritten by `dev/tools/compare_parts_page.py`; the reading is in `equal-cost-and-parts.md`. Six cells: three environments, 20 and 40 years. " \
        "\"Better\" and \"worse\" are the design's, by the rule fixed beforehand (adjusted p below 0.05, the interval excludes zero, and the difference is material: 1 point, or 5% of the no-programme median wealth). Every estimate with its interval is in `data/studies/cp-*.json`.\n\nRows in which cash is half backed or not backed are the corrected ones (Dec 24, 2026; the reason is in `equal-cost-and-parts.md`).\n" \
        + "".join(f"\n## {t}\n\n|{'|'.join(h)}|\n|{'---|' * len(h)}\n" + "".join(f"|{'|'.join(b)}|\n" for b in body) for t, _, h, body in T)
    esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;")
    html = "".join(f'<details{" open" if o else ""}><summary>{esc(t)}</summary><div class="fx-tw"><table class="fx-table"><thead><tr>' + "".join(f'<th scope="col">{esc(h)}</th>' for h in hs) + "</tr></thead><tbody>"
                   + "".join("<tr>" + "".join((f'<th scope="row">{esc(x)}</th>' if i == 0 else f"<td>{esc(x)}</td>") for i, x in enumerate(b)) + "</tr>" for b in body) + "</tbody></table></div></details>\n" for t, o, hs, body in T)
    page = open(os.path.join(ROOT, "compare.html"), encoding="utf-8").read()
    a, b = "<!-- EQUAL-COST-TABLES:BEGIN -->\n", "<!-- EQUAL-COST-TABLES:END -->"
    if page.count(a) != 1 or page.count(b) != 1:
        sys.exit("markers missing in compare.html")
    files["compare.html"] = page[:page.index(a) + len(a)] + html + page[page.index(b):]
    return files


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    R, amounts = json.load(open(args[0])), {}
    for f in glob.glob(os.path.join(args[1], "**", "amounts-*.json"), recursive=True):
        amounts.update(json.load(open(f))["amounts"])
    cells = sum(k != "second reading" for k in R)
    if cells != 12 and "--draft" not in sys.argv:
        sys.exit(f"{cells} of 12 cells")
    bad = 0
    for name, text in build(R, amounts).items():
        path = os.path.join(ROOT, name)
        same = os.path.exists(path) and open(path, encoding="utf-8").read() == text
        if "--check" in sys.argv:
            bad += not same
            print("same " if same else "DIFFERENT", name)
        else:
            open(path, "w", encoding="utf-8").write(text)
            print("wrote", name, len(text))
    sys.exit(1 if bad else 0)
