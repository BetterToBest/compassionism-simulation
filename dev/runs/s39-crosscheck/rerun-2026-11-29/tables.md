## Engine side: study A rows rerun year by year (seeds 1-500, 500 adults, 20 years, CPS yardstick, raise off)

| Environment | Design | Unmatched money, share of cash income (mean of years) | year 1 | year 20 | Payout matched by output | General price level after 3 years | after 19 years | Full price level after 3 years | after 19 years | Yearly rate (full level) |
|---|---|---|---|---|---|---|---|---|---|---|
| Reference | C2.2 | 36.9% | 30.9% | 32.2% | 32.3% | 2.59 | 408 | 2.64 | 415 | 37.2% |
| Reference | release | 31.4% | 16.1% | 30.6% | 8.7% | 2.04 | 180 | 2.07 | 183 | 31.4% |
| Adverse | C2.2 | 43.8% | 30.9% | 46.5% | 30.5% | 2.64 | 982 | 2.85 | 1461 | 46.6% |
| Adverse | release | 37.9% | 16.1% | 44.5% | 8.1% | 2.06 | 425 | 2.22 | 627 | 40.2% |
| Stress | C2.2 | 45.8% | 31.1% | 51.8% | 25.4% | 2.69 | 1266 | 2.90 | 1883 | 48.5% |
| Stress | release | 16.6% | 6.1% | 19.4% | 2.6% | 1.40 | 18 | 1.49 | 27 | 18.7% |

Price levels: means over seeds (1 before any payout). The engine sets a year's price level from the new money of the years before it, so its level in year index k (the year path's entry k) is the level after k years of payout; the run's last entry is after 19 years. The yearly rate is the geometric mean over those 19 years, from the mean log.
The engine pass-through is 1 for the general level by construction (PG grows by exactly U/Y each year); the full level adds the essentials rule.

- Adverse, C2.2: pass-through, ln(price level) / sum of ln(1 + U/Y) over the years paid: full level after 3 years 1.08, after 19 years 1.06; general level 1.00, 1.00.
- Adverse, release: pass-through, ln(price level) / sum of ln(1 + U/Y) over the years paid: full level after 3 years 1.10, after 19 years 1.06; general level 1.00, 1.00.
- Reference, C2.2: pass-through, ln(price level) / sum of ln(1 + U/Y) over the years paid: full level after 3 years 1.02, after 19 years 1.00; general level 1.00, 1.00.
- Reference, release: pass-through, ln(price level) / sum of ln(1 + U/Y) over the years paid: full level after 3 years 1.02, after 19 years 1.00; general level 1.00, 1.00.
- Stress, C2.2: pass-through, ln(price level) / sum of ln(1 + U/Y) over the years paid: full level after 3 years 1.08, after 19 years 1.06; general level 1.00, 1.00.
- Stress, release: pass-through, ln(price level) / sum of ln(1 + U/Y) over the years paid: full level after 3 years 1.20, after 19 years 1.13; general level 1.00, 1.00.

## BeforeIT, full scale (1:1) (65 runs)

