# Tables of the company tax study of households

Written by `dev/tools/company_tax_page.py`; the reading is in `company-tax.md`. Every figure is the option less today's company tax, in the same setting, over 20 years, as a mean of 500 paired runs with its 95% interval. Poverty and employment are in percentage points. **Bold**: an effect by the rule fixed beforehand (corrected for the number of tests). A quarter of every tax is borne by pay unless a table says otherwise. Without a programme, Stress is the same runs as Adverse, because Stress only weakens the programme. Secondary outcomes and every cell: `data/studies/ctax-main.json`.

## Which options are no worse for households

By decision rule 2, in every environment and design and at every division between pay and owners that was run.

|Option|Added money|No worse for households|Where it fails|
|---|---|---|---|
|8.58% of every corporation's profit|none added|yes|nowhere|
|3.74% of value added|none added|no|children below the cost of living, opt-in design|
|1.13% of revenue|none added|no|children below the cost of living, opt-in design|
|17.0% of every corporation's profit|kept|no|children below the cost of living, no programme; children below the cost of living, opt-in design; median wealth ($), no programme; median wealth ($), opt-in design|
|17.0% of every corporation's profit|returned|yes|nowhere|
|7.08% of value added|kept|no|children below the cost of living, no programme; children below the cost of living, opt-in design; median wealth ($), no programme; median wealth ($), opt-in design; too little wealth, no programme; too little wealth, opt-in design|
|7.08% of value added|returned|no|children below the cost of living, opt-in design|
|2.15% of revenue|kept|no|children below the cost of living, no programme; children below the cost of living, opt-in design; median wealth ($), opt-in design; too little wealth, opt-in design|
|2.15% of revenue|returned|no|children below the cost of living, opt-in design|
|10% of revenue|kept|no|below 30 days of basic living, no programme; below 30 days of basic living, opt-in design; children below the cost of living, full-coverage design; children below the cost of living, no programme; children below the cost of living, opt-in design; employment, full-coverage design; employment, opt-in design; median wealth ($), full-coverage design; median wealth ($), no programme; median wealth ($), opt-in design; too little wealth, full-coverage design; too little wealth, no programme; too little wealth, opt-in design|
|10% of revenue|returned|no|employment, full-coverage design; employment, no programme; employment, opt-in design; median wealth ($), full-coverage design|

## Does raising $850 billion and returning it help poorer households

By decision rule 4: the shares below 30 days of basic living and with too little wealth both fall in every environment and design.

|Option|Helps|
|---|---|
|17.0% of every corporation's profit|yes|
|7.08% of value added|no|
|2.15% of revenue|no|
|10% of revenue|yes|

## No programme, Reference

With today's tax: below 30 days of basic living 20.31%; too little wealth 24.44%; children below the cost of living 47.56%; median wealth ($) 232,286; employment 82.54%.

|Option|Added money|Pay bears|below 30 days of basic living|too little wealth|children below the cost of living|median wealth ($)|employment|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|25%|**-0.01** (-0.01 to -0.01)|**-0.01** (-0.01 to 0.00)|**+0.02** (+0.01 to +0.02)|**+279** (+258 to +300)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|25%|-0.01 (-0.01 to 0.00)|**+0.05** (+0.03 to +0.06)|**+0.33** (+0.31 to +0.34)|**+1,134** (+1,032 to +1,240)|0.00 (0.00 to 0.00)|
|1.13% of revenue|none added|25%|**-0.02** (-0.02 to -0.01)|+0.03 (+0.01 to +0.04)|**+0.26** (+0.25 to +0.28)|**+1,291** (+1,192 to +1,395)|0.00 (0.00 to 0.00)|
|17.0% of every corporation's profit|kept|25%|**+0.21** (+0.20 to +0.22)|**+0.34** (+0.31 to +0.37)|**+0.55** (+0.53 to +0.57)|**-3,825** (-3,899 to -3,753)|0.00 (0.00 to 0.00)|
|17.0% of every corporation's profit|returned|25%|**-0.14** (-0.15 to -0.13)|**-0.18** (-0.21 to -0.14)|**-0.34** (-0.36 to -0.31)|**-549** (-705 to -396)|**-0.14** (-0.15 to -0.13)|
|7.08% of value added|kept|25%|**+0.22** (+0.21 to +0.23)|**+0.46** (+0.43 to +0.50)|**+1.17** (+1.14 to +1.20)|**-2,188** (-2,360 to -2,010)|0.00 (0.00 to 0.00)|
|7.08% of value added|returned|25%|**-0.14** (-0.15 to -0.12)|**-0.07** (-0.11 to -0.04)|**+0.26** (+0.24 to +0.29)|**+1,042** (+835 to +1,257)|**-0.14** (-0.15 to -0.13)|
|2.15% of revenue|kept|25%|**+0.19** (+0.18 to +0.20)|**+0.42** (+0.39 to +0.46)|**+1.05** (+1.02 to +1.08)|**-1,898** (-2,064 to -1,729)|0.00 (0.00 to 0.00)|
|2.15% of revenue|returned|25%|**-0.16** (-0.17 to -0.15)|**-0.12** (-0.15 to -0.08)|**+0.15** (+0.13 to +0.17)|**+1,318** (+1,112 to +1,527)|**-0.14** (-0.15 to -0.13)|
|10% of revenue|kept|25%|**+2.06** (+2.00 to +2.11)|**+3.70** (+3.60 to +3.79)|**+8.45** (+8.29 to +8.60)|**-29,199** (-29,772 to -28,631)|0.00 (0.00 to 0.00)|
|10% of revenue|returned|25%|**-2.06** (-2.11 to -2.01)|**-2.05** (-2.13 to -1.95)|**+0.16** (+0.08 to +0.24)|**+3,740** (+3,067 to +4,406)|**-1.69** (-1.74 to -1.65)|
|8.58% of every corporation's profit|none added|0%|-0.01 (-0.01 to -0.01)|-0.01 (-0.02 to -0.01)|+0.02 (+0.01 to +0.02)|+437 (+405 to +468)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|0%|-0.01 (-0.02 to -0.01)|+0.04 (+0.02 to +0.06)|+0.33 (+0.31 to +0.34)|+1,428 (+1,314 to +1,542)|0.00 (0.00 to 0.00)|
|1.13% of revenue|none added|0%|-0.03 (-0.03 to -0.02)|+0.01 (-0.01 to +0.03)|+0.26 (+0.25 to +0.28)|+1,588 (+1,475 to +1,700)|0.00 (0.00 to 0.00)|
|17.0% of every corporation's profit|returned|0%|-0.24 (-0.25 to -0.22)|-0.32 (-0.36 to -0.29)|-0.67 (-0.70 to -0.64)|+249 (+83 to +409)|-0.14 (-0.15 to -0.13)|
|7.08% of value added|returned|0%|-0.24 (-0.26 to -0.23)|-0.25 (-0.28 to -0.21)|-0.07 (-0.09 to -0.05)|+2,087 (+1,893 to +2,280)|-0.14 (-0.15 to -0.13)|
|8.58% of every corporation's profit|none added|50%|0.00 (0.00 to 0.00)|0.00 (0.00 to +0.00)|+0.01 (+0.01 to +0.02)|+121 (+110 to +131)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|50%|-0.06 (-0.06 to -0.06)|-0.05 (-0.06 to -0.03)|+0.11 (+0.10 to +0.12)|+1,354 (+1,291 to +1,416)|0.00 (0.00 to 0.00)|
|1.13% of revenue|none added|50%|-0.07 (-0.08 to -0.07)|-0.07 (-0.09 to -0.06)|+0.04 (+0.04 to +0.05)|+1,509 (+1,451 to +1,568)|0.00 (0.00 to 0.00)|
|17.0% of every corporation's profit|returned|50%|-0.04 (-0.05 to -0.03)|-0.02 (-0.05 to +0.02)|-0.01 (-0.02 to +0.01)|-1,337 (-1,498 to -1,179)|-0.14 (-0.15 to -0.13)|
|7.08% of value added|returned|50%|-0.15 (-0.16 to -0.14)|-0.10 (-0.14 to -0.07)|+0.17 (+0.15 to +0.19)|+973 (+774 to +1,171)|-0.14 (-0.15 to -0.13)|

## No programme, Adverse and Stress

With today's tax: below 30 days of basic living 21.23%; too little wealth 27.33%; children below the cost of living 56.38%; median wealth ($) 210,613; employment 82.39%.

