# Held prices when pay and benefits lag behind prices

Jan 1, 2027. Release engine v5.9.23 with the option for months inside the year (`eca5dc1`; two of the 16 result folders ran on `472822f`, identical output), 500 simulated adults, seeds 1-500 paired across every row. Questions, measures and decision rules were fixed before the first run, and amended once before any result was read (BetterToBest/research-update `prereg/2026-12-lagging-pay.md`). All tables: `lagging-pay-tables.md`; every estimate with its interval: `data/studies/lag-*.json`. Raw results: DOI 10.5281/zenodo.25854976 (draft, not yet published).

## The question
Public Trust Foundations (PTF) are meant to keep the price of essentials still while other prices rise. The first study of held prices (`held-prices.md`) found no advantage over giving the same money as cash, but in that model pay and payments rose together with prices. A held price should help most when they don't: prices go up every month, and the raise or the benefit adjustment comes later.

This study puts that into the model. Prices rise month by month. Each adult's pay is raised once a year. Payments are adjusted monthly or quarterly (the design's own rule), every January from August's prices (Social Security's rule), a year later still, or never. Each household is then followed through its twelve months: what is left after basics, what its savings cover, what it borrows.

## In short
- **The model does not show the advantage, even with lags.** In neither design, and at no timing or level of inflation, did held prices protect people better than the same money as cash by the rule fixed beforehand. In the main comparison the two differ by less than a third of a point on every poverty measure, mostly in favour of cash.
- **How quickly payments follow prices matters far more than whether prices are held.** In the opt-in design, adjusting payments quarterly instead of yearly leaves 0.8 points fewer people below the cost of living (Reference, 20 years). Holding prices instead of discounting them leaves 0.15 points fewer.
- **Held prices help a little against today's percentage discount,** always by less than the size counted as material.
- **A basic income beside held prices did not do better than a basic income alone,** at either size of cost. In some 40-year runs in the Adverse and Stress environments it did worse, by about one point.
- **Holding prices adds a little inflation:** 0 to 0.7 points a year against the same money as cash, below the one point counted as material.

## Held prices against the same money as cash
Months with nothing left after basics, % of adult-months. Reference environment, 20 years, 4% inflation unless named; the US price path runs 21 years.

| Timing | Full coverage: discount | Held prices | Same money as cash | Opt-in: discount | Held prices | Same money as cash | No programme |
|---|---|---|---|---|---|---|---|
| No lag | 3.5% | 3.5% | 3.4% | 15.0% | 14.8% | 14.7% | 35.2% |
| Payments adjusted monthly | 3.7% | 3.6% | 3.6% | 15.5% | 15.3% | 15.3% | 35.8% |
| Quarterly | 3.7% | 3.7% | 3.6% | 15.7% | 15.5% | 15.4% | 35.8% |
| Yearly (the headline) | 4.0% | 4.0% | 3.9% | 16.5% | 16.3% | 16.3% | 35.8% |
| Yearly, 2% inflation | 3.8% | 3.8% | 3.7% | 15.9% | 15.8% | 15.8% | 36.1% |
| Yearly, 8% inflation | 4.6% | 4.4% | 4.4% | 17.5% | 17.3% | 17.3% | 35.3% |
| Pay and payments a year later still | 4.6% | 4.5% | 4.5% | 18.2% | 18.1% | 18.0% | 37.0% |
| Payments never raised | 11.5% | 11.4% | 11.4% | 24.0% | 24.0% | 23.9% | 35.8% |
| Yearly, US prices 2005 to 2025 | 3.9% | 3.9% | 3.8% | 17.0% | 16.9% | 16.8% | 38.4% |
| Payments never raised, US prices 2005 to 2025 | 8.6% | 8.5% | 8.5% | 23.0% | 22.9% | 22.9% | 38.4% |

- Adverse and Stress, and 40 years, give the same reading: every difference between held prices and cash is below the material size, in all 104 comparisons of a design, setting, environment and length, except two that give no verdict (see Checks).
- **Worst month:** the share of years whose worst month has under 30 days of basics in savings differs by at most 0.2 points between held prices and cash. That measure leans toward held prices, and the paper's own formula gives the same.
- **Does the advantage grow with the lag?** Not in a way that helps the claim. Under full coverage the gap to cash narrows by hundredths of a point as payments come later, but held prices still do not pass cash by a material amount anywhere. In the opt-in design the gap widens slightly the other way.
- **Children:** no material difference in any comparison with cash.

## What the lag itself does
These comparisons of one design at different timings were not among the planned tests, so they carry no verdict. Share below the cost of living, held-price rows, Reference, 20 years:

