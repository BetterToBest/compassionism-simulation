#!/usr/bin/env python3
"""Everything published from the conversion fee study, written from its tables (no number is typed by hand).

    python3 dev/tools/fee_options_page.py TABLES.json [--check]

TABLES.json is the output of fee_options_tables.py. Writes data/studies/fee-level.json, fee-shape.json, fee-who.json and fee-means.json (the findings page lists
them), dev/reports/conversion-fee-options-tables.md, and the block of findings.html between the two FEE-TABLES markers. --check compares and writes nothing.
The comparisons of every pair of schedules (used for rule 4) are in TABLES.json only."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ENV = {"ref": "Reference", "adv": "Adverse", "str": "Stress"}
DESIGN = {"c22": "C2.2", "rel": "release design"}      # the names in the other study files; the findings page shows them as below
SHOWN = {"c22": "Full-coverage design", "rel": "Opt-in design"}
PAY = {"a1": "new money, fully backed", "a0.5": "new money, half backed", "a0": "new money, not backed", "tax": "a contribution"}
OUT = {"bNAPy": "below 30 days of basic living (points)", "fgt0PY": "below the cost of living (points)", "ppovA": "too little wealth (points)", "wtMedE": "median real wealth (dollars)", "endoAnn": "inflation (points a year)"}
WHO = {"gPartF0": "participants below the cost of living (points)", "gPartW": "participants with too little wealth, last year (points)", "gNonF0": "people who would not join, below the cost of living (points)",
       "gNonW": "people who would not join, with too little wealth, last year (points)", "hhCostKidPY": "children below the cost of living (points)", "hhBleiKidPY": "children below 30 days of basic living (points)",
       "hhWlthKidEnd": "children in families with too little wealth, last year (points)"}
LEDGER = {"mfCvN": "conversion proceeds kept (dollars per adult a year)", "mfTax": "fee withheld (dollars per adult a year)", "mfTaxSh": "share of conversion withheld (%)", "cost": "programme cost (dollars per adult a year)",
          "tauMean": "contribution rate (share of the base)", "gvDebtY": "public debt (engine unit gvDebtY)", "giniD": "income inequality (Gini)", "lvJm": "participation, average of all years (%)", "jnP5": "participation, year 5 (%)",
          "jnP10": "participation, year 10 (%)", "jnP19": "participation, last year (%)", "emp": "employment (%)", "hrs": "hours (ratio to the reference week)"}
SCHED = {"main": "Example: 12% (Stress 18%), rising 4 points", **{f"flat{x}": f"Flat {x}%" if x else "No fee" for x in (0, 4, 8, 12, 16, 20, 30, 40, 60)},
         "rise2": "Example, rising 2 points", "rise3": "Example, rising 3 points", "rise8": "Example, rising 8 points", "start0": "Starts at 0%, rising 4 points",
         "cap20": "Example, capped at 20%", "cap30": "Example, capped at 30%", "cap40": "Example, capped at 40%",
         "eqflat": "Same revenue: flat", "eqrise8": "Same revenue: rising 8 points", "eqcap25": "Same revenue: capped at 25%", "eqbiz": "Same revenue: businesses only", "eqpeople": "Same revenue: people only"}
NAME = {**SCHED, "none": "no programme"}
WORDS = ("better", "no material difference", "worse")
META = {"prereg": "prereg/2026-12-conversion-fee-options.md (research-update)", "report": "dev/reports/conversion-fee-options.md", "engine": "50bc51d", "seeds": 500,
        "rows": "three environments; 20 years with four ways of paying, 40 years with two", "resultsFolders": "cfee-<env>-<years>-50bc51d", "deposit": "deposit reserved as DOI 10.5281/zenodo.25667069 (not yet published)",
        "command": "node runner/jobs/fee-options.js, then python3 dev/tools/fee_options_tables.py DIR --out=TABLES.json",
        "intervals": "95% paired-bootstrap intervals over seeds 1-500 (2,000 replicates); the model's randomness only. Holm-adjusted p within the preregistered families",
        "limit": "the backed share is an assumption, not a finding; the fee is a setting for each community to decide, and no schedule is named best; the model has no evasion and no bargaining over conversion rates"}

# The words of the findings page. {row|outcome} is a mean of the Reference environment at 20 years, printed with its place in fee-means.json; {label:x} is the name of a rate tested.
LEAD = """    <p class="fx-lead">When people or businesses convert Basic Units into dollars, part can be withheld as a conversion fee. How much is a policy setting for each community to decide. This study, planned before it was run, compares up to 22 fees on the release engine, for both designs and four ways of paying for the programme. It names no best fee: it shows what each one gains and what it costs.</p>
    <ul>
      <li><strong>No middle rate is best.</strong> Between no fee and {label:60%}, no flat rate beat both ends on any measure in any setting. Most results improve steadily toward one end, or barely move.</li>
      <li><strong>If new money pays, lower fees leave people better off and cost more.</strong> In the full-coverage design, fully backed (Reference, 20 years), {c22.a1.flat0|fgt0PY} are below the cost of living with no fee and {c22.a1.flat60|fgt0PY} at {label:60%}; without the programme it is {none|fgt0PY}. Median wealth is {c22.a1.flat0|wtMedE} against {c22.a1.flat60|wtMedE}. The programme costs {c22.a1.flat0|cost} per adult a year with no fee and {c22.a1.flat60|cost} at {label:60%}. Every fee tested still leaves fewer people poor than no programme does.</li>
      <li><strong>If a contribution pays for the opt-in design, the answer turns around.</strong> A higher fee lowers the contribution (Reference, 20 years: {rel.tax.flat0|tauMean} of the base with no fee, {rel.tax.flat60|tauMean} at {label:60%}) and leaves fewer people below the cost of living ({rel.tax.flat0|fgt0PY} against {rel.tax.flat60|fgt0PY}). Without the programme it is {none.tax|fgt0PY}, so here the lower fees leave more people below that line than no programme.</li>
      <li><strong>Prices.</strong> Fully backed, the fee makes no material difference to inflation. At half backing or none, a higher fee goes with higher inflation in the full-coverage design up to {label:40%}, and lower inflation in the opt-in design. No fee stabilises prices on its own.</li>
      <li><strong>How the fee is charged matters less than how much it takes.</strong> For the same revenue, charging only businesses is worse than the example in the full-coverage design when new money is fully backed. Charging only people often can’t raise the revenue in the opt-in design, and fewer join.</li>
    </ul>
    <p class="fx-note">The backed share is an assumption, not a finding. The model has no evasion and no bargaining over conversion rates, and it keeps the fee revenue instead of spending it, so what a community could do with the money is not tested. “Example” is the model’s own schedule, used for comparison and not as a recommendation. Below, “better” and “worse” follow a rule fixed beforehand, counted over the settings run (six fully backed or paid by a contribution, three otherwise). Report: <code>dev/reports/conversion-fee-options.md</code>.</p>
