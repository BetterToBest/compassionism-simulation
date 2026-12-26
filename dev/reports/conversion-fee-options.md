# The conversion fee: what each kind gains and gives up

Dec 26, 2026. Release engine v5.9.23 (`50bc51d`), 500 simulated adults, seeds 1-500 paired across every row, three environments, 20 and 40 years. Questions, measures and decision rules were fixed before any result was read (BetterToBest/research-update `prereg/2026-12-conversion-fee-options.md`). All tables: `conversion-fee-options-tables.md`; every estimate with its interval: `data/studies/fee-*.json`. Raw results: DOI 10.5281/zenodo.25667069 (reserved; the record is waiting to be published).

## The question
When Basic Units are converted into dollars, part of the dollars can be withheld. The code calls this the conversion tax; here it is the conversion fee. It is a policy setting, to be decided democratically by each community. This report is meant to inform that choice. **It does not recommend a fee, and it names no schedule best.**

Up to 22 schedules were run: flat fees from 0 to 60%, fees that rise with the conversion rate, capped fees, and fees that raise the same revenue in different ways. They are often compared with the **example**, the schedule built into the model: a base of 12% (18% in the Stress environment), rising 4 points for each step of the conversion rate above 3, and never more than 75%. In practice it withholds about 21% in the full-coverage design.

## In short
- **No middle rate is best.** Between no fee and 60%, no flat rate beat both ends on any measure, in any setting.
- **It depends most on who pays for the programme.** If new money pays, lower fees leave people better off, and the programme costs more. If a contribution pays for the opt-in design, higher fees leave people better off.
- **Fees from about 8 to 20% differ little from the example on poverty when new money pays.** No fee is somewhat better than the example: fully backed, the gain below the cost of living is material in 2 of 6 settings under full coverage and 5 of 6 in the opt-in design. From 30% up, more people are below the cost of living in the full-coverage design in every setting.
- **The fee does not stabilise prices.** With full backing it makes no material difference to inflation. With less, its effect has opposite signs in the two designs.
- **How much is raised matters more than how it is raised**, with one clear exception: in the full-coverage design, charging only businesses does worse.
- **When new money pays, every fee tested beats having no programme** on all four measures of poverty and wealth, in both designs and every setting. When a contribution pays for the opt-in design, that is not so (below).

## If new money pays: lower fees leave people better off, at a higher programme cost
Full-coverage design, fully backed, Reference environment, 20 years:

| Fee | Below the cost of living | Too little wealth | Median real wealth | Inflation a year | Kept from conversion, per adult a year | Programme cost, per adult a year |
|---|---|---|---|---|---|---|
| No programme | 36.4% | 25.1% | $224,185 | 0.0 points | | $0 |
| No fee | 3.0% | 5.3% | $484,817 | 0.2 | $82,740 | $100,282 |
| Flat 4% | 3.1% | 5.6% | $473,577 | 0.2 | $78,044 | $95,970 |
| Flat 12% | 3.4% | 6.1% | $451,455 | 0.2 | $68,669 | $87,418 |
| Example | 3.5% | 6.2% | $434,102 | 0.2 | $62,085 | $80,835 |
| Flat 20% | 3.9% | 6.7% | $429,340 | 0.2 | $59,306 | $78,966 |
| Flat 30% | 4.8% | 7.7% | $401,840 | 0.2 | $47,645 | $68,578 |
| Flat 40% | 6.3% | 8.9% | $375,071 | 0.2 | $36,217 | $58,530 |
| Flat 60% | 11.2% | 11.9% | $329,713 | 0.1 | $16,663 | $40,887 |

Opt-in design, same setting:

| Fee | Below the cost of living | Too little wealth | Median real wealth | Inflation a year | Taking part | Programme cost, per adult a year |
|---|---|---|---|---|---|---|
| No fee | 14.1% | 13.2% | $340,351 | 0.1 points | 83.6% | $45,137 |
| Example | 16.1% | 14.3% | $323,327 | 0.1 | 81.9% | $38,063 |
| Flat 30% | 18.8% | 15.7% | $307,779 | 0.1 | 81.7% | $31,856 |
| Flat 60% | 23.3% | 18.1% | $281,424 | 0.1 | 82.3% | $20,984 |