| Scenario | Quarter | Price level vs no payout (CPI, %) | 95% interval | Pass-through λ | 95% interval | Deflator (%) | Food (%) | Housing (%) | Medical (%) | Real GDP (%) | Unemployment | Debt / year's output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| c22-ref-ea | 12 | +1.46 | -0.26 to +3.20 | 0.015 | -0.003 to 0.033 | +1.46 | +1.46 | +1.46 | +1.46 | +15.52 | 0.000 | 1.60 |
| c22-ref-ea | 80 | -0.38 | -7.07 to +6.80 | -0.001 | -0.012 to 0.010 | -0.38 | -0.38 | -0.38 | -0.38 | +3.16 | 0.000 | 9.80 |
| c22-ref-dom | 12 | +1.80 | -1.32 to +5.03 | 0.019 | -0.014 to 0.052 | +1.80 | +1.80 | +1.80 | +1.80 | +13.65 | 0.000 | 1.61 |
| c22-ref-dom | 80 | +2.21 | -8.35 to +14.00 | 0.003 | -0.014 to 0.021 | +2.21 | +2.21 | +2.21 | +2.21 | +3.67 | 0.000 | 9.62 |
| c22-adv-ea | 12 | -0.80 | -3.24 to +1.70 | -0.008 | -0.034 to 0.017 | -0.80 | -0.80 | -0.80 | -0.80 | +15.17 | 0.000 | 1.67 |
| c22-adv-ea | 80 | +1.59 | -8.91 to +13.31 | 0.002 | -0.013 to 0.017 | +1.59 | +1.59 | +1.59 | +1.59 | +5.18 | 0.000 | 11.58 |
| c22-st-ea | 12 | -0.49 | -3.53 to +2.64 | -0.005 | -0.036 to 0.026 | -0.49 | -0.49 | -0.49 | -0.49 | +15.31 | 0.000 | 1.66 |
| c22-st-ea | 80 | -5.18 | -16.06 to +7.11 | -0.007 | -0.023 to 0.009 | -5.18 | -5.18 | -5.18 | -5.18 | +5.64 | 0.000 | 12.45 |
| rls-ref-ea | 12 | -1.39 | -5.12 to +2.49 | -0.020 | -0.074 to 0.034 | -1.39 | -1.39 | -1.39 | -1.39 | +14.73 | 0.000 | 1.29 |
| rls-ref-ea | 80 | +2.06 | -13.09 to +19.86 | 0.004 | -0.026 to 0.033 | +2.06 | +2.06 | +2.06 | +2.06 | +3.57 | 0.000 | 7.15 |
| c22-ref-gross-ea | 12 | -0.69 | -6.33 to +5.29 | -0.005 | -0.050 to 0.039 | -0.69 | -0.69 | -0.69 | -0.69 | +15.81 | 0.000 | 2.56 |
| c22-ref-gross-ea | 80 | +2.76 | -7.13 to +13.71 | 0.003 | -0.009 to 0.015 | +2.76 | +2.76 | +2.76 | +2.76 | +4.61 | 0.000 | 17.76 |
| c22-ref-tax-ea | 12 | +0.40 | -2.81 to +3.71 | 0.004 | -0.030 to 0.038 | +0.40 | +0.40 | +0.40 | +0.40 | +0.81 | 0.051 | 0.90 |
| c22-ref-tax-ea | 80 | +0.38 | -12.56 to +15.22 | 0.001 | -0.021 to 0.023 | +0.38 | +0.38 | +0.38 | +0.38 | -3.77 | 0.016 | 1.21 |
| dose01-ea | 12 | -0.25 | -1.85 to +1.38 | -0.083 | -0.625 to 0.460 | -0.25 | -0.25 | -0.25 | -0.25 | +0.74 | 0.037 | 0.91 |
| dose01-ea | 80 | +3.52 | -4.73 to +12.48 | 0.174 | -0.243 to 0.591 | +3.52 | +3.52 | +3.52 | +3.52 | -1.02 | 0.000 | 1.25 |
| dose03-ea | 12 | +2.72 | +0.11 to +5.39 | 0.302 | 0.013 to 0.592 | +2.72 | +2.72 | +2.72 | +2.72 | +3.37 | 0.019 | 0.89 |
| dose03-ea | 80 | +7.37 | -0.22 to +15.54 | 0.120 | -0.004 to 0.244 | +7.37 | +7.37 | +7.37 | +7.37 | +2.47 | 0.000 | 1.50 |
| dose10-ea | 12 | -0.59 | -2.92 to +1.80 | -0.021 | -0.104 to 0.062 | -0.59 | -0.59 | -0.59 | -0.59 | +9.32 | 0.000 | 0.93 |
| dose10-ea | 80 | +3.22 | -4.13 to +11.13 | 0.017 | -0.022 to 0.055 | +3.22 | +3.22 | +3.22 | +3.22 | +4.21 | 0.000 | 2.21 |
| dose30-ea | 12 | +0.76 | -3.76 to +5.49 | 0.010 | -0.049 to 0.068 | +0.76 | +0.76 | +0.76 | +0.76 | +14.64 | 0.000 | 1.33 |
| dose30-ea | 80 | +0.74 | -7.15 to +9.31 | 0.001 | -0.014 to 0.017 | +0.74 | +0.74 | +0.74 | +0.74 | +3.85 | 0.000 | 6.87 |
- No payout (base-ea), quarter 12: CPI 1.039, unemployment 0.047, debt / year's output 0.91 (means over seeds).
- No payout (base-ea), quarter 80: CPI 1.313, unemployment 0.000, debt / year's output 1.14 (means over seeds).
- No payout (base-dom), quarter 12: CPI 1.026, unemployment 0.036, debt / year's output 0.91 (means over seeds).
- No payout (base-dom), quarter 80: CPI 1.295, unemployment 0.000, debt / year's output 1.23 (means over seeds).