|Option|Added money|Pay bears|below 30 days of basic living|too little wealth|children below the cost of living|median wealth ($)|employment|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|25%|**-0.01** (-0.01 to -0.01)|-0.01 (-0.01 to 0.00)|**+0.02** (+0.01 to +0.02)|**+269** (+250 to +289)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|25%|**+0.01** (+0.01 to +0.01)|**+0.06** (+0.04 to +0.08)|**+0.34** (+0.32 to +0.35)|**+1,158** (+1,066 to +1,249)|0.00 (0.00 to 0.00)|
|1.13% of revenue|none added|25%|**-0.01** (-0.01 to 0.00)|**+0.04** (+0.02 to +0.05)|**+0.27** (+0.26 to +0.28)|**+1,320** (+1,233 to +1,409)|0.00 (0.00 to 0.00)|
|17.0% of every corporation's profit|kept|25%|**+0.22** (+0.21 to +0.22)|**+0.33** (+0.30 to +0.36)|**+0.57** (+0.55 to +0.59)|**-3,555** (-3,637 to -3,479)|0.00 (0.00 to 0.00)|
|17.0% of every corporation's profit|returned|25%|**-0.16** (-0.17 to -0.14)|**-0.18** (-0.22 to -0.15)|**-0.36** (-0.38 to -0.34)|-105 (-276 to +61)|**-0.17** (-0.19 to -0.16)|
|7.08% of value added|kept|25%|**+0.25** (+0.24 to +0.25)|**+0.47** (+0.43 to +0.50)|**+1.19** (+1.15 to +1.22)|**-1,852** (-2,004 to -1,707)|0.00 (0.00 to 0.00)|
|7.08% of value added|returned|25%|**-0.13** (-0.14 to -0.11)|**-0.08** (-0.12 to -0.05)|**+0.26** (+0.24 to +0.28)|**+1,691** (+1,502 to +1,901)|**-0.18** (-0.19 to -0.16)|
|2.15% of revenue|kept|25%|**+0.22** (+0.21 to +0.23)|**+0.40** (+0.37 to +0.44)|**+1.07** (+1.04 to +1.10)|**-1,547** (-1,692 to -1,410)|0.00 (0.00 to 0.00)|
|2.15% of revenue|returned|25%|**-0.16** (-0.17 to -0.14)|**-0.13** (-0.16 to -0.10)|**+0.14** (+0.12 to +0.17)|**+1,988** (+1,800 to +2,196)|**-0.18** (-0.19 to -0.16)|
|10% of revenue|kept|25%|**+2.07** (+2.02 to +2.11)|**+3.69** (+3.60 to +3.79)|**+8.20** (+8.04 to +8.35)|**-25,700** (-26,218 to -25,195)|0.00 (0.00 to 0.00)|
|10% of revenue|returned|25%|**-2.15** (-2.20 to -2.10)|**-2.27** (-2.36 to -2.18)|-0.10 (-0.17 to -0.03)|**+9,416** (+8,830 to +10,012)|**-2.11** (-2.16 to -2.06)|
|8.58% of every corporation's profit|none added|0%|-0.01 (-0.01 to -0.01)|-0.01 (-0.02 to -0.01)|+0.01 (+0.01 to +0.02)|+424 (+394 to +454)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|0%|+0.00 (0.00 to +0.00)|+0.05 (+0.03 to +0.07)|+0.34 (+0.32 to +0.35)|+1,444 (+1,345 to +1,542)|0.00 (0.00 to 0.00)|
|1.13% of revenue|none added|0%|-0.01 (-0.02 to -0.01)|+0.02 (+0.00 to +0.04)|+0.27 (+0.26 to +0.28)|+1,609 (+1,513 to +1,706)|0.00 (0.00 to 0.00)|
|17.0% of every corporation's profit|returned|0%|-0.25 (-0.27 to -0.24)|-0.34 (-0.38 to -0.30)|-0.70 (-0.73 to -0.67)|+420 (+249 to +585)|-0.17 (-0.19 to -0.16)|
|7.08% of value added|returned|0%|-0.23 (-0.25 to -0.22)|-0.24 (-0.27 to -0.20)|-0.08 (-0.10 to -0.06)|+2,441 (+2,266 to +2,634)|-0.17 (-0.19 to -0.16)|
|8.58% of every corporation's profit|none added|50%|0.00 (0.00 to 0.00)|0.00 (0.00 to +0.00)|+0.02 (+0.01 to +0.02)|+114 (+104 to +124)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|50%|-0.05 (-0.05 to -0.05)|-0.03 (-0.05 to -0.02)|+0.11 (+0.10 to +0.12)|+1,208 (+1,153 to +1,267)|0.00 (0.00 to 0.00)|
|1.13% of revenue|none added|50%|-0.06 (-0.07 to -0.06)|-0.06 (-0.07 to -0.05)|+0.04 (+0.03 to +0.04)|+1,370 (+1,316 to +1,428)|0.00 (0.00 to 0.00)|
|17.0% of every corporation's profit|returned|50%|-0.06 (-0.07 to -0.05)|-0.06 (-0.09 to -0.03)|-0.02 (-0.04 to 0.00)|-594 (-768 to -420)|-0.18 (-0.19 to -0.16)|
|7.08% of value added|returned|50%|-0.14 (-0.16 to -0.13)|-0.11 (-0.14 to -0.07)|+0.17 (+0.15 to +0.20)|+1,522 (+1,338 to +1,720)|-0.18 (-0.19 to -0.16)|

## Full-coverage design, Reference

With today's tax: below 30 days of basic living 0.96%; too little wealth 1.58%; children below the cost of living 5.25%; median wealth ($) 441,768; employment 79.00%.

|Option|Added money|Pay bears|below 30 days of basic living|too little wealth|children below the cost of living|median wealth ($)|employment|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|25%|**0.00** (0.00 to 0.00)|+0.00 (0.00 to +0.00)|**+0.00** (+0.00 to +0.01)|**+272** (+249 to +295)|0.00 (0.00 to +0.00)|
|3.74% of value added|none added|25%|**-0.01** (-0.01 to -0.01)|**+0.02** (+0.01 to +0.02)|**+0.07** (+0.07 to +0.08)|**+930** (+804 to +1,051)|**-0.03** (-0.03 to -0.02)|
|1.13% of revenue|none added|25%|**0.00** (-0.01 to 0.00)|**+0.02** (+0.01 to +0.02)|**+0.07** (+0.06 to +0.08)|**+771** (+641 to +896)|**-0.03** (-0.03 to -0.02)|
|17.0% of every corporation's profit|kept|25%|**+0.01** (+0.01 to +0.01)|**+0.04** (+0.03 to +0.04)|**+0.07** (+0.06 to +0.08)|**-3,985** (-4,055 to -3,919)|**-0.04** (-0.05 to -0.04)|
|17.0% of every corporation's profit|returned|25%|**-0.02** (-0.03 to -0.02)|**-0.07** (-0.08 to -0.06)|**-0.11** (-0.12 to -0.09)|**-1,155** (-1,260 to -1,049)|**-0.21** (-0.21 to -0.20)|
|7.08% of value added|kept|25%|0.00 (-0.01 to 0.00)|**+0.06** (+0.05 to +0.07)|**+0.21** (+0.20 to +0.22)|**-2,737** (-2,942 to -2,539)|**-0.10** (-0.10 to -0.10)|
|7.08% of value added|returned|25%|**-0.04** (-0.05 to -0.04)|**-0.04** (-0.05 to -0.03)|**+0.02** (+0.01 to +0.03)|+71 (-147 to +282)|**-0.26** (-0.27 to -0.26)|
|2.15% of revenue|kept|25%|**+0.01** (+0.00 to +0.01)|**+0.07** (+0.06 to +0.08)|**+0.21** (+0.20 to +0.22)|**-3,099** (-3,302 to -2,903)|**-0.10** (-0.10 to -0.10)|
|2.15% of revenue|returned|25%|**-0.03** (-0.04 to -0.03)|**-0.03** (-0.05 to -0.02)|**+0.02** (+0.01 to +0.03)|**-309** (-521 to -91)|**-0.26** (-0.27 to -0.26)|
|10% of revenue|kept|25%|**+0.14** (+0.13 to +0.16)|**+0.76** (+0.72 to +0.80)|**+1.94** (+1.88 to +2.00)|**-38,240** (-38,804 to -37,679)|**-0.91** (-0.93 to -0.88)|
|10% of revenue|returned|25%|**-0.49** (-0.51 to -0.47)|**-0.44** (-0.47 to -0.41)|**+0.14** (+0.09 to +0.18)|**-14,238** (-14,860 to -13,615)|**-2.53** (-2.58 to -2.48)|
|8.58% of every corporation's profit|none added|0%|0.00 (0.00 to 0.00)|0.00 (0.00 to +0.00)|+0.00 (+0.00 to +0.01)|+430 (+396 to +462)|0.00 (0.00 to +0.00)|
|3.74% of value added|none added|0%|-0.01 (-0.01 to -0.01)|+0.01 (+0.01 to +0.02)|+0.07 (+0.07 to +0.08)|+1,218 (+1,084 to +1,353)|-0.03 (-0.03 to -0.02)|
|1.13% of revenue|none added|0%|-0.01 (-0.01 to 0.00)|+0.01 (+0.01 to +0.02)|+0.07 (+0.07 to +0.08)|+1,060 (+919 to +1,194)|-0.03 (-0.03 to -0.02)|
|17.0% of every corporation's profit|returned|0%|-0.02 (-0.02 to -0.02)|-0.07 (-0.09 to -0.06)|-0.12 (-0.13 to -0.11)|-745 (-862 to -622)|-0.17 (-0.18 to -0.17)|
|7.08% of value added|returned|0%|-0.04 (-0.05 to -0.04)|-0.05 (-0.06 to -0.03)|+0.00 (-0.01 to +0.02)|+836 (+647 to +1,019)|-0.23 (-0.24 to -0.22)|
|8.58% of every corporation's profit|none added|50%|0.00 (0.00 to +0.00)|+0.00 (0.00 to +0.00)|+0.00 (+0.00 to +0.01)|+116 (+102 to +130)|0.00 (0.00 to +0.00)|
|3.74% of value added|none added|50%|-0.01 (-0.01 to 0.00)|+0.01 (+0.00 to +0.02)|+0.06 (+0.05 to +0.07)|+968 (+886 to +1,043)|-0.01 (-0.01 to -0.01)|
|1.13% of revenue|none added|50%|0.00 (0.00 to 0.00)|+0.01 (+0.01 to +0.02)|+0.06 (+0.05 to +0.07)|+803 (+719 to +880)|-0.01 (-0.01 to 0.00)|
|17.0% of every corporation's profit|returned|50%|-0.03 (-0.03 to -0.02)|-0.06 (-0.08 to -0.05)|-0.09 (-0.10 to -0.07)|-1,659 (-1,789 to -1,529)|-0.24 (-0.25 to -0.23)|
|7.08% of value added|returned|50%|-0.04 (-0.05 to -0.04)|-0.04 (-0.06 to -0.03)|+0.02 (+0.00 to +0.03)|-91 (-290 to +102)|-0.26 (-0.26 to -0.25)|