- No fee is better than 60% on the share below the cost of living and the share with too little wealth, for both designs, at every backing, in every environment and at every length run. Median wealth agrees, except in the opt-in design with no backing, where the difference is material in one environment of three.
- **Part of this is simple arithmetic.** A lower fee puts more dollars in people's hands, and with fully backed new money the model charges nothing for the extra cost. Whether that much new money could be backed by new output is an assumption. The model does not show it.
- A fee that starts at 0% and rises does about as well as a flat 4%.

## Less backing: the fee moves prices, but not the same way in both designs
Reference environment, 20 years, inflation in points a year and the share below the cost of living:

| Fee | Full coverage, half backed | Full coverage, not backed | Opt-in, half backed | Opt-in, not backed |
|---|---|---|---|---|
| No fee | 18.5; 3.3% | 35.9; 3.6% | 20.1; 14.4% | 38.3; 14.8% |
| Example | 20.0; 4.1% | 38.8; 4.5% | 18.9; 16.3% | 36.3; 16.7% |
| Flat 40% | 21.6; 7.5% | 41.6; 8.0% | 16.0; 20.5% | 31.0; 20.8% |
| Flat 60% | 20.3; 12.1% | 39.3; 12.6% | 12.9; 23.4% | 25.3; 23.7% |

- **Full coverage:** a higher fee goes with *higher* inflation, and poverty is higher too, so there is no trade-off between the two. The new money falls, but the cash income it is measured against falls faster. In the Reference environment inflation comes down again between 40 and 60%, but stays above its level with no fee.
- **Opt-in:** here there is a real choice. A higher fee lowers inflation and leaves more people below the cost of living.
- **Backing matters far more than the fee.** Inflation is under half a point a year when the programme is fully backed and between 12.9 and 21.6 at half backing in the table above, whatever the fee. A fee below 100% still leaves the face value of every Basic Unit spent as new money.
- The model's price rule counts the Basic Units people spend as new money but not as income. That rule is the same for every row here. A second reading without it, made for the equal-cost study (`equal-cost-and-parts.md`), lowered both designs' inflation. It was not rerun for the fee.

## If a contribution pays: the answer depends on the design
Here fee revenue lowers what the contribution has to raise. Reference environment, 20 years:

| Fee | Opt-in: contribution, share of the base | Opt-in: below the cost of living | Opt-in: median real wealth | Full coverage: contribution | Full coverage: below the cost of living | Full coverage: median real wealth |
|---|---|---|---|---|---|---|
| No programme | | 37.0% | $224,623 | | 37.0% | $224,623 |
| No fee | 83% | 48.7% | $186,914 | 74% | 23.7% | $220,007 |
| Example | 68% | 42.9% | $194,653 | 69% | 23.4% | $220,862 |
| Flat 30% | 52% | 37.4% | $209,279 | 66% | 25.4% | $220,392 |
| Flat 60% | 32% | 34.3% | $220,018 | 49% | 27.2% | $222,541 |

- **Opt-in: a higher fee is better.** No fee is worse than 60% on the share below the cost of living in all six settings, and on the share with too little wealth in four. The people helped include those who would not join, because they pay the contribution too.
- **Unfavourable, and important:** paid for this way, the opt-in design leaves *more* people below the cost of living than no programme in about half of all the comparisons run (66 of 128), mostly at the lower fees and in the Reference and Adverse environments. Few of the rest show an improvement (9 of 128).
- **With no fee, that version is not workable over 40 years** in the Reference and Adverse environments: the contribution runs into its 90% limit in enough runs that average borrowing reaches many times the economy's yearly output.
- **In the Stress environment** the opt-in design is small and the fee makes little difference.
- **Full coverage: small differences.** No fee beats 60% on the share below the cost of living in four settings and loses in two. Median wealth hardly moves. Contributions stay very high, averaging between 44% and 81% of the base in every row above and in the other settings.

## The same revenue, raised in different ways
Each of these raises what the example raises.

