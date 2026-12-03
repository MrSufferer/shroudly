# Shroudly PRD refinement

This document records the ongoing design interview for [PRD #2](https://github.com/MrSufferer/shroudly/issues/2). It is a working record, not a completed specification. Existing accepted ADRs remain in force until an explicitly agreed revision is recorded.

## Agreed direction

Confirmed by the maintainer on 2026-10-14:

- Sharpen the current Preprod release. Keep Mainnet behind its existing readiness gates and identify unresolved Mainnet choices explicitly.
- Retain the selected React/Vite/TypeScript, Midnight/Compact, Vercel, Render, Supabase, Resend, and Better Stack architecture. Challenge choices where responsibilities or trade-offs are unclear. Document component purpose, interfaces, data ownership, version constraints, and failure behavior.
- Specify each critical journey's starting state, trigger, resulting state, participant-visible response, retry/recovery rules, and testable acceptance criteria. Include timeout, reload, duplicate submission, concurrent devices, stale backup, and deadline boundaries.
- The 1,000 `tMIX` Contribution Bound caps total outstanding Principal for a participant, not merely each deposit. Withdrawals reopen capacity. Minimum deposit and partial-withdrawal rules require separate wording. See ADR 0028.
- An eight-second Sponsor Service timeout means the submission outcome is unknown. Preserve the action across reloads and prevent another submission until reconciliation establishes the outcome. A confirmed pre-submission rejection may offer participant-funded fallback; a submitted action is tracked instead. Elapsed time alone cannot establish that fallback is safe.
- Crash-safe encrypted local private-state persistence is required for Preprod qualification. Remote backup remains optional. Recover and reconcile after crashes at each transaction stage; distinguish an outdated remote backup from unavailable private state. Block affected new actions when current state cannot be established. Verify recoverable material rather than assuming that ledger history reconstructs witnesses.
- Apply the Principal cap to one stable contract-proven participant identity within a deployment, preserved across contributions, reloads, and recovery. Splitting contributions must not reset it. Creating another identity can bypass a per-identity cap; this is not a per-person guarantee.
- New contributions require at least 1 `tMIX`. Withdrawals permit any positive six-decimal amount up to outstanding Principal, including full withdrawal and a remainder below 1 `tMIX`. A participant holding 999.5 `tMIX` cannot fill the remaining 0.5 capacity with a new contribution.
- Permit only one tab or device at a time to submit actions changing a participant's private state. Other sessions may view available state. Takeover requires explicit handoff and reconciliation; closing a tab does not authorize takeover while its transaction remains unresolved.
- Warn about an outdated remote backup while permitting actions when current local private state is durable and verified. Retry remote uploads when available. Restore of an older backup requires reconciliation before affected actions; successful decryption alone does not establish freshness.
- Five eligible commitments are the minimum Disclosure Cohort, not the maximum pool capacity. Define a separate tested capacity limit and revise and qualify the current five-slot contract before claiming support for larger cohorts.
- Use an encrypted browser database for private state and a durable transaction journal, scoped to network, deployment, and participant identity. Save recovery material required for an action before submission; a failed save prevents submission. Verify supported-browser persistence behavior and do not promise protection against storage deletion.
- Unlock saved private state using the participant's Recovery Kit after reopening the app. Keep the decryption key only in session memory; Backup Account login alone never unlocks private state.
- Provide authenticated Sponsor Service status lookup for the original request: confirmed not submitted, pending/unknown, submitted, or finalized. Reload resumes observation. Missing or expired status records mean unknown. Only confirmed non-submission permits fallback, and expired authorization requires fresh participant approval.
- Explain that browser-storage deletion can make recovery impossible if saved backups lack newer secret material. Show backup freshness and offer updated export; attempt only verified recovery paths. Support cannot reconstruct missing secrets.
- Set the maximum Preprod cohort from measured compile, proving, and settlement results. Support for more than five is required before qualification. Record capacity as a release constant and test admission at capacity, a sixth participant, and historical eligibility after full withdrawal.
- Choose IndexedDB, request persistent browser storage, and require successful durable journal writes before submission. Qualify these guarantees in supported Chrome. If storage cannot meet the requirement, block new contributions and explain why; preserve withdrawals and claims wherever they can safely execute.
- Preprod supports one active browser installation with explicit transfer to another device. Enforce same-browser writer exclusion and reconcile during transfer. Simultaneous use of copied Recovery Kits is unsupported; do not claim global enforcement by browser locks or backup handoff. This explicitly narrows the original cross-device single-writer promise without making optional backup a financial availability dependency.
- Unresolved sponsored requests remain blocked until authoritative reconciliation. Operators may investigate but cannot declare financial success or authorize an unsafe retry. Retain minimal unresolved reconciliation records and expose the pending state and support path.
- Maintain separate Prize liabilities and claim deadlines per draw so subsequent fixed UTC draws proceed while earlier Prizes remain unclaimed. Late settlement must not shift boundaries or count yield twice. Revise the serial contract lifecycle accordingly.
- Remaining Principal automatically carries into subsequent draws. Calculate selection weight independently for each interval. Full withdrawal preserves accrued weight for the current interval but gives zero weight in subsequent intervals unless Principal is contributed again. Only positive-weight commitments count toward a draw's Disclosure Cohort. Historical claim rights do not permanently consume admission capacity.
- The sixty-minute Claim Window starts at finalized prize selection. Extend its deadline by the actual duration of an enforced settlement pause that prevents the affected claim. Unrelated pauses do not extend it and operators cannot grant discretionary extensions. See ADR 0030.
- A historical draw remains finalizable after an automation outage when original eligibility history and timely randomness commitments/reveals are valid. Process historical draws in order without moving UTC boundaries or double-counting yield. A missed reveal deadline cancels that draw and rolls its Prize forward; late processing never authorizes late reveals. Contributions during an earlier draw's reveal/claim period belong to the currently open interval.
- Backup Account deletion and same-email re-enrollment preserve the remaining rolling twenty-four-hour sponsorship quota through a minimal keyed email-derived marker retained until that quota expires. Disclose that this remains personal data. Delete the live account and ciphertext; separately retain unresolved sponsorship records for reconciliation. This is same-email reset resistance, not proof of one account per person.

## Open decisions

No unanswered product-policy questions remain in this interview's refinement tree. On 2026-10-14 the maintainer confirmed the consolidated shared understanding and authorized applying the refinements to the GitHub PRD and tickets. Engineering verification below is still required and must not be represented as completed implementation.

## Required engineering verification

These are facts to establish through implementation and qualification, not values to guess in the interview:

- Measured maximum Preprod cohort greater than five; bounded proving time, settlement cost, and outstanding-claim storage under the supported compatibility profile.
- Crash-safe serialization and recovery of complete genuine witness state; storage transactions and lock behavior in supported Chrome.
- Authoritative evidence of non-submission or inability to submit the original sponsored authorization. Missing records, RPC/indexer absence, and wall-clock waiting are insufficient on their own.
- Exact provider backup retention configured for account deletion, plus validated deletion of the live Auth account and ciphertext.
- Actual PRD user-story identifiers and native GitHub dependency links for every revised child ticket.

## Implementation gaps observed

- `midnight/PrizePool.compact` validates the incoming contribution against 1–1,000 `tMIX`, then adds it to the participant balance without an explicit 1,000 `tMIX` total-balance check.
- `apps/web/src/lib/midnight/preprod-adapter.ts` presents Sponsor Service failures, including timeouts, as retryable errors suggesting wallet-funded DUST. The specification must distinguish unresolved outcomes from confirmed non-submission.
- `apps/web/src/lib/midnight/private-state.ts` provides a memory store; the genuine runtime's injected store must be checked separately before making durability claims.
- `apps/web/src/lib/midnight/runtime.ts` selects that memory store. The genuine executor persists returned private state after finality observation; the current genuine adapter's recovery export includes deployment/wallet identifiers rather than the witness state. Crash safety and complete recovery export remain qualification gaps.
- `midnight/PrizePool.compact` limits new eligible participant commitments to five and finalizes with a five-element input. This does not implement the agreed distinction between minimum disclosure threshold and maximum capacity.

These are specification-to-code gaps to address after the interview; this session has not changed runtime behavior.

## Traceability corrections to make after specification review

- Replace ambiguous manifest-ordinal dependencies with actual GitHub issue links.
- Map child tickets to the PRD's actual atomic story identifiers.
- Remove accidental next-ticket headings from child issue bodies.
- Reconcile child issue descriptions with the checked-in manifest.

## Verified compatibility clarification

The older PRD comment reporting a Compact language mismatch is superseded by the [later feasibility issue comment](https://github.com/MrSufferer/shroudly/issues/3#issuecomment-5691697977), which accepts CLI 0.5.2, language 0.23.0, compiler 0.31.1, and runtime 0.16.0 and reports passing compatibility and compile/key checks. This does not establish release qualification or close other readiness gates.

## Browser documentation findings

Current documentation fetched through Context7 on 2026-10-14:

- [IndexedDB transaction durability](https://developer.mozilla.org/en-US/docs/Web/API/IDBTransaction/durability) offers a `strict` durability hint. Critical-state writes must await transaction completion and be qualified in the supported browser; ordinary completion should not be represented as an unconditional power-loss guarantee.
- [Storage persistence](https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persisted) distinguishes persistent storage from storage subject to eviction. Explicit deletion remains possible. The enrollment policy when persistence is unavailable is still open.
- [Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) coordinates same-origin tabs and workers. It does not provide cross-device coordination. Cross-device handoff therefore needs an explicit supported scope and cannot be inferred from acquiring a browser lock.