## BeforeIT, 1:1000 (1300 runs)

| Scenario | Quarter | Price level vs no payout (CPI, %) | 95% interval | Pass-through λ | 95% interval | Deflator (%) | Food (%) | Housing (%) | Medical (%) | Real GDP (%) | Unemployment | Debt / year's output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| c22-ref-ea | 12 | -0.18 | -0.73 to +0.39 | -0.002 | -0.008 to 0.004 | -0.18 | -0.18 | -0.18 | -0.18 | +13.55 | 0.000 | 1.60 |
| c22-ref-ea | 80 | -0.61 | -2.83 to +1.71 | -0.001 | -0.005 to 0.003 | -0.61 | -0.61 | -0.61 | -0.61 | +2.35 | 0.000 | 9.10 |
| c22-ref-dom | 12 | +0.27 | -0.27 to +0.80 | 0.003 | -0.003 to 0.008 | +0.27 | +0.27 | +0.27 | +0.27 | +13.24 | 0.000 | 1.60 |
| c22-ref-dom | 80 | +0.72 | -1.48 to +2.97 | 0.001 | -0.002 to 0.005 | +0.72 | +0.72 | +0.72 | +0.72 | +2.80 | 0.000 | 9.09 |
| c22-adv-ea | 12 | -0.37 | -0.89 to +0.14 | -0.004 | -0.009 to 0.001 | -0.37 | -0.37 | -0.37 | -0.37 | +13.65 | 0.000 | 1.63 |
| c22-adv-ea | 80 | -1.72 | -3.57 to +0.18 | -0.002 | -0.005 to 0.000 | -1.72 | -1.72 | -1.72 | -1.72 | +2.70 | 0.000 | 11.63 |
| c22-st-ea | 12 | -0.34 | -0.85 to +0.18 | -0.003 | -0.009 to 0.002 | -0.34 | -0.34 | -0.34 | -0.34 | +13.83 | 0.000 | 1.67 |
| c22-st-ea | 80 | -2.23 | -4.14 to -0.23 | -0.003 | -0.006 to -0.000 | -2.23 | -2.23 | -2.23 | -2.23 | +2.92 | 0.000 | 12.64 |
| rls-ref-ea | 12 | -0.31 | -0.83 to +0.23 | -0.004 | -0.012 to 0.003 | -0.31 | -0.31 | -0.31 | -0.31 | +13.51 | 0.000 | 1.26 |
| rls-ref-ea | 80 | -1.03 | -2.96 to +0.94 | -0.002 | -0.006 to 0.002 | -1.03 | -1.03 | -1.03 | -1.03 | +2.22 | 0.000 | 7.28 |
| c22-ref-gross-ea | 12 | -0.14 | -0.66 to +0.36 | -0.001 | -0.005 to 0.003 | -0.14 | -0.14 | -0.14 | -0.14 | +14.51 | 0.000 | 2.55 |
| c22-ref-gross-ea | 80 | +0.02 | -1.96 to +2.13 | 0.000 | -0.002 to 0.002 | +0.02 | +0.02 | +0.02 | +0.02 | +2.84 | 0.000 | 17.80 |
| c22-ref-tax-ea | 12 | -0.10 | -0.65 to +0.46 | -0.001 | -0.007 to 0.005 | -0.10 | -0.10 | -0.10 | -0.10 | +1.50 | 0.027 | 0.88 |
| c22-ref-tax-ea | 80 | -1.23 | -3.26 to +0.82 | -0.002 | -0.005 to 0.001 | -1.23 | -1.23 | -1.23 | -1.23 | -1.25 | 0.004 | 1.15 |
| dose01-ea | 12 | -0.17 | -0.71 to +0.35 | -0.058 | -0.239 to 0.119 | -0.17 | -0.17 | -0.17 | -0.17 | +0.93 | 0.031 | 0.89 |
| dose01-ea | 80 | -0.80 | -2.90 to +1.32 | -0.041 | -0.148 to 0.066 | -0.80 | -0.80 | -0.80 | -0.80 | +0.63 | 0.000 | 1.26 |
| dose03-ea | 12 | -0.27 | -0.79 to +0.25 | -0.031 | -0.090 to 0.028 | -0.27 | -0.27 | -0.27 | -0.27 | +2.80 | 0.018 | 0.89 |
| dose03-ea | 80 | -0.95 | -2.74 to +0.93 | -0.016 | -0.047 to 0.016 | -0.95 | -0.95 | -0.95 | -0.95 | +1.50 | 0.000 | 1.40 |
| dose10-ea | 12 | +0.01 | -0.51 to +0.56 | 0.000 | -0.018 to 0.019 | +0.01 | +0.01 | +0.01 | +0.01 | +10.43 | 0.000 | 0.89 |
| dose10-ea | 80 | -0.86 | -2.94 to +1.31 | -0.005 | -0.016 to 0.007 | -0.86 | -0.86 | -0.86 | -0.86 | +2.38 | 0.000 | 2.39 |
| dose30-ea | 12 | -0.42 | -0.96 to +0.14 | -0.005 | -0.012 to 0.002 | -0.42 | -0.42 | -0.42 | -0.42 | +13.06 | 0.000 | 1.33 |
| dose30-ea | 80 | -1.85 | -3.90 to +0.28 | -0.004 | -0.008 to 0.001 | -1.85 | -1.85 | -1.85 | -1.85 | +2.12 | 0.000 | 6.84 |
- No payout (base-ea), quarter 12: CPI 1.044, unemployment 0.038, debt / year's output 0.88 (means over seeds).
- No payout (base-ea), quarter 80: CPI 1.341, unemployment 0.000, debt / year's output 1.14 (means over seeds).
- No payout (base-dom), quarter 12: CPI 1.040, unemployment 0.036, debt / year's output 0.89 (means over seeds).
- No payout (base-dom), quarter 80: CPI 1.315, unemployment 0.000, debt / year's output 1.15 (means over seeds).

