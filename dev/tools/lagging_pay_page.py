#!/usr/bin/env python3
"""Everything published from the lagging-pay study, written from its tables (no number is typed by hand).

    python3 dev/tools/lagging_pay_page.py TABLES.json [--check]

TABLES.json is the output of lagging_pay_tables.py. Writes data/studies/lag-main.json, lag-readings.json, lag-change.json and lag-means.json (the findings page lists them),
dev/reports/lagging-pay-tables.md, and the block of findings.html between the two LAG-TABLES markers. --check compares and writes nothing."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ENV = {"ref": "Reference", "adv": "Adverse", "str": "Stress", "his": "US prices 2005 to 2025"}
DESIGN = {"c22": "C2.2", "rel": "release design"}      # the names in the other study files; the findings page shows them as below
SHOWN = {"c22": "Full-coverage design", "rel": "Opt-in design"}
SETTING = {"now4": "no lag, 4% inflation", "mon4": "payments adjusted monthly, 4% inflation", "qtr4": "payments adjusted quarterly, 4% inflation", "yr2": "payments adjusted yearly, 2% inflation",
           "yr4": "payments adjusted yearly, 4% inflation", "yr8": "payments adjusted yearly, 8% inflation", "late4": "pay and payments a year later still, 4% inflation", "nev4": "payments never raised, 4% inflation",
           "nowh": "no lag, past US prices", "yrh": "payments adjusted yearly, past US prices", "lateh": "pay and payments a year later still, past US prices", "nevh": "payments never raised, past US prices"}
OUT = {"moF0": "months with nothing left (points)", "moB30W": "worst month under 30 days of savings (points)", "fgt0PY": "below the cost of living (points)", "ppovA": "too little wealth (points)",
       "moInt": "interest on borrowing (dollars a year)", "endoAnn": "inflation from the programme (points a year)"}
KIDS = {"moKF0": "children: months with nothing left (points)", "moKB30W": "children: worst month under 30 days of savings (points)", "hhCostKidPY": "children below the cost of living (points)",
        "hhWlthKidEnd": "children in families with too little wealth, last year (points)"}
BESIDE = {"moP30W": "worst month under 30 days, the paper's own formula (points)", "moB30": "average month under 30 days of savings (points)", "moBW": "days of basics in savings, worst month", "bNAPy": "below 30 days of basic living, one price for all (points)",
          "moF0Y": "years with any month with nothing left (points)", "moF0E": "months with nothing left, last year (points)", "wtMedE": "median real wealth (dollars)"}
NAMES, DOLLARS = {**OUT, **KIDS, **BESIDE}, ("moInt", "wtMedE", "cost", "poSub", "phSub", "phSubE", "moUn")
ROW = {"pct": "The design with the percentage discount", "held": "The design with held prices", "pctcash": "Percentage discount, plus the same money as cash", "ubi": "Basic income alone, same total cost",
       "ubiheld": "Basic income beside held prices, same total cost", "ubibu": "Basic income alone, the smaller cost", "ubiheldbu": "Basic income beside held prices, the smaller cost",
       "reach75": "Foundations reach 75%", "reach75cash": "Same money as cash: reach 75%", "reach100": "Foundations reach 100%", "reach100cash": "Same money as cash: reach 100%", "ubi100": "Basic income alone, same cost: reach 100%",
       "ubiheld100": "Basic income beside held prices: reach 100%", "alltransport": "All transport held", "alltransportcash": "Same money as cash: all transport", "swpct": "Pay swings by month: percentage discount",
       "swheld": "Pay swings by month: held prices", "swcash": "Pay swings by month: same money as cash", "swubi": "Pay swings by month: basic income, same cost", "halfpct": "New money half matched: percentage discount",
       "halfheld": "New money half matched: held prices", "halfcash": "New money half matched: same money as cash", "halfubi": "New money half matched: basic income, same cost"}
PAIR = {"held - pctcash": "Held prices against the same money as cash", "ubiheld - ubi": "A basic income beside held prices against a basic income alone, same total cost",
        "ubiheldbu - ubibu": "A basic income beside held prices against a basic income alone, the smaller cost", "held - pct": "Held prices against the percentage discount", "held - ubi": "The design with held prices against a basic income, same total cost"}
READ = {"reach75 - cash": "Foundations reach 75%, against the same money as cash", "reach100 - cash": "Foundations reach 100%, against the same money as cash", "reach100 - ubi": "Foundations reach 100%, against a basic income",
        "ubiheld100 - ubi100": "Reach 100%: a basic income beside held prices, against a basic income alone", "alltransport - cash": "All transport held, against the same money as cash", "swings: held - pct": "Pay swings by month: held prices against the discount",
        "swings: held - cash": "Pay swings by month: held prices against cash", "swings: held - ubi": "Pay swings by month: held prices against a basic income", "half matched: held - pct": "New money half matched: held prices against the discount",
        "half matched: held - cash": "New money half matched: held prices against cash", "half matched: held - ubi": "New money half matched: held prices against a basic income"}
WORDS = ("better", "no material difference", "worse")
META = {"prereg": "prereg/2026-12-lagging-pay.md with Amendment 1 (research-update)", "report": "dev/reports/lagging-pay.md", "engine": "eca5dc1 (first two slices 472822f, identical output)", "seeds": 500,
        "rows": "three environments at 20 and 40 years, 120 rows, 66 more at 20 years; 60 on the US price path of 2005 to 2025", "resultsFolders": "clag-<part>-<env>-<years>-eca5dc1",
        "command": "node runner/jobs/lagging-pay.js, then python3 dev/tools/lagging_pay_tables.py DIR --out=TABLES.json", "deposit": "DOI 10.5281/zenodo.25854976 (published Jan 1, 2027)", "intervals": "95% paired-bootstrap intervals over seeds 1-500 (2,000 replicates); the model's randomness only. Holm-adjusted p within the preregistered families",
        "limit": "the quantity of essentials bought is fixed, so no shortage, queue or loss of efficiency can appear; households do not cut back or plan ahead inside the year"}
# The words of the findings page, written once every piece is in. {row|outcome} is a mean of the Reference environment at 20 years, printed with its place in lag-means.json; {his:row|outcome} one of the US price path.
LEAD = """    <p class="fx-lead">A held price should help most when prices rise month by month while pay and benefits catch up later. The study above could not show that, because its model raised everything together. This one, planned before it was run, follows each household through the twelve months of every year. It counts the months with nothing left after basics, the days of basics that savings cover in the worst month, and the interest on borrowing. Payments are adjusted monthly, quarterly, yearly, a year later still, or never.</p>
    <ul>
      <li><strong>Even with late pay and payments, the model does not show held prices protecting people better than the same money as cash.</strong> No design and no timing passed the test set beforehand. The differences between the two in months with nothing left are all below a third of a point. With yearly adjustments (Reference, 20 years), the full-coverage design leaves {c22.yr4.held|moF0} of months with nothing left with held prices and {c22.yr4.pctcash|moF0} with cash; the opt-in design, {rel.yr4.held|moF0} and {rel.yr4.pctcash|moF0}; no programme, {none.yr4|moF0}.</li>
      <li><strong>How quickly payments follow prices matters much more.</strong> In the opt-in design {rel.now4.held|fgt0PY} are below the cost of living when pay and payments keep up, {rel.mon4.held|fgt0PY} with payments adjusted monthly, {rel.qtr4.held|fgt0PY} quarterly, {rel.yr4.held|fgt0PY} yearly, {rel.late4.held|fgt0PY} when both come a year later still, and {rel.nev4.held|fgt0PY} when payments are never raised. In the full-coverage design: {c22.now4.held|fgt0PY}, {c22.mon4.held|fgt0PY}, {c22.qtr4.held|fgt0PY}, {c22.yr4.held|fgt0PY}, {c22.late4.held|fgt0PY} and {c22.nev4.held|fgt0PY}. Monthly or quarterly adjustment is the design’s own rule. (This comparison was not one of the planned tests.)</li>
      <li><strong>Held prices do help a little against today’s discount,</strong> by less than the size counted as material: {rel.yr4.held|fgt0PY} against {rel.yr4.pct|fgt0PY} below the cost of living in the opt-in design with yearly adjustments.</li>
      <li><strong>A basic income beside held prices did not do better than a basic income alone of the same cost,</strong> at either size of cost. In a few of the harshest 40-year runs it did worse, by about one point.</li>
      <li><strong>Little of the squeeze shows up as interest.</strong> It averages {none.yr4|moInt} per adult a year with no programme, because in the model households that run short mostly draw on savings or go without: only {none.yr4|moBo} of adult-years include any borrowing.</li>
      <li><strong>The size of the basic income decides how it compares with the design.</strong> At the same total cost, a basic income leaves fewer adults below the cost of living ({c22.yr4.ubi|fgt0PY} against {c22.yr4.held|fgt0PY}, full coverage). At the cost of Basic Units and price cuts alone, it leaves many more ({c22.yr4.ubibu|fgt0PY}). For children the design does as well or better in every main comparison at the same total cost.</li>
    </ul>
    <p class="fx-note"><strong>What the model leaves out.</strong> Held goods are about a seventh of a single adult’s basket, and Foundations reach at most half of those purchases; rent is not held. The amount of basics is fixed, so there are no shortages or queues. Nobody values knowing a price will not move. Pay raises always catch up in the end. New money is fully matched by output in the main runs, for the design and the basic income alike, which is an assumption. Below, “better” and “worse” follow a rule fixed beforehand. Report: <code>dev/reports/lagging-pay.md</code>.</p>
