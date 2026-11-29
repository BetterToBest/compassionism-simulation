# PTF realism: what not-for-profit grocers and utilities cost, who pays, PTF workers, and the density tests

> **Note (Nov 28, 2026).** The results repository named in this document, `BetterToBest/compassionism-sim-results`, is offline: GitHub disabled it. Every figure can be reproduced from the engine commit named beside it, with the commands in `REPRODUCE.md`. The results folders are deposited in an archive with a permanent identifier, DOI 10.5281/zenodo.24636474 (copied on OSF at osf.io/7v5ur); every folder and its file hashes are listed in `data/results-manifest.json`.

Nov 14, 2026. Pilot: seeds 1-100, 500 adults, 20 years, three environments, engine `3500d0b`. A pilot is a mechanism check, not a result; the frozen 500-seed batch decides. Preregistered before the build and before any run (research-update `prereg/2026-11-s62-ptf-realism.md`, with one dated amendment before the pilot). Tables: `dev/runs/s62-ptf-ops/tables.md`. Per-seed files: compassionism-sim-results `s62-ptf-ops-3500d0b`. All rows use open PTF access (anyone may buy at PTF prices) with the open-access study's growth rule.

**Dated note (Nov 26, 2026): three engine defects fixed later, checked here; one row changes slightly.** Until version 5.9.22 the engine stored each seed's no-programme supply path under a key that left out five row settings (pay by household type, the capacity price rule, bargaining, the government account and PTF running costs), so a row run after another row in the same process could take that row's path. Before the engine of Nov 14, 2026, the state some mechanisms keep during a run (the production side's among them) was not emptied when the next run began, so a run could read what the run before it left. Until version 5.9.23 a year in which the ESP's payroll pool was positive and none of its workers had a wage the year before lost that pool from the BU accounts. The audit after the release reran this pilot on its own engine (`3500d0b`), seeds 1-100, every environment, with the first two fixed. The key changes nothing. The emptied state changes one row: the density tests read on the network's capacity (`tCap`), whose first-year test read the production state the previous run had left. Corrected, its food factor is 2.61 (2.59 published; full coverage 2.62, published 2.60), programme cost rises by $4 to $7 per adult-year, the year-20 price level moves by under 0.7 index points, and poverty effects by at most 0.01 points; no sign and no conclusion changes. Every other row is identical. The corrected tables: `dev/runs/s62-ptf-ops/tables-run-state-corrected.md`; `tables.md` stays as the record. No year here has an ESP pool without a wage. Record: BetterToBest/research-update `audits/2026-11-26-s103-audit.md`.

## In short
1. **The question.** The Hub prices a PTF (a not-for-profit community grocer or utility) at "direct costs plus minimal cooperative overhead": food at 37.8% of the market price, utilities at 55.6%. Outside data say a not-for-profit grocer's full cost is about 97 cents per market dollar (the goods alone cost about 71 cents), and a not-for-profit utility's about 81 cents. So the Hub's PTF food price covers about 39% of full cost and its utility price about 68%. Duke decided that the Source pays the gap as an explicit subsidy counted in programme cost. This step builds that, and the readings beside it.
2. **The engine was already paying most of that gap.** Since plan step 5 the model has counted the PTF price cut as programme cost, less the part a not-for-profit funds by not paying owners. So adding sourced costs changes little: at the main reading the gap the Source pays is about **$1,260 per adult a year in the opt-in design (3.9% of programme cost; 4.1% under Adverse, 3.6% under Stress) and $1,300 in the full-coverage design (2.2%)** in Reference; the 1.7% reserve adds about $45 of that. PTF sales at Hub prices cover about 41% of PTF running costs (51-57% under Stress, where fewer zones pass the density test).
3. **Taking the Hub's costs as stated** (no gap) would lower programme cost by about $1,240-1,300 per adult a year against the main reading (about 4% in the opt-in design, 2% in the full-coverage design); poverty would be 0.05-0.7 points lower, because the contribution that pays the subsidy is smaller.
4. **If prices rose to full cost instead** (the other option Duke was offered: no subsidy), the PTF food discount falls from 54% to 3% and the utility discount from 44% to 19%. Programme cost falls by $1,390 (opt-in) to $2,360 (full coverage) per adult a year against the main reading, but the programme does less: basket poverty falls 0.35-1.0 points less (0.08 under Stress release), wealth poverty 0.1-0.7 points less, and the price level at year 20 is up to 35% higher (the full-coverage design: Reference 785 to 1,001 times year 0's; Adverse 2,898 to 3,922; the opt-in design 4% higher, and unchanged under Stress). Every effect keeps its sign.
5. **PTF workers.** PTF jobs are about 0.84 per 100 adults (1.0% of workers' hours; 0.40 and 0.48% under Stress release). Moving the conversion bonus from PTF members to PTF workers, as the Hub states it, shrinks it from a mean 6.5% on converting participants' rates to 0.25%. Conversion payouts fall about 1.2% (opt-in) and 2.6% (full coverage); programme cost falls $210 and $1,050 per adult a year; poverty moves by 0.2 points at most.
6. **PTF wages** follow the bargaining study's wage setting. At its main reading (no bargained raise) nothing changes; at 3 cents a dollar the PTF payroll rises 0.8-1.1% and the subsidy by $2-4 a year.
7. **The smooth curve** lowers the PTF food price factor where the network sits just above the 40% test: at purchases it averages 2.17 against the step's 2.46 (Reference), so the subsidy is about $100 lower and poverty 0.02-0.1 points less reduced than with the step. Where shares sit below 40% (Stress release) it is slightly higher than the step (1.79 against 1.77). Narrower and wider bands move it as expected (2.40 at half-width 0.10, 2.09 at 0.40).
8. **What the tests read.** Read on members' share of adults (about 21%), the food factor falls to 1.71 and poverty is 0.05-0.25 points less reduced; read on the share of demand the network's capacity can serve, it rises to 2.59.
9. **Staff.** No sourced limit binds below a 100% share. As stress readings, a hiring limit of 5 points a year binds in a fifth of years (the mean share 41.3% against 41.8%), and 2 points a year in four fifths (34.6%); both reach the 49% demand ceiling by year 19. Poverty moves by under 0.2 points.
10. **For the design freeze, as preregistered:** `po` at its main reading in the main row, with the price-rise reading (no subsidy), the Hub's costs as stated, and the papers' step beside it on every outcome; the rest to the assumptions screen. No reading changes the sign of any programme effect.

## Claude's reading of the design
The BLEI paper (section 3.3) sets PTF prices "to cover direct costs plus minimal cooperative overhead": food at 37.8% of the market price at mature scale (ε 2.64), with "direct variable costs (production, logistics, perishables) at approximately 35–40% of consumer price". Outside data put the goods alone at about 71 cents of a grocer's sales dollar (Census's 28.8% gross margin) and running the store at about 26 cents more (Census AIES 2024). A grocer cannot sell at 37.8% of the market price on those costs. Duke's decision is that the Source pays the gap, as an explicit subsidy counted in programme cost; this step models exactly that and keeps the Hub's prices. Who works at a PTF is not said: the cautious reading (a modelling assumption) spreads PTF jobs over each zone's workers like the sector's jobs. The smooth curve (Duke's decision) moves the PTF cost share linearly between the paper's two values across a band centred on its 40%, so the paper's step is the curve's limit as the band narrows. θ (the synergy coefficient) is already a continuous ramp from 55% and is left as it is. These are readings of the model, not changes to the design.

## What was built (switch `PTF_OPS`, row option `po`; off is the engine as it was)
- **Running costs per market dollar.** Full cost (main): 1 less what owners, lenders and income tax take in the industry (BEA's net operating surplus less depreciation: food 4.94% of sales, utilities 20.3%), since a PTF's capital comes from the reinvestment account, plus a 1.7% reserve (FMI's 2025 net margin, read as what a going concern keeps): food 0.968, utilities 0.814. Observed sector costs: food 0.972 (Census: goods plus operating expenses); utilities 0.839 (public power's residential price over investor-owned utilities' in the same state, EIA-861 2024). The Hub's costs as stated: the cost is the PTF price (no gap).
- **Who pays.** The Source pays the gap between the PTF price and the running cost (main), counted in programme cost; or prices rise to running cost (the cut shrinks to 3.2% on food and 18.6% on utilities, and nothing is paid). The engine already counted the cut less the industry's forgone profit as programme cost (plan step 5); full cost without the reserve reproduces that accounting exactly.
- **PTF workers.** Each worker works 2.42% × s of their hours at PTFs (food and beverage stores plus utilities over all jobs, BLS 2024; s their zone's PTF share of sales), and the conversion-rate bonus (1.30 + θ) applies on that share. Members no longer get the bonus as members.
- **PTF wages** are set by the bargaining study's wage setting (main: no bargained raise). With a raise, PTF payroll (10.4% of food sales, 11.4% of utility sales, Census) rises and so does the running cost.
- **Staff.** No hiring limit in the main reading (PTF staff are the sector's workers moving with its sales). A limit on how fast the network's share can rise (5 or 2 points a year) is a stress reading with no source.
- **The density tests.** Smooth curve (main, band 20% to 60%; 30% to 50% and 0% to 80% swept) or the papers' step at 40%; the tests read the PTF share of sales (main), the members' share of adults, or the share of demand the network's capacity can serve.
- Ten unit tests (`poUnitSuite`); guard test identical; engine lineage linked; no random draw added.

## Sources (opened for this step)
- Census, Annual Integrated Economic Survey 2024 (national tables, Sep 2026): food and beverage stores revenue $982.2 billion, payroll $101.7 billion, 3.40 million employees, operating expenses $255.7 billion; utilities revenue $790.5 billion, payroll $89.9 billion, operating expenses $581.4 billion; child day care, tax-exempt providers: operating expenses 97.0% of revenue.
- EIA, Sales, Revenue and Average Price 2024, Table 6 (form EIA-861): public power's residential price is 0.839 of investor-owned utilities' in the same state (45 states, weighted by public power's sales); cooperatives 0.942. APPA: public power pays 5.1% of revenue to its communities.
- BLS Current Employment Statistics 2024 (via FRED): 157.7 million nonfarm jobs; food and beverage stores 3.23 million; utilities 0.59 million.
- FMI: 2025 food-retail net margin 1.7%. CRS R48252: most child-care providers earn under 1%. NCG: 169 food co-ops, 241 stores, $2.8 billion (no margins published). NGA/FMS independents' 1.9%: trade press only, not used.
- Figures and file hashes: `sources/s62_ptf_ops.py`.

## Limits
- One running cost per sector for every zone and share; scale economies enter only through the Hub's ε.
- PTF jobs are spread over all workers, not given to particular adults; no job is created or lost.
- The hiring limit has no source and is a stress reading.
- Utilities' observed reading is electricity only; gas and water are read at the same ratio.
- Child care has sourced costs but no PTF share in the engine's basket; its figures are recorded, not used.
- No sector-specific demand ceiling: no source gives one for open-access not-for-profit utilities or child care; the open-access study's 49% and its sweep stand.
- Tested on the bargaining study's rows with open access only; the v5.9 cross-tests' pairwise tests cover the other switches.

## Results (pilot; paired against each design's own no-programme run; intervals unadjusted)
The identity check passed: the reading that reproduces step 5's accounting equals the row without `po` on all 201 kept series in all three environments.

**What each reading does (Reference, opt-in design; full coverage in brackets).**

| reading | subsidy $/adult-yr | % of cost | food factor at purchases | sales over running cost | mean conversion bonus | programme cost against main |
|---|---|---|---|---|---|---|
| main | 1,257 (1,303) | 3.9 (2.2) | 2.17 (2.19) | 41% (41%) | 0.25% | 0 |
| Hub's costs as stated | 0 | 0 | 2.17 | 100% | 0.25% | −1,243 (−1,269) |
| prices rise to full cost | 0 | 0 | 1.03 | 100% | 0.25% | −1,390 (−2,356) |
| observed sector costs | 1,281 (1,329) | 4.0 (2.2) | 2.17 | 41% | 0.25% | +25 (+26) |
| no reserve | 1,211 (1,256) | 3.8 (2.1) | 2.17 | 42% | 0.25% | −45 (−45) |
| bonus on members | 1,256 (1,303) | 3.9 (2.1) | 2.17 | 41% | 6.5% | +211 (+1,046) |
| papers' step | 1,353 (1,413) | 4.2 (2.4) | 2.46 (2.50) | 38% | 0.25% | +108 (+203) |

**Programme effects that move most** (basket poverty, points of adult-years; Reference opt-in / full coverage): open access without `po` −18.50 / −29.64; main −18.38 / −29.56; Hub's costs −18.74 / −29.61; prices at full cost −17.54 / −29.21; tests on members −18.22 / −29.49; bargaining at 3 cents −18.79 / −29.75. Adverse release: −22.25 open, −22.10 main, −21.08 prices at cost. Weighted wealth poverty (last year): main −14.82 / −21.75; prices at cost −14.41 / −21.38. The top 1% wealth share moves by at most 0.13 points in any reading. Every table, environment and reading: `dev/runs/s62-ptf-ops/tables.md`.

**Signs (rule 3).** No reading gives any of the five outcomes (basket poverty, wealth poverty, household basket poverty, the price level, programme cost) the other sign from the main reading's, in any environment or design.

## The preregistered rules
1. Checks: unit tests (10) and the guard test pass; the identity reading equals the row without `po` everywhere. **Met.**
2. The subsidy is reported in dollars and as a share of cost for every reading and design (tables, section 2), against the step-5 accounting (`hub0`). **Done.**
3. No sign change (above). **Met.**
4. Recommendation to the v5.9 preregistration (fixed before the run): `po` main in the main row; beside it the price-rise reading, the Hub's costs as stated and the papers' step; to the assumptions screen the sector costs, no reserve, the band widths, the two test readings, the hiring limits and the bonus on members. The v5.9 preregistration chooses.
5. No synergy is claimed.

## What the sources said, where it differs from the plan
- The identity reading in the plan (the Hub's costs) could not reproduce the engine, because the engine already counted the subsidy; the amendment before the pilot replaced it with full cost without the reserve, which does.
- Public power's observed price (0.839 of investor-owned utilities') lands close to the full-cost reading (0.814), so the two utility readings agree; the food readings (0.968 and 0.972) agree too. The large gap is between all outside readings and the Hub's cost structure, not among the outside readings.
- NCG publishes no co-op margins and the NGA/FMS study was not found open; neither gives a figure here.