## Full-coverage design, Adverse

With today's tax: below 30 days of basic living 0.88%; too little wealth 1.71%; children below the cost of living 6.01%; median wealth ($) 409,014; employment 78.05%.

|Option|Added money|Pay bears|below 30 days of basic living|too little wealth|children below the cost of living|median wealth ($)|employment|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|25%|**0.00** (0.00 to 0.00)|0.00 (0.00 to +0.00)|**+0.00** (+0.00 to +0.01)|**+291** (+269 to +311)|**0.00** (0.00 to 0.00)|
|3.74% of value added|none added|25%|**0.00** (-0.01 to 0.00)|**+0.02** (+0.01 to +0.03)|**+0.09** (+0.08 to +0.09)|**+1,120** (+1,006 to +1,226)|**-0.04** (-0.04 to -0.03)|
|1.13% of revenue|none added|25%|+0.00 (0.00 to +0.00)|**+0.02** (+0.01 to +0.03)|**+0.09** (+0.08 to +0.10)|**+988** (+876 to +1,101)|**-0.04** (-0.04 to -0.03)|
|17.0% of every corporation's profit|kept|25%|**+0.01** (+0.01 to +0.02)|**+0.03** (+0.03 to +0.04)|**+0.09** (+0.08 to +0.10)|**-3,494** (-3,570 to -3,422)|**-0.06** (-0.06 to -0.06)|
|17.0% of every corporation's profit|returned|25%|**-0.03** (-0.04 to -0.03)|**-0.08** (-0.09 to -0.06)|**-0.15** (-0.16 to -0.14)|**-791** (-913 to -679)|**-0.26** (-0.27 to -0.25)|
|7.08% of value added|kept|25%|**+0.01** (+0.00 to +0.01)|**+0.07** (+0.06 to +0.09)|**+0.26** (+0.24 to +0.27)|**-1,800** (-1,975 to -1,626)|**-0.13** (-0.13 to -0.12)|
|7.08% of value added|returned|25%|**-0.04** (-0.04 to -0.03)|**-0.04** (-0.06 to -0.03)|+0.01 (0.00 to +0.02)|**+960** (+760 to +1,156)|**-0.34** (-0.35 to -0.32)|
|2.15% of revenue|kept|25%|**+0.02** (+0.01 to +0.02)|**+0.08** (+0.07 to +0.09)|**+0.26** (+0.24 to +0.27)|**-2,096** (-2,270 to -1,919)|**-0.13** (-0.13 to -0.12)|
|2.15% of revenue|returned|25%|**-0.03** (-0.04 to -0.03)|**-0.04** (-0.05 to -0.03)|+0.01 (-0.01 to +0.02)|**+664** (+466 to +861)|**-0.33** (-0.35 to -0.32)|
|10% of revenue|kept|25%|**+0.20** (+0.18 to +0.21)|**+0.90** (+0.87 to +0.94)|**+2.34** (+2.27 to +2.41)|**-31,079** (-31,598 to -30,579)|**-1.07** (-1.10 to -1.04)|
|10% of revenue|returned|25%|**-0.45** (-0.47 to -0.44)|**-0.51** (-0.55 to -0.48)|**+0.11** (+0.05 to +0.16)|**-8,337** (-8,887 to -7,782)|**-3.11** (-3.16 to -3.05)|
|8.58% of every corporation's profit|none added|0%|0.00 (0.00 to 0.00)|0.00 (0.00 to 0.00)|+0.00 (+0.00 to +0.01)|+456 (+423 to +486)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|0%|0.00 (-0.01 to 0.00)|+0.02 (+0.01 to +0.03)|+0.09 (+0.08 to +0.09)|+1,426 (+1,303 to +1,545)|-0.04 (-0.04 to -0.03)|
|1.13% of revenue|none added|0%|0.00 (0.00 to +0.00)|+0.02 (+0.01 to +0.03)|+0.09 (+0.08 to +0.10)|+1,292 (+1,165 to +1,415)|-0.04 (-0.04 to -0.03)|
|17.0% of every corporation's profit|returned|0%|-0.03 (-0.04 to -0.03)|-0.09 (-0.10 to -0.07)|-0.17 (-0.19 to -0.16)|-664 (-803 to -538)|-0.22 (-0.23 to -0.21)|
|7.08% of value added|returned|0%|-0.04 (-0.05 to -0.04)|-0.05 (-0.07 to -0.04)|-0.02 (-0.03 to -0.01)|+1,298 (+1,120 to +1,473)|-0.29 (-0.30 to -0.28)|
|8.58% of every corporation's profit|none added|50%|0.00 (0.00 to +0.00)|+0.00 (0.00 to +0.00)|+0.00 (+0.00 to +0.01)|+127 (+115 to +138)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|50%|0.00 (0.00 to +0.00)|+0.01 (+0.01 to +0.02)|+0.07 (+0.06 to +0.08)|+890 (+809 to +967)|-0.01 (-0.01 to -0.01)|
|1.13% of revenue|none added|50%|+0.00 (0.00 to +0.00)|+0.01 (+0.01 to +0.02)|+0.07 (+0.06 to +0.08)|+758 (+677 to +838)|-0.01 (-0.01 to -0.01)|
|17.0% of every corporation's profit|returned|50%|-0.03 (-0.04 to -0.03)|-0.07 (-0.08 to -0.06)|-0.13 (-0.14 to -0.12)|-890 (-1,025 to -766)|-0.31 (-0.32 to -0.29)|
|7.08% of value added|returned|50%|-0.04 (-0.04 to -0.03)|-0.04 (-0.06 to -0.03)|+0.00 (-0.01 to +0.01)|+672 (+488 to +851)|-0.32 (-0.34 to -0.31)|

## Full-coverage design, Stress

With today's tax: below 30 days of basic living 0.88%; too little wealth 2.34%; children below the cost of living 7.77%; median wealth ($) 381,092; employment 78.00%.

