# Proposal: an outside formal check of the Compassionism Simulation

December 23, 2026

## The request

We ask someone outside the Better To Best project to check nine mathematical statements behind the Compassionism Simulation, release 5.9.23. Each would be written in Lean 4, proved or refuted, and matched to the words of its source.

The method is the one [Formal Economics](https://formal-economics.github.io/about/) uses for published economic theory. We ask its team, or any reader who works in Lean, for one of two things:

1. **A review of the statements.** We draft the Lean statements and proofs with the team's open-source agents. You check that each statement says what our source says.
2. **An independent formalization.** You choose any of the nine and write the statement and proof yourself, without seeing ours.

The second is the stronger check. The first takes less of your time.

## What the model is

The [Compassionism Simulation](https://bettertobest.github.io/compassionism-simulation/) follows 500 simulated US adults for 20 or 40 years, with and without a proposed programme. Adults receive Basic Units, which buy essentials and can be converted to dollars through contributed work.

An AI model, Claude, wrote the mathematics and code from the framework author's concepts. No independent economist has reviewed it. The [README](https://github.com/BetterToBest/compassionism-simulation/blob/v5.9.23/README.md) gives the full attribution.

The headline results assume that new output matches every dollar the programme pays. That is a design assumption, not a finding. The model's own mechanism produces about 1% of that output.

## The statements to check

We expect all nine to hold. Drafting this list led us to correct two of them (1 and 9) and to write one down for the first time (3). The corrected texts came in [simulation pull request 209](https://github.com/BetterToBest/compassionism-simulation/pull/209) and [paper pull request 54](https://github.com/BetterToBest/research-hub/pull/54). Our expectations come from checks by hand, not from Lean.

| No. | Statement | Source | What we expect |
|---|---|---|---|
| 1 | Under the capacity price rule, inflation follows π(t) = (1 + φ − κ)π(t−1) − φπ(t−2) + κm. With steady money growth m and 0 ≤ φ < 1, it settles at m if and only if 0 < κ < 2(1 + φ). | [Price rule report, section 3](https://github.com/BetterToBest/compassionism-simulation/blob/673b5fa532beeb7b36ea7d59f23bcf668cb09e6a/dev/reports/s67-price-rule-derivation.md) | Holds. Release 5.9.23 left out the upper limit on κ. The model's values (φ 0.783, κ 0.445) are inside it. |
| 2 | When (1 + φ − κ)² < 4φ, the path is a damped wave. It shrinks by a factor √φ a year, with period 2π / arccos((1 + φ − κ) / (2√φ)). | Same section | Holds for 0 < φ < 1. |
| 3 | The conversion fee is an adjustable policy setting. With base rate t < 1 and s > 0 added per rate point above 3, dollars kept per unit rise with the rate r only up to r = (1 − t + 3s) / (2s), if that is at least 3 and the 75% cap on the fee is not reached. | [Model specification, 6.6](https://github.com/BetterToBest/compassionism-simulation/blob/673b5fa532beeb7b36ea7d59f23bcf668cb09e6a/MODEL_SPEC.md) | Holds. On the model's example schedule (t 12%, s 4 points) the turning point is 12.5. Communities choosing a schedule can use the formula to see where the top of the scale flattens. |
| 4 | If each adult's yearly money identity holds, total wealth changes only by the listed flows, for any number of adults and years. The same holds for Basic Units. | [Model specification, 11](https://github.com/BetterToBest/compassionism-simulation/blob/v5.9.23/MODEL_SPEC.md) | Holds. |
| 5 | Unmatched new money is U = (1 − a) × (units spent + conversions paid − matched output). At full backing (a = 1) it is zero, so this rule adds no inflation from the payout. | [Model specification, 6.12](https://github.com/BetterToBest/compassionism-simulation/blob/v5.9.23/MODEL_SPEC.md) | Holds. It shows that low inflation at full backing follows from the assumption. |
| 6 | With constant yearly chances of escaping and entering poverty, where 0 < their sum < 1, the poverty rate converges to entry / (escape + entry). | [Community monetary development, 3.3](https://bettertobest.github.io/research-hub/community-monetary-development.html) | Holds. |
| 7 | If the allocation is worth at least the transfers it replaces, conversion is optional, and financing lowers no one's income or raises prices, no adult is worse off. | [Optimal transfer design, Proposition 1](https://bettertobest.github.io/research-hub/optimal-transfer-design.html) | Holds, possibly with a preference condition added. The paper says no financing it specifies meets the third condition. |
| 8 | One market with continuous, strictly decreasing demand and continuous, non-decreasing supply has exactly one clearing price, if demand exceeds supply at zero and falls short at some higher price. | [Optimal transfer design, Lemma 2](https://bettertobest.github.io/research-hub/optimal-transfer-design.html) | Holds. |
| 9 | For a defined system of money and two prices: a steady state with binding conversion caps is locally stable if a share of money is withdrawn each period, and none exists if no money is withdrawn. Without binding caps, stability depends on how withdrawal compares with the feedback from prices. | [Dual currency systems, Theorem 2](https://bettertobest.github.io/research-hub/dual-currency-inflation.html) | Holds. The version published before Dec 23, 2026 named no system. |

Statements 1 and 2 concern an alternative price rule that the project reports beside its main results. They do not affect the headline figures.

## What this would not cover

A passed check would mean that these statements follow from their stated assumptions. It would not mean that the simulation's results are right.

- **The simulated results.** Poverty, wealth and inflation figures come from 500 paired random runs, not from theorems. [REPRODUCE.md](https://github.com/BetterToBest/compassionism-simulation/blob/v5.9.23/REPRODUCE.md) gives the commands to rerun them.
- **The code.** A proof about a written rule does not show that the JavaScript follows it.
- **The assumptions.** Whether full backing, the take-up rates or the spending share are realistic needs an economist. The [review checklist](https://github.com/BetterToBest/compassionism-simulation/blob/v5.9.23/ECONOMIST-REVIEW.md) sets out those questions, and we welcome answers to any row.

## How we would work

- **Fixed version.** Simulation statements refer to release 5.9.23, with the documentation corrections named above. We would record the exact version of each paper before work starts.
- **Independence.** The Formal Economics agents run in Claude Code, and Claude also wrote this model. If we run them ourselves, that is a self-check. An outside person must confirm that the statements match their sources.
- **Every result published.** We would publish each Lean file and assumption record, including refutations and statements left unproved.
- **Corrections.** A refuted statement would be corrected in its source, with a dated note that credits the reviewer.
- **Licences.** The Formal Economics repository is under Apache 2.0. Our papers are under CC BY 4.0.

To take part, or to say that this is outside your scope, open an issue on the [simulation's repository](https://github.com/BetterToBest/compassionism-simulation/issues).
