# ADR 0029: Require durable single-writer private state

**Status:** Accepted
**Date:** 2026-10-14

Preprod qualification requires crash-safe encrypted local Participant Private State and one supported active browser installation, with writer exclusion across tabs and explicit device transfer. Browser locks do not enforce exclusion across devices; simultaneous use of copied Recovery Kits on multiple devices is unsupported. Explicit handoff must reconcile unresolved actions before another session may write. Concurrent private-state updates and reliance on optional remote backup would leave transaction outcome and witness freshness ambiguous after a crash.

Remote backup remains optional: an outdated remote copy produces a warning, while actions may continue from verified durable local state. Restoring older ciphertext requires reconciliation; decryption alone does not establish freshness. If current state cannot be established, affected new actions remain blocked. The accepted specification selects encrypted IndexedDB state and journal storage, session-memory keys unlocked with the Recovery Kit, and explicit reconciled handoff. Actual durability, witness completeness, and reconciliation still require verification; this decision is a release requirement, not a claim that the current implementation satisfies it.
