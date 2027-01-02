# What a company tax does to households

Jan 2, 2027. Release engine v5.9.23 with the option for a company tax (`0268eb3`), 500 simulated adults, 20 years, seeds 1-500 paired across every row. Questions, measures and decision rules were fixed before the first run (BetterToBest/research-update `prereg/2027-01-company-tax-households.md`). All tables: `company-tax-tables.md`; every estimate with its interval: `data/studies/ctax-main.json`. Raw results are kept and will be deposited with the next archive.

## The question
Two earlier steps tested company taxes on the accounts of 19 U.S. industries. About 9% of the profit of every corporation was the only option that raised what the present company tax raises and passed the rules in all five years, 2018 to 2022. This step asks what the options do to people: to poverty, children, wealth and work.

The simulation has no companies. The change in the tax is therefore divided outside it between buyers (dearer essentials), workers (lower pay) and owners (shares and private business worth less), using published studies, and the three parts are then applied to the simulated households from the second year. **That division is an input, not a finding.**

Two measures of poverty are used: having less than 30 days of basic living in resources, and having less than about six months of one adult's living costs in wealth.

## In short
- **About 9% of profit, for the same money as today, is no worse for households.** It passed the rule in every environment, with and without the Compassionism designs, whether none, a quarter or half of company taxes falls on pay. Its effects are close to zero: at most 0.03 points on any poverty measure.
- **The same money from value added (3.74%) or revenue (1.13%) did not pass.** With the opt-in design, 0.4 to 0.6 points more children live in households below the cost of living. These taxes reach prices more, so buyers pay more and owners less. The richest fifth ends 1.5% wealthier.
- **Raising $850 billion helps poorer households only if the money reaches them.** With 17% of profit and the added money returned equally ($1,540 per adult a year), poverty falls by 0.02 to 0.18 points. With the money kept by the government, and not counted as doing anything, it rises by 0.01 to 0.34 points.
- **10% of revenue does the most good and the most harm.** Returned equally, it cuts poverty by 0.4 to 3.4 points, because it returns $12,907 per adult a year. It also raises prices by 13 to 15% and lowers employment by 1.7 to 3.2 points, and it fails the rule on households. In the earlier steps it took more than all the profit of most industries.
- **Payments should follow prices every year.** In the opt-in design they rise only after a year in which prices rose more than 5%. With today's tax that never happens in these runs, so the payment is never raised in 20 years, and a small price rise from a tax is never made up. With payments that follow prices every year, the harm to children from taxes on value added or revenue falls by about two thirds in Reference and Adverse and a quarter in Stress.

## For today's money
The option less today's tax; a quarter of every tax borne by pay. Ranges cover the three environments. Percentage points unless named.

| | Below 30 days of basic living | Too little wealth | Children below the cost of living | Median wealth |
|---|---|---|---|---|
| **8.58% of profit**, no programme | -0.01 | -0.01 | +0.02 | +$270 to +$280 |
| full coverage | 0.00 | 0.00 | 0.00 to +0.01 | +$270 to +$290 |
| opt-in | 0.00 | -0.01 to 0.00 | +0.02 to +0.03 | +$250 to +$270 |
| **3.74% of value added**, no programme | -0.01 to +0.01 | +0.05 to +0.06 | +0.33 to +0.34 | +$1,130 to +$1,160 |
| full coverage | -0.01 to 0.00 | +0.02 | +0.07 to +0.11 | +$930 to +$1,270 |
| opt-in | +0.06 to +0.13 | +0.10 to +0.19 | +0.44 to +0.59 | -$160 to +$950 |
| **1.13% of revenue**, no programme | -0.02 to -0.01 | +0.03 to +0.04 | +0.26 to +0.27 | +$1,290 to +$1,320 |
| full coverage | 0.00 | +0.02 | +0.07 to +0.10 | +$770 to +$1,160 |
| opt-in | +0.04 to +0.11 | +0.07 to +0.16 | +0.36 to +0.50 | +$90 to +$1,130 |

- "No worse" meant that the 95% interval rules out harm beyond 0.5 points of poverty or employment and 1% of median wealth. The taxes on value added and revenue fail it only for children, and only in the opt-in design. Their harm is real but small.
- Without a programme, children are hurt more than adults because their households spend more on what rises in price.
- Median wealth rises under the sales taxes because owners are relieved of part of today's tax and middle households own some shares. The gain goes mostly to the top: in Reference without a programme, the richest fifth gains about $70,000 per adult and the poorest fifth loses $220 to $270.
- A tax of 15.59% on the taxable income of ordinary corporations falls on the same people as today's tax, so it is equal to today's by construction and was not run.

