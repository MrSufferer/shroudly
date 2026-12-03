# PRD and ticket refinements

**Status:** Initial refinement published 2026-10-14; stack and selected-design refinement published and verified 2026-10-16 after confirmed shared understanding. Parent issue #2 and child issues #3–#18 match the prepared bodies; all sixteen child bodies match the local manifest. Existing issue states and labels were preserved. Documentation updates do not establish implementation or qualification.

Use [the technical specification](./preprod-technical-spec.md) as the reviewed detail for [PRD #2](https://github.com/MrSufferer/shroudly/issues/2). Incorporate its requirements into the PRD and child acceptance criteria while preserving unresolved human and qualification gates. `docs/issue-2-child-issues.md` and native issue bodies must agree after publication.

## Common corrections

- Replace manifest ordinals in dependency prose with native GitHub issue links using the mapping below. Do not infer that a `ready-for-agent` label proves dependencies or release gates have passed.
- Replace the old sixteen-section user-story references with the actual PRD numeric stories listed in the technical specification. Preserve unrelated stories when rewriting a ticket.
- Remove each accidental following-ticket heading from the preceding ticket body.
- Add a per-ticket distinction between required behavior, implemented behavior, tests, real-network evidence, and outstanding human gates.
- Keep current configuration pins, local proving, privacy rules, threshold randomness, and financial authority ADRs. Do not reopen resolved compatibility based on stale comments.

## Native dependency mapping

This translates the existing manifest's dependency intent. Include the additional verification dependencies described below when sequencing implementation.

| Native issue | Subject | Native dependencies |
| --- | --- | --- |
| #3 | Feasibility and constants | None |
| #4 | Provider accounts | #3 |
| #5 | Asset and faucet | #3 |
| #6 | Randomness | #3 |
| #7 | Yield | #3, #5 |
| #8 | Pool accounting | #5, #6, #7 |
| #9 | Settlement and authorities | #6, #7, #8 |
| #10 | Participant facade | #5, #6, #7, #8, #9 |
| #11 | Recovery and private state | #10 |
| #12 | Backup Accounts | #11, #4 |
| #13 | Sponsor Service | #4, #10, #12 |
| #14 | Genuine adapter | #4, #10, #11 |
| #15 | Web journeys | #10, #11, #12, #13, #14 |
| #16 | Automation and operations | #6, #7, #9, #13, #14 |
| #17 | Isolation and runbook | #4 through #16 |
| #18 | Qualification | #3 through #17 |

## Acceptance additions

### #3 — Feasibility

Measure a cohort capacity greater than five using actual compilation, proving, and settlement. Include multiple outstanding claims, bounded historical catch-up, interval weight resets, cumulative Principal cap, and enforced-pause timing in the genuine property matrix. Record the measured capacity as a release constant and obtain the corresponding reviewed constant amendment; do not invent a number or weaken privacy to meet it.

### #8 — Pool accounting

Enforce total Principal at most 1,000 `tMIX` for the stable deployment-scoped participant identity. Verify repeated deposits, note splitting, full and fractional withdrawals, capacity restored by withdrawal, and minimum new contribution of 1 `tMIX`. Test positive interval weights independently across fixed UTC draws; full withdrawal preserves historical eligibility without granting future weight. Separate minimum disclosure threshold from measured maximum admission capacity.

### #9 — Settlement and authorities

Support separate per-draw Prize liabilities, claim nullifiers, finalized-selection timestamps, and claim deadlines. Preserve earlier claims while later draws proceed. Extend only claims actually blocked by enforced settlement pauses by their blocked duration; test pause expiry/renewal, unaffected claims, and exact deadline boundaries. Historical rights must not permanently occupy admission capacity. Test reserve conservation across claim, expiry, rollover, pause, and late finalization.

### #10, #11, #14 — Facade, private state, genuine runtime

Replace memory-only genuine state with encrypted IndexedDB and a durable journal. Prove that the Recovery Kit contains complete genuine recovery material. Persist required material before submit and recover after crashes before submit, during observation, after finality, and before final local commit. Failed storage writes prevent submission. Qualify strict durability and persistent-storage behavior in supported Chrome. Preserve affected-action blocks until reconciliation and distinguish absent private state from an outdated remote backup.

The genuine adapter must integrate the journal and restored witness state from #11 before qualification, even though the old dependency list omits that integration. Provide versioned data schemas and migration rules. The Recovery Kit unlocks saved state; keys remain in session memory. Enforce same-browser writer exclusion and explicit transfer, and disclose unsupported simultaneous copied-kit use across devices.

### #12 — Backup Accounts

Retain optional encrypted remote backup and generation compare-and-swap. Verify stale upload rejection, explicit writer handoff, stale restore reconciliation, failed upload after finalized action, and current-local-state use during remote outage. Delete the live Auth account and ciphertext, not merely null the ciphertext field. Verify and disclose actual provider-copy retention and separately retained sponsor records.

### #13 — Sponsor Service

Provide authenticated status lookup for the original bound idempotency key: confirmed non-submission, pending/unknown, submitted, finalized. At eight seconds show an observation timeout; do not authorize direct fallback from an unknown result. Resume after reload, preserve unresolved records across restarts, reconcile late completion, and reject key reuse with changed authorization. Missing records remain unknown. Specify authoritative non-submission evidence and fresh approval requirements.

Preserve the remainder of rolling twenty-four-hour quota after same-email account recreation using a keyed email-derived marker until quota expiry. Disclose its personal-data status and separately retained unresolved requests. Test deletion at quota exhaustion, re-enrollment before/after expiry, key rotation, durable-store outage, late submission, and operator investigation without unsafe financial overrides.

### #6, #7, #16 — Randomness, yield, automation

Keep original interval deadlines and fixed UTC boundaries. Finalize valid historical draws in order through bounded resumable catch-up; never accept a late reveal. Cancel a draw that missed its required reveal threshold and roll its Prize forward. Verify at-most-once yield checkpoints and reserve allocation, concurrent permitted callers, delayed indexer observations, and admission into the currently open interval during earlier reveal/claim periods.

### #15 — Web journeys

Add participant-visible unlock, storage failure, backup freshness, unresolved sponsored submission, restore reconciliation, tab exclusion, device transfer, capacity, historical draw, and pause-adjusted claim states. Each journey needs explicit starting state, trigger, result, message, retry/recovery rule, and assertion. Avoid implementation terminology in product copy; disclose limits in terms relevant to participant decisions.

### #17, #18 — Operations and qualification

Document supported single-installation scope, unresolved-request investigation, encrypted-state schema upgrades, storage-loss recovery limits, quota-marker retention, actual provider retention, and bounded catch-up. Validate the accepted changes through genuine contract properties, deterministic browser failures, and finalized supported-wallet evidence. Keep provider setup, human wallet actions, authority handoff, capacity measurement, and witness-recovery verification visible as gates until they pass.

## Authorized publication sequence

1. Update the parent PRD with the reviewed stack responsibilities, lifecycle rules, and acceptance matrix, using the existing atomic stories as anchors.
2. Reconcile the checked-in manifest and child bodies, correct links/story references/trailing headings, and add the acceptance requirements above.
3. Audit dependency and readiness labels against actual open gates. Do not close tickets or report qualification based on documentation edits.

## Confirmed stack and selected design — 2026-10-16

The maintainer confirmed all seventeen decisions and the consolidated shared understanding. The complete current source bodies are in `docs/issue-2-child-issues.md`; accepted requirements and cases are in `docs/preprod-technical-spec.md`. `docs/midnight-stack-review.md` retains the documentation evidence, feasibility limits and selected C reconciliation. Parent #2 and affected children #3, #5–#12, #14–#18 now contain this refinement; read-back verification passed. #4 hosting and #13 sponsorship retain their existing responsibilities. No issue is closed and no release qualification is asserted.