|Option|Added money|Pay bears|below 30 days of basic living|too little wealth|children below the cost of living|median wealth ($)|employment|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|25%|0.00 (0.00 to +0.00)|+0.00 (0.00 to +0.00)|**+0.01** (+0.01 to +0.01)|**+291** (+271 to +311)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|25%|0.00 (0.00 to 0.00)|**+0.02** (+0.01 to +0.03)|**+0.11** (+0.10 to +0.11)|**+1,272** (+1,172 to +1,367)|**-0.03** (-0.04 to -0.03)|
|1.13% of revenue|none added|25%|+0.00 (0.00 to +0.00)|**+0.02** (+0.01 to +0.03)|**+0.10** (+0.09 to +0.11)|**+1,164** (+1,065 to +1,260)|**-0.03** (-0.04 to -0.03)|
|17.0% of every corporation's profit|kept|25%|**+0.01** (+0.01 to +0.01)|**+0.05** (+0.04 to +0.06)|**+0.11** (+0.10 to +0.12)|**-3,399** (-3,458 to -3,342)|**-0.06** (-0.06 to -0.06)|
|17.0% of every corporation's profit|returned|25%|**-0.04** (-0.04 to -0.03)|**-0.14** (-0.16 to -0.13)|**-0.19** (-0.20 to -0.17)|**-571** (-667 to -479)|**-0.26** (-0.27 to -0.26)|
|7.08% of value added|kept|25%|**+0.01** (+0.01 to +0.02)|**+0.10** (+0.09 to +0.12)|**+0.33** (+0.31 to +0.34)|**-1,474** (-1,639 to -1,323)|**-0.12** (-0.13 to -0.12)|
|7.08% of value added|returned|25%|**-0.04** (-0.05 to -0.04)|**-0.09** (-0.11 to -0.07)|+0.01 (0.00 to +0.03)|**+1,332** (+1,149 to +1,504)|**-0.34** (-0.35 to -0.32)|
|2.15% of revenue|kept|25%|**+0.02** (+0.02 to +0.02)|**+0.12** (+0.10 to +0.13)|**+0.33** (+0.31 to +0.35)|**-1,732** (-1,893 to -1,575)|**-0.12** (-0.13 to -0.12)|
|2.15% of revenue|returned|25%|**-0.03** (-0.04 to -0.03)|**-0.08** (-0.10 to -0.06)|+0.02 (0.00 to +0.03)|**+1,060** (+880 to +1,228)|**-0.34** (-0.35 to -0.32)|
|10% of revenue|kept|25%|**+0.26** (+0.24 to +0.28)|**+1.24** (+1.20 to +1.29)|**+3.00** (+2.91 to +3.08)|**-28,071** (-28,590 to -27,589)|**-1.08** (-1.10 to -1.05)|
|10% of revenue|returned|25%|**-0.46** (-0.48 to -0.45)|**-0.71** (-0.75 to -0.67)|**+0.31** (+0.25 to +0.37)|**-4,811** (-5,327 to -4,293)|**-3.15** (-3.20 to -3.10)|
|8.58% of every corporation's profit|none added|0%|0.00 (0.00 to 0.00)|0.00 (0.00 to +0.00)|+0.01 (+0.01 to +0.01)|+459 (+430 to +487)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|0%|0.00 (0.00 to 0.00)|+0.02 (+0.01 to +0.03)|+0.11 (+0.10 to +0.12)|+1,583 (+1,471 to +1,690)|-0.03 (-0.04 to -0.03)|
|1.13% of revenue|none added|0%|+0.00 (0.00 to +0.00)|+0.02 (+0.01 to +0.03)|+0.10 (+0.10 to +0.11)|+1,478 (+1,368 to +1,586)|-0.03 (-0.04 to -0.03)|
|17.0% of every corporation's profit|returned|0%|-0.04 (-0.04 to -0.03)|-0.15 (-0.17 to -0.14)|-0.22 (-0.24 to -0.21)|-522 (-631 to -417)|-0.22 (-0.23 to -0.21)|
|7.08% of value added|returned|0%|-0.04 (-0.05 to -0.04)|-0.10 (-0.12 to -0.09)|-0.02 (-0.04 to -0.01)|+1,668 (+1,522 to +1,815)|-0.29 (-0.30 to -0.28)|
|8.58% of every corporation's profit|none added|50%|+0.00 (0.00 to +0.00)|+0.00 (+0.00 to +0.00)|+0.01 (+0.00 to +0.01)|+126 (+115 to +136)|0.00 (0.00 to 0.00)|
|3.74% of value added|none added|50%|0.00 (0.00 to +0.00)|+0.01 (+0.01 to +0.02)|+0.08 (+0.07 to +0.09)|+991 (+928 to +1,051)|-0.01 (-0.01 to -0.01)|
|1.13% of revenue|none added|50%|+0.00 (+0.00 to +0.01)|+0.02 (+0.01 to +0.02)|+0.08 (+0.07 to +0.09)|+885 (+820 to +947)|-0.01 (-0.01 to -0.01)|
|17.0% of every corporation's profit|returned|50%|-0.04 (-0.04 to -0.03)|-0.13 (-0.15 to -0.12)|-0.15 (-0.16 to -0.14)|-626 (-737 to -520)|-0.31 (-0.32 to -0.30)|
|7.08% of value added|returned|50%|-0.04 (-0.05 to -0.04)|-0.09 (-0.11 to -0.07)|+0.00 (-0.01 to +0.02)|+1,033 (+863 to +1,191)|-0.32 (-0.34 to -0.31)|

## Opt-in design, Reference

With today's tax: below 30 days of basic living 8.01%; too little wealth 10.35%; children below the cost of living 19.42%; median wealth ($) 331,310; employment 79.94%.

|Option|Added money|Pay bears|below 30 days of basic living|too little wealth|children below the cost of living|median wealth ($)|employment|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|25%|0.00 (0.00 to +0.00)|0.00 (0.00 to +0.00)|**+0.02** (+0.01 to +0.02)|**+250** (+199 to +287)|+0.00 (0.00 to +0.00)|
|3.74% of value added|none added|25%|**+0.13** (+0.12 to +0.14)|**+0.19** (+0.17 to +0.21)|**+0.51** (+0.49 to +0.54)|-163 (-377 to +42)|**+0.01** (+0.00 to +0.01)|
|1.13% of revenue|none added|25%|**+0.11** (+0.10 to +0.12)|**+0.16** (+0.14 to +0.18)|**+0.43** (+0.41 to +0.46)|+92 (-116 to +288)|**+0.01** (+0.00 to +0.01)|
|17.0% of every corporation's profit|kept|25%|**+0.18** (+0.18 to +0.19)|**+0.26** (+0.23 to +0.28)|**+0.43** (+0.40 to +0.45)|**-4,690** (-4,865 to -4,531)|**-0.02** (-0.02 to -0.02)|
|17.0% of every corporation's profit|returned|25%|**-0.08** (-0.10 to -0.07)|**-0.16** (-0.19 to -0.13)|**-0.26** (-0.28 to -0.24)|**-1,194** (-1,381 to -1,020)|**-0.18** (-0.19 to -0.18)|
|7.08% of value added|kept|25%|**+0.42** (+0.40 to +0.44)|**+0.64** (+0.60 to +0.67)|**+1.42** (+1.37 to +1.47)|**-4,879** (-5,181 to -4,583)|-0.01 (-0.01 to 0.00)|
|7.08% of value added|returned|25%|**+0.15** (+0.13 to +0.16)|**+0.21** (+0.18 to +0.24)|**+0.70** (+0.66 to +0.74)|**-1,550** (-1,874 to -1,247)|**-0.17** (-0.18 to -0.16)|
|2.15% of revenue|kept|25%|**+0.38** (+0.37 to +0.40)|**+0.57** (+0.53 to +0.60)|**+1.27** (+1.22 to +1.31)|**-4,497** (-4,785 to -4,213)|**-0.01** (-0.02 to 0.00)|
|2.15% of revenue|returned|25%|**+0.11** (+0.09 to +0.13)|**+0.16** (+0.13 to +0.19)|**+0.55** (+0.52 to +0.59)|**-1,112** (-1,425 to -819)|**-0.17** (-0.18 to -0.17)|
|10% of revenue|kept|25%|**+0.35** (+0.32 to +0.38)|**+1.55** (+1.49 to +1.62)|**+3.45** (+3.36 to +3.54)|**-21,792** (-22,336 to -21,231)|**-0.69** (-0.71 to -0.67)|
|10% of revenue|returned|25%|**-2.44** (-2.49 to -2.39)|**-2.87** (-2.96 to -2.78)|**-2.72** (-2.81 to -2.62)|**+7,963** (+7,346 to +8,601)|**-2.44** (-2.48 to -2.38)|
|8.58% of every corporation's profit|none added|0%|0.00 (0.00 to 0.00)|0.00 (-0.01 to +0.00)|+0.02 (+0.01 to +0.02)|+411 (+356 to +456)|+0.00 (0.00 to +0.00)|
|3.74% of value added|none added|0%|+0.13 (+0.12 to +0.14)|+0.18 (+0.16 to +0.20)|+0.52 (+0.49 to +0.54)|+140 (-87 to +352)|+0.01 (+0.00 to +0.01)|
|1.13% of revenue|none added|0%|+0.11 (+0.10 to +0.12)|+0.15 (+0.13 to +0.17)|+0.43 (+0.41 to +0.46)|+396 (+182 to +595)|+0.01 (+0.00 to +0.01)|
|17.0% of every corporation's profit|returned|0%|-0.13 (-0.14 to -0.11)|-0.23 (-0.26 to -0.20)|-0.39 (-0.41 to -0.37)|-542 (-737 to -366)|-0.16 (-0.17 to -0.15)|
|7.08% of value added|returned|0%|+0.10 (+0.08 to +0.11)|+0.12 (+0.09 to +0.15)|+0.56 (+0.52 to +0.59)|-676 (-970 to -383)|-0.15 (-0.16 to -0.14)|
|8.58% of every corporation's profit|none added|50%|+0.00 (+0.00 to +0.00)|+0.00 (0.00 to +0.00)|+0.02 (+0.01 to +0.02)|+88 (+38 to +118)|+0.00 (0.00 to +0.00)|
|3.74% of value added|none added|50%|+0.11 (+0.10 to +0.12)|+0.13 (+0.11 to +0.15)|+0.42 (+0.40 to +0.44)|-34 (-216 to +149)|+0.02 (+0.02 to +0.03)|
|1.13% of revenue|none added|50%|+0.09 (+0.08 to +0.10)|+0.11 (+0.09 to +0.13)|+0.33 (+0.31 to +0.35)|+221 (+46 to +393)|+0.02 (+0.02 to +0.03)|
|17.0% of every corporation's profit|returned|50%|-0.04 (-0.05 to -0.03)|-0.08 (-0.10 to -0.05)|-0.11 (-0.13 to -0.09)|-1,864 (-2,062 to -1,675)|-0.21 (-0.22 to -0.20)|
|7.08% of value added|returned|50%|+0.14 (+0.12 to +0.16)|+0.19 (+0.16 to +0.23)|+0.66 (+0.62 to +0.70)|-1,717 (-2,032 to -1,417)|-0.17 (-0.18 to -0.16)|