## For $850 billion
About $400 billion a year more than today's tax. The option less today's tax; ranges cover the three environments and the three settings (no programme, full coverage, opt-in).

| | Below 30 days of basic living | Too little wealth | Children below the cost of living | Employment |
|---|---|---|---|---|
| 17.0% of profit, money kept | +0.01 to +0.22 | +0.03 to +0.34 | +0.07 to +0.59 | -0.06 to 0.00 |
| 17.0% of profit, money returned | -0.16 to -0.02 | -0.18 to -0.07 | -0.40 to -0.11 | -0.26 to -0.14 |
| 7.08% of value added, returned | -0.78 to +0.15 | -0.78 to +0.21 | -1.66 to +0.70 | -0.41 to -0.14 |
| 2.15% of revenue, returned | -0.80 to +0.11 | -0.82 to +0.16 | -1.80 to +0.55 | -0.41 to -0.14 |

- By the rule fixed beforehand, 17% of profit with the money returned helps poorer households. The gain is small. It is also no worse on every measure. But the earlier steps found that no base raises $850 billion, scaled to each year, in all five years within the rules, so it is not a suggested rate.
- The wide ranges for value added and revenue come from the opt-in design's payment rule, explained next.

## Why the opt-in design gave uneven answers
In Adverse, taxes that raise prices by 2 to 3% lowered poverty in the opt-in design even when the government kept the money. That is not a benefit of the tax. The design raises payments only after a year in which prices rose more than 5%. With today's tax that line is never crossed, in any environment, so the payment stays the same in dollars for 20 years. In Adverse, with 2% inflation a year, the tax pushes the second year just over the line (5.6 to 6.1% in the runs traced), and the payment gets a raise of that size, which covers the tax and that year's other inflation as well. In Reference and Stress the same tax stays under the line and is never made up. A tax of 10% of revenue crosses it everywhere.

A check added after the results were read (so it carries no verdict) let the payments follow prices every year, on 100 runs. The uneven answers disappear.

| Children below the cost of living, opt-in design | Reference | Adverse | Stress |
|---|---|---|---|
| With today's tax: design rule / every year | 19.6% / 18.6% | 33.3% / 22.2% | 47.3% / 44.0% |
| 3.74% of value added: design rule / every year | +0.55 / +0.17 | +0.60 / +0.22 | +0.42 / +0.33 |
| 1.13% of revenue: design rule / every year | +0.46 / +0.13 | +0.52 / +0.16 | +0.36 / +0.27 |
| 2.15% of revenue, kept: design rule / every year | +1.31 / +0.49 | -0.82 / +0.58 | +1.22 / +0.92 |
| 8.58% of profit: design rule / every year | +0.01 / +0.01 | +0.03 / +0.01 | +0.02 / +0.01 |

Following prices every year also matters on its own, tax or no tax: in Adverse it leaves 11 points fewer children below the cost of living. It costs more (about $39,400 instead of $27,100 per adult a year in Adverse), because payments no longer lose value.

The full-coverage design already adjusts its payments every year, which is one reason why the taxes do so little harm there.

## Does the design change the effect of a tax
Full coverage shrinks almost every effect on poverty, for better and worse, because few people are poor to begin with. The opt-in design shrinks some and enlarges others, for the reason above. The comparisons are in the data file.

## Checks
- The rows with today's tax give exactly the published figures of this release (below 30 days of basic living in Reference: 20.3% with no programme, 1.0% full coverage, 8.0% opt-in).
- Accounts balance and every adult takes eight random draws a year in every row. Three of the 60 pieces were run again on another machine and are identical.
- Without a programme, Stress is the same runs as Adverse, because Stress only weakens the programme. So "three environments" means two there.
- With 500 paired runs even tiny effects are told apart from zero. Most effects marked as found are far too small to matter; the sizes are what to read.

## What this cannot show
- Companies do not invest less, close, move or hire differently. A tax that lowers investment would look better here than it is.
- The division between buyers, workers and owners comes from studies that disagree. A quarter on pay was the main case; none and half were run for the main options, and no verdict on 9% of profit changed.
- Money kept by the government does nothing for households here, which makes "kept" a worst case. Using it for Basic Units or housing was not tested.
- Retired households are outside the model, and the accounts are those of 2022.
- The rate remains a policy choice. These results say what the options do under stated assumptions, not what anyone should adopt.
