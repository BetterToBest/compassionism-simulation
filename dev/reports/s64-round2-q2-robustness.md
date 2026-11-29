# The v5.9 model, question 2: do the effects hold across the preregistered readings?

> **Note (Nov 28, 2026).** The results repository named in this document, `BetterToBest/compassionism-sim-results`, is offline: GitHub disabled it. Every figure can be reproduced from the engine commit named beside it, with the commands in `REPRODUCE.md`. The results folders are deposited in an archive with a permanent identifier, DOI 10.5281/zenodo.24636474 (copied on OSF at osf.io/7v5ur); every folder and its file hashes are listed in `data/results-manifest.json`.

**Dated note (Nov 29, 2026): two engine defects fixed later, checked here; only programme inflation's top end on eight financed curves moves, slightly.** Until version 5.9.22 the engine stored each seed's no-programme supply path under a key that left out five row settings (pay by household type, the capacity price rule, bargaining, the government account and PTF running costs), so a row run after another row in the same process could take that row's path. Here that happens on the Source curves at 44 of the 107 points and on the financed curves at 117 of the 126 points. The audit after the release compared, at every such lookup on seeds 1-10 (7,260 on the Source curves, 13,800 on the financed curves), the path taken with the path the row's own settings give: every one is exactly equal, so on those seeds the fix changes no figure here. Until version 5.9.23 a year in which the ESP's payroll pool was positive and none of its workers had a wage the year before lost that pool from the BU accounts. That never happens on the Source curves. On the financed curves it happens only at the least-favourable bound points (the point that sets every reading at its least favourable end for one outcome), mostly at 40 years. The audit reran those ten points on this study's own engine (`104691f`), every seed and environment, with the later rule (the pool goes back to the ESP); every seed without such a year is identical to the publication. On the corrected tables only the top end of programme inflation's range moves, on eight financed curves: full coverage 883.04 to 883.28 points a year (Reference, 40 years), 466.00 to 466.07 and 999.59 to 999.74 (Adverse, 20 and 40 years), 480.84 to 480.91 and 1,030.97 to 1,033.41 (Stress, 20 and 40 years); opt-in 475.28 to 477.73, 554.77 to 557.92 and 155.30 to 155.54 (Reference, Adverse and Stress, 40 years). Every other bound point moves by at most 0.001 points. No sign, no robustness class, no count of readings and no figure quoted in this report changes. The published folders and tables stay as the record; the corrected curve table is `dev/runs/s64-round2/s64-q2-curves-esp-corrected.md`, with the changed curves in `dev/runs/s64-round2/curves-esp-corrected/`. The pages show a later run on an engine with both fixes. Record: BetterToBest/research-update `audits/2026-11-29-s103-part2-audit.md`.

Nov 15, 2026. The specification curves of the v5.9 batch, read as frozen. Engine `104691f`, 500 adults, seeds 1-500, three environments, 20 and 40 years. Preregistered: research-update `prereg/2026-11-s63-round2-freeze.md` (Design; decision rules 1-3; Amendment 3). Results: compassionism-sim-results `r2-s-*-104691f/` (Source rows) and `r2-f-*-104691f/` (financed rows). Tables: `dev/runs/s64-round2/s64-q2-curves.md`; one CSV per curve in `dev/runs/s64-round2/curves/` (`python3 dev/tools/s64_tables.py`).

## In short

1. **On the main row's design (full backing, paid by the Source), every poverty and wealth effect is robust.** For both designs, all four outcomes (basic living, basket poverty, wealth poverty, median real wealth), three environments and two horizons, every one of the 62 preregistered readings (61 where a bound equals a single reading) gives an effect with the main row's sign and an interval that excludes zero: 48 of 48 curves robust, all material.
2. **The ranges are the headline.** Across the 62 readings, the full-coverage design, built to meet NEEC's criterion C2.2, lowers basket poverty by 26 to 33 points in Reference at 20 years (main row 32.4); the opt-in design by 16 to 22 (main row 20.9). The widest range is median real wealth: the full-coverage design raises it by $188,000 to $660,000 (main row $208,400), because the share of spare cash adults spend moves wealth more than anything else.
3. **Programme inflation is no material change at every point of every Source curve** (0.00 to 0.22 points a year).
4. **The financed rows are fragile everywhere.** Paid for by a contribution with the rest borrowed, the poverty and wealth effects keep their sign at most readings but reverse at some in every cell: the full-coverage design's basket-poverty effect reverses at 18-46 of 117 readings, the opt-in design's wealth-poverty effect at up to 62. The readings that reverse them are how the contribution is set up: its base, the share it must raise, how the rest is met, and the cap on the rate. By Duke's decision, these rows are never led with.
5. **The price rule's readings change nothing at full backing**, as the assumptions screen expected: every one is within seed noise of the main row, except one shift in one cell that is below materiality (table "The price rule's readings at full backing").

## What a curve is