"""


def num(k, v):
    return f"${v:,.0f}" if k in ("wtMedE", "mfCvN", "mfTax", "cost") else f"{v:.1f}" if abs(v) >= 0.05 else "0.0"


def columns(ident, title, cols, rows):
    return json.dumps({"meta": dict(META, id=ident, title=title, n=len(rows)), "columns": cols, "data": [list(c) for c in zip(*rows)]}, ensure_ascii=False, separators=(",", ":"))


def est(t):
    return [float(f"{t[k]:.5g}") for k in ("est", "lo", "hi", "holm")] + [t["verdict"]]


def tally(ts):
    """one word for the cells of a comparison, or the counts where they differ"""
    n = {w: ts.count(w) for w in (*WORDS, "revenue not reachable") if w in ts}
    return f"{ts[0]} (all {len(ts)})" if len(n) == 1 else ", ".join(f"{w} {c}" for w, c in n.items())


def build(D):
    C, files, head = {tuple(c.split("|")): r for c, r in D["cells"].items()}, {}, ["environment", "years", "design", "paid for by"]
    lead = lambda c: [ENV[c[0]], int(c[1]), DESIGN[c[2]], PAY[c[3]]]
    cells = lambda d, p: [r for c, r in C.items() if c[2:] == (d, p)]
    tail, names = ["difference", "lo95", "hi95", "adjusted p", "verdict"], {**OUT, **WHO}

    def listing(families):
        out = []
        for c, r in C.items():
            for f in families:
                for q, t in r["families"][f].items():
                    a, b, k = q.split("|")
                    out.append(lead(c) + [f, NAME[a], NAME[b], names[k]] + est(t))
        return out
    cols = head + ["question", "schedule", "compared with", "outcome"] + tail
    files["data/studies/fee-level.json"] = columns("fee-level", "The level of the fee: every schedule against no programme and against the example, and flat rates against both ends", cols, listing(["against no programme", "against the example", "Q1 flat rates against the ends"]))
    files["data/studies/fee-shape.json"] = columns("fee-shape", "The shape of the fee: schedules that raise the same revenue, and rising or capped versions of the example", cols, listing(["Q2 same revenue", "rising and capped against the example"]))
    files["data/studies/fee-who.json"] = columns("fee-who", "Participants, people who would not join, and children: every schedule against the example", cols, listing(["Q3 groups and children against the example"]))
    keys = list(dict.fromkeys(["cost"] + [k for m in D["means"].values() for v in m.values() for k in v]))      # participation exists only where there is a programme
    rows, at = [], {}
    for cell, m in D["means"].items():
        e, y = cell.split("|")
        for name, v in m.items():
            d, p, s = (name.rsplit(".", 1)[0].split(".", 1) + [name.rsplit(".", 1)[1]]) if not name.startswith("none") else ("", "tax" if name == "none.tax" else "a1", "none")
            r = C.get((e, y, d, p))
            rate = r["rates"].get(s) if r else None
            at[cell, name] = len(rows)
            rows.append([ENV[e], int(y), DESIGN.get(d, "none"), PAY[p] if d else "nothing to pay" + (" (contribution setting)" if p == "tax" else ""), NAME.get(s, "published row (today's joining rule)"), float(f"{rate:.5g}") if rate is not None else None]
                        + [float(f"{v[k]:.6g}") if k in v else None for k in keys])
    files["data/studies/fee-means.json"] = columns("fee-means", "The mean of every row and every outcome recorded", head + ["schedule", "rate found for the same revenue"] + keys, rows)

    T, short = [], [v.split(" (")[0] for v in OUT.values()]      # (title, open, columns, rows)
    settings = [(d, p) for d in DESIGN for p in PAY]
    T.append(("No fee against a flat fee of 60%", True, ["Design", "Paid for by"] + short,
              [[SHOWN[d], PAY[p]] + [tally([r["families"]["every pair"][f"flat0|flat60|{k}"]["verdict"] for r in cells(d, p)]) for k in OUT] for d, p in settings]))
    T.append(("Is there a flat rate in between that beats both ends?", False, ["Design", "Paid for by"] + short,
              [[SHOWN[d], PAY[p]] + ["; ".join(f"{ENV[c[0]]} {c[1]} years: " + ", ".join(x[4:] + "%" for x in r["Q1 a best rate in between"][k]) for c, r in C.items() if c[2:] == (d, p) and r["Q1 a best rate in between"][k]) or "no" for k in OUT] for d, p in settings]))
    same = [s for s in SCHED if s.startswith("eq")]
    for d in DESIGN:
        T.append((f"The same revenue raised another way, against the example: {SHOWN[d].lower()}", True, ["Paid for by", "Schedule"] + short,
                  [[PAY[p], SCHED[s]] + [tally([r["families"]["Q2 same revenue"][f"{s}|main|{k}"]["verdict"] if s not in r["not reachable"] else "revenue not reachable" for r in cells(d, p)]) for k in OUT] for p in PAY for s in same]))
    for d in DESIGN:
        T.append((f"Every other schedule against the example: {SHOWN[d].lower()}", False, ["Paid for by", "Schedule"] + short,
                  [[PAY[p], SCHED[s]] + [tally([r["families"]["against the example"][f"{s}|main|{k}"]["verdict"] for r in cells(d, p)]) for k in OUT] for p in PAY for s in SCHED if s != "main" and s not in same]))
    T.append(("Schedules that no other schedule beats without giving something up", False, ["Design", "Paid for by", "Setting", "Schedules"],
              [[SHOWN[d], PAY[p], f"{ENV[c[0]]}, {c[1]} years", "; ".join(SCHED[s] for s in r["not beaten by any other"])] for d, p in settings for c, r in C.items() if c[2:] == (d, p)]))
    kids = list(WHO)[4:]
    for d in DESIGN:
        T.append((f"Groups and children, against the example: {SHOWN[d].lower()}", False, ["Paid for by", "Schedule"] + [v.replace(" (points)", "") for k, v in WHO.items() if k in kids or k[:5] == "gPart" or d == "rel"],
                  [[PAY[p], SCHED[s]] + [tally([r["families"]["Q3 groups and children against the example"][f"{s}|main|{k}"]["verdict"] if s not in r["not reachable"] else "revenue not reachable" for r in cells(d, p)]) for k in WHO if k in kids or k[:5] == "gPart" or d == "rel"]
                   for p in PAY for s in ("flat0", "flat30", "flat60", "eqbiz", "eqpeople")]))
    mark = {"better": " (better)", "worse": " (worse)"}
    for c, r in sorted(C.items(), key=lambda x: (x[0][2] != "c22", list(PAY).index(x[0][3]), x[0][1], list(ENV).index(x[0][0]))):
        e, y, d, p = c
        m, none = D["means"][f"{e}|{y}"], "none.tax" if p == "tax" else "none"
        extra = {"mfTaxSh": "share withheld (%)", "mfCvN": "kept, per adult a year", "cost": "programme cost, per adult a year", "lvJm": "taking part (%)", **({"tauMean": "contribution (% of the base)"} if p == "tax" else {})}
        show = lambda k, v: f"{100 * v:.0f}" if k == "tauMean" else num(k, v)
        body = [["No programme"] + [num(k, m[none][k]) for k in OUT] + [""] * len(extra)]
        for s in SCHED:
            if s not in r["not reachable"]:
                v = m[f"{d}.{p}.{s}"]
                name = SCHED[s] + (f" ({100 * r['rates'][s]:.1f}%)" if s in r["rates"] else "")
                body.append([name] + [num(k, v[k]) + ("" if s == "main" else mark.get(r["families"]["against the example"][f"{s}|main|{k}"]["verdict"], "")) for k in OUT] + [show(k, v[k]) for k in extra])
        T.append((f"{SHOWN[d]}, paid for by {PAY[p]}: {ENV[e]}, {y} years", False, ["Schedule"] + list(OUT.values()) + list(extra.values()), body))
    files["dev/reports/conversion-fee-options-tables.md"] = "# Tables of the conversion fee study\n\nWritten by `dev/tools/fee_options_page.py`; the reading is in `conversion-fee-options.md`. \"Better\" and \"worse\" follow the rule fixed beforehand: adjusted p below 0.05, " \
        "the interval excludes zero, and the difference is material (1 point, or 5% of the no-programme median wealth). In the tables of one setting they compare each schedule with the example. For a same-revenue schedule, the rate in brackets is its base rate before the citizens' portal lowers it. Every estimate with its interval is in `data/studies/fee-*.json`.\n" \
        + "".join(f"\n## {t}\n\n|{'|'.join(h)}|\n|{'---|' * len(h)}\n" + "".join(f"|{'|'.join(b)}|\n" for b in body) for t, _, h, body in T)
    esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;")
    def word(x):
        if x[1].startswith("label:"):
            return f'<span class="snum" data-study="fee-means" data-src="schedule">{x[1][6:]}</span>'
        row, k = x[1].split("|")
        v = D["means"]["ref|20"][row][k]
        shown = f"{100 * v:.0f}%" if k == "tauMean" else num(k, v) + ("" if num(k, v)[0] == "$" else "%")
        return f'<span class="snum" data-study="fee-means" data-src="row {at["ref|20", row]} {k}">{shown}</span>'
    html = re.sub(r"\{([^{}]+)\}", word, LEAD) + '<div id="fee-tables" data-src="data/studies/fee-means.json, fee-level.json, fee-shape.json, fee-who.json">\n' + "".join(f'<details{" open" if o else ""}><summary>{esc(t)}</summary><div class="fx-tw"><table class="fx-table"><thead><tr>' + "".join(f'<th scope="col">{esc(h)}</th>' for h in hs) + "</tr></thead><tbody>"
                   + "".join("<tr>" + "".join((f'<th scope="row">{esc(x)}</th>' if i == 0 else f"<td>{esc(x)}</td>") for i, x in enumerate(b)) + "</tr>" for b in body) + "</tbody></table></div></details>\n" for t, o, hs, body in T) + "</div>\n"
    with open(os.path.join(ROOT, "findings.html"), encoding="utf-8") as f:
        page = f.read()
    a, b = "<!-- FEE-TABLES:BEGIN -->\n", "<!-- FEE-TABLES:END -->"
    if page.count(a) != 1 or page.count(b) != 1:
        sys.exit("findings.html: the two FEE-TABLES markers are missing")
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
