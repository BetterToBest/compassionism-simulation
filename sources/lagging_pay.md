# Sources for the months inside the year (option `mo`, Dec 28, 2026)

| Value | Where used | Source | How it was read |
|---|---|---|---|
| Payments set each January from the third quarter's prices (10.5 months behind mid-year) | `b` 0 | Social Security's cost-of-living adjustment: third-quarter average of the CPI-W, effective December, paid in January. ssa.gov/oact/cola/latestCOLA.html | Search extract of the page; ssa.gov is blocked in the working environment, so the page itself was not opened |
| SNAP's maximum allotments change each October on June's food prices (a similar lag, so one rule stands for both) | `b` 0, the safety net | Congressional Research Service, IF12664 (May 10, 2024) | Search extract; not opened |
| Pay is raised about once a year | `w` 0 | Grigsby, Hurst and Yildirmaz, "Aggregate Nominal Wage Adjustments", American Economic Review 111(2), 2021: about 35% of workers who stay in a job get no change in base pay over a year; over half of those with none after 11 months get one in month 12 | Search extracts of the paper; not opened (nber.org refuses) |
| Pay a year later still | `w` 1 | Design parameter. The same paper gives an average spell of about six quarters between changes, so the main reading is on the quick side and this one on the slow side | as above |
| Borrowing inside the year at 22.08% a year | `r` | Federal Reserve G.19, commercial bank credit card rate on accounts assessed interest (FRED TERMCBCCINTNS), mean of Nov 2025 to Aug 2026 (22.30, 21.52, 22.15, 22.36) | Opened; `lagging_pay/TERMCBCCINTNS.csv` |
| Monthly pay swings, coefficient of variation 0.39 within a year | `sw` (a reading) | Hannagan and Morduch, US Financial Diaries: 0.39 on average over low- and moderate-income households, 0.55 below the poverty line | Search extracts; not opened. It is household income, used here for each adult's pay |
| Income counted at 12% beside savings | `g` | The Basic Living Economic Index paper (Research Hub), the entry value of its coefficient on monthly income | Opened |

The two lag rules for programme payments beyond a year (`b` 1 and 'never') are design parameters. 'Never' is how a payment with no indexing rule in law behaves.
