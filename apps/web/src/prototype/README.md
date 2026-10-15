# Shroudly UI exploration — THROWAWAY

Question: should private prize savings lead with a welcoming overview, a savings
workspace, or a draw journal? Verdict: **C — The draw journal**, selected by the
user on 2026-10-16. The selected direction keeps the draw chronology beside the
private position, with the position first on narrow screens. Production integration
remains separate pending the Midnight stack work. Related implementation issue:
#15 (still open).

Branch: `prototype/shroudly-ui-directions`, based on `efae563`.
Worktree: `/private/tmp/shroudly-ui-prototype`.

From this worktree, run `pnpm prototype:ui`. It opens
<http://127.0.0.1:4173/?variant=C>. First use on another checkout requires the
repository's normal `pnpm install --frozen-lockfile`.

| URL | Question tested | Trade-off |
| --- | --- | --- |
| `/?variant=A` | Does the original hero/orb introduction make saving understandable? | Welcoming, but the savings action appears lower down. |
| `/?variant=B` | Should repeat savers see their balance and next action first? | Efficient workspace; less emphasis on the product story. |
| `/?variant=C` | Does a chronological journal explain overlapping draws and claims? | Clear draw context with a private position in the margin; more reading. |

Use the bottom arrows or keyboard left/right to compare. Form fields retain their
arrow behavior. State stays in memory across variant changes. The Scenarios panel
shows full fixture state; each layout switch also prints it to the console.
Scenario changes reset the fixture. Optional `&scenario=...` seeds shareable entry
states, not user data.

Scenario keys: `entry`, `position`, `recovery`, `locked`, `capacity`, `pending`,
`backup`, `claim`, `prover`, `backlog`.

All amounts and outcomes are illustrative. Time is frozen at 12:08 UTC. The earlier
claim fixture was finalized at 11:48 and expires at 12:48; this is not an assertion
that the network clock has been qualified. The local-prover check, kit exercise,
unlock, backup upload, DUST approval, financial finality, and claims are simulated.
The downloaded mock kit contains no keys and cannot restore anything.

The pending scenario has an explicit simulated reload: the intent and original
request remain in memory. **Actual refresh resets the scenario**, because this
prototype does not implement persistence. Only the fixture's authoritative
non-submission outcome enables funding review; unknown and submitted states keep
new affected actions blocked. The displayed 0.01 DUST cost is illustrative.

The dev-only entry gate dynamically imports this subtree before importing the
financial App module. No wallet, service, or contract adapter is loaded by this
prototype. The normal app still loads without `?variant=`; production output
excludes the prototype subtree and switcher.

## Source context

Read the accepted working documents from the original workspace at
`/Users/kyler/repos/shroudly`: `docs/preprod-technical-spec.md`,
`docs/prd-refinement.md`, `docs/midnight-stack-review.md`, ADRs 0005, 0024,
0028–0030, the context map and web context, and `brand.md`. The uncommitted source
documents were deliberately not copied into or committed on this branch. The
historical `output/playwright/mixtogether-desktop.png` supplies only visual DNA.
The stack review still awaits consolidated confirmation; this prototype is no
integration, privacy, proving, durability, or network qualification evidence.

## Validation and artifacts

- Web TypeScript check passed.
- Vite production build passed; no prototype component, CSS selectors, or
  prototype switcher text appeared in output.
- Browser review at 1440 and 375 px for each variant, entry and connected states.
- Browser interactions checked: cap rejection, sub-minimum remaining capacity,
  exact micro-unit and full withdrawals, state-preserving layout switching,
  keyboard cycling and input exclusion, kit readiness, local prover gating,
  pending reload, non-submission funding approval, once-only finalization, and
  earlier claim independent of principal.
- Desktop, tablet (768 px), and narrow viewport checks cover every scenario.
- No test suite was added. These are simulator checks, not financial validation.

Screenshots: `output/playwright/ui-prototype/`. File names include layout,
scenario, and width. `claim-state-desktop.png` also shows the scenario/state panel.

No GitHub issue was edited or closed, no release gate was changed, and the
original working tree was preserved. A context-pointer draft for #15 is included
below for publication if authorized:

> Throwaway UI prototype: branch `prototype/shroudly-ui-directions`. Compare
> `/?variant=A|B|C` with `pnpm prototype:ui`. Three structural directions and
> simulated recovery, capacity, pending sponsorship, backup, prover, and claim
> states. C — The draw journal — was selected by the user; this does not complete #15 or
> qualify the Midnight stack. Primary source and screenshots are on the branch.
