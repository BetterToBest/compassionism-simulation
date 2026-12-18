---
description: End the session - rewrite HANDOFF.md, update the ledger, print the next kickoff prompt, then stop.
---
Do these four things, in order, then stop. Do not start new work.

1. **Rewrite `HANDOFF.md`** at the repository root, under 40 lines, plain words, no bare labels. Sections:
   - **What shipped** this session (commits, files, results; one line each).
   - **Branch and pull request state** (branch, head commit, pull request links and whether draft/ready/merged, CI state).
   - **Long jobs in flight** (if any): where they run (Runpod pod id), the pinned commit, where results land, how to tell they are done (the `DONE` file in BetterToBest/compassionism-sim-results).
   - **Next 3 actions**, numbered, each doable from this file alone.
   - **Files to touch** for those actions (paths, with line ranges or grep patterns for files over 300 lines).
   - **Pitfalls** (what went wrong or nearly did; tokens, expiry dates, environment limits).
   If the session changed index.html, harness.js or the long dev documents, run `node dev/tools/codemap.js` first so `dev/CODEMAP.md` has current line numbers.
   Commit it with a clear message and push the session branch.

2. **Update the ledger in one write.** The ledger is the claude.ai artifact https://claude.ai/artifact/WzeHQJWsPmY1yksiwPkvHF (slug `f2e56472-03b6-43d0-9219-60e53cc4703a`), project `hub`: items in `hub-items/<ID>`, state in `hub-meta/state`. Never read it whole; `db_get` only `hub-meta/state` and the step you worked on. If the session started in BetterToBest/research-update (`/start-session`), prefer that repository's `/end-session` (`.claude/skills/end-session/SKILL.md`) over this command. In a single `db_write` (with `ifVersion` on each existing document): set the finished steps' `status` to "done" with `closed`, set `hub-meta/state` `next` and `handoff`, and add a `hub-sessions/<date>-<ID>` log line. If no ledger tool is available, put the exact changes under a heading `Ledger updates for Duke` at the end of `HANDOFF.md` instead (this may take it past 40 lines).

3. **Print a kickoff prompt** for the next session, under 120 words, in a fenced block. Its first line must read:
   `Suggested model and effort: <model>, <effort> (<reason in a few words>)`
   choosing: Opus, high effort for engine or statistics work; Opus, medium effort for supervised long runs; Sonnet, medium effort for page work; Sonnet, low effort for packaging. The rest says: read `HANDOFF.md` only, then do its next action.
   (The model name goes in this chat reply only, never in a pushed file.)

4. Stop.
