#!/usr/bin/env python3
"""Everything published from the held-prices study, written from its tables (no number is typed by hand).

    python3 dev/tools/held_prices_page.py TABLES.json [--check]

TABLES.json is the output of held_prices_tables.py. Writes data/studies/held-main.json, held-readings.json and held-means.json (the findings page lists them),
dev/reports/held-prices-tables.md, and the block of findings.html between the two HELD-TABLES markers. --check compares and writes nothing."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ENV = {"ref": "Reference", "adv": "Adverse", "str": "Stress"}
DESIGN = {"c22": "C2.2", "rel": "release design"}      # the names in the other study files; the findings page shows them as below
SHOWN = {"c22": "Full-coverage design", "rel": "Opt-in design"}
SETTING = {"a1": "fully backed", "a0.5": "half backed", "a0": "not backed", "o4": "fully backed, outside inflation 4%", "o8": "fully backed, outside inflation 8%"}
OUT = {"bNAPy": "below 30 days of basic living (points)", "fgt0PY": "below the cost of living (points)", "ppovA": "too little wealth (points)", "wtMedE": "median real wealth (dollars)", "endoAnn": "inflation from the programme (points a year)"}
KIDS = {"hhCostKidPY": "children below the cost of living (points)", "hhBleiKidPY": "children below 30 days of basic living (points)", "hhWlthKidEnd": "children in families with too little wealth, last year (points)"}
ROW = {"nop": "The design without Foundations", "pct": "The design with the percentage discount", "held": "The design with held prices", "pctcash": "Percentage discount, plus the same money as cash",
       "ubi": "Basic income alone, same cost", "ubiheld": "Basic income beside held prices, same cost",
       "half": "Half of each rise held", "notransit": "Food and utilities only", "alltransport": "All transport held", "reach75": "Foundations reach 75%", "reach100": "Foundations reach 100%",
       "backed": "The subsidy matched by output", "taxpaid": "The subsidy paid by the contribution", "incheld": "Held prices, Basic Units also counted as income",
       "alltransportcash": "Same money as cash: all transport", "reach75cash": "Same money as cash: reach 75%", "reach100cash": "Same money as cash: reach 100%", "incpctcash": "Same money as cash, Basic Units also counted as income"}
PAIR = {"held - pct": "Held prices against the percentage discount", "held - pctcash": "Held prices against the same money as cash", "ubiheld - ubi": "A basic income beside held prices against a basic income alone",
        "held - ubi": "The design with held prices against a basic income", "held - nop": "Held prices against no Foundations", "pct - nop": "The percentage discount against no Foundations"}
PH = {"phSub": "added subsidy, real dollars per adult a year, average", "phSubE": "added subsidy, last year", "phCut": "price cut on the whole basket, points", "phPx10": "held price as % of the discounted market price, year 10",
      "phPx19": "the same, year 19", "phPx39": "the same, year 39"}
WORDS = ("better", "no material difference", "worse")
META = {"prereg": "prereg/2026-12-held-prices.md (research-update)", "report": "dev/reports/held-prices.md", "engine": "7084715", "deposit": "DOI 10.5281/zenodo.25724044 (published Dec 28, 2026)", "seeds": 500, "rows": "three environments; 63 rows at 20 and 40 years, 48 more at 20 years",
        "resultsFolders": "cheld-<part>-<env>-<years>-7084715", "command": "node runner/jobs/held-prices.js, then python3 dev/tools/held_prices_tables.py DIR --check=DIR2 --out=TABLES.json",
        "intervals": "95% paired-bootstrap intervals over seeds 1-500 (2,000 replicates); the model's randomness only. Holm-adjusted p within the preregistered families",
        "limit": "the quantity of essentials bought is fixed, so no shortage, queue or loss of efficiency can appear; cash and Basic Units already follow prices once a year"}

# The words of the findings page. {row|outcome} is a mean of the Reference environment at 20 years, printed with its place in held-means.json.
LEAD = """    <p class="fx-lead">Public Trust Foundations are meant to keep essentials affordable: shoppers go on paying the same price, providers are paid the increase, and that cost counts as new money. Earlier studies tested only a percentage discount, which rises with prices. This study, planned before it was run, holds the price of food, utilities and public transportation at its first-year level, and compares that with spending the same money as cash, at five levels of inflation.</p>
    <ul>
      <li><strong>The model does not show held prices protecting people better than the same money as cash.</strong> In no design and at no level of inflation did they pass the test set beforehand. The differences in poverty between the two are all below one point.</li>
      <li><strong>A basic income beside held prices did not do better than a basic income alone of the same total cost.</strong> Where payments did not keep up with prices (the opt-in design’s payment rule at {label:4%} inflation), it did worse: {rel.o4.ubiheld|bNAPy} are below 30 days of basic living, against {rel.o4.ubi|bNAPy}. The gap was large enough to count over 40 years, not over 20.</li>
      <li><strong>Held prices help a little compared with today’s discount, by less than the size counted as material.</strong> At half backing (Reference, 20 years), {rel.a0.5.held|fgt0PY} are below the cost of living in the opt-in design with held prices and {rel.a0.5.pct|fgt0PY} with the discount; in the full-coverage design it is {c22.a0.5.held|fgt0PY} and {c22.a0.5.pct|fgt0PY}. The same money as cash gives {rel.a0.5.pctcash|fgt0PY} and {c22.a0.5.pctcash|fgt0PY}.</li>
      <li><strong>The subsidy mostly moves other prices little.</strong> Against the discount it changes inflation by less than one point a year, except in the opt-in design in the Stress environment over 40 years, where it raises it by a little more than that when new money is half backed or not backed. When new money is not backed at all, the full-coverage design has lower inflation with held prices ({c22.a0.held|endoAnn} a year) than with the same money as cash ({c22.a0.pctcash|endoAnn}).</li>
      <li><strong>Why the effect is small.</strong> Held goods are about a seventh of a single adult’s basket, and Foundations reach at most {c22.a0.5.held|paS19} of those purchases. In the model, cash and Basic Units also follow prices.</li>
    </ul>
    <p class="fx-note"><strong>What the model leaves out matters here, in both directions.</strong> It raises payments once a year, so it can’t show the squeeze when pay or benefits lag within a year, where a held price would help most; <a href="#lag">the next study</a> adds that. The amount of essentials people need is fixed, so it can’t show the shortages and queues that real price controls have caused either. The backed share is an assumption, not a finding. Below, “better” and “worse” follow a rule fixed beforehand, counted over three environments and two lengths. Report: <code>dev/reports/held-prices.md</code>.</p>
