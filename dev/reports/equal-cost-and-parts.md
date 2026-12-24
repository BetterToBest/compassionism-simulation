# The same money spent differently, what each part adds, and children

Dec 24, 2026. Release engine v5.9.23 (`50bc51d`), 500 simulated adults, seeds 1-500 paired across every row, three environments, 20 and 40 years. Questions, measures and decision rules were fixed before any result was read (BetterToBest/research-update `prereg/2026-12-equal-cost-and-parts.md`). All tables: `equal-cost-and-parts-tables.md`; every estimate with its interval: `data/studies/cp-*.json`. Raw results: DOI 10.5281/zenodo.25592678 (reserved; the record is waiting to be published).

## Corrected (Dec 24, 2026): cash that is not fully backed
The first version of this report overstated the inflation of cash that is half backed or not backed, and so overstated the designs' advantage over it. The model raises prices by the year's unbacked new money divided by the year's cash income, and that income left out the basic income and negative income tax payments themselves. All 96 affected comparisons were run again, 500 runs each, with the payments counted. The plan for the rerun was written down first (Amendment 2).

| Reference, 20 years, same total cost | Inflation, first published | Inflation, corrected | Median wealth, first published | Median wealth, corrected |
|---|---|---|---|---|
| **Full-coverage design**, half backed | 20.0 points a year | unchanged | $360,008 | unchanged |
| Basic income, half backed | 57.9 | 27.2 | $297,646 | $329,890 |
| Negative income tax, half backed | 65.7 | 28.9 | $288,786 | $317,993 |
| **Opt-in design**, half backed | 19.0 | unchanged | $311,757 | unchanged |
| Basic income, half backed | 28.2 | 18.1 | $295,132 | $309,399 |
| Negative income tax, half backed | 30.9 | 19.2 | $287,479 | $301,071 |

What changed:
- **The full-coverage design still raises prices less than cash of the same total cost, but by far less than first reported:** 7 points a year in the row above, not 38. It keeps its lead in median wealth in all six settings at half backing, and in three of six with no backing (first reported: all six).
- **The opt-in design has no inflation advantage over cash of the same total cost under the published rule.** It is level or worse in every setting. The second reading below points the other way, so this result is not settled. Its lead in median wealth is gone too, in all but one comparison at half backing.
- **Cash of the same total cost now does better on the share with too little wealth** in more settings than first reported.

What did not change: the share below the cost of living, comparisons where both sides are fully backed or paid for by a contribution, every figure for the designs themselves, the five parts, and the result for children below 30 days of basic living, which holds in every rerun comparison. For adults below 30 days of basic living, two of the 96 verdicts move, both slightly in the designs' favour. The first figures are kept in `data/studies/cp-means.json`, marked as superseded.

**What still favours the designs in these rows.** In the designs, project work and reinvestment count as new output even in the rows called "not backed". Cash has no such term, so part of the remaining inflation gap comes from that assumption. There is also a rule that works against the designs: the Basic Units people spend are counted as new money but not as income. The second reading below removes that rule.

**A second reading: every dollar of support counted as income.** Both designs and all the cash rows were run again, 500 runs each, with the Basic Units people spend counted as income too, and the cash amounts matched again. This reading was planned as a check beside the results. It supplies no verdicts.

| Reference, 20 years, same total cost, half backed | Inflation, published rule | Inflation, second reading |
|---|---|---|
| **Full-coverage design** | 20.0 points a year | 17.2 |
| Basic income | 27.2 | 27.5 |
| Negative income tax | 28.9 | 29.2 |
| **Opt-in design** | 19.0 | 16.6 |
| Basic income | 18.1 | 18.3 |
| Negative income tax | 19.2 | 19.4 |

- **The opt-in design's inflation result depends on this choice.** Under the published rule its inflation is level with cash of the same total cost or worse. In the second reading it is lower than under both cash designs in all six settings, by 0.6 to 3.0 points a year at half backing and by 1.0 to 5.3 with no backing. So the model does not settle whether the opt-in design raises prices less than cash of the same total cost.
- **The full-coverage design's lower inflation does not depend on it.** Against cash of the same total cost its lead grows, to between 8.5 and 15.2 points a year at half backing.
- **Nothing changes direction for children, or for adults below 30 days of basic living.** Of 768 comparisons, 24 change direction: 18 are the opt-in design's inflation. The other six are small differences: four in the opt-in design's median wealth and two in the share with too little wealth.

## In short
- **Against cash with the same total cost, neither design is better overall.** Fully backed, the full-coverage design leaves the typical household with more wealth than a basic income does. The basic income leaves fewer people below the cost of living and fewer with too little wealth. Below 30 days of basic living there is no material difference.
- **Against cash that costs only what the Basic Units cost, the full-coverage design does better.** This holds on every measure of poverty and wealth against a basic income, with full backing, in every environment and at both lengths. The design also moves far more money in this comparison, because its conversion is not counted.
- **The Basic Units and their conversion do almost all the work.** Of the five parts' combined effect on poverty and wealth, they carry 96% or more in the full-coverage design and 82% to 98% in the opt-in design. In this model the other four parts add little beyond them.
- **Children gain a great deal under both designs when new money pays.** They also gain under cash. At keeping children above 30 days of basic living, both designs do better than every cash design tested, whichever way the money is raised.