## Identity check (added in part 2)

- Identity check, full scale (1:1) (65 runs): largest gap between a quarter's CPI growth and expected inflation 8.9e-16; largest gap between any of the deflator, food, housing and medical indices and the CPI 3.3e-15 (relative).
- Identity check, 1:1000 (1300 runs): largest gap between a quarter's CPI growth and expected inflation 1.1e-15; largest gap between any of the deflator, food, housing and medical indices and the CPI 3.1e-15 (relative).

## Rule 5: secondary contrasts (added in part 2), seed-paired differences in log points shown as %

| Contrast | Scale | Quarter | CPI difference (%) | 95% interval | Real GDP difference (%) | 95% interval |
|---|---|---|---|---|---|---|
| Q4 gross minus net (c22-ref-gross-ea vs c22-ref-ea) | full scale (1:1) | 12 | -2.12 | -7.37 to +3.43 | +0.25 | -0.05 to +0.55 |
| Q4 gross minus net (c22-ref-gross-ea vs c22-ref-ea) | full scale (1:1) | 80 | +3.15 | -8.80 to +16.67 | +1.41 | -1.02 to +3.90 |
| Q4 gross minus net (c22-ref-gross-ea vs c22-ref-ea) | 1:1000 | 12 | +0.04 | -0.49 to +0.56 | +0.85 | +0.66 to +1.04 |
| Q4 gross minus net (c22-ref-gross-ea vs c22-ref-ea) | 1:1000 | 80 | +0.64 | -1.57 to +2.96 | +0.48 | +0.31 to +0.66 |
| Q5 tax-financed minus new money (c22-ref-tax-ea vs c22-ref-ea) | full scale (1:1) | 12 | -1.05 | -3.91 to +1.91 | -12.74 | -15.05 to -10.36 |
| Q5 tax-financed minus new money (c22-ref-tax-ea vs c22-ref-ea) | full scale (1:1) | 80 | +0.76 | -9.67 to +12.39 | -6.72 | -12.92 to -0.08 |
| Q5 tax-financed minus new money (c22-ref-tax-ea vs c22-ref-ea) | 1:1000 | 12 | +0.08 | -0.40 to +0.59 | -10.61 | -11.12 to -10.10 |
| Q5 tax-financed minus new money (c22-ref-tax-ea vs c22-ref-ea) | 1:1000 | 80 | -0.63 | -2.50 to +1.30 | -3.52 | -4.39 to -2.66 |
| Q6 domestic minus euro-area closure (each against its own no-payout run) | full scale (1:1) | 12 | +0.34 | -3.81 to +4.68 | -1.62 | -3.37 to +0.16 |
| Q6 domestic minus euro-area closure (each against its own no-payout run) | full scale (1:1) | 80 | +2.60 | -7.61 to +13.94 | +0.49 | -2.39 to +3.46 |
| Q6 domestic minus euro-area closure (each against its own no-payout run) | 1:1000 | 12 | +0.45 | -0.30 to +1.19 | -0.27 | -0.78 to +0.24 |
| Q6 domestic minus euro-area closure (each against its own no-payout run) | 1:1000 | 80 | +1.34 | -2.21 to +4.95 | +0.44 | -0.36 to +1.24 |
| Primary row against no payout (c22-ref-ea vs base-ea) | full scale (1:1) | 12 | +1.46 | -0.26 to +3.20 | +15.52 | +14.54 to +16.52 |
| Primary row against no payout (c22-ref-ea vs base-ea) | full scale (1:1) | 80 | -0.38 | -7.07 to +6.80 | +3.16 | +0.49 to +5.89 |
| Primary row against no payout (c22-ref-ea vs base-ea) | 1:1000 | 12 | -0.18 | -0.72 to +0.38 | +13.55 | +13.09 to +14.01 |
| Primary row against no payout (c22-ref-ea vs base-ea) | 1:1000 | 80 | -0.61 | -2.88 to +1.67 | +2.35 | +1.81 to +2.92 |