| Schedule | Full-coverage design | Opt-in design |
|---|---|---|
| Flat | No material difference with new money. With a contribution, more people below the cost of living in 5 of 6 settings | No material difference |
| Rising faster (8 points a step) | No material difference with new money. With a contribution, fewer below the cost of living in 3 of 6 | No material difference with new money. With a contribution, fewer below the cost of living in 2 of 6 |
| Capped at 25% | No material difference with new money. With a contribution, more below the cost of living in 2 of 6 | No material difference |
| Businesses only | Fully backed: worse on the cost of living, wealth poverty and median wealth in all 6. Half backed: worse on the cost of living in all 3. Not backed: no material difference. Contribution: worse on the cost of living in all 6 | No material difference with new money. With a contribution, worse on the cost of living in 3 of 6 |
| People only | Mostly no material difference; higher median wealth in 1 of 6 when fully backed, higher inflation in 1 of 3 when not backed | Cannot raise the revenue in 12 of 18 settings. Where it can, fewer people join (Reference, fully backed: 72% instead of 82%) and median wealth is lower when fully backed. With a contribution it leaves fewer people below the cost of living where it can be reached (2 of 6), but more children below 30 days of basic living |

So for most choices of shape, a community can decide on grounds the model does not measure, such as simplicity or fairness. A charge on businesses alone is the shape that did worst under full coverage.

## Children, and people who would not join
- **Children, new money, full coverage:** with no fee, fewer children are below the cost of living and fewer are in families with too little wealth than under the example, in every setting. A 30% fee is worse on both in every setting. In the Reference environment, fully backed, 4.0% of children are below the cost of living with no fee, 5.3% under the example, 7.8% at 30% and 16.9% at 60% (47.6% with no programme).
- **Children, opt-in:** with new money the direction is the same (16.7%, 19.7%, 23.9% and 31.2%). With a contribution it turns around, except in the Stress environment.
- **Children below 30 days of basic living:** the fee mostly makes no material difference, except that 60% is worse in the opt-in design whenever new money pays, and in some full-coverage settings.
- **People who would not join** are affected as well. With new money, 60% leaves more of them below the cost of living than the example in every setting. With a contribution, 60% leaves fewer.
- **The fee hardly changes how many join:** one or two points across the flat rates.

## What was tested before
- **Before v4.0** the page had a fee slider from 0 to 30%. No saved sweep was found. Reruns of v1.0, v2.1, v3.3 and v3.9 on Dec 22 gave higher median wealth at every lower fee, and no best middle rate. Participation was a separate slider then, so no fee could put anyone off.
- **"10-15% optimal"**, shown on the page until now, was typed text. No run ever supported it. It has been removed.
- **The policy-levers study** (November, an older engine, nothing backed) ran flat fees from 0 to 40% on 500 seeds, but those rows were never written up. Reference, 20 years, points below the cost of living against no programme: opt-in, 31.6 fewer with no fee, 29.3 fewer at 12% and 23.4 fewer at 40%; full coverage, 24.8, 24.5 and 22.6 fewer. Those differences were measured on an older engine and are not comparable in size with the tables above. They point the same way.

New here: the release engine, full and half backing, a contribution, caps low enough to matter, equal revenue, and 40 years.

## What different priorities would point to
These follow from the results above. They are not recommendations.
- **Least poverty and most savings, with well-backed new money:** no fee or a low one.
- **A smaller programme:** a higher fee. The cost falls by more than half between no fee and 60%, and poverty rises.
- **Lower inflation, opt-in design, weak backing:** a higher fee, at the price of more poverty.
- **An opt-in design paid for by a contribution:** a higher fee.

## Limits
- The backed share is an assumption, not a finding.
- People respond to the fee through joining, project work and hours. The model has no evasion and no bargaining over conversion rates. A real high fee could cost more than it shows here.
- The Source keeps the fee revenue: it lowers new money or the contribution. Spending it on something else is a different policy and was not tested.
- The intervals cover the model's randomness only, not whether the model is right.
- The rates stop at 60%, so nothing is said beyond it.
- The model has not been reviewed by an independent economist.

## Checks
- The rows that repeat published results gave the published figures: 120 averages compared, none different.
- One engine and one runner commit across every results file; all checksums match; one part that was run twice came out identical.
- The analysis script was written and merged before any result was read. On data with no real effect it reported none.
- "Better" and "worse" need an adjusted p below 0.05, an interval that excludes zero, and a difference of at least 1 point, or 5% of the no-programme median wealth.
