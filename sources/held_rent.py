#!/usr/bin/env python3
"""Rents against other prices, for the held-rent study (research-update prereg/2027-01-held-rent.md; engine option rn).
Files in sources/held_rent/, downloaded Jan 1, 2027 from FRED (fredgraph.csv?id=...): CUUR0000SEHA rent of primary residence, CPIAUCNS all items,
CUUR0000SA0L2 all items less shelter (Bureau of Labor Statistics, CPI-U, not seasonally adjusted), RHORUSQ156N homeownership rate (Census Bureau).
Run: python3 -I sources/held_rent.py"""
import csv, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "held_rent")
def load(s):
    with open(os.path.join(D, s + ".csv")) as f: return {r[0]: float(r[1]) for r in list(csv.reader(f))[1:] if r[1]}
R, A, X, H = (load(s) for s in ("CUUR0000SEHA", "CPIAUCNS", "CUUR0000SA0L2", "RHORUSQ156N"))
dec = lambda S, y: S["%d-12-01" % y]
def gap(S, a, b): return ((dec(R, b) / dec(R, a)) ** (1 / (b - a)) / (dec(S, b) / dec(S, a)) ** (1 / (b - a)) - 1) * 100
print("Rent over all items less shelter, a year, December 2004 to December 2025: %.4f%% (CFG.RN_G)" % gap(X, 2004, 2025))
print("The same, December 2014 to December 2025: %.4f%%" % gap(X, 2014, 2025))
g = [(gap(X, y, y + 20), y) for y in range(1947, 2006)]
print("Every 20-year span from 1947: lowest %.2f%% (from %d), highest %.2f%% (from %d)" % (min(g) + max(g)))
print("Rent over all items, level by December, 2005 = 1 (CFG.RN_HIST):", [round(dec(R, y) / dec(R, 2005) / (dec(A, y) / dec(A, 2005)), 5) for y in range(2005, 2026)])
q = sorted(H)[-4:]; print("Homeownership rate, mean of %s to %s: %.1f%% (CFG.RN_OWN)" % (q[0], q[-1], sum(H[k] for k in q) / 4))