Q8, full scale minus 1:1000 (independent seeds; Welch interval; log points shown as %):

| Scenario | Quarter | CPI effect, full minus 1:1000 (%) | 95% interval | Real GDP effect, full minus 1:1000 (%) | 95% interval |
|---|---|---|---|---|---|
| c22-ref-ea | 12 | +1.64 | -0.12 to +3.42 | +1.74 | +0.87 to +2.62 |
| c22-ref-ea | 80 | +0.23 | -6.66 to +7.63 | +0.79 | -1.92 to +3.57 |
| c22-ref-dom | 12 | +1.53 | -1.68 to +4.84 | +0.37 | -1.23 to +1.98 |
| c22-ref-dom | 80 | +1.48 | -9.42 to +13.69 | +0.84 | -1.41 to +3.14 |
| c22-adv-ea | 12 | -0.44 | -2.99 to +2.18 | +1.33 | +0.40 to +2.27 |
| c22-adv-ea | 80 | +3.37 | -7.62 to +15.67 | +2.42 | +0.48 to +4.39 |
| c22-st-ea | 12 | -0.15 | -3.28 to +3.07 | +1.30 | -0.19 to +2.81 |
| c22-st-ea | 80 | -3.02 | -14.43 to +9.92 | +2.65 | +0.79 to +4.54 |
| rls-ref-ea | 12 | -1.09 | -4.90 to +2.88 | +1.08 | +0.22 to +1.94 |
| rls-ref-ea | 80 | +3.12 | -12.41 to +21.40 | +1.32 | -1.30 to +4.01 |
| c22-ref-gross-ea | 12 | -0.55 | -6.24 to +5.48 | +1.14 | +0.26 to +2.03 |
| c22-ref-gross-ea | 80 | +2.74 | -7.52 to +14.14 | +1.72 | +0.17 to +3.29 |
| c22-ref-tax-ea | 12 | +0.49 | -2.81 to +3.91 | -0.68 | -3.20 to +1.91 |
| c22-ref-tax-ea | 80 | +1.63 | -11.74 to +17.03 | -2.55 | -8.45 to +3.73 |
| dose01-ea | 12 | -0.07 | -1.71 to +1.59 | -0.19 | -3.79 to +3.56 |
| dose01-ea | 80 | +4.36 | -3.85 to +13.28 | -1.64 | -3.42 to +0.18 |
| dose03-ea | 12 | +3.00 | +0.28 to +5.79 | +0.56 | -2.21 to +3.40 |
| dose03-ea | 80 | +8.40 | +0.84 to +16.52 | +0.95 | -2.92 to +4.98 |
| dose10-ea | 12 | -0.60 | -3.05 to +1.91 | -1.00 | -3.59 to +1.66 |
| dose10-ea | 80 | +4.11 | -3.30 to +12.09 | +1.78 | +0.81 to +2.77 |
| dose30-ea | 12 | +1.18 | -3.43 to +6.00 | +1.40 | +0.29 to +2.52 |
| dose30-ea | 80 | +2.64 | -5.30 to +11.26 | +1.69 | -0.96 to +4.42 |