## Opt-in design, Adverse

With today's tax: below 30 days of basic living 10.70%; too little wealth 15.82%; children below the cost of living 33.09%; median wealth ($) 282,897; employment 79.99%.

|Option|Added money|Pay bears|below 30 days of basic living|too little wealth|children below the cost of living|median wealth ($)|employment|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|25%|**0.00** (0.00 to 0.00)|0.00 (-0.01 to +0.00)|**+0.03** (+0.02 to +0.03)|**+267** (+246 to +287)|**+0.00** (+0.00 to +0.00)|
|3.74% of value added|none added|25%|**+0.10** (+0.09 to +0.11)|**+0.16** (+0.14 to +0.18)|**+0.59** (+0.56 to +0.62)|**+613** (+471 to +757)|**+0.01** (+0.01 to +0.01)|
|1.13% of revenue|none added|25%|**+0.08** (+0.08 to +0.09)|**+0.14** (+0.12 to +0.16)|**+0.50** (+0.48 to +0.52)|**+792** (+666 to +918)|**+0.01** (+0.01 to +0.01)|
|17.0% of every corporation's profit|kept|25%|**+0.19** (+0.18 to +0.19)|**+0.29** (+0.26 to +0.32)|**+0.58** (+0.56 to +0.60)|**-3,782** (-3,872 to -3,692)|**-0.02** (-0.02 to -0.01)|
|17.0% of every corporation's profit|returned|25%|**-0.09** (-0.10 to -0.08)|**-0.14** (-0.17 to -0.11)|**-0.37** (-0.39 to -0.34)|**-979** (-1,160 to -816)|**-0.22** (-0.23 to -0.21)|
|7.08% of value added|kept|25%|**-0.48** (-0.50 to -0.47)|**-0.36** (-0.39 to -0.32)|**-0.71** (-0.74 to -0.67)|**+2,904** (+2,657 to +3,143)|**-0.21** (-0.21 to -0.20)|
|7.08% of value added|returned|25%|**-0.78** (-0.80 to -0.76)|**-0.78** (-0.83 to -0.73)|**-1.66** (-1.70 to -1.62)|**+5,776** (+5,486 to +6,037)|**-0.41** (-0.43 to -0.40)|
|2.15% of revenue|kept|25%|**-0.50** (-0.52 to -0.49)|**-0.39** (-0.43 to -0.35)|**-0.84** (-0.87 to -0.81)|**+3,123** (+2,872 to +3,360)|**-0.20** (-0.21 to -0.20)|
|2.15% of revenue|returned|25%|**-0.80** (-0.83 to -0.78)|**-0.82** (-0.87 to -0.77)|**-1.80** (-1.84 to -1.76)|**+6,012** (+5,726 to +6,271)|**-0.41** (-0.42 to -0.40)|
|10% of revenue|kept|25%|**+0.49** (+0.46 to +0.52)|**+1.76** (+1.70 to +1.83)|**+4.79** (+4.68 to +4.88)|**-16,909** (-17,408 to -16,405)|**-0.76** (-0.78 to -0.73)|
|10% of revenue|returned|25%|**-2.87** (-2.92 to -2.81)|**-3.36** (-3.45 to -3.26)|**-4.19** (-4.30 to -4.09)|**+11,153** (+10,580 to +11,759)|**-2.88** (-2.93 to -2.82)|
|8.58% of every corporation's profit|none added|0%|0.00 (-0.01 to 0.00)|-0.01 (-0.01 to 0.00)|+0.03 (+0.02 to +0.03)|+423 (+393 to +453)|+0.00 (+0.00 to +0.00)|
|3.74% of value added|none added|0%|+0.09 (+0.08 to +0.10)|+0.15 (+0.13 to +0.18)|+0.59 (+0.56 to +0.62)|+914 (+768 to +1,065)|+0.01 (+0.01 to +0.01)|
|1.13% of revenue|none added|0%|+0.08 (+0.07 to +0.08)|+0.13 (+0.11 to +0.15)|+0.50 (+0.48 to +0.52)|+1,090 (+954 to +1,222)|+0.01 (+0.01 to +0.01)|
|17.0% of every corporation's profit|returned|0%|-0.15 (-0.16 to -0.14)|-0.24 (-0.28 to -0.20)|-0.61 (-0.64 to -0.58)|-664 (-846 to -499)|-0.19 (-0.20 to -0.19)|
|7.08% of value added|returned|0%|-0.84 (-0.87 to -0.82)|-0.88 (-0.93 to -0.83)|-1.88 (-1.92 to -1.84)|+6,376 (+6,097 to +6,639)|-0.39 (-0.40 to -0.38)|
|8.58% of every corporation's profit|none added|50%|+0.00 (+0.00 to +0.00)|+0.00 (0.00 to +0.00)|+0.03 (+0.02 to +0.03)|+111 (+99 to +122)|+0.00 (+0.00 to +0.00)|
|3.74% of value added|none added|50%|+0.07 (+0.05 to +0.08)|+0.10 (+0.07 to +0.12)|+0.42 (+0.39 to +0.45)|+478 (+355 to +607)|+0.02 (+0.02 to +0.02)|
|1.13% of revenue|none added|50%|+0.05 (+0.05 to +0.06)|+0.07 (+0.06 to +0.09)|+0.34 (+0.32 to +0.36)|+683 (+578 to +789)|+0.02 (+0.02 to +0.02)|
|17.0% of every corporation's profit|returned|50%|-0.03 (-0.04 to -0.02)|-0.03 (-0.06 to -0.01)|-0.13 (-0.15 to -0.11)|-1,269 (-1,468 to -1,100)|-0.24 (-0.25 to -0.23)|
|7.08% of value added|returned|50%|-0.79 (-0.81 to -0.77)|-0.80 (-0.85 to -0.75)|-1.72 (-1.76 to -1.68)|+5,566 (+5,279 to +5,822)|-0.41 (-0.42 to -0.40)|

## Opt-in design, Stress

With today's tax: below 30 days of basic living 16.98%; too little wealth 22.66%; children below the cost of living 47.49%; median wealth ($) 239,764; employment 81.42%.

