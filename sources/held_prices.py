"""The public transportation share of household transport spending, for held prices (engine constant CFG.PH_TRANSIT). Written Dec 27, 2026.

Sources (opened Dec 27, 2026, through FRED, Federal Reserve Bank of St. Louis; saved in held_prices/): BEA, personal consumption expenditures by type
of product, annual, billions of dollars (NIPA Table 2.4.5): motor vehicles and parts (DMOTRC1A027NBEA), gasoline and other energy goods
(DGOERC1A027NBEA), transportation services (DTRSRC1A027NBEA), and within them ground (DGRDRC1A027NBEA), air (DAITRC1A027NBEA) and water
(DWATRC1A027NBEA) transportation.

Limits: 'ground transportation' is wider than city transit (it also holds taxis and ride-hailing, intercity buses and rail), and the finer line was not
opened. 'Gasoline and other energy goods' also holds household heating fuel. The share is a national average; households without a car use far more.

Run: python3 sources/held_prices.py
"""
import csv, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'held_prices')

def last(k):
    r = list(csv.reader(open(os.path.join(D, k + '.csv'))))[-1]
    return r[0], float(r[1])

v = {n: last(k) for n, k in dict(ground='DGRDRC1A027NBEA', air='DAITRC1A027NBEA', water='DWATRC1A027NBEA', services='DTRSRC1A027NBEA',
                                 vehicles='DMOTRC1A027NBEA', fuel='DGOERC1A027NBEA').items()}
assert len({d for d, _ in v.values()}) == 1
tot = v['vehicles'][1] + v['fuel'][1] + v['services'][1] - v['air'][1] - v['water'][1]
print('year', v['ground'][0][:4], '; ground transportation $%.3fbn of $%.3fbn (vehicles, fuel and transport services, without air and water)' % (v['ground'][1], tot))
print('CFG.PH_TRANSIT = %.6f' % (v['ground'][1]/tot))