For each outcome, design, environment and horizon, the curve holds the programme's effect at 62 points on the Source rows: the main row; the 32 single readings the assumptions screen's rules carry (each assumption moved to the end of its range, the others at main); the 28 pairs the assumptions screen flagged, at their joint point; and the least-favourable bound, every carried assumption at the end that works against the programme together. On the financed rows: 116 points (49 single readings, 66 pairs, the bound; 115 for the year debt passes GDP). Each point is a paired run on seeds 1-500 with its own no-programme run.

The preregistered rule (rule 2): **robust** when every point's interval excludes zero with the main row's sign; **mostly robust** when at least 90% do and none excludes zero with the opposite sign; **fragile** otherwise. An effect below materiality at the main row is "no material change" (rule 3).

## Headline sentences, Source rows (rule 1)

Range across the curve first, then the main row with its seed interval. Reference shown; every environment and horizon is in the tables.

- **Full coverage, basic living** (adult-years below 30 days of basic living): across the 62 readings, lowered by 16.5 to 19.7 points at 20 years; at the main row 18.7 (seed interval 18.6 to 18.8). Robust.
- **Full coverage, basket poverty:** lowered by 25.9 to 33.3 points; main row 32.4 (32.2 to 32.5). Robust.
- **Full coverage, wealth poverty** (yearly average): lowered by 15.7 to 19.7 points; main row 18.6 (18.5 to 18.7). Robust. Erosion share at the main row 1.0%.
- **Full coverage, median real wealth:** raised by $187,600 to $659,600; main row $208,400 ($207,100 to $209,900). Robust. Rests on today's price rule; 1.0% of the main row's figure is the erosion of opening balances (question 1's report).
- **Opt-in design, basic living:** lowered by 10.7 to 13.0 points; main row 12.3. Robust.
- **Opt-in design, basket poverty:** lowered by 16.2 to 22.3 points; main row 20.9. Robust.
- **Opt-in design, wealth poverty:** lowered by 9.0 to 12.7 points; main row 10.9. Robust. Erosion share 1.8%.
- **Opt-in design, median real wealth:** raised by $84,600 to $282,100; main row $99,400. Robust. Rests on today's price rule; erosion share 1.5%.
- **Programme inflation, both designs:** 0.00 to 0.22 points a year across every curve: no material change.

In Stress the opt-in design's ranges are smaller but still robust: basket poverty lowered by 5.9 to 8.4 points at 20 and 40 years.

## What moves the Source curves

- **Least favourable:** the bound is at or near the low end of almost every curve. For the full-coverage design's basket poverty (Reference, 20 years) it is −25.9 points against −32.4 at main. It sets eleven assumptions together, among them: no conversion income for adults outside the labour force, no yearly flows in and out of work, the whole income effect taken as leaving work, the high income effect (0.3), a lower spending share (0.593), PTF running costs passed into prices, and the high bargaining markdown. Every unfavourable end together still leaves 80% of the effect.
- **Single readings:** for the full-coverage design's basket poverty, the largest is the conversion of adults outside the labour force (−29.7 with none); for the opt-in design, the income effect at its high end. For median wealth, the spending share (0.593 instead of 0.877) dominates, alone and in its pairs.
- **Most favourable median wealth** comes from the spending share's pairs with where new saving goes and with how far real assets follow inflation (question 3's report: these interact).

## The financed rows

Every financed curve is fragile except programme inflation and the opt-in design's basic-living effect in Reference (116 of 116 readings keep the sign) (the full-coverage design's programme inflation is robust in five cells, but immaterial at the main row; below 0.2 points a year there). Most frequent reversing readings (count of curve-cells, poverty and wealth outcomes): the contribution's base (33), the income effect (22), how the rest is met (20), the share the contribution must raise, alone and in its pairs (14 alone, 15-19 in each pair), the cap on the rate (17 in pairs). Debt passes GDP within the run (median) at 32-39 of the 117 readings in every cell, mostly where the contribution raises little and the rest is borrowed; at the main financed rows it stays below GDP (question 5's report).

## Unfavourable and null results

- The financed rows' poverty and wealth effects are fragile in every cell: the result depends on how the payment is set up.
- Programme inflation is positive at every Source point (worse than no programme), though immaterial.
- The opt-in design's programme inflation in Stress at 40 years is fragile: 49 of 62 points exclude zero with the main row's (positive) sign; it is 0.0000 to 0.0004 points a year, no material change.

## What these figures do not cover

The curve covers the readings the assumptions screen carried; the readings it held at main are listed in the freeze file ("Screened out"), and the Stress environment was not screened. Ranges are the preregistered ends, not every value between. The seed intervals do not cover the engine's structure. Wealth figures rest on today's price rule. Their erosion share (added Nov 15) was traced at the main row only: 0.4 to 1.8% of the wealth-poverty effect and 0.0 to 1.5% of the median-wealth effect, in the programme's favour, in every environment and at both horizons (question 1's report). The other points of the curve were not traced. Their programme inflation is as small as the main row's (0.0 to 0.2 points a year on this report's inflation curves), so erosion shares of the same order are expected, but readings that change how wealth is held (for example fixed-rate debt that keeps up with prices) change who gains from it, and this is not measured. Below full backing inflation is large, so erosion may be large too; it was not traced there (question 4's backing curve).