|Option|Added money|Pay bears|below 30 days of basic living|too little wealth|children below the cost of living|median wealth ($)|employment|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|25%|**0.00** (-0.01 to 0.00)|**-0.01** (-0.01 to 0.00)|**+0.02** (+0.02 to +0.02)|**+250** (+226 to +272)|+0.00 (0.00 to +0.00)|
|3.74% of value added|none added|25%|**+0.06** (+0.05 to +0.06)|**+0.10** (+0.08 to +0.13)|**+0.44** (+0.42 to +0.45)|**+949** (+842 to +1,048)|**+0.01** (+0.00 to +0.01)|
|1.13% of revenue|none added|25%|**+0.04** (+0.03 to +0.04)|**+0.07** (+0.05 to +0.09)|**+0.36** (+0.35 to +0.38)|**+1,130** (+1,031 to +1,223)|**+0.01** (+0.00 to +0.01)|
|17.0% of every corporation's profit|kept|25%|**+0.21** (+0.20 to +0.21)|**+0.32** (+0.29 to +0.34)|**+0.59** (+0.57 to +0.61)|**-3,614** (-3,692 to -3,540)|**-0.01** (-0.01 to 0.00)|
|17.0% of every corporation's profit|returned|25%|**-0.12** (-0.13 to -0.10)|**-0.17** (-0.20 to -0.13)|**-0.40** (-0.42 to -0.37)|**-304** (-460 to -148)|**-0.20** (-0.21 to -0.19)|
|7.08% of value added|kept|25%|**+0.31** (+0.30 to +0.32)|**+0.54** (+0.50 to +0.58)|**+1.40** (+1.36 to +1.43)|**-2,285** (-2,454 to -2,122)|**+0.00** (+0.00 to +0.01)|
|7.08% of value added|returned|25%|**-0.02** (-0.03 to 0.00)|**+0.04** (+0.01 to +0.08)|**+0.40** (+0.38 to +0.43)|**+966** (+761 to +1,165)|**-0.19** (-0.20 to -0.18)|
|2.15% of revenue|kept|25%|**+0.28** (+0.27 to +0.29)|**+0.48** (+0.44 to +0.52)|**+1.26** (+1.23 to +1.29)|**-1,932** (-2,094 to -1,784)|**+0.00** (+0.00 to +0.01)|
|2.15% of revenue|returned|25%|**-0.05** (-0.06 to -0.04)|-0.01 (-0.04 to +0.03)|**+0.27** (+0.24 to +0.29)|**+1,296** (+1,092 to +1,493)|**-0.19** (-0.20 to -0.18)|
|10% of revenue|kept|25%|**+1.51** (+1.47 to +1.55)|**+3.00** (+2.92 to +3.09)|**+7.38** (+7.23 to +7.51)|**-22,052** (-22,553 to -21,549)|**-0.28** (-0.29 to -0.26)|
|10% of revenue|returned|25%|**-2.42** (-2.47 to -2.36)|**-2.69** (-2.78 to -2.60)|**-1.82** (-1.91 to -1.72)|**+9,406** (+8,823 to +10,005)|**-2.39** (-2.44 to -2.34)|
|8.58% of every corporation's profit|none added|0%|-0.01 (-0.01 to -0.01)|-0.02 (-0.02 to -0.01)|+0.02 (+0.02 to +0.02)|+396 (+364 to +429)|+0.00 (0.00 to +0.00)|
|3.74% of value added|none added|0%|+0.05 (+0.04 to +0.05)|+0.09 (+0.07 to +0.11)|+0.44 (+0.42 to +0.46)|+1,227 (+1,110 to +1,335)|+0.01 (+0.00 to +0.01)|
|1.13% of revenue|none added|0%|+0.03 (+0.02 to +0.03)|+0.06 (+0.04 to +0.08)|+0.36 (+0.35 to +0.38)|+1,406 (+1,298 to +1,511)|+0.01 (+0.00 to +0.01)|
|17.0% of every corporation's profit|returned|0%|-0.20 (-0.22 to -0.19)|-0.29 (-0.33 to -0.25)|-0.70 (-0.73 to -0.67)|+48 (-111 to +208)|-0.19 (-0.20 to -0.18)|
|7.08% of value added|returned|0%|-0.11 (-0.12 to -0.09)|-0.10 (-0.14 to -0.07)|+0.10 (+0.08 to +0.12)|+1,654 (+1,454 to +1,846)|-0.18 (-0.19 to -0.17)|
|8.58% of every corporation's profit|none added|50%|+0.00 (0.00 to +0.00)|+0.00 (0.00 to +0.01)|+0.02 (+0.02 to +0.02)|+104 (+90 to +116)|+0.00 (0.00 to +0.00)|
|3.74% of value added|none added|50%|+0.00 (+0.00 to +0.01)|+0.03 (+0.02 to +0.05)|+0.23 (+0.21 to +0.24)|+933 (+850 to +1,011)|+0.01 (+0.01 to +0.01)|
|1.13% of revenue|none added|50%|-0.01 (-0.02 to -0.01)|0.00 (-0.02 to +0.01)|+0.14 (+0.13 to +0.15)|+1,127 (+1,055 to +1,196)|+0.01 (+0.01 to +0.01)|
|17.0% of every corporation's profit|returned|50%|-0.04 (-0.05 to -0.02)|-0.04 (-0.07 to -0.01)|-0.08 (-0.10 to -0.06)|-690 (-854 to -527)|-0.21 (-0.22 to -0.20)|
|7.08% of value added|returned|50%|-0.03 (-0.04 to -0.02)|+0.03 (-0.01 to +0.06)|+0.32 (+0.29 to +0.34)|+796 (+596 to +995)|-0.19 (-0.20 to -0.18)|

## Real wealth after 20 years, by fifth of starting wealth

Dollars per adult, the option less today's tax.

### No programme, Reference

|Option|Added money|Poorest fifth|Second|Middle|Fourth|Richest fifth|
|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|+5 (+0.0%)|+37 (+0.0%)|+231 (+0.1%)|+927 (+0.2%)|-461 (-0.0%)|
|3.74% of value added|none added|-272 (-1.0%)|-315 (-0.4%)|+1,013 (+0.5%)|+5,589 (+1.0%)|+69,849 (+1.5%)|
|1.13% of revenue|none added|-223 (-0.9%)|-202 (-0.2%)|+1,167 (+0.5%)|+5,779 (+1.1%)|+70,293 (+1.5%)|
|17.0% of every corporation's profit|kept|-825 (-3.2%)|-1,859 (-2.3%)|-3,718 (-1.7%)|-8,162 (-1.5%)|-88,103 (-1.9%)|
|17.0% of every corporation's profit|returned|+187 (+0.7%)|+202 (+0.2%)|-463 (-0.2%)|-4,845 (-0.9%)|-84,620 (-1.8%)|
|7.08% of value added|kept|-1,340 (-5.1%)|-2,524 (-3.1%)|-2,206 (-1.0%)|+888 (+0.2%)|+44,929 (+1.0%)|
|7.08% of value added|returned|-335 (-1.3%)|-447 (-0.5%)|+1,086 (+0.5%)|+4,233 (+0.8%)|+48,425 (+1.0%)|
|2.15% of revenue|kept|-1,254 (-4.8%)|-2,319 (-2.8%)|-1,921 (-0.9%)|+1,237 (+0.2%)|+45,697 (+1.0%)|
|2.15% of revenue|returned|-248 (-0.9%)|-242 (-0.3%)|+1,367 (+0.6%)|+4,578 (+0.9%)|+49,193 (+1.1%)|
|10% of revenue|kept|-9,277 (-35.5%)|-19,779 (-24.2%)|-27,677 (-12.6%)|-36,213 (-6.8%)|-149,454 (-3.2%)|
|10% of revenue|returned|+682 (+2.6%)|+1,922 (+2.4%)|+5,124 (+2.3%)|-3,242 (-0.6%)|-119,003 (-2.6%)|

### No programme, Adverse

