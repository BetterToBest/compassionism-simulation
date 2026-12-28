# Holding the price of essentials, against giving the same money as cash

Dec 28, 2026. Release engine v5.9.23 with the held-price option (`7084715`; option off, output identical), 500 simulated adults, seeds 1-500 paired across every row, three environments, 20 and 40 years. Questions, measures and decision rules were fixed before any result was read (BetterToBest/research-update `prereg/2026-12-held-prices.md`). All tables: `held-prices-tables.md`; every estimate with its interval: `data/studies/held-*.json`.

## The question
Public Trust Foundations (PTF) are meant to keep essentials affordable. When prices rise, shoppers go on paying the same amount and providers are paid the increase. Society still bears that cost, as new money, but people are squeezed less than under a basic income with nothing to keep prices stable. That is the claim tested here.

Earlier studies did not test it. They gave Foundations a percentage discount, which rises with market prices. Their finding that Foundations "add nothing measurable" is about that discount.

Here the price of food, utilities and public transportation at Foundations stays at its first-year level. Public money pays the whole gap, and all of it is new money with no output matched to it. The comparison is with spending the same total amount as cash.

## In short
- **The model does not show the advantage.** In neither design, and at none of five levels of inflation, did held prices protect people better than the same money as cash by the rule fixed beforehand. The differences in poverty are all below one point.
- **A basic income beside held prices did not do better than a basic income alone of the same total cost.** In the setting where payments did not keep up with prices, it did worse.
- **Held prices do help a little against today's discount,** at a somewhat higher cost.
- **The subsidy hardly raises other prices:** less than one point a year against the discount, in every setting.
- **One clear gain:** with new money not backed at all, the full-coverage design has inflation 1.4 to 2.3 points a year lower with held prices than with the same money as cash.
- **The model leaves out where the idea should matter most:** squeezes within a year, before payments are raised. It also leaves out the shortages that price controls have caused. So this is not a final verdict on the idea.

## Held prices against the same money as cash
Reference environment, 20 years, share below the cost of living and inflation from the programme in points a year:

| Setting | Full coverage: discount | Held prices | Same money as cash | Opt-in: discount | Held prices | Same money as cash |
|---|---|---|---|---|---|---|
@MAIN@

- With full backing and no outside inflation prices hardly rise, so there is almost nothing to hold. Held prices then cost almost nothing and change almost nothing.
- The more prices rise, the more holding them helps against the discount: at most 0.5 points fewer below the cost of living under full coverage, and 0.9 in the opt-in design.
- Cash of the same cost does as well or slightly better on both poverty measures almost everywhere. No difference reaches one point.
- Children: held prices leave 1.0 to 1.3 points fewer below the cost of living than the discount in three opt-in settings of the Adverse environment. Against the same money as cash there is no material difference anywhere.
- Median wealth differs by less than the 5% that counts as material.

## A basic income with and without held prices
Both cost the same in total. Beside held prices, part of the money goes to the subsidy and the cash is smaller.

- In 9 of the 10 settings there is no consistent material difference.
- **The unfavourable case is the one closest to the claim.** In the opt-in design's payment rule, payments rise only after prices have risen by more than 5% in a year. At 4% outside inflation they mostly stay flat, so a basic income loses value every year. There the basic income beside held prices did worse over 40 years: in the Reference environment 9.2% were below 30 days of basic living against 7.8%, and in the Adverse environment it was also worse on the cost of living and on wealth, and for children. Over 20 years the differences point the same way and are smaller (4.4% against 3.8%).
- Part of the reason can be read from the costs. In that setting (Reference, 20 years) Foundations cost $1,591 per adult a year, of which holding prices is only $206. The rest is the opening discount and providers' costs, paid for by a smaller cash payment. The rest of the reason was not traced.
- With new money not backed, inflation is lower beside held prices in one opt-in setting (Stress, 20 years, 1.4 points a year).

## Does the subsidy push up other prices?
Against the discount, holding prices changes inflation by between -0.8 and +0.7 points a year. That is below the one point fixed beforehand, so it is called small. It lowers inflation where new money is not backed under full coverage, and otherwise mostly raises it slightly.

## Why the effect is small
- Food, utilities and public transportation are about 14% of a single adult's basket, and Foundations reach at most 49% of those purchases. So at most about 7% of what a person buys has its price held.
- The posted price does what it should. At half backing it falls to about 3% of the discounted market price by year 19. The saving is still small beside everything else people buy.
- In the model, Basic Units and cash follow prices, so people are already protected from most of the rise.

## Other readings (20 years; half backed, and 4% outside inflation)
- **All transport held,** not only public transportation. No Foundation sells cars, so this is an upper bound. Opt-in design: up to 6.9 points fewer below the cost of living than with the discount, but inflation 1.1 to 2.8 points a year higher in most runs. The same money as cash did better on poverty at 4% inflation in the Reference and Adverse environments, by 1.8 to 3.5 points.
- **Foundations reaching 75% or 100% of these purchases:** no material difference in poverty or wealth, against the discount or against cash. At 100% under full coverage and half backing, inflation is 1.0 to 1.2 points a year lower than with the same money as cash.
- **Half of each rise held, food and utilities only, the subsidy matched by output, or paid by the contribution:** no material difference from the discount.
- **Basic Units also counted as income in the price rule:** inflation is lower at half backing, as in the earlier study. The comparison with cash does not change.
- One cash row was not matched closely enough (reach 75%, opt-in, 4% inflation, Adverse) and gives no verdict.

## What the model leaves out
- **Squeezes within a year.** Payments are raised once a year. Pay or benefits that lag for months, or are never raised, are where a held price would help most.
- **Shortages, queues, resale and lost efficiency.** The amount of essentials a household needs is fixed. Real price controls have shown these problems, and the model cannot.
- **Certainty.** A price that never moves lets people plan. The model puts no value on that.
- The backed share is an assumption, not a finding. The basic income has the same backed share as the design, which is an assumption too.
- "Public transportation" is national ground transportation: 6.1% of household transport spending without air and water travel, which includes taxis and intercity bus and rail. A figure for city transit alone was not opened.
- The intervals cover the model's randomness only. The model has not been reviewed by an independent economist.

## Checks
@CHECKS@
- "Better" and "worse" need an adjusted p below 0.05, an interval that excludes zero, and a difference of at least 1 point, or 5% of the no-programme median wealth.
