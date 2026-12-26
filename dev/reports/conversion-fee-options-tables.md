# Tables of the conversion fee study

Written by `dev/tools/fee_options_page.py`; the reading is in `conversion-fee-options.md`. "Better" and "worse" follow the rule fixed beforehand: adjusted p below 0.05, the interval excludes zero, and the difference is material (1 point, or 5% of the no-programme median wealth). In the tables of one setting they compare each schedule with the example. For a same-revenue schedule, the rate in brackets is its base rate before the citizens' portal lowers it. Every estimate with its interval is in `data/studies/fee-*.json`.

## No fee against a flat fee of 60%

|Design|Paid for by|below 30 days of basic living|below the cost of living|too little wealth|median real wealth|inflation|
|---|---|---|---|---|---|---|
|Full-coverage design|new money, fully backed|better (all 6)|better (all 6)|better (all 6)|better (all 6)|no material difference (all 6)|
|Full-coverage design|new money, half backed|better 1, no material difference 2|better (all 3)|better (all 3)|better (all 3)|better (all 3)|
|Full-coverage design|new money, not backed|better 1, no material difference 2|better (all 3)|better (all 3)|better (all 3)|better (all 3)|
|Full-coverage design|a contribution|better 2, no material difference 4|better 4, worse 2|better 3, no material difference 3|no material difference (all 6)|no material difference (all 6)|
|Opt-in design|new money, fully backed|better (all 6)|better (all 6)|better (all 6)|better (all 6)|no material difference (all 6)|
|Opt-in design|new money, half backed|better (all 3)|better (all 3)|better (all 3)|better (all 3)|worse (all 3)|
|Opt-in design|new money, not backed|better (all 3)|better (all 3)|better (all 3)|better 1, no material difference 2|worse (all 3)|
|Opt-in design|a contribution|no material difference 4, worse 2|worse (all 6)|no material difference 2, worse 4|no material difference 2, worse 4|no material difference (all 6)|

## Is there a flat rate in between that beats both ends?

|Design|Paid for by|below 30 days of basic living|below the cost of living|too little wealth|median real wealth|inflation|
|---|---|---|---|---|---|---|
|Full-coverage design|new money, fully backed|no|no|no|no|no|
|Full-coverage design|new money, half backed|no|no|no|no|no|
|Full-coverage design|new money, not backed|no|no|no|no|no|
|Full-coverage design|a contribution|no|no|no|no|no|
|Opt-in design|new money, fully backed|no|no|no|no|no|
|Opt-in design|new money, half backed|no|no|no|no|no|
|Opt-in design|new money, not backed|no|no|no|no|no|
|Opt-in design|a contribution|no|no|no|no|no|

## The same revenue raised another way, against the example: full-coverage design