|Option|Added money|Poorest fifth|Second|Middle|Fourth|Richest fifth|
|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|+6 (+0.0%)|+34 (+0.1%)|+230 (+0.1%)|+926 (+0.2%)|-430 (-0.0%)|
|3.74% of value added|none added|-180 (-1.1%)|-238 (-0.4%)|+1,038 (+0.5%)|+5,688 (+1.1%)|+70,305 (+1.6%)|
|1.13% of revenue|none added|-145 (-0.9%)|-137 (-0.2%)|+1,194 (+0.6%)|+5,873 (+1.2%)|+70,682 (+1.6%)|
|17.0% of every corporation's profit|kept|-556 (-3.5%)|-1,519 (-2.4%)|-3,422 (-1.7%)|-7,717 (-1.5%)|-86,886 (-1.9%)|
|17.0% of every corporation's profit|returned|+231 (+1.4%)|+477 (+0.8%)|-12 (-0.0%)|-4,329 (-0.9%)|-83,511 (-1.9%)|
|7.08% of value added|kept|-905 (-5.6%)|-2,032 (-3.2%)|-1,861 (-0.9%)|+1,507 (+0.3%)|+46,968 (+1.0%)|
|7.08% of value added|returned|-121 (-0.8%)|-26 (-0.0%)|+1,584 (+0.8%)|+4,930 (+1.0%)|+50,356 (+1.1%)|
|2.15% of revenue|kept|-845 (-5.3%)|-1,850 (-3.0%)|-1,571 (-0.8%)|+1,846 (+0.4%)|+47,622 (+1.1%)|
|2.15% of revenue|returned|-59 (-0.4%)|+158 (+0.3%)|+1,873 (+0.9%)|+5,265 (+1.0%)|+51,009 (+1.1%)|
|10% of revenue|kept|-6,079 (-37.9%)|-16,040 (-25.6%)|-25,118 (-12.5%)|-31,712 (-6.3%)|-133,850 (-3.0%)|
|10% of revenue|returned|+2,029 (+12.6%)|+5,142 (+8.2%)|+9,457 (+4.7%)|+1,975 (+0.4%)|-104,287 (-2.3%)|

### Full-coverage design, Reference

|Option|Added money|Poorest fifth|Second|Middle|Fourth|Richest fifth|
|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|-2 (-0.0%)|+52 (+0.0%)|+243 (+0.1%)|+928 (+0.1%)|-508 (-0.0%)|
|3.74% of value added|none added|-882 (-0.5%)|-546 (-0.2%)|+945 (+0.2%)|+5,444 (+0.7%)|+69,441 (+1.4%)|
|1.13% of revenue|none added|-1,022 (-0.6%)|-682 (-0.3%)|+802 (+0.2%)|+5,341 (+0.7%)|+69,651 (+1.4%)|
|17.0% of every corporation's profit|kept|-1,763 (-1.0%)|-2,444 (-0.9%)|-3,809 (-0.9%)|-8,174 (-1.1%)|-88,101 (-1.8%)|
|17.0% of every corporation's profit|returned|+858 (+0.5%)|+340 (+0.1%)|-968 (-0.2%)|-5,213 (-0.7%)|-84,550 (-1.7%)|
|7.08% of value added|kept|-3,434 (-2.0%)|-3,566 (-1.3%)|-2,442 (-0.6%)|+605 (+0.1%)|+44,237 (+0.9%)|
|7.08% of value added|returned|-809 (-0.5%)|-787 (-0.3%)|+398 (+0.1%)|+3,571 (+0.5%)|+47,794 (+1.0%)|
|2.15% of revenue|kept|-3,767 (-2.2%)|-3,883 (-1.4%)|-2,767 (-0.6%)|+346 (+0.0%)|+44,523 (+0.9%)|
|2.15% of revenue|returned|-1,144 (-0.7%)|-1,107 (-0.4%)|+69 (+0.0%)|+3,310 (+0.4%)|+48,075 (+1.0%)|
|10% of revenue|kept|-30,167 (-17.8%)|-34,014 (-12.6%)|-35,153 (-8.2%)|-43,529 (-5.8%)|-157,334 (-3.2%)|
|10% of revenue|returned|-7,256 (-4.3%)|-9,867 (-3.7%)|-10,659 (-2.5%)|-18,591 (-2.5%)|-128,421 (-2.6%)|

### Full-coverage design, Adverse

|Option|Added money|Poorest fifth|Second|Middle|Fourth|Richest fifth|
|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|+3 (+0.0%)|+56 (+0.0%)|+248 (+0.1%)|+930 (+0.1%)|-475 (-0.0%)|
|3.74% of value added|none added|-691 (-0.5%)|-355 (-0.1%)|+1,077 (+0.3%)|+5,618 (+0.8%)|+69,926 (+1.5%)|
|1.13% of revenue|none added|-816 (-0.6%)|-478 (-0.2%)|+953 (+0.2%)|+5,523 (+0.8%)|+70,073 (+1.5%)|
|17.0% of every corporation's profit|kept|-1,450 (-1.0%)|-2,044 (-0.9%)|-3,374 (-0.8%)|-7,622 (-1.1%)|-86,744 (-1.8%)|
|17.0% of every corporation's profit|returned|+1,118 (+0.8%)|+662 (+0.3%)|-604 (-0.1%)|-4,843 (-0.7%)|-83,920 (-1.8%)|
|7.08% of value added|kept|-2,763 (-1.9%)|-2,813 (-1.2%)|-1,746 (-0.4%)|+1,476 (+0.2%)|+46,489 (+1.0%)|
|7.08% of value added|returned|-174 (-0.1%)|-94 (-0.0%)|+1,043 (+0.3%)|+4,270 (+0.6%)|+49,323 (+1.0%)|
|2.15% of revenue|kept|-3,053 (-2.1%)|-3,093 (-1.3%)|-2,033 (-0.5%)|+1,235 (+0.2%)|+46,673 (+1.0%)|
|2.15% of revenue|returned|-463 (-0.3%)|-377 (-0.2%)|+757 (+0.2%)|+4,033 (+0.6%)|+49,507 (+1.1%)|
|10% of revenue|kept|-24,850 (-17.4%)|-28,034 (-11.7%)|-29,486 (-7.3%)|-36,606 (-5.2%)|-139,550 (-3.0%)|
|10% of revenue|returned|-3,237 (-2.3%)|-5,199 (-2.2%)|-6,408 (-1.6%)|-13,388 (-1.9%)|-114,936 (-2.4%)|

### Opt-in design, Reference

|Option|Added money|Poorest fifth|Second|Middle|Fourth|Richest fifth|
|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|-16 (-0.0%)|+33 (+0.0%)|+216 (+0.1%)|+904 (+0.1%)|-521 (-0.0%)|
|3.74% of value added|none added|-1,311 (-1.7%)|-1,479 (-0.9%)|-195 (-0.1%)|+4,360 (+0.7%)|+68,212 (+1.4%)|
|1.13% of revenue|none added|-1,144 (-1.5%)|-1,228 (-0.7%)|+84 (+0.0%)|+4,657 (+0.7%)|+68,792 (+1.4%)|
|17.0% of every corporation's profit|kept|-1,775 (-2.3%)|-2,809 (-1.7%)|-4,384 (-1.4%)|-8,757 (-1.4%)|-88,824 (-1.9%)|
|17.0% of every corporation's profit|returned|+664 (+0.9%)|+267 (+0.2%)|-996 (-0.3%)|-5,230 (-0.8%)|-84,812 (-1.8%)|
|7.08% of value added|kept|-4,192 (-5.5%)|-5,622 (-3.4%)|-5,119 (-1.6%)|-2,137 (-0.3%)|+41,277 (+0.9%)|
|7.08% of value added|returned|-1,801 (-2.4%)|-2,609 (-1.6%)|-1,764 (-0.5%)|+1,390 (+0.2%)|+45,252 (+1.0%)|
|2.15% of revenue|kept|-3,903 (-5.2%)|-5,206 (-3.2%)|-4,647 (-1.4%)|-1,588 (-0.2%)|+42,314 (+0.9%)|
|2.15% of revenue|returned|-1,503 (-2.0%)|-2,185 (-1.3%)|-1,279 (-0.4%)|+1,948 (+0.3%)|+46,275 (+1.0%)|
|10% of revenue|kept|-13,030 (-17.2%)|-18,668 (-11.3%)|-20,929 (-6.5%)|-29,776 (-4.6%)|-145,237 (-3.1%)|
|10% of revenue|returned|+8,992 (+11.9%)|+9,251 (+5.6%)|+9,278 (+2.9%)|+722 (+0.1%)|-113,024 (-2.4%)|

### Opt-in design, Adverse