| | No lag | Monthly | Quarterly | Yearly | A year later still | Never raised |
|---|---|---|---|---|---|---|
| Full coverage | 3.5% | 3.6% | 3.7% | 4.0% | 4.5% | 11.4% |
| Opt-in | 14.8% | 15.3% | 15.5% | 16.3% | 18.1% | 24.0% |
| No programme (pay and today's benefits lag too) | 35.2% | 35.8% | 35.8% | 35.8% | 37.0% | 35.8% |

- From monthly to yearly only the payments change, so that part of the loss is theirs alone. The steps from no lag to monthly, and from yearly to a year later still, include late pay.
- A payment that is never raised loses most of its protection: over 40 years the full-coverage design goes from 2.1% below the cost of living with no lag to 14.3% (discount rows).
- An earlier study (`s82-supply-indexing.md`, Nov 18, 2026) found that a year's delay costs the design 0.05 points at full backing. Its lag acted only on inflation caused by the programme, which is small at full backing. Here outside inflation runs at 4% and pay lags too, so the same delay costs more.

## A basic income with and without held prices
Share below the cost of living, Reference, 20 years. Each pair is a basic income alone / beside held prices. "Total cost" matches everything the design spends, most of which is conversion of Basic Units into money. "Smaller cost" matches only its Basic Units and price cuts.

| Timing | Full coverage, held prices | Basic income, total cost | Basic income, smaller cost | Opt-in, held prices | Basic income, total cost | Basic income, smaller cost |
|---|---|---|---|---|---|---|
| No lag | 3.5% | 1.1% / 1.0% | 22.1% / 22.5% | 14.8% | 9.2% / 9.2% | 24.9% / 25.4% |
| Monthly | 3.6% | 1.1% / 1.1% | 22.5% / 22.9% | 15.3% | 9.5% / 9.5% | 25.4% / 25.9% |
| Quarterly | 3.7% | 1.1% / 1.1% | 22.5% / 22.9% | 15.5% | 9.7% / 9.7% | 25.5% / 26.0% |
| Yearly | 4.0% | 1.2% / 1.2% | 22.5% / 23.0% | 16.3% | 10.3% / 10.3% | 25.8% / 26.3% |
| A year later still | 4.5% | 1.4% / 1.4% | 23.3% / 23.8% | 18.1% | 12.0% / 12.0% | 27.1% / 27.7% |
| Never raised | 11.4% | 5.9% / 5.8% | 23.6% / 24.1% | 24.0% | 21.1% / 21.5% | 29.2% / 29.8% |

- **Same total cost:** the basic income alone leaves fewer adults below the cost of living than the design with held prices in every setting except some with payments never raised. For children the design does as well or better in every main comparison.
- **Smaller cost:** the basic income leaves far more people below the cost of living than the design. This was not a planned test either; the averages are shown so that neither size stands alone.
- **Beside held prices:** no setting passes the rule. At the total cost, one result is materially worse (payments never raised, opt-in, Stress, 40 years: 1.0 point more years whose worst month has under 30 days of savings). At the smaller cost, six are, in four runs (opt-in, 40 years, Stress with 8% inflation, with everything a year later still and with payments never raised, and Adverse with payments never raised; 1.0 to 1.1 points).
- The basic income is assumed to be matched by new output to the same degree as the design. That is generous to it, and the design's own full matching is an assumption too.

## The drain
The Basic Living Economic Index paper describes money lost to interest when people borrow to get through the month. In the model this stays small: $2.34 per adult a year with no programme, $0.26 and $1.01 under the two designs with held prices (Reference, 20 years, yearly adjustment). Only 2.8% of adult-years include any borrowing. Households that run short mostly draw on savings or go without; basics they could not pay for come to about $900 per adult a year with no programme. So the model shows the squeeze mainly as going without, and it may understate real borrowing costs such as payday loans, late fees and overdrafts, which it does not have.

## Why the effect is small
- Food, utilities and public transportation are about 14% of a single adult's basket, and Foundations reach at most 49% of those purchases. So at most about 7% of what a person buys has its price held. Rent is not held.
- At 4% inflation over 20 years, holding prices saves about $77 per adult a year on average. Paid as cash, the same money reaches the same people and can also go to rent.
- A lag of months costs a few percent of a payment. It pushes people below the line only if they are already close to it.

## Other readings (20 years; yearly, and a year later still)
- **Foundations reaching 75% or 100% of these purchases:** no material difference from cash. At 100% a basic income beside held prices did worse than one alone in the opt-in design in Stress, by 1.1 points (yearly) and 1.4 points (a year later still) on the share below the cost of living.
- **All transport held** (an upper reading; no Foundation sells cars): no material difference from cash on poverty, and inflation 1.0 to 1.1 points a year higher in three of the ten comparisons that give a verdict.
- **Pay that swings from month to month:** more people have at least one month with nothing left, in every row alike. Held prices against cash: no material difference.
- **New money half matched by output:** no material difference from the discount or from cash. Against the discount the gain is larger here, up to a little over half a point, but still below the material size. Inflation is high in these rows, and against a basic income of the same total cost the design does worse on most measures.

## What the model leaves out
- **Shortages, queues, resale and lost efficiency.** The amount of essentials a household needs is fixed. Real price controls have caused these problems.
- **Certainty.** A price that never moves lets people plan. The model puts no value on that.
- **Cutting back or planning ahead inside the year,** so months with nothing left may be overstated in every row alike.
- **Raises that never come.** Pay always catches up in full, a year at most after it is due plus the named delay. About a third of workers see no raise in a given year.
- Several sources for the lags were read as search extracts, because their sites are blocked in the working environment (`sources/lagging_pay.md` names them).
- The intervals cover the model's randomness only. The model has not been reviewed by an independent economist.

## Checks
- All 160 pieces are in and every checksum matches. Three pieces run a second time on another machine came out identical.
- With the option removed, the discount rows equal the release's main rows, and the accounts balance in every row (the runner's self-test).
- Four cash rows could not be matched and give no verdict: full coverage with payments never raised, 40 years, Adverse and Stress; and all transport held, opt-in, a year later still, Reference and Adverse. In each, the design with the discount already cost slightly more than the one with held prices, so there was no money left to give as cash.
- The analysis script was written and tested on made-up numbers before any result was read.
- "Better" and "worse" need an adjusted p below 0.05, an interval that excludes zero, and a difference of at least 1 point, or 10% of the no-programme row's interest.
