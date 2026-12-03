# ADR 0028: Cap total participant Principal

**Status:** Accepted
**Date:** 2026-10-14

The Preprod Contribution Bound limits a participant's total outstanding Principal to 1,000 `tMIX`, rather than limiting each deposit independently. Repeated deposits cannot exceed that balance and withdrawals restore capacity. This resolves the ambiguity between the incoming-amount check in Compact and the per-participant wording in the domain model and ADR 0027; a per-deposit cap would allow unlimited accumulation through repeated actions.

The bound applies to the participant identity that the contract can prove, not to a verified unique human. As clarified in the accepted specification and the 2026-10-16 interview, this is a deployment-scoped cryptographic participant credential preserved across notes, reloads, recovery, and transfer. A fresh independent credential can bypass the limit; it is not a per-wallet guarantee. New contributions require at least 1 `tMIX`; withdrawals may use any positive six-decimal amount up to outstanding Principal, including full withdrawal or a sub-1 `tMIX` remainder. This clarifies the 1,000 `tMIX` upper bound in ADR 0027; other safety constants remain in force. Implementation and qualification must add the total-balance invariant and obtain fresh contract/property and release evidence before claiming enforcement.