"""


def num(k, v):
    return f"${v:,.0f}" if k in ("wtMedE", "cost", "phSub", "phSubE") else f"{v:.1f}" if abs(v) >= 0.05 else "0.0"


def columns(ident, title, cols, rows):
    return json.dumps({"meta": dict(META, id=ident, title=title, n=len(rows)), "columns": cols, "data": [list(c) for c in zip(*rows)]}, ensure_ascii=False, separators=(",", ":"))


def tally(ts):
    """one word for the cells of a comparison, or the counts where they differ"""
    n = {w: ts.count(w) for w in (*WORDS, "not matched, no verdict") if w in ts}
    return f"{ts[0]} (all {len(ts)})" if len(n) == 1 else ", ".join(f"{w} {c}" for w, c in n.items())


def span(ts, k):
    lo, hi = min(t["est"] for t in ts), max(t["est"] for t in ts)
    f = (lambda v: f"{'-' if v < 0 else ''}${abs(v):,.0f}") if k == "wtMedE" else (lambda v: f"{v:.2f}".replace("-0.00", "0.00"))
    return f"{f(lo)} to {f(hi)}"


def build(D):
    files, names = {}, {**OUT, **KIDS}
    tail = ["difference", "lo95", "hi95", "adjusted p", "verdict"]
    est = lambda t: [float(f"{t[k]:.5g}") for k in ("est", "lo", "hi")] + [float(f"{t['holm']:.5g}") if "holm" in t else None, t.get("verdict", "shown without a verdict")]
    split = lambda c: c.split(".", 3)      # env, years, design, setting (a setting may hold a point)
    head = ["environment", "years", "design", "setting"]
    lead = lambda c: (lambda e, y, d, s: [ENV[e], int(y), DESIGN[d], SETTING[s]])(*split(c))
    order = lambda c: (lambda e, y, d, s: (d != "c22", list(SETTING).index(s), int(y), list(ENV).index(e)))(*split(c))
    main, read = {c: D["main"][c] for c in sorted(D["main"], key=order)}, {c: D["readings"][c] for c in sorted(D["readings"], key=order)}
    files["data/studies/held-main.json"] = columns("held-main", "Held prices for essentials: every comparison and outcome", head + ["comparison", "outcome"] + tail,
        [lead(c) + [PAIR[t], names[k]] + est(q) for c, r in main.items() for fam in ("primary", "children", "shown") for t, ks in r[fam].items() for k, q in ks.items()])
    files["data/studies/held-readings.json"] = columns("held-readings", "Held prices for essentials: other readings, against the percentage discount and against the same money as cash", head + ["reading", "compared with", "outcome"] + tail,
        [lead(c) + [ROW[t.split(" - ")[0]], ROW[t.split(" - ")[1]], names[k]] + est(q) for c, r in read.items() for t, ks in r.items() for k, q in ks.items()])
    keys = list(dict.fromkeys(["cost"] + list(names) + list(PH) + sorted({k for m in D["means"].values() for v in m.values() for k in v})))
    rows, at = [], {}
    for cell, m in D["means"].items():
        e, y = cell.split(".")
        for name in sorted(m):
            d, rest = name.split(".", 1)
            s, r = rest.rsplit(".", 1) if d != "none" else ({"own": "own"}.get(rest, rest), "none")
            at[cell, name] = len(rows)
            rows.append([ENV[e], int(y), DESIGN.get(d, "none"), SETTING.get(s, "the environment's own inflation") if d != "none" else {"own": "the environment's own inflation", "o4": "outside inflation 4%", "o8": "outside inflation 8%"}[rest], ROW.get(r, "No programme")]
                        + [float(f"{m[name][k]:.6g}") if k in m[name] else None for k in keys])
    files["data/studies/held-means.json"] = columns("held-means", "Held prices for essentials: the mean of every row and every outcome recorded", head + ["row"] + keys, rows)

    T, short = [], [v.split(" (")[0] for v in OUT.values()]      # (title, open, columns, rows)
    settings = [(d, s) for d in DESIGN for s in SETTING]
    cells = lambda src, d, s: [r for c, r in src.items() if split(c)[2:] == [d, s]]
    for t in ("held - pct", "held - pctcash", "ubiheld - ubi", "held - ubi"):
        T.append((PAIR[t], t != "held - ubi", ["Design", "Setting"] + short, [[SHOWN[d], SETTING[s]] + [tally([r["primary"][t][k]["verdict"] for r in cells(main, d, s)]) for k in OUT] for d, s in settings]))
    for t in ("held - pct", "held - pctcash", "ubiheld - ubi"):
        T.append((PAIR[t] + ": smallest and largest difference over the six runs", False, ["Design", "Setting"] + list(OUT.values()), [[SHOWN[d], SETTING[s]] + [span([r["primary"][t][k] for r in cells(main, d, s)], k) for k in OUT] for d, s in settings]))
    T.append(("Children", False, ["Comparison", "Design", "Setting"] + [v.split(" (")[0] for v in KIDS.values()],
              [[PAIR[t], SHOWN[d], SETTING[s]] + [tally([r["children"][t][k]["verdict"] for r in cells(main, d, s)]) for k in KIDS] for t in ("held - pct", "held - pctcash", "ubiheld - ubi", "held - ubi") for d, s in settings]))
    done = [(d, s) for d in DESIGN for s in SETTING if cells(read, d, s)]
    for title, cash in (("Other readings against the percentage discount (20 years)", False), ("Other readings against the same money as cash (20 years)", True)):
        T.append((title, False, ["Reading", "Design", "Setting"] + short, [[ROW[t.split(" - ")[0]], SHOWN[d], SETTING[s]] + [tally([r[t][k]["verdict"] for r in cells(read, d, s)]) for k in OUT]
                  for t in next(iter(read.values())) if t.endswith("cash") == cash for d, s in done]))
    for c, r in main.items():
        e, y, d, s = split(c)
        m, none = D["means"][f"{e}.{y}"], "none." + (s if s[0] == "o" else "own")
        extra = {"cost": "programme cost, per adult a year", "phSub": "added subsidy, per adult a year", "phPx19": "held price as % of the discounted price, year 19"}
        body = [["No programme"] + [num(k, m[none][k]) for k in OUT] + [""] * len(extra)]
        for a in ("nop", "pct", "held", "pctcash", "ubi", "ubiheld"):
            v = m[f"{d}.{s}.{a}"]
            body.append([ROW[a]] + [num(k, v[k]) for k in OUT] + [num(k, v[k]) if k in v else "" for k in extra])
        T.append((f"{SHOWN[d]}, {SETTING[s]}: {ENV[e]}, {y} years", False, ["Row"] + list(OUT.values()) + list(extra.values()), body))
    files["dev/reports/held-prices-tables.md"] = "# Tables of the held-prices study\n\nWritten by `dev/tools/held_prices_page.py`; the reading is in `held-prices.md`. \"Better\" and \"worse\" follow the rule fixed beforehand: adjusted p below 0.05, the interval excludes zero, and the difference is material " \
        "(1 point, or 5% of the no-programme median wealth). They say how the first row named does against the second. Every estimate with its interval is in `data/studies/held-*.json`.\n" \
        + "".join(f"\n## {t}\n\n|{'|'.join(h)}|\n|{'---|' * len(h)}\n" + "".join(f"|{'|'.join(b)}|\n" for b in body) for t, _, h, body in T)
    esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;")

    def word(x):
        if x[1].startswith("label:"):
            return f'<span class="snum" data-study="held-means" data-src="setting">{x[1][6:]}</span>'
        row, k = x[1].split("|")
        v = D["means"]["ref.20"][row][k]
        return f'<span class="snum" data-study="held-means" data-src="row {at["ref.20", row]} {k}">{num(k, v)}{" points" if k == "endoAnn" else "" if num(k, v)[0] == "$" else "%"}</span>'
    html = re.sub(r"\{([^{}]+)\}", word, LEAD) + '<div id="held-tables" data-src="data/studies/held-means.json, held-main.json, held-readings.json">\n' + "".join(
        f'<details{" open" if o else ""}><summary>{esc(t)}</summary><div class="fx-tw"><table class="fx-table"><thead><tr>' + "".join(f'<th scope="col">{esc(h)}</th>' for h in hs) + "</tr></thead><tbody>"
        + "".join("<tr>" + "".join((f'<th scope="row">{esc(x)}</th>' if i == 0 else f"<td>{esc(x)}</td>") for i, x in enumerate(b)) + "</tr>" for b in body) + "</tbody></table></div></details>\n" for t, o, hs, body in T) + "</div>\n"
    with open(os.path.join(ROOT, "findings.html"), encoding="utf-8") as f:
        page = f.read()
    a, b = "<!-- HELD-TABLES:BEGIN -->\n", "<!-- HELD-TABLES:END -->"
    if page.count(a) != 1 or page.count(b) != 1:
        sys.exit("findings.html: the two HELD-TABLES markers are missing")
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
