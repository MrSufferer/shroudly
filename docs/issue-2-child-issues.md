# Issue #2 child-issue manifest

## Approved vertical-slice execution plan — 2026-10-17

The maintainer approved this replacement execution breakdown after reviewing the
workstream tickets for vertical slicing. Use the new sub-issues below for implementation.
The earlier #3–#18 bodies are preserved as scope references, not a second execution queue.
Their titles, bodies, states and labels were not changed during initial publication.
The follow-up cleanup closed #3–#18 as superseded and removed their actionable triage labels.
Each closed issue links to its replacements; closure does not claim implementation completion.
The parent PRD content was preserved; the new issues are attached as native sub-issues.

Blocking relationships are native GitHub dependencies.
Labels distinguish implementation work from human setup and review gates.
An open implementation issue with unresolved blockers is not on the executable frontier.

| Slice | GitHub issue | Title | Blocked by | Label |
| --- | --- | --- | --- | --- |
| 01 | [#20](https://github.com/MrSufferer/shroudly/issues/20) | Prepare genuine Preprod access | None | `ready-for-human` |
| 02 | [#21](https://github.com/MrSufferer/shroudly/issues/21) | Prove enforceable asset custody | [#20](https://github.com/MrSufferer/shroudly/issues/20) | `ready-for-agent` |
| 03 | [#22](https://github.com/MrSufferer/shroudly/issues/22) | Prove private offline participation and exits | None | `ready-for-agent` |
| 04 | [#23](https://github.com/MrSufferer/shroudly/issues/23) | Prove network-enforced draw and claim clocks | [#20](https://github.com/MrSufferer/shroudly/issues/20) | `ready-for-agent` |
| 05 | [#24](https://github.com/MrSufferer/shroudly/issues/24) | Prove genuine browser recovery | [#20](https://github.com/MrSufferer/shroudly/issues/20) | `ready-for-agent` |
| 06 | [#25](https://github.com/MrSufferer/shroudly/issues/25) | Accept the proven protocol and authority model | [#21](https://github.com/MrSufferer/shroudly/issues/21), [#22](https://github.com/MrSufferer/shroudly/issues/22), [#23](https://github.com/MrSufferer/shroudly/issues/23), [#24](https://github.com/MrSufferer/shroudly/issues/24) | `ready-for-human` |
| 07 | [#26](https://github.com/MrSufferer/shroudly/issues/26) | Open the supported participant experience | [#24](https://github.com/MrSufferer/shroudly/issues/24) | `ready-for-agent` |
| 08 | [#27](https://github.com/MrSufferer/shroudly/issues/27) | Obtain genuine faucet funds | [#21](https://github.com/MrSufferer/shroudly/issues/21), [#25](https://github.com/MrSufferer/shroudly/issues/25), [#26](https://github.com/MrSufferer/shroudly/issues/26) | `ready-for-agent` |
| 09 | [#28](https://github.com/MrSufferer/shroudly/issues/28) | Make the first recoverable contribution | [#27](https://github.com/MrSufferer/shroudly/issues/27) | `ready-for-agent` |
| 10 | [#29](https://github.com/MrSufferer/shroudly/issues/29) | Withdraw Principal safely | [#28](https://github.com/MrSufferer/shroudly/issues/28) | `ready-for-agent` |
| 11 | [#30](https://github.com/MrSufferer/shroudly/issues/30) | Contribute repeatedly across multiple notes | [#28](https://github.com/MrSufferer/shroudly/issues/28) | `ready-for-agent` |
| 12 | [#31](https://github.com/MrSufferer/shroudly/issues/31) | Complete an automated draw and show its journal entry | [#28](https://github.com/MrSufferer/shroudly/issues/28) | `ready-for-agent` |
| 13 | [#32](https://github.com/MrSufferer/shroudly/issues/32) | Check and claim one Prize | [#31](https://github.com/MrSufferer/shroudly/issues/31) | `ready-for-agent` |
| 14 | [#33](https://github.com/MrSufferer/shroudly/issues/33) | Handle overlapping Prize opportunities | [#32](https://github.com/MrSufferer/shroudly/issues/32) | `ready-for-agent` |
| 15 | [#34](https://github.com/MrSufferer/shroudly/issues/34) | Cancel a draw after a missed reveal threshold | [#31](https://github.com/MrSufferer/shroudly/issues/31) | `ready-for-agent` |
| 16 | [#35](https://github.com/MrSufferer/shroudly/issues/35) | Catch up overdue draws while preserving exits | [#29](https://github.com/MrSufferer/shroudly/issues/29), [#31](https://github.com/MrSufferer/shroudly/issues/31) | `ready-for-agent` |
| 17 | [#36](https://github.com/MrSufferer/shroudly/issues/36) | Apply pauses and claim extensions correctly | [#29](https://github.com/MrSufferer/shroudly/issues/29), [#32](https://github.com/MrSufferer/shroudly/issues/32) | `ready-for-agent` |
| 18 | [#37](https://github.com/MrSufferer/shroudly/issues/37) | Replenish reserves through the approved authority path | [#31](https://github.com/MrSufferer/shroudly/issues/31) | `ready-for-agent` |
| 19 | [#38](https://github.com/MrSufferer/shroudly/issues/38) | Protect an unlocked installation | [#28](https://github.com/MrSufferer/shroudly/issues/28) | `ready-for-agent` |
| 20 | [#39](https://github.com/MrSufferer/shroudly/issues/39) | Prepare backup authentication and email delivery | None | `ready-for-human` |
| 21 | [#40](https://github.com/MrSufferer/shroudly/issues/40) | Create an encrypted remote backup | [#28](https://github.com/MrSufferer/shroudly/issues/28), [#39](https://github.com/MrSufferer/shroudly/issues/39) | `ready-for-agent` |
| 22 | [#41](https://github.com/MrSufferer/shroudly/issues/41) | Restore an older backup safely | [#40](https://github.com/MrSufferer/shroudly/issues/40) | `ready-for-agent` |
| 23 | [#42](https://github.com/MrSufferer/shroudly/issues/42) | Delete a backup account with accurate retention disclosure | [#40](https://github.com/MrSufferer/shroudly/issues/40) | `ready-for-agent` |
| 24 | [#43](https://github.com/MrSufferer/shroudly/issues/43) | Prepare sponsor hosting and credentials | None | `ready-for-human` |
| 25 | [#44](https://github.com/MrSufferer/shroudly/issues/44) | Complete a sponsored contribution safely | [#28](https://github.com/MrSufferer/shroudly/issues/28), [#39](https://github.com/MrSufferer/shroudly/issues/39), [#43](https://github.com/MrSufferer/shroudly/issues/43) | `ready-for-agent` |
| 26 | [#45](https://github.com/MrSufferer/shroudly/issues/45) | Fall back after confirmed non-submission | [#44](https://github.com/MrSufferer/shroudly/issues/44) | `ready-for-agent` |
| 27 | [#46](https://github.com/MrSufferer/shroudly/issues/46) | Reset the local experience without losing pending obligations | [#28](https://github.com/MrSufferer/shroudly/issues/28) | `ready-for-agent` |
| 28 | [#47](https://github.com/MrSufferer/shroudly/issues/47) | Publish operational health and rehearse an incident | [#31](https://github.com/MrSufferer/shroudly/issues/31), [#36](https://github.com/MrSufferer/shroudly/issues/36), [#44](https://github.com/MrSufferer/shroudly/issues/44) | `ready-for-agent` |
| 29 | [#48](https://github.com/MrSufferer/shroudly/issues/48) | QA plan and human sign-off for the complete Preprod release | [#20](https://github.com/MrSufferer/shroudly/issues/20), [#21](https://github.com/MrSufferer/shroudly/issues/21), [#22](https://github.com/MrSufferer/shroudly/issues/22), [#23](https://github.com/MrSufferer/shroudly/issues/23), [#24](https://github.com/MrSufferer/shroudly/issues/24), [#25](https://github.com/MrSufferer/shroudly/issues/25), [#26](https://github.com/MrSufferer/shroudly/issues/26), [#27](https://github.com/MrSufferer/shroudly/issues/27), [#28](https://github.com/MrSufferer/shroudly/issues/28), [#29](https://github.com/MrSufferer/shroudly/issues/29), [#30](https://github.com/MrSufferer/shroudly/issues/30), [#31](https://github.com/MrSufferer/shroudly/issues/31), [#32](https://github.com/MrSufferer/shroudly/issues/32), [#33](https://github.com/MrSufferer/shroudly/issues/33), [#34](https://github.com/MrSufferer/shroudly/issues/34), [#35](https://github.com/MrSufferer/shroudly/issues/35), [#36](https://github.com/MrSufferer/shroudly/issues/36), [#37](https://github.com/MrSufferer/shroudly/issues/37), [#38](https://github.com/MrSufferer/shroudly/issues/38), [#39](https://github.com/MrSufferer/shroudly/issues/39), [#40](https://github.com/MrSufferer/shroudly/issues/40), [#41](https://github.com/MrSufferer/shroudly/issues/41), [#42](https://github.com/MrSufferer/shroudly/issues/42), [#43](https://github.com/MrSufferer/shroudly/issues/43), [#44](https://github.com/MrSufferer/shroudly/issues/44), [#45](https://github.com/MrSufferer/shroudly/issues/45), [#46](https://github.com/MrSufferer/shroudly/issues/46), [#47](https://github.com/MrSufferer/shroudly/issues/47) | `ready-for-human` |

The credential prerequisites are slices 01, 20 and 24.
The final slice contains the nested QA execution plan and human release sign-off.

## Earlier workstream manifest (historical scope reference)

These are the reviewed source bodies for the native Shroudly Preprod sub-issues attached to [#2](https://github.com/MrSufferer/shroudly/issues/2). The 2026-10-14 refinement corrects native issue dependencies and actual PRD story references, incorporates the accepted technical requirements, and removes accidental next-ticket headings. The confirmed 2026-10-16 stack and selected-design refinements are included below. The labels below record the earlier tracker classification. Issues #3–#18 are now closed as superseded; use the approved vertical-slice map above for the active queue.

## Native issue map

| Native issue | Subject | Status label |
| --- | --- | --- |
| [#3](https://github.com/MrSufferer/shroudly/issues/3) | Feasibility and safety constants | `needs-info` |
| [#4](https://github.com/MrSufferer/shroudly/issues/4) | Provider accounts and immutable deployment inputs | `ready-for-human` |
| [#5](https://github.com/MrSufferer/shroudly/issues/5) | Shielded tMIX asset and faucet | `needs-info` |
| [#6](https://github.com/MrSufferer/shroudly/issues/6) | Threshold randomness | `needs-info` |
| [#7](https://github.com/MrSufferer/shroudly/issues/7) | Yield adapter | `needs-info` |
| [#8](https://github.com/MrSufferer/shroudly/issues/8) | Pool accounting | `needs-info` |
| [#9](https://github.com/MrSufferer/shroudly/issues/9) | Settlement and authorities | `needs-info` |
| [#10](https://github.com/MrSufferer/shroudly/issues/10) | Participant facade and deterministic adapter | `ready-for-agent` |
| [#11](https://github.com/MrSufferer/shroudly/issues/11) | Recovery Kit and private-state lifecycle | `ready-for-agent` |
| [#12](https://github.com/MrSufferer/shroudly/issues/12) | Backup Accounts | `ready-for-agent` |
| [#13](https://github.com/MrSufferer/shroudly/issues/13) | DUST Sponsor Service | `ready-for-agent` |
| [#14](https://github.com/MrSufferer/shroudly/issues/14) | Genuine Preprod adapter | `ready-for-agent` |
| [#15](https://github.com/MrSufferer/shroudly/issues/15) | Shroudly web journeys | `ready-for-agent` |
| [#16](https://github.com/MrSufferer/shroudly/issues/16) | Automation and operations | `ready-for-agent` |
| [#17](https://github.com/MrSufferer/shroudly/issues/17) | Isolation and runbook | `ready-for-agent` |
| [#18](https://github.com/MrSufferer/shroudly/issues/18) | Preprod qualification and publication | `ready-for-human` |

## #3 — Feasibility and safety constants (`needs-info`)

- **User stories / ADRs:** PRD story numbers 9–47, 72, 77–80; ADR 0001, 0009, 0011, 0027; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** none.
- **Public seams:** contract boundary/custody experiment; generated reference runner; sanitized build profile.
- **Tests:** Compact compile and key validation; financial/privacy/randomness/authority property matrix; deterministic reference tests.
- **Evidence:** exact candidate-profile versions, source/artifact hashes, genuine feasibility outputs, and [the feasibility report](../midnight/feasibility-report.md).
- **Human gate:** maintainer supplies the accepted Compact language profile or approves a reviewed compatibility update before contract-dependent work resumes.

### Accepted refinement — 2026-10-14

Measure a cohort capacity greater than five using actual compilation, proving, and settlement. Include multiple outstanding claims, bounded historical catch-up, interval weight resets, cumulative Principal cap, and enforced-pause timing in the genuine property matrix. Record the measured capacity as a release constant and obtain the corresponding reviewed constant amendment; do not invent a number or weaken privacy to meet it.

### Confirmed stack and selected-design refinement — 2026-10-16

Treat exact current pins as a candidate profile; do not upgrade blindly or adopt skill snippets as compatibility evidence. Run four reproducible experiments before qualification: (1) proposed contract boundary and genuine custody; (2) private exact weighted settlement with offline participants, capacity above five, catch-up and safe withdrawals with unresolved draws; (3) network-enforced clocks and measured proposed claim margin; (4) genuine supported Lace/Chrome lifecycle with participant-operated local proving, durable preparation, authorization/funding/submission, finality/indexer/fresh query and witness-complete recovery. Record source/tool/package versions, circuit/artifact hashes, commands, outputs, limitations and pass/fail without secrets or complete payloads.

Prefer co-locating pool, randomness verification and Simulated Yield accounting using source modules; separate the asset only with demonstrated custody enforcement. ADR 0013 remains accepted until a viable result plus authority/upgrade review justifies superseding it; retain opt-in migration. Compilation, SDK batching and imports do not establish cross-contract authenticity. Public ledger fields remain public without export. Failed privacy/offline/time feasibility blocks qualification and returns an evidenced trade-off for decision; it does not authorize public weights, operator secrets or participant check-ins.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #4 — Provider accounts and immutable deployment inputs (`ready-for-human`)

- **User stories / ADRs:** PRD story numbers 87–89, 91–93, 98–105; ADR 0010, 0017, 0018, 0023, 0026.
- **Dependencies:** [#3](https://github.com/MrSufferer/shroudly/issues/3).
- **Public seams:** Vercel variables, Render service, Supabase project, Resend domain, Better Stack workspace, Midnight Preprod endpoints.
- **Tests:** configuration generation, least-privilege audit, MFA and rotation drill.
- **Evidence:** sanitized variable-name snapshot, provider project IDs, permissions, and billing status; never values.
- **Human gate:** maintainer creates accounts, enables MFA, funds Preprod, and enters secrets directly into provider stores.

### Accepted refinement — 2026-10-14

Verify the actual configured provider backup retention and qualified browser/wallet endpoints. Account creation and secret provisioning remain human gates; this refinement does not mark them complete.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #5 — Shielded tMIX asset and faucet (`needs-info`)

- **User stories / ADRs:** PRD story numbers 9–12, 18, 23; ADR 0009, 0027.
- **Dependencies:** [#3](https://github.com/MrSufferer/shroudly/issues/3).
- **Public seams:** `TmixAsset` Compact contract and `TmixAssetLedger` reference.
- **Tests:** six-decimal accounting, epoch nullifiers, shared-cap exhaustion, reserve segregation, one-shot automation allocation.
- **Evidence:** contract artifact hash and cap/faucet assertions.
- **Human gate:** deployer submits the reviewed asset contract on Preprod.

### Accepted refinement — 2026-10-14

Preserve the stable deployment-scoped participant identity used by pool accounting. Faucet epoch nullifiers and account identities do not establish distinct humans. Keep the bounded issuance and automation-allocation invariants.

### Confirmed stack and selected-design refinement — 2026-10-16

Qualify any separate asset boundary through actual shielded custody and contract-enforced dependency binding. Counter increments or caller attestations do not demonstrate asset backing. Coordinate the conditional topology experiment with #3/#8; do not supersede ADR 0013 before viable evidence and authority review. Preserve issuance, faucet and allocation invariants, and distinguish participant credentials from wallet accounts and extension IDs.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #6 — Threshold randomness (`needs-info`)

- **User stories / ADRs:** PRD story numbers 32–38; ADR 0003, 0027.
- **Dependencies:** [#3](https://github.com/MrSufferer/shroudly/issues/3).
- **Public seams:** `RandomnessThreshold`, commit/reveal automation commands, contributor domain derivation.
- **Tests:** unique contributors/commits/reveals, deadlines, canonical ordering, two-of-three threshold, no fallback, domain isolation.
- **Evidence:** redacted commit/reveal receipt set and aggregate hash.
- **Human gate:** maintainer provisions isolated GitHub, Render, and offline contributor credentials.

### Accepted refinement — 2026-10-14

Keep original interval deadlines and fixed UTC boundaries. Finalize valid historical draws in order through bounded resumable catch-up; never accept a late reveal. Cancel a draw that missed its required reveal threshold and roll its Prize forward. Verify at-most-once yield checkpoints and reserve allocation, concurrent permitted callers, delayed indexer observations, and admission into the currently open interval during earlier reveal/claim periods.

### Confirmed stack and selected-design refinement — 2026-10-16

Prove registered contributor/draw binding and authenticated randomness consumption within the proposed contract boundary; reject arbitrary caller-supplied results. Co-location is an experiment under #3, not an already accepted replacement for ADR 0013. Enforce commit/reveal deadlines using qualified network-time predicates, rejecting forged, early and late caller times; preserve original UTC boundaries, threshold, canonical ordering and no fallback. SDK batching/module imports do not authenticate another contract.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #7 — Yield adapter (`needs-info`)

- **User stories / ADRs:** PRD story numbers 19, 21, 23–26, 31, 44; ADR 0002, 0006, 0027.
- **Dependencies:** [#3](https://github.com/MrSufferer/shroudly/issues/3), [#5](https://github.com/MrSufferer/shroudly/issues/5).
- **Public seams:** `YieldAdapter`, checkpoint/replenishment/rollover commands.
- **Tests:** deterministic intervals, bounded accrual, one-hour timelock, remaining-cap checks, reserve callback and rollover.
- **Evidence:** checkpoint and rollover state transitions with no Principal movement.
- **Human gate:** none beyond contract deployment.

### Accepted refinement — 2026-10-14

Keep original interval deadlines and fixed UTC boundaries. Finalize valid historical draws in order through bounded resumable catch-up; never accept a late reveal. Cancel a draw that missed its required reveal threshold and roll its Prize forward. Verify at-most-once yield checkpoints and reserve allocation, concurrent permitted callers, delayed indexer observations, and admission into the currently open interval during earlier reveal/claim periods.

### Confirmed stack and selected-design refinement — 2026-10-16

Bind at-most-once Simulated Yield allocation and segregated reserve accounting to actual shielded custody; a public counter or backend declaration is insufficient. Test the preferred co-located accounting boundary through #3 before replacing ADR 0013. Preserve separate per-draw liabilities during catch-up and overlapping claims, including principal withdrawals with unresolved historical intervals.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #8 — Pool accounting (`needs-info`)

- **User stories / ADRs:** PRD story numbers 13–22, 27, 29–31, 45–47; ADR 0005, 0006, 0009, 0027; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#5](https://github.com/MrSufferer/shroudly/issues/5), [#6](https://github.com/MrSufferer/shroudly/issues/6), [#7](https://github.com/MrSufferer/shroudly/issues/7).
- **Public seams:** `PrizePool`, principal notes, TWAB, withdrawal, cohort and solvency snapshots.
- **Tests:** partial/full withdrawals, flooring/residue, reserve segregation, continuous TWAB, cohort enforcement, Solvency Invariant.
- **Evidence:** property matrix and sanitized reserve snapshots.
- **Human gate:** independent maintainer reviews the deployed contract IDs before evidence capture.

### Accepted refinement — 2026-10-14

Enforce total Principal at most 1,000 `tMIX` for the stable deployment-scoped participant identity. Verify repeated deposits, note splitting, full and fractional withdrawals, capacity restored by withdrawal, and minimum new contribution of 1 `tMIX`. Test positive interval weights independently across fixed UTC draws; full withdrawal preserves historical eligibility without granting future weight. Separate minimum disclosure threshold from measured maximum admission capacity.

### Confirmed stack and selected-design refinement — 2026-10-16

Replace public participant balances/amounts/weights with genuine commitments and constrained proofs; non-exported ledger fields are still public. Audit ledger and circuit/proof transcripts for disclosures and linkages. Participant Identity is a deployment-scoped cryptographic credential preserved across notes/actions/recovery, distinct from account or extension IDs; fresh credentials can bypass the cap.

Demonstrate exact time-weighted selection and automatic participation while ordinary savers are offline without per-draw check-ins or operator-held secrets, with more than five eligible credentials. Preserve all historical weights and segregated liabilities when principal is withdrawn during unresolved earlier draws; backlog alone is not an exit condition. Enforce confirmed boundaries through qualified network predicates. Topology/custody experiment #3 must pass before superseding ADR 0013; failed privacy/performance feasibility returns a decision, not a silent policy relaxation.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #9 — Settlement and authorities (`needs-info`)

- **User stories / ADRs:** PRD story numbers 27–44, 64–74; ADR 0004, 0007, 0014, 0027; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#6](https://github.com/MrSufferer/shroudly/issues/6), [#7](https://github.com/MrSufferer/shroudly/issues/7), [#8](https://github.com/MrSufferer/shroudly/issues/8).
- **Public seams:** winning commitment, private ownership proof, claim nullifier, expiry/rollover, pause and authority circuits.
- **Tests:** permissionless finalization, wrong-owner rejection, one-shot claim, expiry, pause scope, governance threshold, deployer deadline.
- **Evidence:** selected-owner claim and authority transition records.
- **Human gate:** governance handoff and deployer removal are manual transactions.

### Accepted refinement — 2026-10-14

Support separate per-draw Prize liabilities, claim nullifiers, finalized-selection timestamps, and claim deadlines. Preserve earlier claims while later draws proceed. Extend only claims actually blocked by enforced settlement pauses by their blocked duration; test pause expiry/renewal, unaffected claims, and exact deadline boundaries. Historical rights must not permanently occupy admission capacity. Test reserve conservation across claim, expiry, rollover, pause, and late finalization.

### Confirmed stack and selected-design refinement — 2026-10-16

Prove private exact weighted settlement for offline savers, chronological bounded catch-up and independent overlapping liabilities without operator-held participant secrets or per-draw check-ins. Preserve valid withdrawals with unresolved historical intervals whenever witness/state safety permits. Demonstrate actual custody and authentic randomness within the proposed boundary.

Guarantee sixty usable minutes after finalized selection using network-enforced time. Only a conservative explicitly bounded margin measured with the pinned runtime and separately accepted as a release constant is allowed; no number, raw block-time accessor or future finality timestamp is assumed. Apply only actual enforced-pause extensions affecting the claim. Reject forged/early/late times. Preserve authority thresholds and opt-in migration; conditional co-location does not supersede ADR 0013 until viable evidence and authority review.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #10 — Participant facade and deterministic adapter (`ready-for-agent`)

- **User stories / ADRs:** PRD story numbers 7–8, 13–18, 48–62, 80; ADR 0010, 0022; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#5](https://github.com/MrSufferer/shroudly/issues/5), [#6](https://github.com/MrSufferer/shroudly/issues/6), [#7](https://github.com/MrSufferer/shroudly/issues/7), [#8](https://github.com/MrSufferer/shroudly/issues/8), [#9](https://github.com/MrSufferer/shroudly/issues/9).
- **Public seams:** typed `ParticipantApplication`, deterministic adapter, typed errors and receipts.
- **Tests:** complete local journey with injected time/randomness/finality/outage failures; no raw provider objects.
- **Evidence:** Playwright Mock Journey report explicitly labelled deterministic.
- **Human gate:** none.

### Accepted refinement — 2026-10-14

Replace memory-only genuine state with encrypted IndexedDB and a durable journal. Prove that the Recovery Kit contains complete genuine recovery material. Persist required material before submit and recover after crashes before submit, during observation, after finality, and before final local commit. Failed storage writes prevent submission. Qualify strict durability and persistent-storage behavior in supported Chrome. Preserve affected-action blocks until reconciliation and distinguish absent private state from an outdated remote backup.

The genuine adapter must integrate the journal and restored witness state from #11 before qualification, even though the old dependency list omits that integration. Provide versioned data schemas and migration rules. The Recovery Kit unlocks saved state; keys remain in session memory. Enforce same-browser writer exclusion and explicit transfer, and disclose unsupported simultaneous copied-kit use across devices.

### Confirmed stack and selected-design refinement — 2026-10-16

Model extension discovery, wallet account and deployment-scoped Participant Identity separately; verify account binding and isolate encrypted state/journals. Preserve credential and genuine witness material across recovery. Expose distinct unresolved/unchecked/verified per-draw states and specific action blockers. An unresolved deposit blocks only proven-conflicting actions, not every valid claim/exit. Add deterministic combined scenarios for expiring claim plus pending action, missing prover, stale backup and backlog. Expose separate hide-values and session-lock behavior; lock/disconnect clears decrypted application memory while retaining encrypted pending reconciliation.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #11 — Recovery Kit and private-state lifecycle (`ready-for-agent`)

- **User stories / ADRs:** PRD story numbers 48–51, 54–55, 57, 80; ADR 0005, 0007, 0023; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#10](https://github.com/MrSufferer/shroudly/issues/10).
- **Public seams:** Recovery Kit bundle, AES-256-GCM envelope, environment/deployment binding, retired archive rules.
- **Tests:** 256-bit key, export/restore drill, tamper and deployment mismatch, retired-state rejection, bigint round trip.
- **Evidence:** redacted drill result; never the key or plaintext witness.
- **Human gate:** maintainer performs the browser export/restore drill before first contribution.

### Accepted refinement — 2026-10-14

Replace memory-only genuine state with encrypted IndexedDB and a durable journal. Prove that the Recovery Kit contains complete genuine recovery material. Persist required material before submit and recover after crashes before submit, during observation, after finality, and before final local commit. Failed storage writes prevent submission. Qualify strict durability and persistent-storage behavior in supported Chrome. Preserve affected-action blocks until reconciliation and distinguish absent private state from an outdated remote backup.

The genuine adapter must integrate the journal and restored witness state from #11 before qualification, even though the old dependency list omits that integration. Provide versioned data schemas and migration rules. The Recovery Kit unlocks saved state; keys remain in session memory. Enforce same-browser writer exclusion and explicit transfer, and disclose unsupported simultaneous copied-kit use across devices.

### Confirmed stack and selected-design refinement — 2026-10-16

Verify complete genuine witness recovery using the candidate runtime and supported browser profile; identifier-only kit contents and successful decryption do not prove freshness or financial recovery. Separate extension/account/credential scopes. Lock/disconnect clears decrypted application state and keys, while encrypted durable state and original pending journals survive for later unlock/reconciliation. Hidden values alone are not a lock. No inactivity timeout or global cross-device lock is implied.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #12 — Backup Accounts (`ready-for-agent`)

- **User stories / ADRs:** PRD story numbers 51–56, 61, 91–92; ADR 0010, 0023.
- **Dependencies:** [#11](https://github.com/MrSufferer/shroudly/issues/11), [#4](https://github.com/MrSufferer/shroudly/issues/4).
- **Public seams:** Supabase migration/RLS, verified email/password/TOTP session, browser AES encryption, CAS generation and handoff.
- **Tests:** migration lint, RLS policy tests, AAL2 read/delete, stale generation, one-writer handoff, provider retention disclosure.
- **Evidence:** migration checksum and synthetic account drill.
- **Human gate:** human configures Supabase Auth, Resend SPF/DKIM/DMARC, and retention settings.

### Accepted refinement — 2026-10-14

Retain optional encrypted remote backup and generation compare-and-swap. Verify stale upload rejection, explicit writer handoff, stale restore reconciliation, failed upload after finalized action, and current-local-state use during remote outage. Delete the live Auth account and ciphertext, not merely null the ciphertext field. Verify and disclose actual provider-copy retention and separately retained sponsor records.

### Confirmed stack and selected-design refinement — 2026-10-16

Preserve deployment-scoped credential/account isolation and explicit single-installation transfer. Optional Backup Accounts do not establish wallet identity, decrypt secrets, or subscribe participants to prize alerts. Locking/disconnecting retains encrypted backups and pending reconciliation. Remote backup age does not block verified local actions; stale restore must reconcile genuine witness completeness.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #13 — DUST Sponsor Service (`ready-for-agent`)

- **User stories / ADRs:** PRD story numbers 58–62, 80, 96; ADR 0008, 0010, 0027.
- **Dependencies:** [#4](https://github.com/MrSufferer/shroudly/issues/4), [#10](https://github.com/MrSufferer/shroudly/issues/10), [#12](https://github.com/MrSufferer/shroudly/issues/12).
- **Public seams:** stateless HTTP handler, policy validator, idempotency and typed fallback.
- **Tests:** authentication, decoding, allowlists, value balance, participant proof/signature, quotas, timeout/rejection, redacted logs.
- **Evidence:** synthetic HTTP transcript with all credentials and payloads redacted.
- **Human gate:** operator funds only the bounded DUST hot balance and enters the Render secret.

### Accepted refinement — 2026-10-14

Provide authenticated status lookup for the original bound idempotency key: confirmed non-submission, pending/unknown, submitted, finalized. At eight seconds show an observation timeout; do not authorize direct fallback from an unknown result. Resume after reload, preserve unresolved records across restarts, reconcile late completion, and reject key reuse with changed authorization. Missing records remain unknown. Specify authoritative non-submission evidence and fresh approval requirements.

Preserve the remainder of rolling twenty-four-hour quota after same-email account recreation using a keyed email-derived marker until quota expiry. Disclose its personal-data status and separately retained unresolved requests. Test deletion at quota exhaustion, re-enrollment before/after expiry, key rotation, durable-store outage, late submission, and operator investigation without unsafe financial overrides.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #14 — Genuine Preprod adapter (`ready-for-agent`)

- **User stories / ADRs:** PRD story numbers 4–8, 48, 77–80, 84; ADR 0011, 0017; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#4](https://github.com/MrSufferer/shroudly/issues/4), [#10](https://github.com/MrSufferer/shroudly/issues/10), [#11](https://github.com/MrSufferer/shroudly/issues/11).
- **Public seams:** DApp Connector 4.0.1 discovery/connect; official wallet/proof/public/private/ZK/logging composition; finality observation.
- **Tests:** wallet/version/network rejection and finality/indexer/ledger lag states.
- **Evidence:** one minimal Lace transaction from the deployed public build.
- **Human gate:** maintainer authorizes Lace in qualified desktop Chrome.

### Accepted refinement — 2026-10-14

Replace memory-only genuine state with encrypted IndexedDB and a durable journal. Prove that the Recovery Kit contains complete genuine recovery material. Persist required material before submit and recover after crashes before submit, during observation, after finality, and before final local commit. Failed storage writes prevent submission. Qualify strict durability and persistent-storage behavior in supported Chrome. Preserve affected-action blocks until reconciliation and distinguish absent private state from an outdated remote backup.

The genuine adapter must integrate the journal and restored witness state from #11 before qualification, even though the old dependency list omits that integration. Provide versioned data schemas and migration rules. The Recovery Kit unlocks saved state; keys remain in session memory. Enforce same-browser writer exclusion and explicit transfer, and disclose unsupported simultaneous copied-kit use across devices.

### Confirmed stack and selected-design refinement — 2026-10-16

Assemble actual private/public/ZK/proof/wallet/submission providers against the pinned candidate profile. Qualify participant-operated local proving for exact Lace/Chrome versions, with setup/readiness checks and no silent hosted fallback. Prove genuine connect/unlock/durable prepare/prove/authorize/fund/submit/finality/indexer/fresh-query and crash/reload/witness-recovery lifecycle. Distinguish extension discovery ID from wallet account and deployment-scoped participant credential; prove account binding/isolation. Session lock/disconnect clears decrypted application memory and keys while durable encrypted pending reconciliation survives. Determine real action conflicts rather than blanket-disabling claims when any submission is unresolved.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #15 — Shroudly web journeys (`ready-for-agent`)

- **User stories / ADRs:** PRD story numbers 1–8, 13–18, 27–31, 39–61, 64–65, 69, 80, 85, 88, 94–95; ADR 0016, 0025, 0026; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#10](https://github.com/MrSufferer/shroudly/issues/10), [#11](https://github.com/MrSufferer/shroudly/issues/11), [#12](https://github.com/MrSufferer/shroudly/issues/12), [#13](https://github.com/MrSufferer/shroudly/issues/13), [#14](https://github.com/MrSufferer/shroudly/issues/14).
- **Public seams:** connection, recovery, faucet, contribution, withdrawal, draw, claim, backup, outage and reset views.
- **Tests:** Playwright deterministic journeys; accessibility, production bundle bridge scan, disclosure assertions.
- **Evidence:** sanitized browser artifacts and build profile.
- **Human gate:** supported desktop Chrome/Lace gate.

### Accepted refinement — 2026-10-14

Add participant-visible unlock, storage failure, backup freshness, unresolved sponsored submission, restore reconciliation, tab exclusion, device transfer, capacity, historical draw, and pause-adjusted claim states. Each journey needs explicit starting state, trigger, result, message, retry/recovery rule, and assertion. Avoid implementation terminology in product copy; disclose limits in terms relevant to participant decisions.

### Confirmed stack and selected-design refinement — 2026-10-16

Use selected **C — The draw journal** as visual direction: `prototype/shroudly-ui-directions`, selection commit `797432e`, prototype capture `95936c7`, source `apps/web/src/prototype/README.md`, screenshots `output/playwright/ui-prototype/`. Runnable throwaway reference: `pnpm prototype:ui`, `http://127.0.0.1:4173/?variant=C`. Prototype fixtures/copy are not blanket-approved requirements or evidence that this ticket is complete.

Keep chronology beside the private position, position first on narrow layouts. Prominently surface discovered claimable prizes in unlocked sessions, ordered by nearest enforceable deadline, with independent claims. Distinguish unresolved selection, unchecked eligibility, verified result, claimed, expired and rolled-over states; locked/stale/unavailable data is not proof of no prize. Show actual deadline and specific blockers. Block only proven-conflicting actions: combine expiring claim with pending deposit, unavailable local prover, stale backup and historical backlog in acceptance cases. Preserve original requests and safe independent exits/claims; no auto-claim, reset window for late discovery, or assumed extension for ordinary setup delays.

Provide local-prover setup/readiness with no hosted fallback, explicit hide-values and session-lock controls, and memory clearing on lock/disconnect while encrypted state/journal survives. Unsupported environments receive a public read-only journal and qualified desktop guidance, without private unlock/import or financial actions; responsive mock screenshots do not qualify mobile or authorize implicit device takeover. Before contribution disclose automatic offline participation but participant responsibility to return, check and claim in time. No Preprod email/push prize alerts or implied Backup Account/winner linkage. Verify final privacy copy against genuine transcripts rather than inheriting fixture wording.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #16 — Automation and operations (`ready-for-agent`)

- **User stories / ADRs:** PRD story numbers 24–27, 32–38, 44, 63–65, 90, 93–96; ADR 0015, 0019, 0023, 0027; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#6](https://github.com/MrSufferer/shroudly/issues/6), [#7](https://github.com/MrSufferer/shroudly/issues/7), [#9](https://github.com/MrSufferer/shroudly/issues/9), [#13](https://github.com/MrSufferer/shroudly/issues/13), [#14](https://github.com/MrSufferer/shroudly/issues/14).
- **Public seams:** idempotent randomness, checkpoint, finalization, health, reset and evidence commands; GitHub Actions and Render signer boundaries.
- **Tests:** dry-run commands, five-minute health detection, alert/log redaction, reset invalidation.
- **Evidence:** action run IDs, health snapshots, incident timeline, checksums.
- **Human gate:** Better Stack alert routing and Render signer approval.

### Accepted refinement — 2026-10-14

Keep original interval deadlines and fixed UTC boundaries. Finalize valid historical draws in order through bounded resumable catch-up; never accept a late reveal. Cancel a draw that missed its required reveal threshold and roll its Prize forward. Verify at-most-once yield checkpoints and reserve allocation, concurrent permitted callers, delayed indexer observations, and admission into the currently open interval during earlier reveal/claim periods.

### Confirmed stack and selected-design refinement — 2026-10-16

Automation must settle exact private weighted draws for offline savers without operator-held participant secrets or mandatory per-draw participant check-ins. Demonstrate feasibility through #3 before broad financial implementation. Use network-enforced UTC boundaries, valid original reveal windows and bounded chronological catch-up; preserve historical liabilities and safe exits. Configure topology and dependency identifiers from the reviewed experiment result, not an assumed four-contract or co-located deployment. No arbitrary operator/browser time authority or automatic private-prize notification service is introduced.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #17 — Isolation and runbook (`ready-for-agent`)

- **User stories / ADRs:** PRD story numbers 57, 75–79, 85, 87–89, 91–105; ADR 0017, 0018, 0023, 0026; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#4](https://github.com/MrSufferer/shroudly/issues/4), [#5](https://github.com/MrSufferer/shroudly/issues/5), [#6](https://github.com/MrSufferer/shroudly/issues/6), [#7](https://github.com/MrSufferer/shroudly/issues/7), [#8](https://github.com/MrSufferer/shroudly/issues/8), [#9](https://github.com/MrSufferer/shroudly/issues/9), [#10](https://github.com/MrSufferer/shroudly/issues/10), [#11](https://github.com/MrSufferer/shroudly/issues/11), [#12](https://github.com/MrSufferer/shroudly/issues/12), [#13](https://github.com/MrSufferer/shroudly/issues/13), [#14](https://github.com/MrSufferer/shroudly/issues/14), [#15](https://github.com/MrSufferer/shroudly/issues/15), [#16](https://github.com/MrSufferer/shroudly/issues/16).
- **Public seams:** immutable Preprod build, disabled Mainnet build, profile snapshot, runbook and migration artifacts.
- **Tests:** deployment isolation, config/secret/docs scans, profile hash verification, clean install/build.
- **Evidence:** release candidate manifest and sanitized Vercel snapshot.
- **Human gate:** Vercel projects/domains and provider billing/retention choices.

### Accepted refinement — 2026-10-14

Document supported single-installation scope, unresolved-request investigation, encrypted-state schema upgrades, storage-loss recovery limits, quota-marker retention, actual provider retention, and bounded catch-up. Validate the accepted changes through genuine contract properties, deterministic browser failures, and finalized supported-wallet evidence. Keep provider setup, human wallet actions, authority handoff, capacity measurement, and witness-recovery verification visible as gates until they pass.

### Confirmed stack and selected-design refinement — 2026-10-16

Document the exact qualified package/tool/network/browser/local-prover profile, participant-operated prover setup and failure recovery. Record conditional topology and source/dependency hashes only after #3 evidence and authority review; ADR 0013 remains accepted until superseded. Keep support procedures unable to recover missing secrets, declare unknown submissions failed, extend claims arbitrarily or link Backup Accounts to prize alerts. Explain unsupported public-only access, explicit installation transfer and privacy limitations with verified transcript facts.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.

## #18 — Preprod qualification and publication (`ready-for-human`)

- **User stories / ADRs:** PRD story numbers 77–86, 98–110; ADR 0016, 0021, 0026, 0027; refinement ADRs 0028, 0029, 0030.
- **Dependencies:** [#3](https://github.com/MrSufferer/shroudly/issues/3), [#4](https://github.com/MrSufferer/shroudly/issues/4), [#5](https://github.com/MrSufferer/shroudly/issues/5), [#6](https://github.com/MrSufferer/shroudly/issues/6), [#7](https://github.com/MrSufferer/shroudly/issues/7), [#8](https://github.com/MrSufferer/shroudly/issues/8), [#9](https://github.com/MrSufferer/shroudly/issues/9), [#10](https://github.com/MrSufferer/shroudly/issues/10), [#11](https://github.com/MrSufferer/shroudly/issues/11), [#12](https://github.com/MrSufferer/shroudly/issues/12), [#13](https://github.com/MrSufferer/shroudly/issues/13), [#14](https://github.com/MrSufferer/shroudly/issues/14), [#15](https://github.com/MrSufferer/shroudly/issues/15), [#16](https://github.com/MrSufferer/shroudly/issues/16), [#17](https://github.com/MrSufferer/shroudly/issues/17).
- **Public seams:** reviewed deployed contract topology, web, sponsor, migrations, mail, monitoring and automation.
- **Tests:** genuine five-wallet draw/claim, supported Lace transaction, finality/indexer/ledger checks, release review against `cb4633c`.
- **Evidence:** redacted/checksummed release bundle retained as an Actions artifact for at least 90 days.
- **Human gate:** maintainer acts within 12 hours, completes governance handoff/deployer removal, performs Lace and recovery/backup drills, reviews evidence, creates immutable tag and GitHub Release.

### Accepted refinement — 2026-10-14

Document supported single-installation scope, unresolved-request investigation, encrypted-state schema upgrades, storage-loss recovery limits, quota-marker retention, actual provider retention, and bounded catch-up. Validate the accepted changes through genuine contract properties, deterministic browser failures, and finalized supported-wallet evidence. Keep provider setup, human wallet actions, authority handoff, capacity measurement, and witness-recovery verification visible as gates until they pass.

### Confirmed stack and selected-design refinement — 2026-10-16

Require all four #3 evidence experiments: genuine contract boundary/custody, transcript-private exact offline settlement with capacity above five and safe backlog exits, network-enforced timing with measured and separately accepted bounded margin, and genuine supported Lace/Chrome/local-prover durable lifecycle/recovery. Record exact revisions, package/tool/browser versions, artifact hashes, reproducible outputs, limitations and pass/fail. Preserve authority/migration review before superseding ADR 0013.

Selected prototype C and simulated UI checks are design artifacts, not passing proofs, durable recovery or network release evidence. Verify deadline-prioritized claims, combined blockers, memory clearing on lock/disconnect, unsupported public-only views and no implied prize notifications. Keep deterministic, compiled, proof and finalized-network evidence distinguishable; failure returns a documented trade-off before relaxing accepted policies. This update closes no implementation issue and enables no release gate.

**Acceptance format:** For each critical case, specify starting state, trigger, resulting state, participant-visible message, retry/recovery rule, and testable assertions.

**Specification:** [#2](https://github.com/MrSufferer/shroudly/issues/2) contains the full accepted technical specification and case matrix. Repository counterparts: `docs/preprod-technical-spec.md`, `docs/prd-refinement.md`, and `docs/prd-ticket-refinements.md`.

**Readiness:** The label indicates task classification, not proof that dependencies, genuine witness recovery, measured capacity, provider provisioning, authority handoff, or release evidence have passed. This documentation update closes no implementation or human gate.