## An assumption behind every comparison
The runs give cash the same backing as the programme: if the programme's money is fully matched by new output, so is the cash. **That is an assumption, made so that the two can be compared, and it is generous to cash.** In the framework the backing is supposed to come from how Basic Units work: conversion is tied to work and projects, spending is limited to essentials, there are safeguards, and communities take part. A basic income has none of these, and would most likely be introduced from the top down. A change in total output would not show that difference.

The programme's own full backing is an assumption too. The model does not show that safeguards or participation produce the output. So both are also run at half backing and at none, and one table sets the fully backed design beside cash with less backing.

**A difference of design, not a measured result.** Basic Units are received, but can be spent only on essentials. Converted dollars can be spent on anything, but are earned through project work. A basic income is neither limited nor earned. The model does not track what cash is spent on beyond the household's budget, so it says nothing about misuse, and nothing about what taxpayers would support.

## Two sizes of "the same cost"
About three quarters of the full-coverage design's cost is conversion, in which existing dollars are exchanged at face value. A basic income as large as the whole programme is about $81,000 per adult a year, which no one proposes. One as large as the Basic Units alone, about $17,000, leaves the conversion out. Neither is a complete test, so both are always shown.

Reference environment, 20 years, new money, fully backed:

| | Cost per adult a year | Below 30 days of basic living | Below the cost of living | Too little wealth | Median real wealth | Inflation a year |
|---|---|---|---|---|---|---|
| No programme | $0 | 20.3% | 36.4% | 25.1% | $224,185 | 0.0 points |
| **Full-coverage design** | $80,835 | 1.0% | 3.5% | 6.2% | $434,102 | 0.2 |
| Basic income, same total cost | $81,131 | 0.0% | 0.8% | 3.1% | $415,245 | 0.2 |
| Negative income tax, same total cost | $81,014 | 0.0% | 0.4% | 2.2% | $392,613 | 0.2 |
| Basic income, cost of the Basic Units only | $16,758 | 12.2% | 24.6% | 19.3% | $265,457 | 0.1 |
| Negative income tax, cost of the Basic Units only | $16,648 | 1.7% | 18.2% | 17.8% | $260,271 | 0.1 |
| **Opt-in design** | $38,267 | 8.0% | 16.0% | 14.3% | $323,882 | 0.1 |
| Basic income, same total cost | $38,138 | 0.0% | 9.8% | 11.6% | $319,526 | 0.1 |
| Negative income tax, same total cost | $38,013 | 0.0% | 3.2% | 7.8% | $303,054 | 0.2 |
| Basic income, cost of the Basic Units only | $12,107 | 14.8% | 27.8% | 21.1% | $253,412 | 0.1 |
| Negative income tax, cost of the Basic Units only | $12,070 | 6.2% | 26.0% | 20.4% | $249,731 | 0.1 |

## What wins and what loses
**Same total cost, new money.**
- *Fully backed:* cash leaves fewer people below the cost of living and fewer with too little wealth; the full-coverage design leaves higher median wealth. Inflation is about the same.
- *Half backed or not backed:* cash still leaves fewer people below the cost of living, and it is level or better on the share with too little wealth. The full-coverage design raises prices less than cash in every setting: in the Reference environment over 20 years at half backing, by 20.0 points a year, against 27.2 under the basic income. It leaves higher median wealth in all six settings at half backing and in three of six with no backing. The opt-in design raises prices as much as cash of the same cost, or more.
- *The opt-in design* loses to cash of the same cost on both poverty lines in most of the six combinations of environment and length. People who do not join get nothing from it, and cash reaches everyone.

**Same total cost, paid for by a contribution.** The order turns for the full-coverage design. It does better than a basic income on the cost of living and on median wealth in five of the six, on the share with too little wealth in all six, and worse on basic living in all six. A cash design this large needs a contribution that takes back much of what it pays. The opt-in design paid for this way has mixed results, and in the Reference environment over 20 years more people are below the cost of living with it (43.6%) than with no programme (37.0%).

**Cost of the Basic Units only.** With new money, both designs do better than a basic income on both poverty lines and on the share with too little wealth, and on median wealth in most cases. Against a negative income tax the full-coverage design is better on the cost of living and both wealth measures, and level or better on basic living. The opt-in design is worse than it on basic living in the Reference environment. With less than full backing the designs raise prices more, because they create more money. Paid for by a contribution, the opt-in design leaves more people below the cost of living than cash of this size in four of the six.

**When the design is fully backed and cash is not.** This is the reading closest to the framework's own claim. The designs then win clearly on inflation, and the full-coverage design on median wealth. Cash of the same total cost is still level or better on both poverty lines. So the poverty result does not rest on the equal-backing assumption, and the inflation result does.

**Where "does better overall" is justified.** The plan allows that phrase only if a design wins at least one main measure and loses none, in all three environments and at both lengths. At the same total cost no comparison qualifies when both sides have the same backing. At the cost of the Basic Units only, these do: the full-coverage design against both kinds of cash, fully backed or paid for by a contribution, and the opt-in design against a basic income, fully backed.

