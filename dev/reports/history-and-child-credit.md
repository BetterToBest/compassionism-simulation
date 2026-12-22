# Two checks against the real world: the 2008 recession and the 2021 child tax credit

Dec 22, 2026. Release engine v5.9.23 with one added switch that is off by default; 500 paired seeds. The comparisons and pass bands were fixed before any figure was read (BetterToBest/research-update `prereg/2026-12-history-and-child-credit.md`). Results: `dev/runs/history/history-check-release.json`, `dev/runs/history/child-credit.json`. No constant was changed to fit.

## In short
- **The recession check improved with the release, but two misses remain.** Poverty rises about 1.6 times as much as it did in 2008-2012 (2.6 times on v5.6), now inside the band set in advance. It still peaks two years late, and the model's safety net still cushions the fall far less than the real one did.
- **The model finds that the 2021 child tax credit cut child poverty, by about a quarter.** Census's figures imply a bit over a third. In points the model's fall is about half the real one, and just misses the band.
- **What this means.** The model gets the direction of both events right. It understates what existing programmes do, in a recession and for children. So comparisons of Compassionism with "today's safety net" should say that the model's version of that safety net is weaker than the real one.

## The recession check
The model's population is today's, so only changes are compared: a run through the 2008-2012 income path, minus the same run without it. The first seven comparisons and their bands are the ones used on v5.6. The last two were added, before this run, because the v5.6 report blamed part of its misses on the model's higher poverty line.

| Comparison | Model, release | Model, v5.6 | Data | Verdict |
|---|---|---|---|---|
| Poverty higher in 2009 and 2010 than in 2007 (points) | +1.95, +3.07 | +2.89, +4.90 | +1.8, +2.6 | matches |
| Size of the rise at its peak (band 1.3 to 5.2 points) | +4.08 | +6.86 | +2.6 | matches (did not on v5.6) |
| Year of the peak | 2012 | 2012 | 2010 | does not match |
| Share of the rise the safety net absorbs by 2012 (band: within 20 points) | 0.3% | 0.5% | 73% | same direction, different size; in substance a miss |
| 2020 higher than 2019, before benefits (points) | +0.98 | +1.53 | +1.0 | matches |
| Size of the rise on the official poverty line | +1.72 | not run | +2.6 | matches |
| Share absorbed by the safety net, official poverty line | 31% | not run | 73% | same direction, different size |

Two rows carry no verdict: recovery two years after the peak falls outside the window, and the 2020 fall in the supplemental rate (-2.6 points, model +0.99) came from payments the model does not have.

The new rows answer a question the earlier report left open. The model's own line is the cost of living, far above the official line, and benefits of a few thousand dollars rarely lift a household over it. On the official line the same benefits absorb almost a third of the rise. So the high line explains part of the miss, not all of it. The rest is that the model's safety net is only food stamps and two tax credits, paid on last year's income. The data's figure also includes Social Security, unemployment insurance, housing aid and the tax system.

## The 2021 child tax credit
In 2021 the credit rose to $3,600 for each child under 6 and $3,000 for each older child, and parents with no earnings could receive it. The model was given those rules, in today's dollars, in place of today's credit. Nothing in the model was built from this event.

| Children below the official line, counting food stamps and tax credits | Today's credit | 2021 credit | Change |
|---|---|---|---|
| Model, every eligible family receives it (the main reading) | 5.7% | 4.3% | -1.43 points (-1.55 to -1.31), a fall of 25% |
| Model, 81% of families claim, as elsewhere in the model | 6.3% | 5.1% | -1.18 points (-1.29 to -1.07), a fall of 19% |
| Model, a line 20% higher, every eligible family | 8.1% | 6.1% | -2.09 points (-2.23 to -1.94), a fall of 26% |
| Census, supplemental measure, 2021 | about 8.0% | 5.1% | about -2.9 points, a fall of 36% |

| Comparison | Model | Data | Verdict |
|---|---|---|---|
| The credit lowers child poverty | -1.43 points | -2.9 | matches |
| Size in points (band 1.45 to 5.8) | 1.43 | 2.9 | same direction, different size (just below the band) |
| Size as a share of the starting rate (band 18% to 72%) | 25% | 36% | matches |

**The benchmark.** Census reported that the credit lifted 2.9 million children above the line in 2021, 2.1 million of them because of the expansion. The often-quoted 9.2% is the child rate with no credit at all. The expansion alone accounts for about 2.9 points. Those counts come from Census's working paper through its published summary; the paper itself could not be opened for this check.

**Work.** In the model, employment does not change. Child poverty on earnings alone, before benefits, rises by 1.03 points (0.92 to 1.15), because some parents earn a little less when the family receives more. The figures in the table are after that.

## One correction during the check
The first run's arm "without a safety net" still had one, because the release's no-programme row carries it. The error showed in the output, was recorded as a dated amendment, and the whole recession check was rerun. The figures above are the rerun's. No verdict changed.

## Limits
- Changes only: the model's population is built from 2022 data, and it is not asked to reproduce any year's level.
- The two poverty measures differ. The supplemental measure has its own line, and counts housing aid and work and medical costs.
- The starting point is today's credit ($2,200 a child), not the 2020 one. In the same dollars the two are within about 10% of each other.
- Stimulus payments also lowered poverty in 2021, and the model has none.