|Option|Added money|Poorest fifth|Second|Middle|Fourth|Richest fifth|
|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|-1 (-0.0%)|+35 (+0.0%)|+226 (+0.1%)|+911 (+0.2%)|-474 (-0.0%)|
|3.74% of value added|none added|-640 (-1.5%)|-823 (-0.7%)|+449 (+0.2%)|+4,959 (+0.9%)|+69,407 (+1.5%)|
|1.13% of revenue|none added|-565 (-1.3%)|-676 (-0.6%)|+621 (+0.2%)|+5,146 (+0.9%)|+69,805 (+1.5%)|
|17.0% of every corporation's profit|kept|-1,083 (-2.6%)|-2,147 (-1.8%)|-3,740 (-1.4%)|-8,008 (-1.4%)|-87,026 (-1.9%)|
|17.0% of every corporation's profit|returned|+363 (+0.9%)|+209 (+0.2%)|-867 (-0.3%)|-5,101 (-0.9%)|-84,456 (-1.8%)|
|7.08% of value added|kept|+873 (+2.1%)|+1,830 (+1.6%)|+3,394 (+1.2%)|+6,736 (+1.2%)|+51,654 (+1.1%)|
|7.08% of value added|returned|+2,400 (+5.7%)|+4,215 (+3.6%)|+6,269 (+2.3%)|+9,630 (+1.7%)|+54,205 (+1.2%)|
|2.15% of revenue|kept|+983 (+2.3%)|+2,046 (+1.7%)|+3,637 (+1.3%)|+7,019 (+1.2%)|+52,271 (+1.1%)|
|2.15% of revenue|returned|+2,513 (+5.9%)|+4,433 (+3.8%)|+6,513 (+2.4%)|+9,913 (+1.7%)|+54,833 (+1.2%)|
|10% of revenue|kept|-7,466 (-17.7%)|-13,201 (-11.2%)|-15,734 (-5.7%)|-22,657 (-3.9%)|-126,082 (-2.8%)|
|10% of revenue|returned|+8,512 (+20.1%)|+12,011 (+10.2%)|+13,133 (+4.8%)|+5,392 (+0.9%)|-101,178 (-2.2%)|

## Added check: payments that follow prices every year (opt-in design)

Added after the results were read, so it gives no verdict (Amendment 2). Seeds 1-100. The design's own rule raises payments only after a year in which prices rose more than 5%.

### Reference

|Option|Added money|below 30 days of basic living, design rule|below 30 days of basic living, every year|too little wealth, design rule|too little wealth, every year|children below the cost of living, design rule|children below the cost of living, every year|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|-0.00 (-0.00 to +0.00)|-0.00 (-0.01 to -0.00)|-0.00 (-0.01 to +0.00)|-0.00 (-0.01 to +0.01)|+0.01 (+0.00 to +0.02)|+0.01 (+0.01 to +0.02)|
|3.74% of value added|none added|+0.13 (+0.11 to +0.16)|-0.03 (-0.03 to -0.02)|+0.19 (+0.14 to +0.23)|+0.02 (-0.01 to +0.05)|+0.55 (+0.49 to +0.61)|+0.17 (+0.14 to +0.20)|
|1.13% of revenue|none added|+0.11 (+0.09 to +0.13)|-0.03 (-0.04 to -0.02)|+0.16 (+0.11 to +0.21)|+0.02 (-0.01 to +0.05)|+0.46 (+0.41 to +0.51)|+0.13 (+0.10 to +0.15)|
|2.15% of revenue|kept|+0.38 (+0.34 to +0.41)|+0.04 (+0.02 to +0.05)|+0.64 (+0.56 to +0.73)|+0.19 (+0.13 to +0.24)|+1.31 (+1.22 to +1.41)|+0.49 (+0.44 to +0.54)|
|2.15% of revenue|returned|+0.11 (+0.08 to +0.15)|-0.21 (-0.24 to -0.19)|+0.15 (+0.08 to +0.23)|-0.26 (-0.32 to -0.19)|+0.58 (+0.50 to +0.65)|-0.18 (-0.22 to -0.14)|
|7.08% of value added|kept|+0.41 (+0.38 to +0.45)|+0.05 (+0.03 to +0.06)|+0.72 (+0.63 to +0.80)|+0.22 (+0.17 to +0.27)|+1.46 (+1.36 to +1.57)|+0.59 (+0.53 to +0.64)|
|7.08% of value added|returned|+0.15 (+0.11 to +0.19)|-0.20 (-0.23 to -0.18)|+0.21 (+0.14 to +0.29)|-0.24 (-0.31 to -0.17)|+0.73 (+0.65 to +0.81)|-0.08 (-0.12 to -0.04)|

### Adverse

|Option|Added money|below 30 days of basic living, design rule|below 30 days of basic living, every year|too little wealth, design rule|too little wealth, every year|children below the cost of living, design rule|children below the cost of living, every year|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|+0.00 (-0.00 to +0.00)|-0.00 (-0.01 to -0.00)|+0.00 (-0.01 to +0.01)|-0.00 (-0.01 to +0.00)|+0.03 (+0.02 to +0.03)|+0.01 (+0.00 to +0.02)|
|3.74% of value added|none added|+0.10 (+0.07 to +0.13)|-0.01 (-0.01 to +0.00)|+0.15 (+0.10 to +0.20)|+0.01 (-0.01 to +0.03)|+0.60 (+0.53 to +0.67)|+0.22 (+0.19 to +0.25)|
|1.13% of revenue|none added|+0.09 (+0.08 to +0.10)|-0.01 (-0.02 to -0.00)|+0.15 (+0.11 to +0.19)|-0.00 (-0.02 to +0.02)|+0.52 (+0.47 to +0.56)|+0.16 (+0.13 to +0.18)|
|2.15% of revenue|kept|-0.52 (-0.56 to -0.49)|+0.08 (+0.06 to +0.09)|-0.40 (-0.48 to -0.32)|+0.19 (+0.14 to +0.24)|-0.82 (-0.90 to -0.75)|+0.58 (+0.53 to +0.63)|
|2.15% of revenue|returned|-0.85 (-0.90 to -0.80)|-0.18 (-0.21 to -0.16)|-0.86 (-0.97 to -0.75)|-0.25 (-0.31 to -0.19)|-1.80 (-1.89 to -1.72)|-0.21 (-0.25 to -0.16)|
|7.08% of value added|kept|-0.50 (-0.53 to -0.47)|+0.09 (+0.08 to +0.11)|-0.37 (-0.44 to -0.29)|+0.21 (+0.16 to +0.26)|-0.69 (-0.76 to -0.61)|+0.70 (+0.64 to +0.75)|
|7.08% of value added|returned|-0.83 (-0.88 to -0.78)|-0.17 (-0.20 to -0.15)|-0.80 (-0.90 to -0.69)|-0.22 (-0.28 to -0.17)|-1.67 (-1.75 to -1.59)|-0.10 (-0.15 to -0.06)|

### Stress

|Option|Added money|below 30 days of basic living, design rule|below 30 days of basic living, every year|too little wealth, design rule|too little wealth, every year|children below the cost of living, design rule|children below the cost of living, every year|
|---|---|---|---|---|---|---|---|
|8.58% of every corporation's profit|none added|-0.00 (-0.01 to -0.00)|-0.00 (-0.01 to -0.00)|-0.01 (-0.02 to -0.00)|-0.01 (-0.02 to +0.00)|+0.02 (+0.02 to +0.03)|+0.01 (+0.01 to +0.02)|
|3.74% of value added|none added|+0.05 (+0.04 to +0.06)|+0.01 (-0.00 to +0.02)|+0.07 (+0.03 to +0.11)|+0.02 (-0.01 to +0.05)|+0.42 (+0.38 to +0.47)|+0.33 (+0.29 to +0.37)|
|1.13% of revenue|none added|+0.03 (+0.02 to +0.04)|-0.00 (-0.01 to +0.01)|+0.05 (+0.02 to +0.09)|+0.01 (-0.02 to +0.04)|+0.36 (+0.32 to +0.40)|+0.27 (+0.23 to +0.30)|
|2.15% of revenue|kept|+0.27 (+0.24 to +0.29)|+0.16 (+0.14 to +0.18)|+0.38 (+0.31 to +0.45)|+0.28 (+0.23 to +0.34)|+1.22 (+1.14 to +1.29)|+0.92 (+0.85 to +1.00)|
|2.15% of revenue|returned|-0.05 (-0.08 to -0.02)|-0.15 (-0.18 to -0.12)|+0.01 (-0.06 to +0.08)|-0.16 (-0.23 to -0.08)|+0.24 (+0.18 to +0.30)|-0.04 (-0.10 to +0.03)|
|7.08% of value added|kept|+0.30 (+0.27 to +0.33)|+0.19 (+0.16 to +0.21)|+0.44 (+0.36 to +0.51)|+0.32 (+0.26 to +0.38)|+1.35 (+1.27 to +1.43)|+1.04 (+0.96 to +1.12)|
|7.08% of value added|returned|-0.02 (-0.05 to +0.01)|-0.13 (-0.16 to -0.10)|+0.06 (-0.01 to +0.13)|-0.12 (-0.19 to -0.04)|+0.39 (+0.32 to +0.45)|+0.07 (+0.01 to +0.14)|