**Work, a secondary measure.** At the same total cost more people stay employed under the design: 79.0% in the Reference environment over 20 years, against 72.8% with the basic income and 67.9% with the negative income tax (82.5% with no programme).

## What each part adds
Each part was switched on and off in all 32 combinations, fully backed. The five are Basic Units and conversion (Creative Currency Octaves); Public Trust Foundations, community-owned, not-for-profit businesses that accept Basic Units; Public Trust Housing, community-owned housing; Social Zone Harmonization, which organises where the Foundations and the housing are placed; and the Citizens Internet Portal.

- **Basic Units and conversion** carry nearly all of the gain on every measure.
- **The Citizens Internet Portal** lowers the share below the cost of living by 1.2 points on its own (full table: Reference, 20 years). The gain is larger over 40 years (1.9 points). Added last to the opt-in design it still helps in the Adverse environment, and in the Stress environment over 40 years. Added last to the full-coverage design it adds nothing measurable, and over 20 years median wealth ends about $12,000 lower in the Reference and Adverse environments.
- **Public Trust Housing** helps children in the opt-in design. Added last, it lowers the share of children below 30 days of basic living by 1.7 points (Reference) and about 2 points (Adverse).
- **Public Trust Foundations and Social Zone Harmonization** have no measurable effect on the five main measures. In the opt-in design, the Foundations added last raise the share of children below the cost of living by 1.1 points in the Reference environment and 1.6 in the Adverse, over 20 years.

**One synergy, and several overlaps.** Basic Units and Public Trust Housing together do more than the sum of the two for one outcome: children below 30 days of basic living, in the opt-in design, in the Reference and Adverse environments. No pair reinforces another on the five main measures. Basic Units and the Citizens Internet Portal overlap: each helps some of the same people, so together they do less than the sum. Basic Units and Public Trust Foundations overlap for children's cost of living in the opt-in design, over 20 years.

**What this does not say.** "No measurable effect" is about this model. It treats the Foundations as shops and utilities that charge every customer less, not as a source of wealth, and does not count the value of community ownership. It has no map, so Social Zone Harmonization is only a handful of settings: somewhat larger price cuts at the Foundations, slightly faster growth of housing equity and a lower daily cost of basic living. Its larger effect, a higher conversion rate for people who work at the Foundations, starts only when the Foundations make 55% of the sales in their sectors. The model stops their share from growing past 49%, a design parameter, so that effect never started in these runs. This study therefore did not test zones working at the scale the design describes. The parts were measured on poverty, wealth and prices, not on everything they are meant to do.

## Children
Reference environment, 20 years, new money, fully backed:

| | Below the family's cost of living | Below 30 days of basic living | Family has too little wealth, last year |
|---|---|---|---|
| No programme | 47.6% | 28.0% | 35.0% |
| Full-coverage design | 5.3% | 1.0% | 4.6% |
| Basic income, same total cost | 5.5% | 5.5% | 6.1% |
| Negative income tax, same total cost | 3.4% | 4.0% | 4.4% |
| Opt-in design | 19.4% | 7.7% | 15.4% |
| Basic income, same total cost | 20.8% | 14.2% | 17.5% |
| Negative income tax, same total cost | 15.5% | 11.4% | 14.0% |

- Both designs keep more children above 30 days of basic living than every cash design, at both sizes, in every environment, at both lengths and for all four ways of paying.
- On the cost of living a negative income tax of the same total cost does better in the Reference environment when both are fully backed.
- Paid for by a contribution, the full-coverage design still helps children on all three measures. The opt-in design leaves more children below the cost of living than no programme does in three of the six (52.3% against 49.7% in the Reference environment over 20 years).

## Correction (Dec 24, 2026)
The first version of this report, its tables and the compare page misnamed two of the five parts. It called Public Trust Foundations "Pass-Through Funding" and Social Zone Harmonization "safe zones for the unhoused", and explained their small effects by those wrong names. The runs switched the right parts on and off, so no figure changes.

## Checks
- The rows that both halves of the study share are identical, and the designs' averages equal the published release figures. The check compared 768 series and 120 published averages and found no difference.
- **Every cash design is now matched on cost.** In the first runs one comparison (Stress, 40 years, the negative income tax sized to the opt-in design's Basic Units, half backed) cost 3.6% more than its target and had no verdict. In the rerun all 96 are within the 0.3% tolerance.
- With the payments counted, the fully backed rows, the contribution rows and the designs' own rows give exactly the same values as before.
- Verdicts need an adjusted p-value below 0.05, an interval that excludes zero, and a difference of at least 1 point (or 5% of the no-programme median wealth).

## Limits
- Model results, not forecasts. No independent economist has reviewed the model.
- The basic income and the negative income tax are simple versions, not any particular proposal.
- Intervals cover the model's randomness, not doubt about its assumptions.
- The model's version of today's safety net is weaker than the real one (see `history-and-child-credit.md`), so gains over "no programme" are likely overstated for every row, cash included.