|Paid for by|Schedule|below 30 days of basic living|below the cost of living|too little wealth|median real wealth|inflation|
|---|---|---|---|---|---|---|
|new money, fully backed|Same revenue: flat|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: rising 8 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: capped at 25%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: businesses only|no material difference (all 6)|worse (all 6)|worse (all 6)|worse (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: people only|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|better 1, no material difference 5|no material difference (all 6)|
|new money, half backed|Same revenue: flat|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Same revenue: rising 8 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Same revenue: capped at 25%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Same revenue: businesses only|no material difference (all 3)|worse (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference 2, worse 1|
|new money, half backed|Same revenue: people only|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: flat|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: rising 8 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: capped at 25%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: businesses only|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: people only|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference 2, worse 1|
|a contribution|Same revenue: flat|no material difference (all 6)|no material difference 1, worse 5|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Same revenue: rising 8 points|no material difference (all 6)|better 3, no material difference 3|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Same revenue: capped at 25%|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Same revenue: businesses only|no material difference (all 6)|worse (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|
|a contribution|Same revenue: people only|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|

## The same revenue raised another way, against the example: opt-in design

|Paid for by|Schedule|below 30 days of basic living|below the cost of living|too little wealth|median real wealth|inflation|
|---|---|---|---|---|---|---|
|new money, fully backed|Same revenue: flat|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: rising 8 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: capped at 25%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: businesses only|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: people only|no material difference 2, revenue not reachable 4|no material difference 2, revenue not reachable 4|no material difference 2, revenue not reachable 4|worse 2, revenue not reachable 4|no material difference 2, revenue not reachable 4|
|new money, half backed|Same revenue: flat|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Same revenue: rising 8 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Same revenue: capped at 25%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Same revenue: businesses only|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Same revenue: people only|no material difference 2, revenue not reachable 1|no material difference 1, worse 1, revenue not reachable 1|no material difference 2, revenue not reachable 1|no material difference 2, revenue not reachable 1|better 2, revenue not reachable 1|
|new money, not backed|Same revenue: flat|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: rising 8 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: capped at 25%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: businesses only|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: people only|revenue not reachable (all 3)|revenue not reachable (all 3)|revenue not reachable (all 3)|revenue not reachable (all 3)|revenue not reachable (all 3)|
|a contribution|Same revenue: flat|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Same revenue: rising 8 points|no material difference (all 6)|better 2, no material difference 4|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Same revenue: capped at 25%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Same revenue: businesses only|no material difference (all 6)|no material difference 3, worse 3|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Same revenue: people only|no material difference 2, revenue not reachable 4|better 2, revenue not reachable 4|better 1, no material difference 1, revenue not reachable 4|no material difference 2, revenue not reachable 4|no material difference 2, revenue not reachable 4|

## Every other schedule against the example: full-coverage design

|Paid for by|Schedule|below 30 days of basic living|below the cost of living|too little wealth|median real wealth|inflation|
|---|---|---|---|---|---|---|
|new money, fully backed|No fee|no material difference (all 6)|better 2, no material difference 4|better 2, no material difference 4|better (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 4%|no material difference (all 6)|better 2, no material difference 4|better 2, no material difference 4|better (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 8%|no material difference (all 6)|better 2, no material difference 4|better 1, no material difference 5|better (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 12%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|better (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 16%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|better 3, no material difference 3|no material difference (all 6)|
|new money, fully backed|Flat 20%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 30%|no material difference (all 6)|worse (all 6)|worse (all 6)|worse (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 40%|no material difference (all 6)|worse (all 6)|worse (all 6)|worse (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 60%|no material difference 1, worse 5|worse (all 6)|worse (all 6)|worse (all 6)|no material difference (all 6)|
|new money, fully backed|Example, rising 2 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|better 2, no material difference 4|no material difference (all 6)|
|new money, fully backed|Example, rising 3 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Example, rising 8 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference 1, worse 5|no material difference (all 6)|
|new money, fully backed|Starts at 0%, rising 4 points|no material difference (all 6)|better 2, no material difference 4|better 2, no material difference 4|better (all 6)|no material difference (all 6)|
|new money, fully backed|Example, capped at 20%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|better 2, no material difference 4|no material difference (all 6)|
|new money, fully backed|Example, capped at 30%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Example, capped at 40%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, half backed|No fee|no material difference (all 3)|better 1, no material difference 2|better 1, no material difference 2|better (all 3)|better (all 3)|
|new money, half backed|Flat 4%|no material difference (all 3)|better 1, no material difference 2|better 1, no material difference 2|better (all 3)|better (all 3)|
|new money, half backed|Flat 8%|no material difference (all 3)|better 1, no material difference 2|better 1, no material difference 2|better (all 3)|better 2, no material difference 1|
|new money, half backed|Flat 12%|no material difference (all 3)|better 1, no material difference 2|no material difference (all 3)|better 1, no material difference 2|better 1, no material difference 2|
|new money, half backed|Flat 16%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Flat 20%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Flat 30%|no material difference (all 3)|worse (all 3)|worse (all 3)|no material difference 1, worse 2|no material difference 1, worse 2|
|new money, half backed|Flat 40%|no material difference (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|
|new money, half backed|Flat 60%|no material difference 2, worse 1|worse (all 3)|worse (all 3)|worse (all 3)|no material difference 2, worse 1|
|new money, half backed|Example, rising 2 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Example, rising 3 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Example, rising 8 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Starts at 0%, rising 4 points|no material difference (all 3)|better 1, no material difference 2|better 1, no material difference 2|better (all 3)|better 2, no material difference 1|
|new money, half backed|Example, capped at 20%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Example, capped at 30%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Example, capped at 40%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|No fee|no material difference (all 3)|better 2, no material difference 1|better 2, no material difference 1|better (all 3)|better (all 3)|
|new money, not backed|Flat 4%|no material difference (all 3)|better 1, no material difference 2|better 1, no material difference 2|better (all 3)|better (all 3)|
|new money, not backed|Flat 8%|no material difference (all 3)|better 1, no material difference 2|better 1, no material difference 2|better (all 3)|better (all 3)|
|new money, not backed|Flat 12%|no material difference (all 3)|better 1, no material difference 2|no material difference (all 3)|no material difference (all 3)|better (all 3)|
|new money, not backed|Flat 16%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|better 1, no material difference 2|
|new money, not backed|Flat 20%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Flat 30%|no material difference (all 3)|worse (all 3)|no material difference 1, worse 2|no material difference 2, worse 1|worse (all 3)|
|new money, not backed|Flat 40%|no material difference (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|
|new money, not backed|Flat 60%|no material difference 2, worse 1|worse (all 3)|worse (all 3)|worse (all 3)|no material difference 2, worse 1|
|new money, not backed|Example, rising 2 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Example, rising 3 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Example, rising 8 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|worse (all 3)|
|new money, not backed|Starts at 0%, rising 4 points|no material difference (all 3)|better 1, no material difference 2|better 1, no material difference 2|better (all 3)|better (all 3)|
|new money, not backed|Example, capped at 20%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Example, capped at 30%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Example, capped at 40%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|a contribution|No fee|no material difference (all 6)|no material difference 5, worse 1|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 4%|no material difference (all 6)|no material difference 5, worse 1|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 8%|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 12%|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 16%|no material difference (all 6)|no material difference 3, worse 3|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 20%|no material difference (all 6)|no material difference 2, worse 4|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 30%|no material difference (all 6)|no material difference 1, worse 5|no material difference 5, worse 1|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 40%|no material difference (all 6)|no material difference 1, worse 5|no material difference 5, worse 1|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 60%|no material difference (all 6)|better 1, no material difference 1, worse 4|no material difference 3, worse 3|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, rising 2 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, rising 3 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, rising 8 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Starts at 0%, rising 4 points|no material difference (all 6)|better 1, no material difference 5|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, capped at 20%|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, capped at 30%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, capped at 40%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|

## Every other schedule against the example: opt-in design

|Paid for by|Schedule|below 30 days of basic living|below the cost of living|too little wealth|median real wealth|inflation|
|---|---|---|---|---|---|---|
|new money, fully backed|No fee|no material difference (all 6)|better 5, no material difference 1|better 4, no material difference 2|better 2, no material difference 4|no material difference (all 6)|
|new money, fully backed|Flat 4%|no material difference (all 6)|better 3, no material difference 3|no material difference (all 6)|better 2, no material difference 4|no material difference (all 6)|
|new money, fully backed|Flat 8%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 12%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 16%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 20%|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Flat 30%|no material difference 2, worse 4|no material difference 2, worse 4|no material difference 2, worse 4|no material difference 2, worse 4|no material difference (all 6)|
|new money, fully backed|Flat 40%|no material difference 2, worse 4|worse (all 6)|no material difference 2, worse 4|no material difference 2, worse 4|no material difference (all 6)|
|new money, fully backed|Flat 60%|worse (all 6)|worse (all 6)|worse (all 6)|worse (all 6)|no material difference (all 6)|
|new money, fully backed|Example, rising 2 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Example, rising 3 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Example, rising 8 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Starts at 0%, rising 4 points|no material difference (all 6)|better 5, no material difference 1|better 2, no material difference 4|better 2, no material difference 4|no material difference (all 6)|
|new money, fully backed|Example, capped at 20%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Example, capped at 30%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Example, capped at 40%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|new money, half backed|No fee|no material difference (all 3)|better (all 3)|no material difference (all 3)|no material difference (all 3)|worse (all 3)|
|new money, half backed|Flat 4%|no material difference (all 3)|better (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference 2, worse 1|
|new money, half backed|Flat 8%|no material difference (all 3)|better 1, no material difference 2|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Flat 12%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Flat 16%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Flat 20%|no material difference (all 3)|no material difference 2, worse 1|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Flat 30%|no material difference (all 3)|no material difference 1, worse 2|no material difference 1, worse 2|no material difference (all 3)|better (all 3)|
|new money, half backed|Flat 40%|worse (all 3)|worse (all 3)|worse (all 3)|no material difference (all 3)|better (all 3)|
|new money, half backed|Flat 60%|worse (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|better (all 3)|
|new money, half backed|Example, rising 2 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Example, rising 3 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Example, rising 8 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Starts at 0%, rising 4 points|no material difference (all 3)|better (all 3)|no material difference (all 3)|no material difference (all 3)|worse (all 3)|
|new money, half backed|Example, capped at 20%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Example, capped at 30%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Example, capped at 40%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|No fee|no material difference (all 3)|better (all 3)|no material difference (all 3)|no material difference (all 3)|worse (all 3)|
|new money, not backed|Flat 4%|no material difference (all 3)|better (all 3)|no material difference (all 3)|no material difference (all 3)|worse (all 3)|
|new money, not backed|Flat 8%|no material difference (all 3)|better 1, no material difference 2|no material difference (all 3)|no material difference (all 3)|no material difference 2, worse 1|
|new money, not backed|Flat 12%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference 2, worse 1|
|new money, not backed|Flat 16%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Flat 20%|no material difference (all 3)|no material difference 2, worse 1|no material difference (all 3)|no material difference (all 3)|better 2, no material difference 1|
|new money, not backed|Flat 30%|no material difference (all 3)|no material difference 1, worse 2|no material difference 2, worse 1|no material difference (all 3)|better (all 3)|
|new money, not backed|Flat 40%|no material difference 1, worse 2|worse (all 3)|worse (all 3)|no material difference (all 3)|better (all 3)|
|new money, not backed|Flat 60%|worse (all 3)|worse (all 3)|worse (all 3)|no material difference (all 3)|better (all 3)|
|new money, not backed|Example, rising 2 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Example, rising 3 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Example, rising 8 points|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Starts at 0%, rising 4 points|no material difference (all 3)|better (all 3)|no material difference (all 3)|no material difference (all 3)|worse (all 3)|
|new money, not backed|Example, capped at 20%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Example, capped at 30%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Example, capped at 40%|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|a contribution|No fee|no material difference (all 6)|no material difference 2, worse 4|no material difference 4, worse 2|no material difference 3, worse 3|no material difference (all 6)|
|a contribution|Flat 4%|no material difference (all 6)|no material difference 2, worse 4|no material difference 4, worse 2|no material difference 2, worse 4|no material difference (all 6)|
|a contribution|Flat 8%|no material difference (all 6)|no material difference 2, worse 4|no material difference 5, worse 1|no material difference 4, worse 2|no material difference (all 6)|
|a contribution|Flat 12%|no material difference (all 6)|no material difference 3, worse 3|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 16%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 20%|no material difference (all 6)|better 4, no material difference 2|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 30%|no material difference (all 6)|better 4, no material difference 2|no material difference (all 6)|better 2, no material difference 4|no material difference (all 6)|
|a contribution|Flat 40%|no material difference (all 6)|better 4, no material difference 2|better 3, no material difference 3|better 4, no material difference 2|no material difference (all 6)|
|a contribution|Flat 60%|better 1, no material difference 5|better 4, no material difference 2|better 4, no material difference 2|better 4, no material difference 2|no material difference (all 6)|
|a contribution|Example, rising 2 points|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, rising 3 points|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, rising 8 points|no material difference (all 6)|better 3, no material difference 3|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Starts at 0%, rising 4 points|no material difference (all 6)|no material difference 2, worse 4|no material difference 4, worse 2|no material difference 3, worse 3|no material difference (all 6)|
|a contribution|Example, capped at 20%|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, capped at 30%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|
|a contribution|Example, capped at 40%|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|

## Schedules that no other schedule beats without giving something up

|Design|Paid for by|Setting|Schedules|
|---|---|---|---|
|Full-coverage design|new money, fully backed|Adverse, 20 years|No fee; Flat 4%|
|Full-coverage design|new money, fully backed|Adverse, 40 years|No fee|
|Full-coverage design|new money, fully backed|Reference, 20 years|No fee|
|Full-coverage design|new money, fully backed|Reference, 40 years|No fee|
|Full-coverage design|new money, fully backed|Stress, 20 years|No fee; Flat 4%|
|Full-coverage design|new money, fully backed|Stress, 40 years|No fee|
|Full-coverage design|new money, half backed|Adverse, 20 years|No fee; Flat 4%|
|Full-coverage design|new money, half backed|Reference, 20 years|No fee; Flat 4%|
|Full-coverage design|new money, half backed|Stress, 20 years|No fee; Flat 4%; Starts at 0%, rising 4 points|
|Full-coverage design|new money, not backed|Adverse, 20 years|No fee; Flat 4%|
|Full-coverage design|new money, not backed|Reference, 20 years|No fee; Flat 4%|
|Full-coverage design|new money, not backed|Stress, 20 years|No fee; Flat 4%|
|Full-coverage design|a contribution|Adverse, 20 years|Example: 12% (Stress 18%), rising 4 points; Flat 60%; Example, rising 8 points; Starts at 0%, rising 4 points; Same revenue: rising 8 points; Same revenue: people only|
|Full-coverage design|a contribution|Adverse, 40 years|Starts at 0%, rising 4 points; Same revenue: rising 8 points; Same revenue: people only|
|Full-coverage design|a contribution|Reference, 20 years|Example, rising 8 points; Starts at 0%, rising 4 points; Same revenue: rising 8 points; Same revenue: people only|
|Full-coverage design|a contribution|Reference, 40 years|No fee; Flat 4%; Example, rising 8 points; Starts at 0%, rising 4 points; Same revenue: rising 8 points; Same revenue: people only|
|Full-coverage design|a contribution|Stress, 20 years|Flat 60%|
|Full-coverage design|a contribution|Stress, 40 years|Starts at 0%, rising 4 points; Same revenue: rising 8 points; Same revenue: people only|
|Opt-in design|new money, fully backed|Adverse, 20 years|No fee; Flat 4%; Starts at 0%, rising 4 points|
|Opt-in design|new money, fully backed|Adverse, 40 years|No fee; Flat 4%; Flat 8%; Starts at 0%, rising 4 points|
|Opt-in design|new money, fully backed|Reference, 20 years|No fee; Flat 4%; Starts at 0%, rising 4 points|
|Opt-in design|new money, fully backed|Reference, 40 years|No fee; Flat 4%; Starts at 0%, rising 4 points|
|Opt-in design|new money, fully backed|Stress, 20 years|No fee; Flat 4%; Flat 8%; Flat 12%; Flat 16%; Starts at 0%, rising 4 points|
|Opt-in design|new money, fully backed|Stress, 40 years|Example: 12% (Stress 18%), rising 4 points; No fee; Flat 4%; Flat 8%; Flat 12%; Flat 16%; Flat 20%; Example, rising 2 points; Example, rising 3 points; Example, rising 8 points; Starts at 0%, rising 4 points; Example, capped at 20%; Example, capped at 30%; Example, capped at 40%; Same revenue: flat; Same revenue: rising 8 points; Same revenue: capped at 25%; Same revenue: businesses only|
|Opt-in design|new money, half backed|Adverse, 20 years|No fee; Flat 4%; Flat 40%; Flat 60%; Starts at 0%, rising 4 points|
|Opt-in design|new money, half backed|Reference, 20 years|No fee; Flat 4%; Flat 40%; Flat 60%; Starts at 0%, rising 4 points; Same revenue: people only|
|Opt-in design|new money, half backed|Stress, 20 years|No fee; Flat 4%; Flat 12%; Flat 16%; Flat 20%; Flat 30%; Flat 40%; Flat 60%; Example, rising 8 points; Starts at 0%, rising 4 points|
|Opt-in design|new money, not backed|Adverse, 20 years|No fee; Flat 4%; Flat 8%; Flat 12%; Flat 16%; Flat 20%; Flat 30%; Flat 40%; Flat 60%; Example, rising 2 points; Example, rising 3 points; Example, rising 8 points; Starts at 0%, rising 4 points; Example, capped at 20%|
|Opt-in design|new money, not backed|Reference, 20 years|No fee; Flat 4%; Flat 8%; Flat 12%; Flat 16%; Flat 20%; Flat 30%; Flat 40%; Flat 60%; Example, rising 2 points; Example, rising 3 points; Example, rising 8 points; Example, capped at 20%; Same revenue: rising 8 points|
|Opt-in design|new money, not backed|Stress, 20 years|Flat 16%; Flat 40%; Flat 60%|
|Opt-in design|a contribution|Adverse, 20 years|Flat 60%|
|Opt-in design|a contribution|Adverse, 40 years|Flat 60%|
|Opt-in design|a contribution|Reference, 20 years|Flat 60%|
|Opt-in design|a contribution|Reference, 40 years|Flat 40%; Flat 60%|
|Opt-in design|a contribution|Stress, 20 years|Example: 12% (Stress 18%), rising 4 points; Flat 16%; Flat 20%; Flat 30%; Flat 40%; Flat 60%; Example, rising 2 points; Example, rising 3 points; Example, rising 8 points; Example, capped at 20%; Example, capped at 30%; Example, capped at 40%; Same revenue: flat; Same revenue: rising 8 points; Same revenue: capped at 25%; Same revenue: businesses only|
|Opt-in design|a contribution|Stress, 40 years|Example: 12% (Stress 18%), rising 4 points; Flat 16%; Flat 20%; Flat 30%; Flat 40%; Flat 60%; Example, rising 2 points; Example, rising 3 points; Example, rising 8 points; Example, capped at 20%; Example, capped at 30%; Example, capped at 40%; Same revenue: flat; Same revenue: rising 8 points; Same revenue: capped at 25%; Same revenue: businesses only|

## Groups and children, against the example: full-coverage design

|Paid for by|Schedule|participants below the cost of living|participants with too little wealth, last year|children below the cost of living|children below 30 days of basic living|children in families with too little wealth, last year|
|---|---|---|---|---|---|---|
|new money, fully backed|No fee|better 2, no material difference 4|better 1, no material difference 5|better (all 6)|no material difference (all 6)|better (all 6)|
|new money, fully backed|Flat 30%|worse (all 6)|no material difference 3, worse 3|worse (all 6)|no material difference (all 6)|worse (all 6)|
|new money, fully backed|Flat 60%|worse (all 6)|worse (all 6)|worse (all 6)|no material difference 3, worse 3|worse (all 6)|
|new money, fully backed|Same revenue: businesses only|worse (all 6)|no material difference 1, worse 5|worse (all 6)|no material difference (all 6)|worse (all 6)|
|new money, fully backed|Same revenue: people only|no material difference (all 6)|no material difference (all 6)|better 2, no material difference 4|no material difference (all 6)|better 2, no material difference 4|
|new money, half backed|No fee|better 1, no material difference 2|better 1, no material difference 2|better (all 3)|no material difference (all 3)|better (all 3)|
|new money, half backed|Flat 30%|worse (all 3)|worse (all 3)|worse (all 3)|no material difference (all 3)|worse (all 3)|
|new money, half backed|Flat 60%|worse (all 3)|worse (all 3)|worse (all 3)|no material difference 2, worse 1|worse (all 3)|
|new money, half backed|Same revenue: businesses only|worse (all 3)|no material difference (all 3)|worse (all 3)|no material difference (all 3)|worse (all 3)|
|new money, half backed|Same revenue: people only|no material difference (all 3)|no material difference (all 3)|better 1, no material difference 2|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|No fee|better 2, no material difference 1|better 2, no material difference 1|better (all 3)|no material difference (all 3)|better (all 3)|
|new money, not backed|Flat 30%|worse (all 3)|worse (all 3)|worse (all 3)|no material difference (all 3)|worse (all 3)|
|new money, not backed|Flat 60%|worse (all 3)|worse (all 3)|worse (all 3)|no material difference (all 3)|worse (all 3)|
|new money, not backed|Same revenue: businesses only|no material difference (all 3)|no material difference (all 3)|worse (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: people only|no material difference (all 3)|no material difference (all 3)|better 1, no material difference 2|no material difference (all 3)|no material difference (all 3)|
|a contribution|No fee|no material difference 5, worse 1|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|better 1, no material difference 5|
|a contribution|Flat 30%|no material difference 1, worse 5|no material difference 3, worse 3|no material difference 2, worse 4|no material difference (all 6)|no material difference 3, worse 3|
|a contribution|Flat 60%|better 1, no material difference 1, worse 4|no material difference 1, worse 5|no material difference 1, worse 5|no material difference (all 6)|worse (all 6)|
|a contribution|Same revenue: businesses only|worse (all 6)|no material difference 2, worse 4|worse (all 6)|no material difference (all 6)|worse (all 6)|
|a contribution|Same revenue: people only|no material difference (all 6)|no material difference (all 6)|better 2, no material difference 4|no material difference (all 6)|no material difference (all 6)|

## Groups and children, against the example: opt-in design

|Paid for by|Schedule|participants below the cost of living|participants with too little wealth, last year|people who would not join, below the cost of living|people who would not join, with too little wealth, last year|children below the cost of living|children below 30 days of basic living|children in families with too little wealth, last year|
|---|---|---|---|---|---|---|---|---|
|new money, fully backed|No fee|better (all 6)|better (all 6)|better 3, no material difference 3|better 2, no material difference 4|better (all 6)|better 1, no material difference 5|better 4, no material difference 2|
|new money, fully backed|Flat 30%|no material difference 1, worse 5|no material difference 2, worse 4|no material difference 2, worse 4|no material difference (all 6)|no material difference 2, worse 4|no material difference 5, worse 1|no material difference 2, worse 4|
|new money, fully backed|Flat 60%|worse (all 6)|worse (all 6)|worse (all 6)|no material difference 2, worse 4|worse (all 6)|worse (all 6)|worse (all 6)|
|new money, fully backed|Same revenue: businesses only|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference (all 6)|
|new money, fully backed|Same revenue: people only|no material difference 2, revenue not reachable 4|no material difference 2, revenue not reachable 4|worse 2, revenue not reachable 4|no material difference 1, worse 1, revenue not reachable 4|no material difference 2, revenue not reachable 4|no material difference 2, revenue not reachable 4|no material difference 2, revenue not reachable 4|
|new money, half backed|No fee|better (all 3)|better (all 3)|better 2, no material difference 1|better 2, no material difference 1|better (all 3)|no material difference (all 3)|better (all 3)|
|new money, half backed|Flat 30%|worse (all 3)|no material difference 1, worse 2|no material difference 1, worse 2|no material difference (all 3)|worse (all 3)|no material difference (all 3)|no material difference 1, worse 2|
|new money, half backed|Flat 60%|worse (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|worse (all 3)|
|new money, half backed|Same revenue: businesses only|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, half backed|Same revenue: people only|no material difference 1, worse 1, revenue not reachable 1|no material difference 2, revenue not reachable 1|worse 2, revenue not reachable 1|no material difference 1, worse 1, revenue not reachable 1|no material difference 2, revenue not reachable 1|no material difference 2, revenue not reachable 1|no material difference 2, revenue not reachable 1|
|new money, not backed|No fee|better (all 3)|better (all 3)|better 2, no material difference 1|better 1, no material difference 2|better (all 3)|no material difference (all 3)|better (all 3)|
|new money, not backed|Flat 30%|worse (all 3)|no material difference 1, worse 2|no material difference 1, worse 2|no material difference (all 3)|worse (all 3)|no material difference (all 3)|no material difference 1, worse 2|
|new money, not backed|Flat 60%|worse (all 3)|worse (all 3)|worse (all 3)|no material difference 1, worse 2|worse (all 3)|worse (all 3)|worse (all 3)|
|new money, not backed|Same revenue: businesses only|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|no material difference (all 3)|
|new money, not backed|Same revenue: people only|revenue not reachable (all 3)|revenue not reachable (all 3)|revenue not reachable (all 3)|revenue not reachable (all 3)|revenue not reachable (all 3)|revenue not reachable (all 3)|revenue not reachable (all 3)|
|a contribution|No fee|no material difference 2, worse 4|no material difference 3, worse 3|worse (all 6)|no material difference 3, worse 3|no material difference 2, worse 4|no material difference (all 6)|no material difference 3, worse 3|
|a contribution|Flat 30%|better 4, no material difference 2|better 1, no material difference 5|better 4, no material difference 2|better 4, no material difference 2|better 4, no material difference 2|no material difference (all 6)|no material difference (all 6)|
|a contribution|Flat 60%|better 4, worse 2|better 2, no material difference 2, worse 2|better (all 6)|better (all 6)|better 4, no material difference 2|no material difference (all 6)|no material difference 5, worse 1|
|a contribution|Same revenue: businesses only|no material difference 3, worse 3|no material difference 5, worse 1|no material difference (all 6)|no material difference (all 6)|no material difference 4, worse 2|no material difference (all 6)|no material difference 4, worse 2|
|a contribution|Same revenue: people only|better 2, revenue not reachable 4|better 2, revenue not reachable 4|better 2, revenue not reachable 4|better 2, revenue not reachable 4|better 2, revenue not reachable 4|worse 2, revenue not reachable 4|better 2, revenue not reachable 4|

## Full-coverage design, paid for by new money, fully backed: Reference, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|20.3|36.4|25.1|$224,185|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|1.0|3.5|6.2|$434,102|0.2|21.2|$62,085|$80,835|100.0|
|No fee|0.9|3.0|5.3|$484,817 (better)|0.2|0.0|$82,740|$100,282|100.0|
|Flat 4%|0.9|3.1|5.6|$473,577 (better)|0.2|4.2|$78,044|$95,970|100.0|
|Flat 8%|0.9|3.2|5.8|$462,420 (better)|0.2|8.6|$73,350|$91,679|100.0|
|Flat 12%|0.9|3.4|6.1|$451,455 (better)|0.2|12.9|$68,669|$87,418|100.0|
|Flat 16%|1.0|3.6|6.4|$440,289|0.2|17.4|$63,984|$83,178|100.0|
|Flat 20%|1.0|3.9|6.7|$429,340|0.2|21.9|$59,306|$78,966|100.0|
|Flat 30%|1.1|4.8 (worse)|7.7 (worse)|$401,840 (worse)|0.2|33.6|$47,645|$68,578|100.0|
|Flat 40%|1.3|6.3 (worse)|8.9 (worse)|$375,071 (worse)|0.2|46.1|$36,217|$58,530|100.0|
|Flat 60%|2.0 (worse)|11.2 (worse)|11.9 (worse)|$329,713 (worse)|0.1|72.5|$16,663|$40,887|100.0|
|Example, rising 2 points|1.0|3.5|6.2|$442,765|0.2|17.1|$65,379|$84,129|100.0|
|Example, rising 3 points|1.0|3.5|6.2|$438,420|0.2|19.1|$63,732|$82,482|100.0|
|Example, rising 8 points|1.0|3.6|6.4|$419,447 (worse)|0.2|27.9|$56,503|$75,253|100.0|
|Starts at 0%, rising 4 points|0.9|3.0|5.5|$465,815 (better)|0.2|8.8|$75,408|$92,950|100.0|
|Example, capped at 20%|1.0|3.5|6.2|$441,716|0.2|17.9|$64,778|$83,528|100.0|
|Example, capped at 30%|1.0|3.5|6.2|$438,755|0.2|19.2|$63,678|$82,427|100.0|
|Example, capped at 40%|1.0|3.5|6.2|$436,167|0.2|20.3|$62,788|$81,538|100.0|
|Same revenue: flat (20.4%)|1.0|3.9|6.7|$428,097|0.2|22.4|$58,786|$78,499|100.0|
|Same revenue: rising 8 points (3.8%)|0.9|3.3|5.8|$438,690|0.2|20.3|$64,648|$82,557|100.0|
|Same revenue: capped at 25% (15.2%)|1.0|3.7|6.5|$432,447|0.2|21.7|$60,848|$79,951|100.0|
|Same revenue: businesses only (39.6%)|1.1|5.0 (worse)|7.8 (worse)|$409,616 (worse)|0.2|25.3|$50,305|$72,568|100.0|
|Same revenue: people only (17.2%)|0.9|3.3|5.9|$442,182|0.2|20.1|$66,067|$83,607|100.0|

## Full-coverage design, paid for by new money, fully backed: Adverse, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.9|3.9|6.1|$402,215|0.2|21.2|$61,153|$79,978|100.0|
|No fee|0.8|3.2|5.2|$447,664 (better)|0.2|0.0|$81,420|$99,038|100.0|
|Flat 4%|0.8|3.4|5.4|$437,825 (better)|0.2|4.3|$76,800|$94,802|100.0|
|Flat 8%|0.8|3.5|5.7|$427,876 (better)|0.2|8.6|$72,185|$90,589|100.0|
|Flat 12%|0.9|3.8|5.9|$417,890 (better)|0.2|13.0|$67,582|$86,407|100.0|
|Flat 16%|0.9|4.0|6.2|$408,192|0.2|17.5|$62,975|$82,244|100.0|
|Flat 20%|0.9|4.3|6.6|$398,015|0.2|22.0|$58,379|$78,112|100.0|
|Flat 30%|1.1|5.4 (worse)|7.6 (worse)|$373,604 (worse)|0.2|33.8|$46,911|$67,916|100.0|
|Flat 40%|1.2|7.3 (worse)|8.8 (worse)|$350,360 (worse)|0.2|46.4|$35,682|$58,062|100.0|
|Flat 60%|2.1 (worse)|13.5 (worse)|12.1 (worse)|$307,151 (worse)|0.2|72.8|$16,260|$40,538|100.0|
|Example, rising 2 points|0.9|3.8|6.0|$410,027|0.2|17.1|$64,364|$83,190|100.0|
|Example, rising 3 points|0.9|3.9|6.1|$406,014|0.2|19.1|$62,758|$81,583|100.0|
|Example, rising 8 points|0.9|4.0|6.3|$388,960 (worse)|0.2|28.0|$55,689|$74,513|100.0|
|Starts at 0%, rising 4 points|0.8|3.3|5.3|$430,097 (better)|0.2|8.7|$74,250|$91,867|100.0|
|Example, capped at 20%|0.9|3.9|6.1|$409,179|0.2|17.9|$63,754|$82,579|100.0|
|Example, capped at 30%|0.9|3.9|6.1|$406,092|0.2|19.3|$62,688|$81,513|100.0|
|Example, capped at 40%|0.9|3.9|6.1|$403,900|0.2|20.3|$61,830|$80,655|100.0|
|Same revenue: flat (20.3%)|0.9|4.3|6.6|$397,224|0.2|22.4|$58,015|$77,787|100.0|
|Same revenue: rising 8 points (3.9%)|0.8|3.6|5.7|$405,511|0.2|20.3|$63,678|$81,666|100.0|
|Same revenue: capped at 25% (15.1%)|0.9|4.1|6.3|$400,660|0.2|21.7|$59,959|$79,130|100.0|
|Same revenue: businesses only (39.0%)|1.0|5.5 (worse)|7.6 (worse)|$382,347 (worse)|0.2|25.1|$50,123|$72,378|100.0|
|Same revenue: people only (17.4%)|0.8|3.6|5.8|$408,652|0.2|20.2|$64,955|$82,571|100.0|

## Full-coverage design, paid for by new money, fully backed: Stress, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.9|4.4|6.7|$374,428|0.2|27.7|$49,477|$68,669|100.0|
|No fee|0.7|2.9 (better)|5.0 (better)|$428,100 (better)|0.2|0.0|$73,895|$91,038|100.0|
|Flat 4%|0.7|3.1 (better)|5.3 (better)|$417,957 (better)|0.2|4.7|$69,416|$86,973|100.0|
|Flat 8%|0.8|3.3 (better)|5.6 (better)|$408,242 (better)|0.2|9.4|$64,929|$82,920|100.0|
|Flat 12%|0.8|3.6|5.9|$398,700 (better)|0.2|14.2|$60,435|$78,886|100.0|
|Flat 16%|0.8|4.0|6.3|$389,044 (better)|0.2|19.1|$55,929|$74,868|100.0|
|Flat 20%|0.9|4.5|6.7|$379,801|0.2|24.2|$51,429|$70,879|100.0|
|Flat 30%|1.1|6.2 (worse)|7.9 (worse)|$356,457 (worse)|0.2|37.3|$40,208|$61,051|100.0|
|Flat 40%|1.3|8.8 (worse)|9.4 (worse)|$333,787 (worse)|0.2|51.3|$29,336|$51,613|100.0|
|Flat 60%|2.4 (worse)|16.0 (worse)|13.2 (worse)|$294,724 (worse)|0.2|79.9|$11,180|$34,787|100.0|
|Example, rising 2 points|0.9|4.3|6.6|$379,329|0.2|24.7|$51,577|$70,768|100.0|
|Example, rising 3 points|0.9|4.4|6.6|$376,953|0.2|26.2|$50,527|$69,719|100.0|
|Example, rising 8 points|0.9|4.6|6.8|$364,993|0.2|33.5|$45,319|$64,511|100.0|
|Starts at 0%, rising 4 points|0.7|2.9 (better)|5.1 (better)|$415,206 (better)|0.2|6.9|$68,781|$85,924|100.0|
|Example, capped at 20%|0.9|4.3|6.6|$381,864|0.2|23.3|$52,569|$71,760|100.0|
|Example, capped at 30%|0.9|4.4|6.6|$377,358|0.2|26.0|$50,703|$69,895|100.0|
|Example, capped at 40%|0.9|4.4|6.6|$374,861|0.2|27.5|$49,628|$68,819|100.0|
|Same revenue: flat (23.5%)|0.9|5.0|7.1|$371,579|0.2|28.6|$47,521|$67,438|100.0|
|Same revenue: rising 8 points (12.0%)|0.8|3.9|6.2|$377,126|0.2|26.8|$51,366|$69,821|100.0|
|Same revenue: capped at 25% (21.4%)|0.9|4.8|7.0|$372,789|0.2|28.3|$48,274|$67,904|100.0|
|Same revenue: businesses only (39.7%)|1.1|6.8 (worse)|8.2 (worse)|$360,419 (worse)|0.2|31.7|$41,109|$63,375|100.0|
|Same revenue: people only (27.7%)|0.8|3.6|6.0|$383,166|0.2|25.6|$55,045|$72,183|100.0|

## Full-coverage design, paid for by new money, fully backed: Reference, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|20.2|33.3|23.9|$403,330|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.5|2.0|3.4|$844,740|0.1|21.9|$65,776|$84,431|100.0|
|No fee|0.5|1.6|2.8|$954,812 (better)|0.1|0.0|$88,679|$106,129|100.0|
|Flat 4%|0.5|1.7|3.0|$931,759 (better)|0.1|4.2|$83,661|$101,494|100.0|
|Flat 8%|0.5|1.8|3.1|$908,229 (better)|0.1|8.4|$78,650|$96,885|100.0|
|Flat 12%|0.5|1.9|3.3|$884,835 (better)|0.1|12.7|$73,652|$92,307|100.0|
|Flat 16%|0.6|2.1|3.5|$861,561|0.1|17.1|$68,656|$87,753|100.0|
|Flat 20%|0.6|2.3|3.7|$837,839|0.1|21.5|$63,664|$83,228|100.0|
|Flat 30%|0.7|3.1 (worse)|4.5 (worse)|$780,083 (worse)|0.1|33.0|$51,224|$72,065|100.0|
|Flat 40%|0.8|4.5 (worse)|5.5 (worse)|$722,622 (worse)|0.1|45.3|$38,992|$61,242|100.0|
|Flat 60%|1.5|9.3 (worse)|8.4 (worse)|$626,744 (worse)|0.1|71.6|$18,004|$42,333|100.0|
|Example, rising 2 points|0.5|2.0|3.3|$865,445 (better)|0.1|17.3|$69,719|$88,373|100.0|
|Example, rising 3 points|0.5|2.0|3.4|$855,549|0.1|19.6|$67,747|$86,402|100.0|
|Example, rising 8 points|0.6|2.1|3.5|$810,121 (worse)|0.1|29.3|$59,162|$77,817|100.0|
|Starts at 0%, rising 4 points|0.5|1.7|2.9|$912,820 (better)|0.1|9.8|$79,950|$97,399|100.0|
|Example, capped at 20%|0.5|2.0|3.4|$862,700|0.1|18.2|$69,055|$87,710|100.0|
|Example, capped at 30%|0.5|2.0|3.4|$855,503|0.1|19.7|$67,740|$86,395|100.0|
|Example, capped at 40%|0.5|2.0|3.4|$849,539|0.1|20.9|$66,656|$85,311|100.0|
|Same revenue: flat (21.7%)|0.6|2.4|3.8|$828,294|0.1|23.4|$61,600|$81,364|100.0|
|Same revenue: rising 8 points (2.6%)|0.5|1.8|3.1|$855,616|0.1|20.9|$68,987|$86,688|100.0|
|Same revenue: capped at 25% (15.8%)|0.6|2.2|3.6|$839,445|0.1|22.6|$64,187|$83,263|100.0|
|Same revenue: businesses only (43.1%)|0.7|3.7 (worse)|4.9 (worse)|$779,846 (worse)|0.1|26.9|$50,853|$73,534|100.0|
|Same revenue: people only (16.3%)|0.5|1.8|3.1|$863,652|0.1|20.8|$70,217|$87,666|100.0|

## Full-coverage design, paid for by new money, fully backed: Adverse, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|23.9|48.2|27.5|$275,157|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.5|2.4|3.5|$665,451|0.1|21.9|$65,038|$83,793|100.0|
|No fee|0.5|1.8|2.8|$756,283 (better)|0.1|0.0|$87,581|$105,130|100.0|
|Flat 4%|0.5|1.9|3.0|$737,543 (better)|0.1|4.2|$82,627|$100,560|100.0|
|Flat 8%|0.5|2.1|3.1|$718,679 (better)|0.1|8.5|$77,681|$96,016|100.0|
|Flat 12%|0.5|2.3|3.3|$699,301 (better)|0.1|12.8|$72,748|$91,504|100.0|
|Flat 16%|0.5|2.5|3.6|$680,060 (better)|0.1|17.2|$67,818|$87,017|100.0|
|Flat 20%|0.6|2.7|3.8|$661,081|0.1|21.6|$62,896|$82,560|100.0|
|Flat 30%|0.7|3.8 (worse)|4.7 (worse)|$613,907 (worse)|0.1|33.2|$50,624|$71,566|100.0|
|Flat 40%|0.9|5.9 (worse)|5.8 (worse)|$568,782 (worse)|0.1|45.5|$38,563|$60,913|100.0|
|Flat 60%|1.9 (worse)|13.0 (worse)|9.5 (worse)|$486,423 (worse)|0.1|71.9|$17,600|$42,032|100.0|
|Example, rising 2 points|0.5|2.3|3.4|$682,741 (better)|0.1|17.4|$68,888|$87,643|100.0|
|Example, rising 3 points|0.5|2.4|3.4|$674,274|0.1|19.6|$66,961|$85,717|100.0|
|Example, rising 8 points|0.5|2.6|3.6|$637,271 (worse)|0.1|29.5|$58,527|$77,282|100.0|
|Starts at 0%, rising 4 points|0.5|1.9|2.9|$720,195 (better)|0.1|9.7|$79,014|$96,562|100.0|
|Example, capped at 20%|0.5|2.4|3.5|$680,193 (better)|0.1|18.2|$68,180|$86,935|100.0|
|Example, capped at 30%|0.5|2.4|3.5|$674,472|0.1|19.7|$66,914|$85,670|100.0|
|Example, capped at 40%|0.5|2.4|3.5|$669,579|0.1|20.9|$65,878|$84,634|100.0|
|Same revenue: flat (21.5%)|0.6|2.9|3.9|$653,908|0.1|23.3|$61,061|$80,906|100.0|
|Same revenue: rising 8 points (2.5%)|0.5|2.1|3.1|$673,573|0.1|20.9|$68,366|$86,153|100.0|
|Same revenue: capped at 25% (15.7%)|0.5|2.6|3.7|$661,921|0.1|22.5|$63,492|$82,657|100.0|
|Same revenue: businesses only (42.5%)|0.7|4.5 (worse)|5.1 (worse)|$618,431 (worse)|0.1|26.7|$50,984|$73,695|100.0|
|Same revenue: people only (16.6%)|0.5|2.1|3.2|$679,037|0.1|20.8|$69,277|$86,825|100.0|

## Full-coverage design, paid for by new money, fully backed: Stress, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|23.9|48.2|27.5|$275,157|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.5|3.2|4.0|$607,938|0.1|27.9|$52,139|$71,342|100.0|
|No fee|0.4|1.7 (better)|2.7 (better)|$713,251 (better)|0.1|0.0|$78,376|$95,527|100.0|
|Flat 4%|0.4|1.9 (better)|2.9 (better)|$694,291 (better)|0.1|4.6|$73,627|$91,193|100.0|
|Flat 8%|0.4|2.1 (better)|3.2|$675,475 (better)|0.1|9.3|$68,879|$86,881|100.0|
|Flat 12%|0.5|2.4|3.4|$656,497 (better)|0.1|14.0|$64,129|$82,590|100.0|
|Flat 16%|0.5|2.7|3.7|$637,784 (better)|0.1|18.8|$59,371|$78,320|100.0|
|Flat 20%|0.5|3.2|4.1|$619,413|0.1|23.8|$54,614|$74,078|100.0|
|Flat 30%|0.7|5.0 (worse)|5.1 (worse)|$575,222 (worse)|0.1|36.7|$42,756|$63,625|100.0|
|Flat 40%|1.0|8.0 (worse)|6.7 (worse)|$532,493 (worse)|0.1|50.5|$31,168|$53,540|100.0|
|Flat 60%|2.4 (worse)|16.5 (worse)|11.1 (worse)|$455,153 (worse)|0.1|79.4|$11,720|$35,777|100.0|
|Example, rising 2 points|0.5|3.1|4.0|$618,104|0.1|24.6|$54,564|$73,767|100.0|
|Example, rising 3 points|0.5|3.1|4.0|$612,858|0.1|26.3|$53,351|$72,554|100.0|
|Example, rising 8 points|0.6|3.4|4.2|$588,214 (worse)|0.1|34.3|$47,331|$66,534|100.0|
|Starts at 0%, rising 4 points|0.4|1.8 (better)|2.8 (better)|$685,605 (better)|0.1|7.4|$72,499|$89,650|100.0|
|Example, capped at 20%|0.5|3.1|4.0|$623,231 (better)|0.1|23.0|$55,744|$74,946|100.0|
|Example, capped at 30%|0.5|3.2|4.0|$614,019|0.1|26.0|$53,565|$72,768|100.0|
|Example, capped at 40%|0.5|3.2|4.0|$608,787|0.1|27.7|$52,316|$71,519|100.0|
|Same revenue: flat (24.1%)|0.6|3.8|4.5|$600,641|0.1|29.0|$49,684|$69,712|100.0|
|Same revenue: rising 8 points (11.3%)|0.5|2.6|3.6|$614,175|0.1|26.9|$54,508|$72,882|100.0|
|Same revenue: capped at 25% (22.2%)|0.6|3.7|4.4|$602,919|0.1|28.7|$50,460|$70,217|100.0|
|Same revenue: businesses only (42.0%)|0.8|6.2 (worse)|5.8 (worse)|$574,943 (worse)|0.1|32.7|$41,769|$64,440|100.0|
|Same revenue: people only (26.5%)|0.5|2.4|3.4|$625,790 (better)|0.1|25.7|$58,237|$75,386|100.0|

## Full-coverage design, paid for by new money, half backed: Reference, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|20.3|36.4|25.1|$224,185|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.5|4.1|4.8|$360,008|20.0|21.4|$52,215|$71,337|100.0|
|No fee|0.5|3.3|4.1|$389,792 (better)|18.5 (better)|0.0|$70,000|$87,930|100.0|
|Flat 4%|0.5|3.5|4.3|$383,263 (better)|18.8 (better)|4.5|$65,849|$84,157|100.0|
|Flat 8%|0.5|3.7|4.5|$376,810 (better)|19.2|9.0|$61,720|$80,424|100.0|
|Flat 12%|0.5|3.9|4.7|$370,294|19.5|13.7|$57,618|$76,737|100.0|
|Flat 16%|0.5|4.2|4.9|$363,993|19.8|18.4|$53,529|$73,085|100.0|
|Flat 20%|0.6|4.6|5.2|$357,885|20.2|23.2|$49,475|$69,486|100.0|
|Flat 30%|0.6|5.8 (worse)|6.0 (worse)|$343,425 (worse)|21.0 (worse)|35.5|$39,507|$60,744|100.0|
|Flat 40%|0.7|7.5 (worse)|6.9 (worse)|$330,251 (worse)|21.6 (worse)|48.5|$29,968|$52,499|100.0|
|Flat 60%|1.1|12.1 (worse)|9.0 (worse)|$312,728 (worse)|20.3|74.4|$14,124|$38,337|100.0|
|Example, rising 2 points|0.5|4.0|4.8|$365,149|19.7|17.5|$54,909|$74,030|100.0|
|Example, rising 3 points|0.5|4.0|4.8|$362,582|19.9|19.5|$53,560|$72,682|100.0|
|Example, rising 8 points|0.5|4.3|5.0|$351,682|20.4|27.8|$47,645|$66,771|100.0|
|Starts at 0%, rising 4 points|0.5|3.4|4.2|$377,640 (better)|19.0|8.3|$63,826|$81,760|100.0|
|Example, capped at 20%|0.5|4.1|4.8|$364,336|19.8|18.3|$54,381|$73,502|100.0|
|Example, capped at 30%|0.5|4.1|4.8|$362,668|19.9|19.6|$53,493|$72,614|100.0|
|Example, capped at 40%|0.5|4.1|4.8|$361,249|19.9|20.6|$52,778|$71,900|100.0|
|Same revenue: flat (19.3%)|0.6|4.5|5.2|$358,966|20.1|22.3|$50,192|$70,121|100.0|
|Same revenue: rising 8 points (4.8%)|0.5|3.8|4.6|$360,422|19.9|20.7|$53,836|$72,232|100.0|
|Same revenue: capped at 25% (14.8%)|0.5|4.3|5.0|$359,707|20.0|21.9|$51,354|$70,778|100.0|
|Same revenue: businesses only (34.0%)|0.6|5.2 (worse)|5.6|$352,907|21.0 (worse)|24.0|$45,706|$67,461|100.0|
|Same revenue: people only (19.2%)|0.5|3.8|4.6|$363,043|19.7|20.5|$55,089|$73,029|100.0|

## Full-coverage design, paid for by new money, half backed: Adverse, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.6|4.6|5.3|$324,568|22.3|21.3|$50,440|$69,554|100.0|
|No fee|0.5|3.6|4.4|$351,984 (better)|20.4 (better)|0.0|$67,737|$85,675|100.0|
|Flat 4%|0.5|3.8|4.6|$345,863 (better)|20.8 (better)|4.5|$63,673|$81,984|100.0|
|Flat 8%|0.5|4.1|4.9|$339,888 (better)|21.2 (better)|9.2|$59,628|$78,332|100.0|
|Flat 12%|0.6|4.4|5.1|$333,994|21.6|13.8|$55,609|$74,726|100.0|
|Flat 16%|0.6|4.7|5.4|$328,298|22.1|18.6|$51,617|$71,168|100.0|
|Flat 20%|0.6|5.1|5.8|$322,876|22.5|23.4|$47,663|$67,666|100.0|
|Flat 30%|0.7|6.6 (worse)|6.7 (worse)|$309,579 (worse)|23.7 (worse)|36.0|$37,942|$59,171|100.0|
|Flat 40%|0.8|8.8 (worse)|7.7 (worse)|$297,618 (worse)|24.7 (worse)|49.1|$28,672|$51,204|100.0|
|Flat 60%|1.4|14.9 (worse)|10.2 (worse)|$280,357 (worse)|24.1 (worse)|75.2|$13,229|$37,472|100.0|
|Example, rising 2 points|0.6|4.5|5.2|$329,241|22.0|17.6|$53,015|$72,131|100.0|
|Example, rising 3 points|0.6|4.5|5.3|$326,871|22.1|19.5|$51,725|$70,840|100.0|
|Example, rising 8 points|0.6|4.8|5.6|$317,035|23.0|27.6|$46,066|$65,177|100.0|
|Starts at 0%, rising 4 points|0.5|3.8|4.6|$340,546 (better)|21.0 (better)|8.2|$61,783|$79,717|100.0|
|Example, capped at 20%|0.6|4.6|5.3|$328,568|22.0|18.4|$52,485|$71,601|100.0|
|Example, capped at 30%|0.6|4.6|5.3|$326,955|22.1|19.6|$51,646|$70,760|100.0|
|Example, capped at 40%|0.6|4.6|5.3|$325,672|22.2|20.6|$50,972|$70,086|100.0|
|Same revenue: flat (19.0%)|0.6|5.0|5.7|$324,291|22.4|22.2|$48,696|$68,577|100.0|
|Same revenue: rising 8 points (5.1%)|0.6|4.3|5.1|$324,629|22.3|20.7|$51,893|$70,300|100.0|
|Same revenue: capped at 25% (14.6%)|0.6|4.8|5.5|$324,584|22.3|21.8|$49,697|$69,093|100.0|
|Same revenue: businesses only (32.5%)|0.6|5.7 (worse)|6.1|$320,074|23.2|23.5|$44,964|$66,520|100.0|
|Same revenue: people only (20.0%)|0.6|4.3|5.1|$326,732|22.0|20.5|$53,041|$70,967|100.0|

## Full-coverage design, paid for by new money, half backed: Stress, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.6|5.2|5.9|$310,110|23.3|28.1|$41,479|$60,421|100.0|
|No fee|0.5|3.2 (better)|4.3 (better)|$341,943 (better)|20.5 (better)|0.0|$62,486|$79,375|100.0|
|Flat 4%|0.5|3.5 (better)|4.5 (better)|$335,837 (better)|20.9 (better)|4.9|$58,521|$75,821|100.0|
|Flat 8%|0.5|3.8 (better)|4.8 (better)|$330,015 (better)|21.4 (better)|9.9|$54,562|$72,298|100.0|
|Flat 12%|0.5|4.2 (better)|5.1|$324,291 (better)|21.9 (better)|15.0|$50,615|$68,814|100.0|
|Flat 16%|0.6|4.7|5.5|$318,724|22.4|20.2|$46,694|$65,378|100.0|
|Flat 20%|0.6|5.3|5.9|$313,339|22.9|25.5|$42,790|$61,989|100.0|
|Flat 30%|0.7|7.3 (worse)|6.9 (worse)|$300,294|24.3|39.3|$33,174|$53,774|100.0|
|Flat 40%|0.8|9.7 (worse)|8.1 (worse)|$288,900 (worse)|25.4 (worse)|53.8|$23,972|$46,059|100.0|
|Flat 60%|1.6 (worse)|17.2 (worse)|11.0 (worse)|$274,797 (worse)|24.0|82.0|$9,050|$32,549|100.0|
|Example, rising 2 points|0.6|5.1|5.8|$313,153|23.0|25.5|$43,105|$62,045|100.0|
|Example, rising 3 points|0.6|5.2|5.8|$311,606|23.1|26.8|$42,291|$61,232|100.0|
|Example, rising 8 points|0.6|5.5|6.1|$304,715|24.0|33.3|$38,258|$57,207|100.0|
|Starts at 0%, rising 4 points|0.5|3.4 (better)|4.4 (better)|$333,523 (better)|21.1 (better)|6.3|$58,247|$75,139|100.0|
|Example, capped at 20%|0.6|5.1|5.8|$314,493|22.9|24.3|$43,848|$62,786|100.0|
|Example, capped at 30%|0.6|5.2|5.8|$311,934|23.1|26.7|$42,390|$61,331|100.0|
|Example, capped at 40%|0.6|5.2|5.9|$310,331|23.3|27.9|$41,592|$60,534|100.0|
|Same revenue: flat (22.4%)|0.6|5.7|6.1|$310,254|23.3|28.7|$40,497|$60,013|100.0|
|Same revenue: rising 8 points (13.2%)|0.6|4.8|5.7|$309,942|23.4|27.7|$42,365|$60,721|100.0|
|Same revenue: capped at 25% (20.3%)|0.6|5.6|6.0|$310,298|23.3|28.4|$40,958|$60,202|100.0|
|Same revenue: businesses only (33.2%)|0.6|6.3 (worse)|6.4|$307,728|23.6|30.1|$37,760|$58,838|100.0|
|Same revenue: people only (33.5%)|0.6|4.6|5.5|$311,879|23.3|26.5|$44,978|$61,879|100.0|

## Full-coverage design, paid for by new money, not backed: Reference, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|20.3|36.4|25.1|$224,185|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.5|4.5|5.2|$318,241|38.8|21.4|$45,703|$64,626|100.0|
|No fee|0.5|3.6|4.3|$339,919 (better)|35.9 (better)|0.0|$61,395|$79,107|100.0|
|Flat 4%|0.5|3.8|4.5|$334,987 (better)|36.5 (better)|4.7|$57,652|$75,745|100.0|
|Flat 8%|0.5|4.0|4.7|$330,212 (better)|37.1 (better)|9.4|$53,941|$72,433|100.0|
|Flat 12%|0.5|4.3|5.0|$325,690|37.7 (better)|14.3|$50,260|$69,171|100.0|
|Flat 16%|0.5|4.6|5.3|$321,310|38.3|19.2|$46,612|$65,962|100.0|
|Flat 20%|0.5|5.0|5.6|$317,078|39.0|24.1|$43,003|$62,813|100.0|
|Flat 30%|0.6|6.3 (worse)|6.4 (worse)|$307,007 (worse)|40.5 (worse)|37.0|$34,145|$55,203|100.0|
|Flat 40%|0.7|8.0 (worse)|7.2 (worse)|$298,218 (worse)|41.6 (worse)|50.4|$25,735|$48,112|100.0|
|Flat 60%|1.1|12.6 (worse)|9.2 (worse)|$286,524 (worse)|39.3|76.4|$11,867|$35,989|100.0|
|Example, rising 2 points|0.5|4.4|5.1|$321,964|38.2|17.8|$47,973|$66,890|100.0|
|Example, rising 3 points|0.5|4.4|5.1|$320,147|38.5|19.6|$46,836|$65,755|100.0|
|Example, rising 8 points|0.5|4.7|5.4|$312,309|39.8 (worse)|27.4|$41,861|$60,796|100.0|
|Starts at 0%, rising 4 points|0.5|3.7|4.5|$330,626 (better)|37.0 (better)|7.9|$56,066|$73,789|100.0|
|Example, capped at 20%|0.5|4.5|5.2|$321,380|38.4|18.6|$47,507|$66,425|100.0|
|Example, capped at 30%|0.5|4.5|5.2|$320,117|38.5|19.8|$46,770|$65,689|100.0|
|Example, capped at 40%|0.5|4.5|5.2|$319,136|38.7|20.7|$46,175|$65,096|100.0|
|Same revenue: flat (18.4%)|0.5|4.8|5.4|$318,813|38.7|22.1|$44,469|$64,089|100.0|
|Same revenue: rising 8 points (5.7%)|0.5|4.2|5.0|$317,607|39.0|20.9|$46,688|$64,969|100.0|
|Same revenue: capped at 25% (14.3%)|0.5|4.7|5.3|$318,536|38.8|21.8|$45,219|$64,390|100.0|
|Same revenue: businesses only (29.1%)|0.5|5.1|5.6|$317,545|39.1|22.9|$42,310|$63,234|100.0|
|Same revenue: people only (22.2%)|0.5|4.2|5.0|$318,751|38.8|20.7|$47,662|$65,402|100.0|

## Full-coverage design, paid for by new money, not backed: Adverse, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.6|5.1|6.0|$290,712|43.8|21.5|$43,590|$62,605|100.0|
|No fee|0.5|4.0 (better)|4.8 (better)|$309,180 (better)|39.7 (better)|0.0|$58,829|$76,608|100.0|
|Flat 4%|0.5|4.2|5.1|$304,944 (better)|40.6 (better)|4.8|$55,170|$73,335|100.0|
|Flat 8%|0.5|4.5|5.4|$300,893 (better)|41.4 (better)|9.6|$51,542|$70,112|100.0|
|Flat 12%|0.5|4.8|5.7|$297,030|42.3 (better)|14.5|$47,956|$66,951|100.0|
|Flat 16%|0.6|5.2|6.1|$293,238|43.1|19.5|$44,411|$63,848|100.0|
|Flat 20%|0.6|5.7|6.4|$289,660|44.0|24.6|$40,911|$60,811|100.0|
|Flat 30%|0.7|7.4 (worse)|7.4 (worse)|$280,935|46.2 (worse)|37.7|$32,356|$53,512|100.0|
|Flat 40%|0.8|9.6 (worse)|8.4 (worse)|$273,380 (worse)|48.1 (worse)|51.3|$24,293|$46,768|100.0|
|Flat 60%|1.4|15.6 (worse)|10.6 (worse)|$262,393 (worse)|46.9 (worse)|77.3|$11,036|$35,194|100.0|
|Example, rising 2 points|0.6|5.0|5.9|$293,927|43.0|18.0|$45,761|$64,766|100.0|
|Example, rising 3 points|0.6|5.0|5.9|$292,316|43.4|19.8|$44,672|$63,682|100.0|
|Example, rising 8 points|0.6|5.5|6.4|$285,944|45.2 (worse)|27.3|$39,925|$58,961|100.0|
|Starts at 0%, rising 4 points|0.5|4.1|5.1|$301,424 (better)|41.3 (better)|7.7|$53,666|$71,467|100.0|
|Example, capped at 20%|0.6|5.1|5.9|$293,328|43.2|18.8|$45,305|$64,312|100.0|
|Example, capped at 30%|0.6|5.1|6.0|$292,394|43.4|19.9|$44,603|$63,613|100.0|
|Example, capped at 40%|0.6|5.1|6.0|$291,486|43.6|20.8|$44,037|$63,050|100.0|
|Same revenue: flat (18.0%)|0.6|5.5|6.2|$291,408|43.6|22.1|$42,638|$62,306|100.0|
|Same revenue: rising 8 points (6.0%)|0.5|4.8|5.8|$290,206|44.0|21.1|$44,336|$62,746|100.0|
|Same revenue: capped at 25% (14.2%)|0.6|5.3|6.2|$291,078|43.7|21.8|$43,207|$62,452|100.0|
|Same revenue: businesses only (27.8%)|0.6|5.8|6.4|$290,917|43.7|22.6|$41,052|$61,899|100.0|
|Same revenue: people only (23.5%)|0.6|4.9|5.9|$290,812|43.9|20.9|$45,132|$62,967|100.0|

## Full-coverage design, paid for by new money, not backed: Stress, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|0.6|6.1|6.7|$280,670|46.4|28.8|$36,109|$55,077|100.0|
|No fee|0.4|3.7 (better)|4.8 (better)|$300,200 (better)|40.9 (better)|0.0|$54,563|$71,440|100.0|
|Flat 4%|0.5|4.0 (better)|5.2 (better)|$296,394 (better)|41.8 (better)|5.2|$51,008|$68,306|100.0|
|Flat 8%|0.5|4.4 (better)|5.5 (better)|$292,763 (better)|42.8 (better)|10.4|$47,484|$65,223|100.0|
|Flat 12%|0.5|4.9 (better)|5.9|$289,226|43.7 (better)|15.8|$43,992|$62,196|100.0|
|Flat 16%|0.6|5.5|6.2|$285,827|44.7 (better)|21.2|$40,529|$59,225|100.0|
|Flat 20%|0.6|6.1|6.6|$282,419|45.7|26.8|$37,101|$56,314|100.0|
|Flat 30%|0.7|8.3 (worse)|7.7|$274,649|48.1 (worse)|41.0|$28,746|$49,354|100.0|
|Flat 40%|0.8|10.6 (worse)|8.8 (worse)|$267,973 (worse)|50.0 (worse)|55.8|$20,853|$42,921|100.0|
|Flat 60%|1.6 (worse)|17.9 (worse)|11.3 (worse)|$259,219 (worse)|47.2|83.3|$7,872|$31,317|100.0|
|Example, rising 2 points|0.6|6.0|6.6|$282,358|45.8|26.4|$37,454|$56,413|100.0|
|Example, rising 3 points|0.6|6.0|6.6|$281,486|46.1|27.6|$36,780|$55,743|100.0|
|Example, rising 8 points|0.6|6.6|7.1|$277,694|47.8 (worse)|33.5|$33,463|$52,448|100.0|
|Starts at 0%, rising 4 points|0.5|3.8 (better)|5.1 (better)|$295,071 (better)|42.3 (better)|5.9|$50,877|$67,775|100.0|
|Example, capped at 20%|0.6|6.0|6.5|$283,184|45.5|25.3|$38,062|$57,017|100.0|
|Example, capped at 30%|0.6|6.1|6.7|$281,620|46.1|27.4|$36,852|$55,815|100.0|
|Example, capped at 40%|0.6|6.1|6.7|$280,787|46.4|28.6|$36,201|$55,168|100.0|
|Same revenue: flat (21.7%)|0.6|6.5|6.8|$281,018|46.1|29.1|$35,650|$55,094|100.0|
|Same revenue: rising 8 points (14.0%)|0.6|5.8|6.7|$280,256|46.9|28.6|$36,446|$54,931|100.0|
|Same revenue: capped at 25% (19.9%)|0.6|6.4|6.8|$280,825|46.3|29.0|$35,874|$55,080|100.0|
|Same revenue: businesses only (29.8%)|0.6|6.6|6.8|$281,127|45.6|29.5|$34,744|$55,305|100.0|
|Same revenue: people only (40.0%)|0.6|6.0|6.7|$279,919|47.8 (worse)|27.9|$37,713|$54,676|100.0|

## Full-coverage design, paid for by a contribution: Reference, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|20.8|37.0|25.6|$224,623|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|2.6|23.4|20.4|$220,862|0.1|21.2|$61,514|$80,223|100.0|69|
|No fee|2.6|23.7|20.4|$220,007|0.2|0.0|$82,005|$99,504|100.0|74|
|Flat 4%|2.6|23.9|20.4|$220,119|0.1|4.3|$77,358|$95,241|100.0|73|
|Flat 8%|2.7|24.0|20.5|$220,205|0.1|8.6|$72,712|$90,996|100.0|72|
|Flat 12%|2.7|24.3|20.6|$220,372|0.1|12.9|$68,073|$86,778|100.0|71|
|Flat 16%|2.7|24.5 (worse)|20.7|$220,327|0.1|17.4|$63,427|$82,576|100.0|70|
|Flat 20%|2.7|24.8 (worse)|20.8|$220,252|0.1|21.9|$58,793|$78,405|100.0|69|
|Flat 30%|2.8|25.4 (worse)|21.0|$220,392|0.1|33.7|$47,233|$68,115|100.0|66|
|Flat 40%|2.9|25.4 (worse)|21.0|$221,283|0.1|46.2|$35,940|$58,193|100.0|61|
|Flat 60%|3.2|27.2 (worse)|21.4|$222,541|0.1|72.6|$16,549|$40,669|100.0|49|
|Example, rising 2 points|2.7|23.8|20.5|$220,679|0.1|17.1|$64,788|$83,495|100.0|70|
|Example, rising 3 points|2.6|23.6|20.4|$220,859|0.1|19.2|$63,149|$81,857|100.0|70|
|Example, rising 8 points|2.6|23.0|20.3|$220,987|0.1|27.9|$55,999|$74,710|100.0|68|
|Starts at 0%, rising 4 points|2.6|22.7|20.1|$220,796|0.2|8.8|$74,717|$92,219|100.0|72|
|Example, capped at 20%|2.7|24.2|20.6|$220,707|0.1|17.9|$64,217|$82,924|100.0|70|
|Example, capped at 30%|2.7|23.9|20.5|$220,857|0.1|19.3|$63,110|$81,817|100.0|70|
|Example, capped at 40%|2.6|23.6|20.4|$221,002|0.1|20.4|$62,217|$80,925|100.0|70|
|Same revenue: flat (20.4%)|2.7|24.8 (worse)|20.8|$220,238|0.1|22.4|$58,271|$77,937|100.0|69|
|Same revenue: rising 8 points (3.9%)|2.5|22.3 (better)|20.1|$221,230|0.2|20.4|$63,979|$81,860|100.0|70|
|Same revenue: capped at 25% (15.2%)|2.7|24.4|20.6|$220,650|0.1|21.7|$60,297|$79,359|100.0|69|
|Same revenue: businesses only (39.4%)|2.9|26.5 (worse)|21.3|$219,665|0.1|25.2|$49,946|$72,116|100.0|66|
|Same revenue: people only (17.2%)|2.6|22.8|20.1|$221,152|0.2|20.2|$65,471|$82,974|100.0|70|

## Full-coverage design, paid for by a contribution: Adverse, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|21.7|45.2|26.5|$203,351|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|3.3|41.5|22.3|$201,442|0.1|21.2|$59,551|$78,298|100.0|78|
|No fee|3.3|43.0 (worse)|22.4|$198,699|0.1|0.0|$79,171|$96,706|100.0|81|
|Flat 4%|3.3|43.0 (worse)|22.5|$199,185|0.1|4.3|$74,696|$92,615|100.0|81|
|Flat 8%|3.3|43.1 (worse)|22.5|$199,572|0.1|8.6|$70,229|$88,548|100.0|80|
|Flat 12%|3.3|43.1 (worse)|22.5|$199,935|0.1|13.0|$65,762|$84,502|100.0|79|
|Flat 16%|3.4|43.2 (worse)|22.6|$200,463|0.1|17.5|$61,289|$80,472|100.0|78|
|Flat 20%|3.4|43.2 (worse)|22.6|$200,937|0.1|22.1|$56,825|$76,470|100.0|77|
|Flat 30%|3.5|43.2 (worse)|22.7|$201,696|0.1|33.9|$45,682|$66,591|100.0|74|
|Flat 40%|3.5|42.6 (worse)|22.5|$203,064|0.1|46.5|$34,797|$57,063|100.0|70|
|Flat 60%|3.8|41.1|22.6|$206,408|0.1|72.9|$16,051|$40,144|100.0|58|
|Example, rising 2 points|3.3|42.3|22.4|$200,813|0.1|17.1|$62,646|$81,390|100.0|79|
|Example, rising 3 points|3.3|41.9|22.4|$201,188|0.1|19.2|$61,096|$79,842|100.0|78|
|Example, rising 8 points|3.3|41.0|22.3|$202,161|0.1|27.9|$54,306|$73,056|100.0|76|
|Starts at 0%, rising 4 points|3.2|41.4|22.2|$200,331|0.1|8.7|$72,265|$89,807|100.0|80|
|Example, capped at 20%|3.3|42.9 (worse)|22.5|$200,716|0.1|17.9|$62,080|$80,823|100.0|78|
|Example, capped at 30%|3.3|42.4|22.4|$201,085|0.1|19.3|$61,039|$79,784|100.0|78|
|Example, capped at 40%|3.3|41.9|22.4|$201,364|0.1|20.4|$60,205|$78,951|100.0|78|
|Same revenue: flat (20.2%)|3.4|43.2 (worse)|22.6|$200,955|0.1|22.3|$56,606|$76,274|100.0|77|
|Same revenue: rising 8 points (4.1%)|3.2|40.5|22.2|$201,698|0.1|20.4|$61,855|$79,795|100.0|78|
|Same revenue: capped at 25% (15.1%)|3.4|42.8 (worse)|22.5|$201,116|0.1|21.7|$58,418|$77,503|100.0|78|
|Same revenue: businesses only (38.3%)|3.5|44.2 (worse)|22.9|$200,101|0.1|24.8|$49,321|$71,349|100.0|75|
|Same revenue: people only (17.7%)|3.2|41.3|22.3|$201,416|0.1|20.2|$63,212|$80,757|100.0|78|

## Full-coverage design, paid for by a contribution: Stress, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|21.7|45.2|26.5|$203,351|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|3.4|44.7|22.7|$198,532|0.1|27.7|$48,194|$67,302|100.0|76|
|No fee|3.2|45.6|22.4|$196,584|0.1|0.0|$71,921|$88,982|100.0|81|
|Flat 4%|3.3|45.6|22.5|$196,700|0.1|4.7|$67,571|$85,045|100.0|80|
|Flat 8%|3.3|45.6|22.6|$196,870|0.1|9.5|$63,211|$81,118|100.0|79|
|Flat 12%|3.3|45.6|22.7|$197,031|0.1|14.3|$58,839|$77,204|100.0|78|
|Flat 16%|3.4|45.6|22.7|$197,211|0.1|19.2|$54,456|$73,306|100.0|77|
|Flat 20%|3.4|45.6|22.8|$197,442|0.1|24.3|$50,079|$69,438|100.0|76|
|Flat 30%|3.5|45.2|22.8|$198,404|0.1|37.4|$39,181|$59,923|100.0|73|
|Flat 40%|3.6|44.3|22.7|$200,204|0.1|51.5|$28,671|$50,807|100.0|68|
|Flat 60%|3.9|41.8 (better)|23.0|$205,366|0.1|80.0|$11,045|$34,451|100.0|53|
|Example, rising 2 points|3.4|45.1|22.7|$197,875|0.1|24.8|$50,224|$69,329|100.0|76|
|Example, rising 3 points|3.4|44.9|22.7|$198,234|0.1|26.3|$49,208|$68,315|100.0|76|
|Example, rising 8 points|3.4|44.2|22.6|$199,103|0.1|33.5|$44,192|$63,304|100.0|74|
|Starts at 0%, rising 4 points|3.2|44.4|22.3|$197,687|0.1|6.8|$66,988|$84,054|100.0|80|
|Example, capped at 20%|3.4|45.6|22.8|$197,482|0.1|23.3|$51,195|$70,298|100.0|76|
|Example, capped at 30%|3.4|45.2|22.7|$198,015|0.1|26.0|$49,384|$68,490|100.0|76|
|Example, capped at 40%|3.4|44.7|22.7|$198,496|0.1|27.5|$48,340|$67,447|100.0|76|
|Same revenue: flat (23.4%)|3.4|45.6|22.8|$197,680|0.1|28.6|$46,388|$66,198|100.0|75|
|Same revenue: rising 8 points (12.2%)|3.3|43.9|22.5|$199,102|0.1|27.0|$49,931|$68,327|100.0|76|
|Same revenue: capped at 25% (21.3%)|3.4|45.6|22.8|$197,729|0.1|28.3|$47,092|$66,620|100.0|75|
|Same revenue: businesses only (39.1%)|3.6|46.1 (worse)|23.0|$197,343|0.1|31.4|$40,557|$62,581|100.0|73|
|Same revenue: people only (28.1%)|3.3|44.4|22.5|$198,523|0.1|25.7|$53,573|$70,639|100.0|77|

## Full-coverage design, paid for by a contribution: Reference, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|20.7|33.9|24.4|$404,905|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|1.7|14.8|14.3|$422,545|0.1|22.0|$65,471|$84,103|100.0|63|
|No fee|1.7|14.5|14.1|$426,102|0.1|0.0|$88,371|$105,798|100.0|68|
|Flat 4%|1.7|14.7|14.2|$425,485|0.1|4.2|$83,370|$101,179|100.0|67|
|Flat 8%|1.7|14.9|14.4|$425,088|0.1|8.4|$78,375|$96,585|100.0|66|
|Flat 12%|1.8|15.3|14.6|$424,533|0.1|12.7|$73,389|$92,019|100.0|65|
|Flat 16%|1.8|15.6|14.8|$423,734|0.1|17.1|$68,403|$87,475|100.0|64|
|Flat 20%|1.9|16.0 (worse)|15.0|$422,817|0.1|21.5|$63,423|$82,960|100.0|63|
|Flat 30%|2.0|17.0 (worse)|15.5 (worse)|$420,576|0.1|33.0|$51,012|$71,823|100.0|59|
|Flat 40%|2.2|17.9 (worse)|15.9 (worse)|$419,059|0.1|45.4|$38,831|$61,044|100.0|55|
|Flat 60%|2.7|20.7 (worse)|17.3 (worse)|$418,985|0.1|71.6|$17,928|$42,185|100.0|44|
|Example, rising 2 points|1.8|15.0|14.4|$423,463|0.1|17.4|$69,425|$88,056|100.0|64|
|Example, rising 3 points|1.8|14.9|14.3|$422,911|0.1|19.7|$67,445|$86,077|100.0|64|
|Example, rising 8 points|1.7|14.6|14.2|$421,858|0.1|29.4|$58,880|$77,513|100.0|61|
|Starts at 0%, rising 4 points|1.6|13.9|13.7|$424,004|0.1|9.8|$79,601|$97,030|100.0|66|
|Example, capped at 20%|1.8|15.4|14.6|$424,219|0.1|18.2|$68,791|$87,421|100.0|64|
|Example, capped at 30%|1.8|15.1|14.5|$423,597|0.1|19.7|$67,456|$86,087|100.0|64|
|Example, capped at 40%|1.8|14.9|14.4|$422,903|0.1|21.0|$66,359|$84,990|100.0|63|
|Same revenue: flat (21.7%)|1.9|16.2 (worse)|15.0|$422,456|0.1|23.4|$61,339|$81,078|100.0|62|
|Same revenue: rising 8 points (2.7%)|1.6|13.7 (better)|13.7|$423,081|0.1|20.9|$68,608|$86,295|100.0|64|
|Same revenue: capped at 25% (15.8%)|1.8|15.7|14.8|$423,287|0.1|22.6|$63,906|$82,960|100.0|63|
|Same revenue: businesses only (43.1%)|2.2|18.6 (worse)|16.3 (worse)|$418,470|0.1|27.0|$50,635|$73,260|100.0|59|
|Same revenue: people only (16.4%)|1.7|14.1|13.9|$423,177|0.1|20.8|$69,907|$87,336|100.0|64|

## Full-coverage design, paid for by a contribution: Adverse, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|24.5|48.9|28.0|$275,733|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|3.3|38.8|20.6|$308,789|0.1|21.9|$63,453|$82,139|100.0|77|
|No fee|3.3|39.5|20.7|$306,980|0.1|0.0|$85,454|$102,935|100.0|81|
|Flat 4%|3.3|39.6|20.8|$307,274|0.1|4.2|$80,625|$98,489|100.0|81|
|Flat 8%|3.4|39.8 (worse)|20.8|$307,600|0.1|8.5|$75,804|$94,067|100.0|80|
|Flat 12%|3.4|40.1 (worse)|20.9|$307,687|0.1|12.8|$70,985|$89,667|100.0|79|
|Flat 16%|3.5|40.4 (worse)|21.0|$307,656|0.1|17.2|$66,164|$85,286|100.0|78|
|Flat 20%|3.5|40.7 (worse)|21.1|$307,473|0.1|21.7|$61,347|$80,933|100.0|77|
|Flat 30%|3.7|41.6 (worse)|21.3|$306,866|0.1|33.3|$49,344|$70,197|100.0|74|
|Flat 40%|3.8|42.2 (worse)|21.4|$306,656|0.1|45.7|$37,573|$59,813|100.0|70|
|Flat 60%|4.3|42.3 (worse)|22.0 (worse)|$308,283|0.1|72.0|$17,352|$41,586|100.0|59|
|Example, rising 2 points|3.4|39.4|20.7|$308,473|0.1|17.4|$67,203|$85,888|100.0|78|
|Example, rising 3 points|3.4|39.1|20.7|$308,596|0.1|19.7|$65,324|$84,009|100.0|78|
|Example, rising 8 points|3.4|38.7|20.7|$308,765|0.1|29.4|$57,146|$75,835|100.0|76|
|Starts at 0%, rising 4 points|3.2|38.0|20.4|$308,374|0.1|9.7|$77,109|$94,594|100.0|80|
|Example, capped at 20%|3.4|40.2 (worse)|20.9|$307,987|0.1|18.2|$66,540|$85,223|100.0|78|
|Example, capped at 30%|3.4|39.7|20.8|$308,362|0.1|19.7|$65,292|$83,976|100.0|78|
|Example, capped at 40%|3.4|39.2|20.7|$308,539|0.1|21.0|$64,274|$82,959|100.0|78|
|Same revenue: flat (21.4%)|3.6|40.8 (worse)|21.1|$307,446|0.1|23.3|$59,670|$79,423|100.0|77|
|Same revenue: rising 8 points (2.7%)|3.2|37.6 (better)|20.4|$309,105|0.1|21.0|$66,541|$84,289|100.0|78|
|Same revenue: capped at 25% (15.7%)|3.5|40.4 (worse)|21.0|$307,923|0.1|22.5|$61,971|$81,059|100.0|77|
|Same revenue: businesses only (41.8%)|3.8|42.9 (worse)|21.7 (worse)|$303,875|0.1|26.4|$50,254|$72,731|100.0|74|
|Same revenue: people only (16.8%)|3.3|38.3|20.5|$309,162|0.1|20.9|$67,568|$85,055|100.0|78|

## Full-coverage design, paid for by a contribution: Stress, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|24.5|48.9|28.0|$275,733|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|3.8|44.1|21.7|$297,801|0.1|28.0|$50,791|$69,915|100.0|76|
|No fee|3.5|43.9|21.3|$297,316|0.1|0.0|$76,409|$93,488|100.0|81|
|Flat 4%|3.6|44.0|21.4|$297,306|0.1|4.6|$71,778|$89,270|100.0|80|
|Flat 8%|3.6|44.2|21.5|$297,324|0.1|9.3|$67,144|$85,069|100.0|79|
|Flat 12%|3.7|44.4|21.6|$297,336|0.1|14.1|$62,503|$80,885|100.0|78|
|Flat 16%|3.7|44.6|21.7|$297,382|0.1|18.9|$57,853|$76,720|100.0|77|
|Flat 20%|3.8|44.9|21.8|$297,343|0.1|23.9|$53,203|$72,581|100.0|76|
|Flat 30%|4.0|45.4 (worse)|22.0|$296,780|0.1|36.8|$41,631|$62,401|100.0|73|
|Flat 40%|4.1|45.7 (worse)|22.1|$296,733|0.1|50.7|$30,378|$52,612|100.0|69|
|Flat 60%|4.7|45.1 (worse)|22.9 (worse)|$298,452|0.0|79.5|$11,545|$35,369|100.0|54|
|Example, rising 2 points|3.8|44.4|21.7|$297,636|0.1|24.7|$53,153|$72,274|100.0|76|
|Example, rising 3 points|3.8|44.2|21.7|$297,644|0.1|26.3|$51,970|$71,093|100.0|76|
|Example, rising 8 points|3.8|44.1|21.7|$297,811|0.1|34.3|$46,135|$65,261|100.0|74|
|Starts at 0%, rising 4 points|3.5|42.9 (better)|21.2|$298,222|0.1|7.4|$70,696|$87,779|100.0|80|
|Example, capped at 20%|3.8|44.8|21.8|$297,471|0.1|23.1|$54,315|$73,434|100.0|76|
|Example, capped at 30%|3.8|44.5|21.7|$297,574|0.1|26.1|$52,186|$71,308|100.0|76|
|Example, capped at 40%|3.8|44.2|21.7|$297,755|0.1|27.7|$50,964|$70,087|100.0|76|
|Same revenue: flat (24.0%)|3.9|45.1 (worse)|21.9|$297,113|0.1|29.0|$48,495|$68,421|100.0|75|
|Same revenue: rising 8 points (11.4%)|3.7|43.3|21.5|$298,391|0.1|27.0|$52,989|$71,310|100.0|76|
|Same revenue: capped at 25% (22.1%)|3.9|45.1|21.9|$297,280|0.1|28.7|$49,231|$68,889|100.0|75|
|Same revenue: businesses only (41.4%)|4.1|46.4 (worse)|22.4|$294,426|0.1|32.4|$41,175|$63,599|100.0|72|
|Same revenue: people only (26.9%)|3.6|43.5|21.4|$298,713|0.1|25.8|$56,704|$73,787|100.0|77|

## Opt-in design, paid for by new money, fully backed: Reference, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|20.3|36.4|25.1|$224,185|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|8.1|16.1|14.3|$323,327|0.1|18.8|$23,954|$38,063|81.9|
|No fee|7.2|14.1 (better)|13.2 (better)|$340,351 (better)|0.1|0.0|$31,110|$45,137|83.6|
|Flat 4%|7.4|14.6 (better)|13.5|$335,715 (better)|0.1|5.0|$29,125|$43,220|83.3|
|Flat 8%|7.7|15.2|13.8|$331,216|0.1|10.0|$27,209|$41,365|83.0|
|Flat 12%|8.0|15.8|14.2|$326,558|0.1|15.1|$25,303|$39,499|82.6|
|Flat 16%|8.2|16.5|14.5|$322,202|0.1|20.2|$23,464|$37,718|82.3|
|Flat 20%|8.5|17.1 (worse)|14.9|$317,958|0.1|25.4|$21,673|$35,995|82.0|
|Flat 30%|9.2 (worse)|18.8 (worse)|15.7 (worse)|$307,779 (worse)|0.1|38.5|$17,345|$31,856|81.7|
|Flat 40%|9.8 (worse)|20.4 (worse)|16.5 (worse)|$298,690 (worse)|0.1|51.7|$13,467|$28,159|81.9|
|Flat 60%|11.0 (worse)|23.3 (worse)|18.1 (worse)|$281,424 (worse)|0.1|77.3|$6,383|$20,984|82.3|
|Example, rising 2 points|8.0|16.0|14.3|$325,124|0.1|17.0|$24,652|$38,815|82.3|
|Example, rising 3 points|8.0|16.0|14.3|$324,323|0.1|17.9|$24,314|$38,456|82.2|
|Example, rising 8 points|8.2|16.5|14.5|$319,252|0.1|21.2|$22,503|$36,378|80.2|
|Starts at 0%, rising 4 points|7.3|14.3 (better)|13.3 (better)|$337,017 (better)|0.1|4.3|$29,564|$43,533|83.2|
|Example, capped at 20%|8.0|16.0|14.3|$324,386|0.1|17.3|$24,471|$38,594|82.0|
|Example, capped at 30%|8.0|16.1|14.3|$324,011|0.1|17.9|$24,248|$38,364|82.0|
|Example, capped at 40%|8.0|16.1|14.3|$323,657|0.1|18.4|$24,084|$38,197|82.0|
|Same revenue: flat (15.1%)|8.2|16.3|14.5|$323,171|0.1|19.1|$23,860|$38,100|82.3|
|Same revenue: rising 8 points (10.3%)|8.1|16.3|14.4|$321,064|0.1|19.2|$23,210|$37,069|80.4|
|Same revenue: capped at 25% (13.1%)|8.1|16.3|14.4|$323,007|0.1|19.0|$23,829|$37,958|81.9|
|Same revenue: businesses only (20.6%)|8.3|16.7|14.6|$323,483|0.1|19.2|$23,825|$38,345|83.4|
|Same revenue: people only (51.3%)|8.4|16.9|14.7|$311,230 (worse)|0.1|21.1|$20,944|$33,510|72.4|

## Opt-in design, paid for by new money, fully backed: Adverse, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|10.7|26.3|16.5|$275,574|0.1|17.9|$16,193|$27,275|69.1|
|No fee|9.7|24.3 (better)|15.4 (better)|$285,668|0.1|0.0|$20,532|$31,694|70.7|
|Flat 4%|10.0|25.0 (better)|15.8|$282,552|0.1|5.2|$19,206|$30,351|70.2|
|Flat 8%|10.3|25.6|16.1|$279,586|0.1|10.4|$17,944|$29,076|69.8|
|Flat 12%|10.6|26.2|16.4|$276,841|0.1|15.6|$16,761|$27,887|69.4|
|Flat 16%|10.9|26.7|16.7|$274,149|0.1|20.9|$15,614|$26,734|69.2|
|Flat 20%|11.1|27.3 (worse)|17.0|$271,409|0.1|26.1|$14,494|$25,612|69.0|
|Flat 30%|11.8 (worse)|28.6 (worse)|17.7 (worse)|$265,155 (worse)|0.1|39.2|$11,824|$22,952|68.7|
|Flat 40%|12.4 (worse)|30.0 (worse)|18.4 (worse)|$258,523 (worse)|0.1|52.3|$9,292|$20,424|68.8|
|Flat 60%|13.8 (worse)|32.8 (worse)|19.9 (worse)|$245,434 (worse)|0.0|77.9|$4,345|$15,187|68.8|
|Example, rising 2 points|10.6|26.2|16.4|$276,221|0.1|16.8|$16,478|$27,584|69.3|
|Example, rising 3 points|10.6|26.3|16.5|$275,904|0.1|17.3|$16,337|$27,432|69.2|
|Example, rising 8 points|10.7|26.4|16.6|$274,326|0.1|19.6|$15,694|$26,724|68.7|
|Starts at 0%, rising 4 points|9.8|24.5 (better)|15.5|$284,072|0.1|2.6|$19,798|$30,897|70.2|
|Example, capped at 20%|10.6|26.3|16.5|$276,074|0.1|17.0|$16,416|$27,509|69.2|
|Example, capped at 30%|10.7|26.3|16.5|$275,873|0.1|17.4|$16,315|$27,403|69.1|
|Example, capped at 40%|10.7|26.3|16.5|$275,713|0.1|17.7|$16,243|$27,328|69.1|
|Same revenue: flat (13.8%)|10.7|26.4|16.5|$275,631|0.1|18.0|$16,227|$27,349|69.3|
|Same revenue: rising 8 points (10.7%)|10.7|26.2|16.5|$275,173|0.1|18.0|$16,044|$27,072|68.7|
|Same revenue: capped at 25% (12.6%)|10.7|26.4|16.5|$275,552|0.1|18.0|$16,187|$27,276|69.1|
|Same revenue: businesses only (17.3%)|10.8|26.7|16.6|$275,778|0.1|18.1|$16,280|$27,477|69.7|

## Opt-in design, paid for by new money, fully backed: Stress, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|17.0|37.1|22.2|$232,181|0.0|26.5|$5,352|$9,774|35.9|
|No fee|16.4|36.1 (better)|21.5|$237,129|0.0|0.0|$7,301|$11,894|36.1|
|Flat 4%|16.6|36.3|21.7|$236,033|0.0|5.7|$6,866|$11,421|36.0|
|Flat 8%|16.7|36.5|21.8|$234,876|0.0|11.5|$6,440|$10,957|36.0|
|Flat 12%|16.8|36.8|21.9|$233,799|0.0|17.2|$6,026|$10,504|35.9|
|Flat 16%|16.9|37.0|22.1|$232,838|0.0|22.9|$5,616|$10,056|35.9|
|Flat 20%|17.0|37.2|22.2|$231,793|0.0|28.6|$5,208|$9,614|35.9|
|Flat 30%|17.4|37.9|22.6|$229,026|0.0|42.7|$4,194|$8,528|35.9|
|Flat 40%|17.7|38.5 (worse)|22.9|$225,692|0.0|56.7|$3,181|$7,460|35.8|
|Flat 60%|18.5 (worse)|40.1 (worse)|23.7 (worse)|$219,176 (worse)|0.0|84.5|$1,150|$5,340|35.7|
|Example, rising 2 points|17.0|37.1|22.1|$232,254|0.0|26.1|$5,382|$9,804|35.9|
|Example, rising 3 points|17.0|37.1|22.2|$232,220|0.0|26.3|$5,367|$9,789|35.9|
|Example, rising 8 points|17.0|37.1|22.2|$231,979|0.0|27.2|$5,291|$9,710|35.9|
|Starts at 0%, rising 4 points|16.4|36.1 (better)|21.6|$236,890|0.0|0.9|$7,226|$11,814|36.1|
|Example, capped at 20%|17.0|37.1|22.1|$232,303|0.0|25.9|$5,396|$9,819|35.9|
|Example, capped at 30%|17.0|37.1|22.2|$232,224|0.0|26.3|$5,370|$9,792|35.9|
|Example, capped at 40%|17.0|37.1|22.2|$232,189|0.0|26.5|$5,354|$9,776|35.9|
|Same revenue: flat (18.6%)|17.0|37.1|22.2|$232,184|0.0|26.6|$5,351|$9,768|35.9|
|Same revenue: rising 8 points (17.4%)|17.0|37.1|22.1|$232,136|0.0|26.4|$5,349|$9,773|35.9|
|Same revenue: capped at 25% (18.4%)|17.0|37.1|22.2|$232,163|0.0|26.6|$5,345|$9,764|35.9|
|Same revenue: businesses only (20.5%)|17.0|37.2|22.2|$232,164|0.0|26.6|$5,359|$9,769|36.0|

## Opt-in design, paid for by new money, fully backed: Reference, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|20.2|33.3|23.9|$403,330|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|6.8|13.9|11.3|$612,814|0.1|19.1|$24,972|$39,191|81.8|
|No fee|5.9|11.8 (better)|10.0 (better)|$649,733 (better)|0.1|0.0|$32,842|$46,987|83.7|
|Flat 4%|6.1|12.4 (better)|10.3|$639,699 (better)|0.1|4.9|$30,710|$44,930|83.3|
|Flat 8%|6.4|12.9|10.7|$630,589|0.1|9.8|$28,666|$42,949|83.0|
|Flat 12%|6.7|13.5|11.1|$620,809|0.1|14.8|$26,638|$40,964|82.6|
|Flat 16%|6.9|14.1|11.5|$611,213|0.1|19.8|$24,693|$39,082|82.3|
|Flat 20%|7.2|14.7|11.9|$602,363|0.0|24.9|$22,800|$37,266|82.1|
|Flat 30%|8.0 (worse)|16.3 (worse)|12.8 (worse)|$581,578 (worse)|0.0|37.9|$18,233|$32,898|81.7|
|Flat 40%|8.6 (worse)|17.7 (worse)|13.7 (worse)|$563,230 (worse)|0.0|51.1|$14,143|$29,040|82.0|
|Flat 60%|9.9 (worse)|20.4 (worse)|15.4 (worse)|$528,200 (worse)|0.0|76.7|$6,770|$21,725|82.5|
|Example, rising 2 points|6.7|13.7|11.2|$617,180|0.1|17.0|$25,833|$40,119|82.3|
|Example, rising 3 points|6.8|13.8|11.2|$615,257|0.1|18.1|$25,416|$39,674|82.1|
|Example, rising 8 points|7.0|14.4|11.6|$602,869|0.1|22.0|$23,148|$37,067|79.6|
|Starts at 0%, rising 4 points|6.0|12.1 (better)|10.1 (better)|$641,015 (better)|0.1|5.0|$30,939|$45,015|83.2|
|Example, capped at 20%|6.8|13.8|11.2|$615,563|0.1|17.4|$25,613|$39,850|81.9|
|Example, capped at 30%|6.8|13.8|11.3|$614,494|0.1|18.1|$25,343|$39,572|81.9|
|Example, capped at 40%|6.8|13.8|11.3|$613,807|0.1|18.7|$25,139|$39,365|81.9|
|Same revenue: flat (15.7%)|6.9|14.1|11.5|$611,904|0.1|19.5|$24,826|$39,211|82.3|
|Same revenue: rising 8 points (10.0%)|6.9|14.1|11.4|$606,947|0.1|19.6|$24,040|$37,941|79.9|
|Same revenue: capped at 25% (13.4%)|6.9|14.0|11.4|$611,590|0.1|19.4|$24,799|$39,044|81.7|
|Same revenue: businesses only (21.9%)|7.1|14.6|11.7|$612,629|0.1|19.7|$24,694|$39,390|83.4|
|Same revenue: people only (48.4%)|7.3|14.7|11.7|$587,532 (worse)|0.0|21.7|$21,521|$34,096|71.8|

## Opt-in design, paid for by new money, fully backed: Adverse, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|23.9|48.2|27.5|$275,157|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|13.0|32.2|17.0|$388,583|0.0|17.7|$11,992|$20,818|57.9|
|No fee|12.1|30.8 (better)|16.0 (better)|$401,502|0.0|0.0|$14,984|$23,846|58.7|
|Flat 4%|12.4|31.2|16.3|$397,816|0.0|5.2|$14,080|$22,935|58.4|
|Flat 8%|12.7|31.7|16.6|$393,971|0.0|10.3|$13,208|$22,058|58.2|
|Flat 12%|12.9|32.1|16.9|$390,116|0.0|15.5|$12,376|$21,224|58.1|
|Flat 16%|13.2|32.5|17.2|$386,590|0.0|20.7|$11,561|$20,407|58.0|
|Flat 20%|13.5|32.9|17.5|$382,909|0.0|25.9|$10,759|$19,606|57.9|
|Flat 30%|14.2 (worse)|34.0 (worse)|18.3 (worse)|$374,107 (worse)|0.0|39.0|$8,818|$17,674|57.8|
|Flat 40%|14.9 (worse)|35.1 (worse)|19.0 (worse)|$364,956 (worse)|0.0|52.0|$6,942|$15,804|57.8|
|Flat 60%|16.4 (worse)|37.6 (worse)|20.7 (worse)|$345,456 (worse)|0.0|77.7|$3,243|$11,964|57.9|
|Example, rising 2 points|13.0|32.1|17.0|$389,417|0.0|16.6|$12,184|$21,022|58.0|
|Example, rising 3 points|13.0|32.2|17.0|$389,019|0.0|17.2|$12,089|$20,921|58.0|
|Example, rising 8 points|13.1|32.3|17.1|$387,101|0.0|19.4|$11,660|$20,460|57.7|
|Starts at 0%, rising 4 points|12.1|30.9 (better)|16.1|$399,828|0.0|2.4|$14,517|$23,347|58.4|
|Example, capped at 20%|13.0|32.2|17.0|$389,195|0.0|16.8|$12,146|$20,977|58.0|
|Example, capped at 30%|13.0|32.2|17.0|$388,959|0.0|17.2|$12,078|$20,907|57.9|
|Example, capped at 40%|13.0|32.2|17.0|$388,748|0.0|17.5|$12,028|$20,856|57.9|
|Same revenue: flat (13.9%)|13.1|32.3|17.1|$388,451|0.0|18.0|$11,990|$20,837|58.0|
|Same revenue: rising 8 points (10.6%)|13.0|32.1|17.0|$388,256|0.0|17.7|$11,922|$20,721|57.7|
|Same revenue: capped at 25% (12.6%)|13.0|32.2|17.0|$388,540|0.0|17.9|$11,984|$20,814|57.9|
|Same revenue: businesses only (17.0%)|13.2|32.5|17.1|$388,661|0.0|18.0|$12,026|$20,911|58.2|

## Opt-in design, paid for by new money, fully backed: Stress, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|23.9|48.2|27.5|$275,157|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|19.5|41.7|23.2|$321,059|0.0|26.3|$3,960|$7,815|30.1|
|No fee|18.9|40.8|22.6|$327,902|0.0|0.0|$5,393|$9,394|30.2|
|Flat 4%|19.1|41.0|22.7|$326,239|0.0|5.7|$5,077|$9,055|30.1|
|Flat 8%|19.2|41.2|22.9|$324,756|0.0|11.4|$4,765|$8,716|30.1|
|Flat 12%|19.3|41.4|23.0|$323,384|0.0|17.1|$4,459|$8,377|30.1|
|Flat 16%|19.4|41.6|23.1|$322,020|0.0|22.7|$4,155|$8,033|30.1|
|Flat 20%|19.6|41.8|23.3|$320,582|0.0|28.4|$3,851|$7,681|30.1|
|Flat 30%|19.9|42.3|23.7|$316,714|0.0|42.5|$3,098|$6,758|30.1|
|Flat 40%|20.3|42.9 (worse)|24.1|$312,338|0.0|56.6|$2,348|$5,812|30.1|
|Flat 60%|21.1 (worse)|44.1 (worse)|24.9 (worse)|$303,559 (worse)|0.0|84.5|$845|$4,084|30.0|
|Example, rising 2 points|19.5|41.7|23.2|$321,188|0.0|26.0|$3,982|$7,837|30.1|
|Example, rising 3 points|19.5|41.7|23.2|$321,125|0.0|26.1|$3,971|$7,826|30.1|
|Example, rising 8 points|19.5|41.7|23.2|$320,863|0.0|27.0|$3,918|$7,771|30.1|
|Starts at 0%, rising 4 points|18.9|40.9|22.6|$327,558|0.0|0.8|$5,343|$9,341|30.2|
|Example, capped at 20%|19.5|41.7|23.2|$321,250|0.0|25.8|$3,992|$7,847|30.1|
|Example, capped at 30%|19.5|41.7|23.2|$321,151|0.0|26.1|$3,974|$7,829|30.1|
|Example, capped at 40%|19.5|41.7|23.2|$321,072|0.0|26.3|$3,962|$7,817|30.1|
|Same revenue: flat (18.6%)|19.5|41.7|23.2|$321,103|0.0|26.4|$3,960|$7,809|30.1|
|Same revenue: rising 8 points (17.5%)|19.5|41.7|23.2|$321,050|0.0|26.3|$3,958|$7,818|30.1|
|Same revenue: capped at 25% (18.3%)|19.5|41.7|23.2|$321,081|0.0|26.4|$3,956|$7,807|30.1|
|Same revenue: businesses only (20.3%)|19.5|41.8|23.3|$321,163|0.0|26.4|$3,963|$7,794|30.1|

## Opt-in design, paid for by new money, half backed: Reference, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|20.3|36.4|25.1|$224,185|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|5.1|16.3|10.8|$311,574|18.9|19.6|$21,948|$36,498|83.4|
|No fee|4.5|14.4 (better)|9.9|$318,071|20.1 (worse)|0.0|$28,018|$42,475|84.8|
|Flat 4%|4.7|14.9 (better)|10.2|$316,370|19.8|5.4|$26,308|$40,822|84.4|
|Flat 8%|4.9|15.5|10.5|$314,687|19.4|10.7|$24,656|$39,223|84.1|
|Flat 12%|5.0|16.1|10.7|$313,024|19.1|16.1|$23,048|$37,667|83.8|
|Flat 16%|5.2|16.7|11.0|$311,405|18.7|21.5|$21,479|$36,165|83.7|
|Flat 20%|5.4|17.3|11.3|$309,877|18.3|26.8|$19,928|$34,683|83.5|
|Flat 30%|5.9|18.9 (worse)|12.0 (worse)|$306,395|17.3 (better)|40.2|$16,115|$31,043|83.2|
|Flat 40%|6.5 (worse)|20.5 (worse)|12.7 (worse)|$303,338|16.0 (better)|53.4|$12,593|$27,699|83.4|
|Flat 60%|7.7 (worse)|23.4 (worse)|14.2 (worse)|$298,084 (worse)|12.9 (better)|78.2|$6,070|$21,025|83.5|
|Example, rising 2 points|5.1|16.2|10.8|$312,305|19.0|17.9|$22,507|$37,098|83.7|
|Example, rising 3 points|5.1|16.3|10.8|$311,904|18.9|18.7|$22,232|$36,805|83.5|
|Example, rising 8 points|5.2|16.7|11.0|$310,048|18.6|22.0|$20,768|$35,106|81.9|
|Starts at 0%, rising 4 points|4.6|14.6 (better)|10.0|$316,516|20.0 (worse)|4.1|$26,736|$41,140|84.4|
|Example, capped at 20%|5.1|16.3|10.8|$312,095|19.0|18.2|$22,378|$36,941|83.5|
|Example, capped at 30%|5.1|16.3|10.8|$311,878|18.9|18.8|$22,196|$36,753|83.4|
|Example, capped at 40%|5.1|16.3|10.8|$311,697|18.9|19.3|$22,057|$36,611|83.4|
|Same revenue: flat (14.8%)|5.2|16.5|10.9|$311,897|18.8|19.8|$21,956|$36,621|83.7|
|Same revenue: rising 8 points (10.5%)|5.1|16.5|10.9|$310,586|18.7|20.2|$21,301|$35,623|82.0|
|Same revenue: capped at 25% (13.0%)|5.1|16.5|10.9|$311,547|18.8|19.8|$21,887|$36,456|83.3|
|Same revenue: businesses only (19.4%)|5.2|16.8|11.0|$312,337|18.9|19.8|$22,078|$36,970|84.6|
|Same revenue: people only (57.7%)|5.4|17.3|11.2|$306,832|17.7 (better)|22.2|$19,061|$32,022|73.8|

## Opt-in design, paid for by new money, half backed: Adverse, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|5.8|20.0|11.9|$280,775|22.0|19.7|$21,142|$35,710|83.4|
|No fee|5.1|17.4 (better)|11.0|$286,590|23.1 (worse)|0.0|$26,865|$41,332|84.8|
|Flat 4%|5.3|18.1 (better)|11.2|$284,893|22.8|5.5|$25,245|$39,769|84.4|
|Flat 8%|5.5|18.9 (better)|11.5|$283,361|22.5|11.0|$23,674|$38,252|84.1|
|Flat 12%|5.7|19.7|11.8|$281,863|22.1|16.4|$22,141|$36,773|83.8|
|Flat 16%|5.9|20.4|12.1|$280,532|21.7|21.9|$20,647|$35,345|83.7|
|Flat 20%|6.2|21.2 (worse)|12.4|$279,146|21.3|27.3|$19,170|$33,938|83.6|
|Flat 30%|6.7|23.3 (worse)|13.1 (worse)|$275,944|20.2 (better)|40.8|$15,533|$30,479|83.3|
|Flat 40%|7.3 (worse)|25.2 (worse)|13.9 (worse)|$273,095|18.9 (better)|54.0|$12,169|$27,280|83.4|
|Flat 60%|8.7 (worse)|29.2 (worse)|15.5 (worse)|$266,940 (worse)|15.5 (better)|78.7|$5,835|$20,777|83.6|
|Example, rising 2 points|5.7|19.8|11.9|$281,352|22.0|18.1|$21,650|$36,256|83.7|
|Example, rising 3 points|5.8|19.9|11.9|$281,082|22.0|18.9|$21,399|$35,989|83.6|
|Example, rising 8 points|5.9|20.5|12.1|$279,402|21.6|22.1|$20,085|$34,464|82.1|
|Starts at 0%, rising 4 points|5.1|17.7 (better)|11.1|$285,156|23.1 (worse)|3.8|$25,695|$40,113|84.4|
|Example, capped at 20%|5.8|19.9|11.9|$281,191|22.0|18.4|$21,531|$36,111|83.5|
|Example, capped at 30%|5.8|19.9|11.9|$280,998|22.0|19.0|$21,365|$35,940|83.5|
|Example, capped at 40%|5.8|20.0|11.9|$280,883|22.0|19.4|$21,239|$35,811|83.5|
|Same revenue: flat (14.6%)|5.9|20.2|12.0|$280,983|21.9|20.0|$21,163|$35,839|83.7|
|Same revenue: rising 8 points (10.6%)|5.8|20.3|12.0|$279,861|21.8|20.3|$20,573|$34,935|82.2|
|Same revenue: capped at 25% (12.9%)|5.8|20.1|12.0|$280,749|21.9|19.9|$21,102|$35,688|83.4|
|Same revenue: businesses only (18.7%)|5.9|20.4|12.1|$281,314|21.9|19.9|$21,342|$36,226|84.6|
|Same revenue: people only (59.8%)|6.1|21.3 (worse)|12.3|$276,136|20.8 (better)|22.1|$18,567|$31,662|74.7|

## Opt-in design, paid for by new money, half backed: Stress, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|13.5|35.1|18.6|$258,027|9.8|27.5|$7,235|$13,328|43.7|
|No fee|12.8|33.7 (better)|17.8|$261,362|11.3 (worse)|0.0|$9,886|$16,105|43.9|
|Flat 4%|12.9|34.0 (better)|18.0|$260,724|11.0 (worse)|6.0|$9,290|$15,492|43.8|
|Flat 8%|13.1|34.3|18.1|$260,058|10.7|11.9|$8,704|$14,885|43.8|
|Flat 12%|13.2|34.6|18.3|$259,333|10.3|17.8|$8,144|$14,295|43.7|
|Flat 16%|13.4|34.9|18.5|$258,582|10.0|23.6|$7,604|$13,717|43.7|
|Flat 20%|13.6|35.2|18.7|$257,837|9.6|29.4|$7,065|$13,139|43.7|
|Flat 30%|14.0|36.0|19.2|$255,388|8.7 (better)|43.5|$5,723|$11,699|43.6|
|Flat 40%|14.6 (worse)|36.8 (worse)|19.7 (worse)|$252,121|7.8 (better)|57.4|$4,369|$10,262|43.6|
|Flat 60%|15.8 (worse)|38.8 (worse)|21.0 (worse)|$244,111 (worse)|5.7 (better)|84.7|$1,604|$7,378|43.4|
|Example, rising 2 points|13.5|35.1|18.6|$258,141|9.8|27.0|$7,285|$13,377|43.7|
|Example, rising 3 points|13.5|35.1|18.6|$258,082|9.8|27.2|$7,260|$13,353|43.7|
|Example, rising 8 points|13.5|35.1|18.6|$257,871|9.7|28.4|$7,135|$13,223|43.6|
|Starts at 0%, rising 4 points|12.8|33.7 (better)|17.8|$261,232|11.2 (worse)|1.2|$9,752|$15,963|43.9|
|Example, capped at 20%|13.5|35.1|18.6|$258,172|9.8|26.8|$7,309|$13,402|43.7|
|Example, capped at 30%|13.5|35.1|18.6|$258,099|9.8|27.2|$7,267|$13,359|43.7|
|Example, capped at 40%|13.5|35.1|18.6|$258,030|9.8|27.4|$7,239|$13,331|43.7|
|Same revenue: flat (18.8%)|13.5|35.1|18.6|$258,079|9.8|27.6|$7,233|$13,319|43.7|
|Same revenue: rising 8 points (17.3%)|13.5|35.1|18.6|$258,006|9.8|27.4|$7,230|$13,325|43.6|
|Same revenue: capped at 25% (18.5%)|13.5|35.1|18.6|$258,065|9.8|27.6|$7,227|$13,315|43.7|
|Same revenue: businesses only (20.9%)|13.6|35.2|18.6|$258,197|9.8|27.7|$7,253|$13,330|43.8|

## Opt-in design, paid for by new money, not backed: Reference, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|20.3|36.4|25.1|$224,185|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|4.8|16.7|10.7|$286,391|36.3|19.9|$19,630|$34,167|83.5|
|No fee|4.3|14.8 (better)|10.0|$289,932|38.3 (worse)|0.0|$24,613|$39,024|84.7|
|Flat 4%|4.5|15.4 (better)|10.2|$289,043|37.8 (worse)|5.7|$23,179|$37,654|84.4|
|Flat 8%|4.6|15.9|10.4|$288,163|37.2|11.4|$21,773|$36,310|84.1|
|Flat 12%|4.8|16.5|10.7|$287,170|36.5|17.1|$20,403|$34,999|83.9|
|Flat 16%|5.0|17.1|10.9|$286,377|35.9|22.7|$19,069|$33,733|83.7|
|Flat 20%|5.1|17.7|11.1|$285,623|35.2 (better)|28.2|$17,742|$32,479|83.6|
|Flat 30%|5.6|19.3 (worse)|11.7|$283,999|33.3 (better)|41.9|$14,457|$29,377|83.3|
|Flat 40%|6.1 (worse)|20.8 (worse)|12.3 (worse)|$283,004|31.0 (better)|55.0|$11,385|$26,475|83.5|
|Flat 60%|7.1 (worse)|23.7 (worse)|13.6 (worse)|$282,202|25.3 (better)|79.2|$5,587|$20,499|83.6|
|Example, rising 2 points|4.8|16.6|10.7|$286,837|36.4|18.5|$20,025|$34,598|83.7|
|Example, rising 3 points|4.8|16.7|10.7|$286,589|36.4|19.2|$19,831|$34,388|83.6|
|Example, rising 8 points|4.9|17.1|10.9|$285,779|35.8|21.9|$18,785|$33,142|82.1|
|Starts at 0%, rising 4 points|4.4|15.0 (better)|10.1|$289,003|38.2 (worse)|3.3|$23,700|$38,068|84.4|
|Example, capped at 20%|4.8|16.7|10.7|$286,717|36.4|18.8|$19,927|$34,476|83.5|
|Example, capped at 30%|4.8|16.7|10.7|$286,595|36.3|19.3|$19,800|$34,344|83.5|
|Example, capped at 40%|4.8|16.7|10.7|$286,479|36.3|19.6|$19,704|$34,245|83.5|
|Same revenue: flat (14.0%)|4.9|16.8|10.8|$286,766|36.2|19.9|$19,725|$34,356|83.8|
|Same revenue: rising 8 points (10.8%)|4.9|16.9|10.8|$285,989|36.0|20.3|$19,170|$33,511|82.2|
|Same revenue: capped at 25% (12.7%)|4.9|16.8|10.8|$286,532|36.2|20.0|$19,626|$34,179|83.4|
|Same revenue: businesses only (17.1%)|4.9|16.9|10.8|$287,054|36.3|19.8|$19,922|$34,726|84.5|

## Opt-in design, paid for by new money, not backed: Adverse, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|5.6|20.5|12.1|$262,182|42.1|20.1|$18,674|$33,223|83.5|
|No fee|5.0|18.0 (better)|11.2|$265,695|44.2 (worse)|0.0|$23,333|$37,757|84.7|
|Flat 4%|5.2|18.7 (better)|11.5|$264,752|43.6 (worse)|5.9|$21,974|$36,460|84.4|
|Flat 8%|5.4|19.4 (better)|11.7|$263,813|43.0|11.8|$20,640|$35,187|84.1|
|Flat 12%|5.5|20.2|12.0|$262,818|42.3|17.6|$19,344|$33,948|83.9|
|Flat 16%|5.8|21.0|12.2|$261,948|41.6|23.3|$18,078|$32,749|83.7|
|Flat 20%|6.0|21.7 (worse)|12.5|$261,165|40.8 (better)|28.9|$16,820|$31,562|83.6|
|Flat 30%|6.5|23.7 (worse)|13.1 (worse)|$259,128|38.8 (better)|42.7|$13,708|$28,632|83.4|
|Flat 40%|7.0 (worse)|25.6 (worse)|13.7 (worse)|$257,342|36.3 (better)|55.9|$10,787|$25,875|83.5|
|Flat 60%|8.3 (worse)|29.5 (worse)|15.1 (worse)|$254,048|30.2 (better)|79.9|$5,227|$20,120|83.6|
|Example, rising 2 points|5.6|20.3|12.0|$262,501|42.2|18.8|$19,016|$33,598|83.7|
|Example, rising 3 points|5.6|20.4|12.0|$262,337|42.2|19.5|$18,848|$33,416|83.6|
|Example, rising 8 points|5.7|21.0|12.2|$261,389|41.7|21.9|$17,948|$32,334|82.3|
|Starts at 0%, rising 4 points|5.0|18.3 (better)|11.3|$264,888|44.2 (worse)|3.0|$22,525|$36,907|84.4|
|Example, capped at 20%|5.6|20.4|12.0|$262,406|42.2|19.1|$18,930|$33,490|83.6|
|Example, capped at 30%|5.6|20.5|12.0|$262,308|42.1|19.5|$18,820|$33,375|83.5|
|Example, capped at 40%|5.6|20.5|12.0|$262,245|42.1|19.8|$18,737|$33,290|83.5|
|Same revenue: flat (13.7%)|5.6|20.5|12.1|$262,433|42.0|20.1|$18,790|$33,423|83.8|
|Same revenue: rising 8 points (10.9%)|5.7|20.8|12.1|$261,585|41.9|20.5|$18,267|$32,637|82.4|
|Same revenue: capped at 25% (12.6%)|5.6|20.6|12.1|$262,229|42.0|20.1|$18,684|$33,247|83.5|
|Same revenue: businesses only (16.3%)|5.6|20.5|12.1|$262,697|42.0|19.9|$19,010|$33,799|84.5|

## Opt-in design, paid for by new money, not backed: Stress, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|
|---|---|---|---|---|---|---|---|---|---|
|No programme|21.2|44.5|26.0|$203,212|0.0|||||
|Example: 12% (Stress 18%), rising 4 points|12.8|35.4|17.9|$250,246|19.2|27.9|$6,925|$12,975|43.7|
|No fee|12.1|34.0 (better)|17.2|$251,498|21.9 (worse)|0.0|$9,354|$15,523|43.9|
|Flat 4%|12.2|34.3 (better)|17.3|$251,286|21.4 (worse)|6.2|$8,806|$14,960|43.8|
|Flat 8%|12.4|34.6|17.5|$251,044|20.8 (worse)|12.3|$8,269|$14,402|43.8|
|Flat 12%|12.5|34.9|17.6|$250,731|20.2 (worse)|18.3|$7,757|$13,860|43.7|
|Flat 16%|12.7|35.2|17.8|$250,434|19.6|24.2|$7,258|$13,327|43.7|
|Flat 20%|12.8|35.5|17.9|$250,165|18.9|30.0|$6,758|$12,791|43.7|
|Flat 30%|13.2|36.3|18.4|$249,372|17.2 (better)|44.2|$5,499|$11,451|43.6|
|Flat 40%|13.7|37.1 (worse)|18.9 (worse)|$248,428|15.4 (better)|58.0|$4,215|$10,097|43.6|
|Flat 60%|14.9 (worse)|39.0 (worse)|20.1 (worse)|$245,023|11.4 (better)|84.9|$1,560|$7,333|43.4|
|Example, rising 2 points|12.8|35.4|17.9|$250,275|19.2|27.5|$6,966|$13,017|43.7|
|Example, rising 3 points|12.8|35.4|17.9|$250,256|19.2|27.7|$6,946|$12,996|43.7|
|Example, rising 8 points|12.8|35.4|17.9|$250,201|19.1|28.8|$6,840|$12,886|43.6|
|Starts at 0%, rising 4 points|12.1|34.0 (better)|17.2|$251,416|21.8 (worse)|1.1|$9,245|$15,407|43.9|
|Example, capped at 20%|12.8|35.4|17.9|$250,290|19.2|27.3|$6,987|$13,037|43.7|
|Example, capped at 30%|12.8|35.4|17.9|$250,264|19.2|27.7|$6,951|$13,001|43.7|
|Example, capped at 40%|12.8|35.4|17.9|$250,248|19.2|27.9|$6,928|$12,978|43.7|
|Same revenue: flat (18.7%)|12.8|35.4|17.9|$250,263|19.2|28.0|$6,926|$12,971|43.7|
|Same revenue: rising 8 points (17.4%)|12.7|35.4|17.8|$250,239|19.2|27.8|$6,919|$12,970|43.6|
|Same revenue: capped at 25% (18.4%)|12.8|35.4|17.9|$250,245|19.2|28.0|$6,921|$12,968|43.7|
|Same revenue: businesses only (20.4%)|12.8|35.5|17.9|$250,304|19.2|28.0|$6,959|$12,999|43.8|

## Opt-in design, paid for by a contribution: Reference, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|20.8|37.0|25.6|$224,623|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|15.5|42.9|25.3|$194,653|0.1|18.9|$24,804|$39,112|82.8|68|
|No fee|15.0|48.7 (worse)|25.4|$186,914|0.0|0.0|$32,600|$46,846|84.6|83|
|Flat 4%|15.4|50.0 (worse)|25.8|$183,140 (worse)|0.0|4.9|$30,563|$44,883|84.3|82|
|Flat 8%|15.6|49.5 (worse)|25.9|$182,877 (worse)|0.0|9.9|$28,511|$42,903|84.0|79|
|Flat 12%|15.7|46.5 (worse)|25.7|$188,210|0.0|15.0|$26,439|$40,874|83.6|73|
|Flat 16%|15.6|42.8|25.3|$195,482|0.1|20.1|$24,378|$38,844|83.2|67|
|Flat 20%|15.5|40.2 (better)|24.9|$201,135|0.1|25.3|$22,394|$36,900|82.9|61|
|Flat 30%|15.3|37.4 (better)|24.4|$209,279 (better)|0.1|38.4|$17,788|$32,433|82.2|52|
|Flat 40%|15.2|36.0 (better)|24.2 (better)|$213,539 (better)|0.1|51.7|$13,703|$28,559|82.5|44|
|Flat 60%|15.0|34.3 (better)|23.9 (better)|$220,018 (better)|0.1|77.3|$6,461|$21,198|82.7|32|
|Example, rising 2 points|15.6|44.7 (worse)|25.5|$191,355|0.1|17.0|$25,646|$40,031|83.3|71|
|Example, rising 3 points|15.6|43.8|25.4|$193,030|0.1|18.0|$25,237|$39,590|83.1|69|
|Example, rising 8 points|15.4|40.0 (better)|24.9|$200,644|0.1|21.4|$23,102|$37,127|80.8|62|
|Starts at 0%, rising 4 points|15.2|49.5 (worse)|25.6|$183,532|0.0|4.6|$30,896|$45,083|84.2|82|
|Example, capped at 20%|15.6|44.3 (worse)|25.5|$192,059|0.1|17.3|$25,432|$39,770|83.0|70|
|Example, capped at 30%|15.6|43.7|25.4|$193,159|0.1|18.0|$25,165|$39,491|82.9|69|
|Example, capped at 40%|15.6|43.2|25.3|$193,992|0.1|18.5|$24,963|$39,280|82.9|68|
|Same revenue: flat (15.3%)|15.6|43.3|25.3|$194,268|0.1|19.2|$24,718|$39,179|83.3|68|
|Same revenue: rising 8 points (10.4%)|15.5|41.0 (better)|25.1|$198,431|0.1|19.5|$23,847|$37,868|81.0|65|
|Same revenue: capped at 25% (13.2%)|15.6|42.8|25.3|$194,900|0.1|19.2|$24,652|$38,981|82.7|67|
|Same revenue: businesses only (21.2%)|15.7|44.3 (worse)|25.6|$193,619|0.1|19.4|$24,596|$39,331|84.2|68|
|Same revenue: people only (52.0%)|15.3|36.7 (better)|24.4|$204,976|0.1|21.8|$21,103|$33,692|72.3|55|

## Opt-in design, paid for by a contribution: Adverse, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|21.7|45.2|26.5|$203,351|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|19.1|53.3|26.5|$182,669|0.0|18.0|$16,719|$28,033|70.2|58|
|No fee|19.3|62.5 (worse)|27.1|$165,899 (worse)|0.0|0.0|$21,519|$32,962|72.3|77|
|Flat 4%|19.4|60.1 (worse)|27.2|$170,207 (worse)|0.0|5.2|$20,076|$31,494|71.7|72|
|Flat 8%|19.4|57.3 (worse)|27.0|$175,277|0.0|10.4|$18,684|$30,078|71.1|66|
|Flat 12%|19.3|54.8 (worse)|26.7|$180,111|0.0|15.6|$17,374|$28,748|70.6|61|
|Flat 16%|19.1|52.8|26.5|$183,876|0.0|20.8|$16,121|$27,477|70.3|56|
|Flat 20%|19.0|51.3 (better)|26.2|$186,690|0.0|26.1|$14,924|$26,266|70.0|53|
|Flat 30%|18.8|48.8 (better)|25.9|$191,859|0.0|39.2|$12,099|$23,424|69.6|46|
|Flat 40%|18.6|47.2 (better)|25.6|$195,054 (better)|0.0|52.3|$9,466|$20,774|69.5|40|
|Flat 60%|18.4|44.8 (better)|25.3 (better)|$201,292 (better)|0.0|77.9|$4,415|$15,385|69.3|28|
|Example, rising 2 points|19.2|54.0|26.6|$181,393|0.0|16.8|$17,049|$28,396|70.4|59|
|Example, rising 3 points|19.1|53.7|26.6|$182,039|0.0|17.4|$16,886|$28,218|70.3|59|
|Example, rising 8 points|19.0|52.2 (better)|26.4|$184,818|0.0|19.7|$16,148|$27,391|69.6|56|
|Starts at 0%, rising 4 points|19.4|61.0 (worse)|27.1|$168,389 (worse)|0.0|2.8|$20,656|$32,021|71.7|74|
|Example, capped at 20%|19.2|53.9|26.6|$181,637|0.0|17.0|$16,975|$28,305|70.3|59|
|Example, capped at 30%|19.2|53.6|26.6|$182,089|0.0|17.5|$16,860|$28,182|70.2|59|
|Example, capped at 40%|19.1|53.5|26.5|$182,395|0.0|17.8|$16,777|$28,095|70.2|58|
|Same revenue: flat (13.9%)|19.2|53.7|26.6|$182,009|0.0|18.1|$16,761|$28,125|70.4|58|
|Same revenue: rising 8 points (10.6%)|19.0|52.8|26.4|$183,740|0.0|18.0|$16,540|$27,783|69.7|57|
|Same revenue: capped at 25% (12.6%)|19.1|53.4|26.5|$182,431|0.0|18.1|$16,714|$28,037|70.2|58|
|Same revenue: businesses only (17.5%)|19.3|54.4 (worse)|26.7|$181,108|0.0|18.1|$16,814|$28,266|70.9|59|

## Opt-in design, paid for by a contribution: Stress, 20 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|21.7|45.2|26.5|$203,351|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|20.5|45.6|26.0|$201,216|0.0|26.5|$5,398|$9,857|36.1|18|
|No fee|20.6|46.3|26.1|$199,548|0.0|0.0|$7,390|$12,031|36.3|22|
|Flat 4%|20.6|46.2|26.0|$199,972|0.0|5.7|$6,942|$11,544|36.2|21|
|Flat 8%|20.5|46.0|26.0|$200,379|0.0|11.5|$6,506|$11,067|36.2|20|
|Flat 12%|20.5|45.8|26.0|$200,715|0.0|17.2|$6,083|$10,603|36.1|19|
|Flat 16%|20.5|45.7|26.0|$201,093|0.0|22.9|$5,667|$10,146|36.1|18|
|Flat 20%|20.5|45.6|26.0|$201,348|0.0|28.6|$5,252|$9,694|36.1|17|
|Flat 30%|20.5|45.3|25.9|$202,100|0.0|42.7|$4,225|$8,590|36.0|15|
|Flat 40%|20.5|45.0|25.9|$202,907|0.0|56.7|$3,201|$7,504|36.0|13|
|Flat 60%|20.6|44.7|26.0|$203,944|0.0|84.5|$1,155|$5,361|35.8|10|
|Example, rising 2 points|20.5|45.6|26.0|$201,221|0.0|26.1|$5,429|$9,888|36.1|18|
|Example, rising 3 points|20.5|45.6|26.0|$201,216|0.0|26.3|$5,414|$9,873|36.1|18|
|Example, rising 8 points|20.5|45.6|25.9|$201,256|0.0|27.3|$5,337|$9,793|36.0|18|
|Starts at 0%, rising 4 points|20.5|46.3|26.0|$199,634|0.0|0.9|$7,312|$11,947|36.3|22|
|Example, capped at 20%|20.5|45.6|26.0|$201,221|0.0|25.9|$5,444|$9,904|36.1|18|
|Example, capped at 30%|20.5|45.6|26.0|$201,230|0.0|26.3|$5,417|$9,876|36.1|18|
|Example, capped at 40%|20.5|45.6|26.0|$201,215|0.0|26.5|$5,400|$9,859|36.1|18|
|Same revenue: flat (18.6%)|20.5|45.6|26.0|$201,255|0.0|26.6|$5,397|$9,852|36.1|18|
|Same revenue: rising 8 points (17.4%)|20.5|45.6|25.9|$201,205|0.0|26.5|$5,395|$9,856|36.0|18|
|Same revenue: capped at 25% (18.4%)|20.5|45.6|26.0|$201,257|0.0|26.7|$5,390|$9,846|36.1|18|
|Same revenue: businesses only (20.4%)|20.5|45.7|26.0|$201,273|0.0|26.6|$5,408|$9,856|36.1|18|

## Opt-in design, paid for by a contribution: Reference, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|20.7|33.9|24.4|$404,905|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|14.6|33.6|23.2|$365,421|0.0|19.2|$25,613|$39,977|82.5|61|
|No fee|15.4|45.1 (worse)|25.1 (worse)|$303,124 (worse)|0.0|0.0|$34,435|$48,798|84.6|85|
|Flat 4%|15.5|44.6 (worse)|25.4 (worse)|$308,712 (worse)|0.0|4.8|$32,180|$46,614|84.3|81|
|Flat 8%|15.3|40.9 (worse)|25.0 (worse)|$328,724 (worse)|0.0|9.8|$29,859|$44,353|83.9|74|
|Flat 12%|15.0|36.8 (worse)|24.1|$349,973|0.0|14.7|$27,607|$42,136|83.5|66|
|Flat 16%|14.7|33.8|23.4|$365,368|0.0|19.8|$25,449|$40,011|83.1|60|
|Flat 20%|14.6|32.3 (better)|22.8|$374,606|0.0|24.8|$23,388|$37,998|82.7|56|
|Flat 30%|14.4|30.8 (better)|22.3|$388,443 (better)|0.0|37.8|$18,588|$33,351|82.1|47|
|Flat 40%|14.3|30.1 (better)|22.0 (better)|$397,159 (better)|0.0|51.0|$14,335|$29,361|82.4|41|
|Flat 60%|14.1|29.3 (better)|21.7 (better)|$407,845 (better)|0.0|76.7|$6,837|$21,900|82.9|29|
|Example, rising 2 points|14.8|35.0 (worse)|23.7|$358,727|0.0|17.0|$26,642|$41,105|83.1|63|
|Example, rising 3 points|14.7|34.3|23.4|$361,895|0.0|18.1|$26,142|$40,562|82.8|62|
|Example, rising 8 points|14.5|31.7 (better)|22.6|$375,710|0.0|22.1|$23,578|$37,598|80.0|55|
|Starts at 0%, rising 4 points|15.4|44.2 (worse)|25.2 (worse)|$307,073 (worse)|0.0|5.3|$32,270|$46,550|84.1|82|
|Example, capped at 20%|14.8|34.7 (worse)|23.6|$360,030|0.0|17.4|$26,356|$40,751|82.6|63|
|Example, capped at 30%|14.7|34.2|23.4|$362,378|0.0|18.2|$26,045|$40,427|82.6|62|
|Example, capped at 40%|14.7|33.8|23.3|$364,172|0.0|18.8|$25,808|$40,182|82.5|61|
|Same revenue: flat (15.8%)|14.7|33.9|23.4|$364,989|0.0|19.5|$25,535|$40,096|83.1|60|
|Same revenue: rising 8 points (10.0%)|14.5|32.4 (better)|22.8|$371,511|0.0|19.8|$24,500|$38,511|80.3|58|
|Same revenue: capped at 25% (13.5%)|14.7|33.5|23.2|$366,060|0.0|19.5|$25,413|$39,799|82.3|60|
|Same revenue: businesses only (22.3%)|15.0|34.9 (worse)|23.8|$363,693|0.0|19.7|$25,341|$40,217|84.1|60|
|Same revenue: people only (48.7%)|14.3|29.7 (better)|21.8 (better)|$382,992|0.0|22.1|$21,682|$34,280|71.7|50|

## Opt-in design, paid for by a contribution: Adverse, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|24.5|48.9|28.0|$275,733|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|22.8|53.3|28.0|$262,098|0.0|17.8|$12,321|$21,299|58.7|45|
|No fee|23.7|60.2 (worse)|29.4 (worse)|$232,615 (worse)|0.0|0.0|$15,576|$24,620|59.7|60|
|Flat 4%|23.5|57.8 (worse)|29.1 (worse)|$244,082 (worse)|0.0|5.1|$14,602|$23,632|59.4|54|
|Flat 8%|23.2|55.7 (worse)|28.7|$252,497|0.0|10.3|$13,655|$22,674|59.1|50|
|Flat 12%|23.0|54.2|28.3|$258,951|0.0|15.5|$12,751|$21,759|58.9|47|
|Flat 16%|22.8|52.9|28.0|$263,544|0.0|20.7|$11,876|$20,875|58.7|44|
|Flat 20%|22.6|52.0 (better)|27.7|$266,956|0.0|25.9|$11,028|$20,020|58.6|42|
|Flat 30%|22.3|50.3 (better)|27.3|$272,825|0.0|39.0|$8,993|$17,976|58.4|37|
|Flat 40%|22.0|49.2 (better)|26.9 (better)|$277,645 (better)|0.0|52.0|$7,055|$16,029|58.3|32|
|Flat 60%|21.7 (better)|47.5 (better)|26.5 (better)|$284,108 (better)|0.0|77.7|$3,287|$12,088|58.2|24|
|Example, rising 2 points|22.9|53.7|28.2|$260,498|0.0|16.7|$12,537|$21,531|58.8|46|
|Example, rising 3 points|22.8|53.5|28.1|$261,316|0.0|17.2|$12,430|$21,416|58.7|46|
|Example, rising 8 points|22.6|52.6|27.8|$264,186|0.0|19.5|$11,950|$20,892|58.4|44|
|Starts at 0%, rising 4 points|23.5|58.5 (worse)|29.2 (worse)|$240,546 (worse)|0.0|2.6|$15,038|$24,042|59.4|56|
|Example, capped at 20%|22.9|53.6|28.2|$260,793|0.0|16.9|$12,492|$21,478|58.7|46|
|Example, capped at 30%|22.8|53.5|28.1|$261,374|0.0|17.3|$12,417|$21,399|58.7|46|
|Example, capped at 40%|22.8|53.4|28.1|$261,809|0.0|17.6|$12,361|$21,341|58.7|45|
|Same revenue: flat (13.9%)|22.9|53.5|28.2|$261,227|0.0|18.0|$12,333|$21,336|58.8|45|
|Same revenue: rising 8 points (10.7%)|22.7|53.0|27.9|$263,064|0.0|17.8|$12,224|$21,166|58.4|45|
|Same revenue: capped at 25% (12.6%)|22.8|53.3|28.1|$261,878|0.0|17.9|$12,313|$21,296|58.7|45|
|Same revenue: businesses only (17.1%)|23.0|54.0|28.4|$259,954|0.0|17.9|$12,374|$21,421|59.0|46|

## Opt-in design, paid for by a contribution: Stress, 40 years

|Schedule|below 30 days of basic living (points)|below the cost of living (points)|too little wealth (points)|median real wealth (dollars)|inflation (points a year)|share withheld (%)|kept, per adult a year|programme cost, per adult a year|taking part (%)|contribution (% of the base)|
|---|---|---|---|---|---|---|---|---|---|---|
|No programme|24.5|48.9|28.0|$275,733|0.0||||||
|Example: 12% (Stress 18%), rising 4 points|23.5|48.9|27.4|$277,167|0.0|26.3|$3,985|$7,863|30.2|15|
|No fee|23.6|49.5|27.6|$274,286|0.0|0.0|$5,440|$9,467|30.3|19|
|Flat 4%|23.6|49.4|27.5|$274,744|0.0|5.7|$5,117|$9,121|30.3|18|
|Flat 8%|23.5|49.3|27.5|$275,357|0.0|11.4|$4,800|$8,776|30.2|17|
|Flat 12%|23.5|49.1|27.5|$276,059|0.0|17.1|$4,489|$8,431|30.2|16|
|Flat 16%|23.5|49.0|27.4|$276,717|0.0|22.7|$4,181|$8,083|30.2|16|
|Flat 20%|23.5|48.9|27.4|$277,371|0.0|28.4|$3,875|$7,727|30.2|15|
|Flat 30%|23.4|48.6|27.3|$278,885|0.0|42.5|$3,114|$6,795|30.2|13|
|Flat 40%|23.4|48.3|27.3|$280,122|0.0|56.6|$2,358|$5,837|30.1|11|
|Flat 60%|23.4|48.0|27.3|$282,021|0.0|84.5|$847|$4,095|30.0|8|
|Example, rising 2 points|23.5|48.9|27.4|$277,116|0.0|26.0|$4,006|$7,885|30.2|15|
|Example, rising 3 points|23.5|48.9|27.4|$277,136|0.0|26.1|$3,995|$7,874|30.2|15|
|Example, rising 8 points|23.4|48.9|27.4|$277,279|0.0|27.1|$3,942|$7,818|30.2|15|
|Starts at 0%, rising 4 points|23.6|49.5|27.6|$274,408|0.0|0.8|$5,388|$9,412|30.3|18|
|Example, capped at 20%|23.5|48.9|27.4|$277,077|0.0|25.8|$4,017|$7,895|30.2|15|
|Example, capped at 30%|23.5|48.9|27.4|$277,137|0.0|26.1|$3,998|$7,876|30.2|15|
|Example, capped at 40%|23.5|48.9|27.4|$277,163|0.0|26.3|$3,986|$7,864|30.2|15|
|Same revenue: flat (18.6%)|23.5|48.9|27.4|$277,142|0.0|26.4|$3,985|$7,856|30.2|15|
|Same revenue: rising 8 points (17.5%)|23.4|48.9|27.4|$277,188|0.0|26.3|$3,982|$7,865|30.2|15|
|Same revenue: capped at 25% (18.4%)|23.5|48.9|27.4|$277,169|0.0|26.5|$3,979|$7,853|30.2|15|
|Same revenue: businesses only (20.2%)|23.5|48.9|27.4|$277,191|0.0|26.4|$3,990|$7,845|30.2|15|