"""


def num(k, v):
    s = f"{abs(v):,.0f}" if k in DOLLARS else f"{abs(v):.1f}"
    return ("-" if v < 0 and s.strip("0.") else "") + ("$" if k in DOLLARS else "") + s


def columns(ident, title, cols, rows):
    return json.dumps({"meta": dict(META, id=ident, title=title, n=len(rows)), "columns": cols, "data": [list(c) for c in zip(*rows)]}, ensure_ascii=False, separators=(",", ":"))


def tally(ts):
    """one word for the cells of a comparison, or the counts where they differ"""
    n = {w: ts.count(w) for w in (*WORDS, "not matched, no verdict") if w in ts}
    return (ts[0] if len(ts) == 1 else f"{ts[0]} (all {len(ts)})") if len(n) == 1 else ", ".join(f"{w} {c}" for w, c in n.items())


def span(ts, k):
    f = (lambda v: num(k, v)) if k in DOLLARS else (lambda v: f"{v:.2f}".replace("-0.00", "0.00"))
    lo, hi = f(min(t["est"] for t in ts)), f(max(t["est"] for t in ts))
    return lo if len(ts) == 1 else f"{lo} to {hi}"


def build(D):
    files, head = {}, ["environment", "years", "design", "setting"]
    split = lambda c: c.split(".")
    lead = lambda c: (lambda e, y, d, s: [ENV[e], int(y), DESIGN[d], SETTING[s]])(*split(c))
    order = lambda c: (lambda e, y, d, s: (d != "c22", list(SETTING).index(s), int(y), list(ENV).index(e)))(*split(c))
    est = lambda t: [float(f"{t[k]:.5g}") for k in ("est", "lo", "hi")] + [float(f"{t['holm']:.5g}") if "holm" in t else None, t.get("verdict", "shown without a verdict")]
    tail = ["difference", "lo95", "hi95", "adjusted p", "verdict"]
    main, read, lag = ({c: D[g][c] for c in sorted(D[g], key=order)} for g in ("main", "readings", "lag"))
    files["data/studies/lag-main.json"] = columns("lag-main", "Held prices when pay and benefits lag: every comparison and outcome", head + ["comparison", "outcome"] + tail,
        [lead(c) + [PAIR[t], NAMES[k]] + est(q) for c, r in main.items() for fam in ("primary", "children", "beside") for t, ks in r[fam].items() for k, q in ks.items()]
        + [lead(c) + [ROW[a] + " against no programme", NAMES[k]] + est(q) for c, r in main.items() for a, ks in r["against none"].items() for k, q in ks.items()])
    files["data/studies/lag-readings.json"] = columns("lag-readings", "Held prices when pay and benefits lag: other readings", head + ["reading", "outcome"] + tail,
        [lead(c) + [READ[t], NAMES[k]] + est(q) for c, r in read.items() for fam in ("primary", "beside") for t, ks in r[fam].items() for k, q in ks.items()])
    files["data/studies/lag-change.json"] = columns("lag-change", "Held prices when pay and benefits lag: how each comparison changes from no lag", head + ["comparison", "outcome", "change", "lo95", "hi95"],
        [lead(c) + [PAIR[t], NAMES[k]] + est(q)[:3] for c, r in lag.items() for t, ks in r.items() for k, q in ks.items()])
    keys = list(dict.fromkeys(["cost"] + list(NAMES) + sorted({k for m in D["means"].values() for v in m.values() for k in v})))
    rows, at = [], {}
    for cell, m in D["means"].items():
        e, y = cell.split(".")
        for name in sorted(m):
            d, s, r = (name.split(".") + [""])[:3]
            at[cell, name] = len(rows)
            rows.append([ENV[e], int(y), DESIGN.get(d, "none"), SETTING[s], ("No programme" + (", pay swings by month" if r else "")) if d == "none" else ROW[r]] + [float(f"{m[name][k]:.6g}") if k in m[name] else None for k in keys])
    files["data/studies/lag-means.json"] = columns("lag-means", "Held prices when pay and benefits lag: the mean of every row and every outcome recorded", head + ["row"] + keys, rows)

    T, short, strip = [], [v.split(" (")[0] for v in OUT.values()], lambda s: s.split(" (")[0]      # (title, open, columns, rows)
    settings = [(d, s) for d in DESIGN for s in SETTING]
    cells = lambda src, d, s: [r for c, r in src.items() if split(c)[2:] == [d, s]]
    lean = strip(BESIDE["moP30W"])      # beside the leaning measure, always
    for t in PAIR:
        T.append((PAIR[t], t in ("held - pctcash", "ubiheld - ubi"), ["Design", "Setting"] + short, [[SHOWN[d], SETTING[s]] + [tally([r["primary"][t][k]["verdict"] for r in cells(main, d, s)]) for k in OUT] for d, s in settings]))
        T.append((PAIR[t] + ": smallest and largest difference", False, ["Design", "Setting"] + list(OUT.values()) + [lean],
                  [[SHOWN[d], SETTING[s]] + [span([r["primary"][t][k] for r in cells(main, d, s)], k) for k in OUT] + [span([r["beside"][t]["moP30W"] for r in cells(main, d, s)], "moP30W")] for d, s in settings]))
    T.append(("Children", False, ["Comparison", "Design", "Setting"] + [strip(v) for v in KIDS.values()], [[PAIR[t], SHOWN[d], SETTING[s]] + [tally([r["children"][t][k]["verdict"] for r in cells(main, d, s)]) for k in KIDS] for t in PAIR for d, s in settings]))
    for t in PAIR:
        T.append((PAIR[t] + ": how much the difference changes from no lag", False, ["Design", "Setting"] + list(OUT.values()), [[SHOWN[d], SETTING[s]] + [span([r[t][k] for r in cells(lag, d, s)], k) for k in OUT] for d, s in settings if cells(lag, d, s)]))
    done = [(d, s) for d, s in settings if cells(read, d, s)]
    T.append(("Other readings (20 years)", False, ["Reading", "Design", "Setting"] + short, [[READ[t], SHOWN[d], SETTING[s]] + [tally([r["primary"][t][k]["verdict"] for r in cells(read, d, s)]) for k in OUT] for t in READ for d, s in done]))
    T.append(("Other readings (20 years): smallest and largest difference", False, ["Reading", "Design", "Setting"] + list(OUT.values()) + [lean],
              [[READ[t], SHOWN[d], SETTING[s]] + [span([r["primary"][t][k] for r in cells(read, d, s)], k) for k in OUT] + [span([r["beside"][t]["moP30W"] for r in cells(read, d, s)], "moP30W")] for t in READ for d, s in done]))
    extra = {"moP30W": lean, "moPay": "pay as % of what it would be without the lag", "moBen": "payments as % of what they would be without the lag", "cost": "programme cost, per adult a year"}
    for c in main:
        e, y, d, s = split(c)
        m = D["means"][f"{e}.{y}"]
        line = lambda name, v: [name] + [num(k, v[k]) for k in OUT] + [num(k, v[k]) if k in v else "" for k in extra]
        T.append((f"{SHOWN[d]}, {SETTING[s]}: {ENV[e]}, {y} years", False, ["Row"] + list(OUT.values()) + list(extra.values()),
                  [line("No programme", m[f"none.{s}"])] + [line(ROW[a], m[f"{d}.{s}.{a}"]) for a in ("pct", "held", "pctcash", "ubi", "ubiheld", "ubibu", "ubiheldbu")]))
    files["dev/reports/lagging-pay-tables.md"] = "# Tables of the lagging-pay study\n\nWritten by `dev/tools/lagging_pay_page.py`; the reading is in `lagging-pay.md`. \"Better\" and \"worse\" follow the rule fixed beforehand: adjusted p below 0.05, the interval excludes zero, and the difference is material " \
        "(1 point, or 10% of the no-programme row's interest). They say how the first row named does against the second. A setting at 4% inflation counts six runs (three environments, 20 and 40 years); past US prices count one. Every estimate with its interval is in `data/studies/lag-*.json`.\n" \
        + "".join(f"\n## {t}\n\n|{'|'.join(h)}|\n|{'---|' * len(h)}\n" + "".join(f"|{'|'.join(b)}|\n" for b in body) for t, _, h, body in T)
    esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;")

    def word(x):
        if x[1].startswith("label:"):
            return f'<span class="snum" data-study="lag-means" data-src="setting">{x[1][6:]}</span>'
        cell, name = ("his.21", x[1][4:]) if x[1].startswith("his:") else ("ref.20", x[1])
        row, k = name.split("|")
        unit = " points" if k == "endoAnn" else "" if k in DOLLARS else "%"
        return f'<span class="snum" data-study="lag-means" data-src="row {at[cell, row]} {k}">{num(k, D["means"][cell][row][k])}{unit}</span>'
    html = re.sub(r"\{([^{}]+)\}", word, LEAD) + '<div id="lag-tables" data-src="data/studies/lag-means.json, lag-main.json, lag-readings.json, lag-change.json">\n' + "".join(
        f'<details{" open" if o else ""}><summary>{esc(t)}</summary><div class="fx-tw"><table class="fx-table"><thead><tr>' + "".join(f'<th scope="col">{esc(h)}</th>' for h in hs) + "</tr></thead><tbody>"
        + "".join("<tr>" + "".join((f'<th scope="row">{esc(x)}</th>' if i == 0 else f"<td>{esc(x)}</td>") for i, x in enumerate(b)) + "</tr>" for b in body) + "</tbody></table></div></details>\n" for t, o, hs, body in T) + "</div>\n"
    with open(os.path.join(ROOT, "findings.html"), encoding="utf-8") as f:
        page = f.read()
    a, b = "<!-- LAG-TABLES:BEGIN -->\n", "<!-- LAG-TABLES:END -->"
    if not LEAD or page.count(a) != 1 or page.count(b) != 1:
        print("findings.html left alone: no words yet, or its two LAG-TABLES markers are missing")
        return files
    files["findings.html"] = page[:page.index(a) + len(a)] + html + page[page.index(b):]
    return files


if __name__ == "__main__":
    with open(sys.argv[1]) as f:
        files, bad = build(json.load(f)), 0
    for name, text in files.items():
        path = os.path.join(ROOT, name)
        if "--check" in sys.argv:
            same = os.path.exists(path) and open(path, encoding="utf-8").read() == text
            bad += not same
            print("same   " if same else "DIFFERS", name)
        else:
            with open(path, "w", encoding="utf-8") as f:
                f.write(text)
            print("wrote", name, len(text))
    sys.exit(1 if bad else 0)
