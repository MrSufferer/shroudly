# ADR 0030: Preserve usable Preprod claim windows

**Status:** Accepted
**Date:** 2026-10-14

The Preprod claim clock must guarantee sixty usable minutes after finalized prize selection. The 2026-10-16 refinement permits a conservative, explicitly bounded network-time margin only after pinned-runtime measurement and separate acceptance as a release constant; no margin is assumed yet. Network predicates must enforce the clock without browser/operator time authority or an assumed raw block-time accessor. The deadline extends only by the actual duration of an enforced settlement pause that prevents that claim. Allowing the nominal clock to run throughout a permitted twenty-four-hour safety pause could eliminate the entire claim opportunity. Unrelated pauses and discretionary operator extensions do not change the deadline.

Draws retain separate liabilities and claim deadlines while the fixed UTC schedule continues. This refines the Preprod claim-expiry rule in ADR 0027 without weakening pause thresholds, automatic expiry, or safe-exit requirements. The contract must represent and verify relevant pause intervals, and fresh boundary/property and release evidence are required. Mainnet timing implementation remains behind its existing readiness gates.
