## Context

The current Sudoku validator enforces row, column, and 3x3 box uniqueness via `getConflictingIndices` in `src/sudoku/rules.ts`. The game controller and UI consume that conflict set to render invalid cells and to determine solved state (`isSolved`).

This change introduces an anti-knight variant rule: two cells with a chess knight offset must not contain the same value. The rule needs to be applied consistently anywhere conflict detection is used so the UX and completion logic stay aligned.

## Goals / Non-Goals

**Goals:**
- Add anti-knight conflict detection to the existing validation pipeline.
- Ensure `isSolved` fails when any anti-knight conflict exists.
- Keep conflict reporting shape unchanged (`Set<number>`) so existing UI and controller integration continue to work.
- Add automated tests covering anti-knight conflicts and solved-state behavior under the new rule.

**Non-Goals:**
- Adding a runtime toggle between classic Sudoku and anti-knight Sudoku.
- Changing puzzle generation or puzzle source data.
- Redesigning conflict UI beyond reflecting the expanded conflict set.

## Decisions

- Extend `getConflictingIndices` rather than creating a separate validator.
  - Rationale: this function is the single source of truth for rule violations, and both status messaging and solved detection already depend on it.
  - Alternative considered: a standalone anti-knight checker merged later in controller code. Rejected to avoid duplicated validation entry points and drift.

- Add a dedicated anti-knight scan using fixed index offsets.
  - Approach: for each filled cell, compute candidate knight destinations using `(±1, ±2)` and `(±2, ±1)` row/column deltas, skip out-of-bounds destinations, and mark both indices when values match.
  - Optimization: only evaluate a forward subset of deltas to avoid processing each pair twice.
  - Alternative considered: precompute all knight-neighbor pairs for 81 cells. Rejected for now because the direct scan is simpler and fast enough at this board size.

- Preserve conflict semantics as "mark all participating cells".
  - Rationale: existing row/column/box behavior marks all cells in conflict groups; anti-knight should follow the same expectation for consistent UI highlighting.
  - Alternative considered: marking only the edited/latest cell. Rejected because it would introduce rule-specific behavior differences.

- Keep completion logic unchanged by composition.
  - `isSolved` should continue to call `getConflictingIndices`; no extra anti-knight branch is needed once conflict detection is extended.
  - Alternative considered: separate anti-knight solved check. Rejected as redundant and error-prone.

## Risks / Trade-offs

- [Risk] Additional per-move checks increase validation work. -> Mitigation: board size is fixed (81 cells), and forward-delta scanning bounds cost tightly; maintain simple loops and avoid allocations in hot paths where practical.
- [Risk] Off-by-one/index conversion errors in knight coordinate math. -> Mitigation: implement with explicit row/column helpers, include focused unit tests near edges/corners.
- [Risk] Existing tests may assume only classic constraints. -> Mitigation: update tests to assert anti-knight behavior while preserving prior row/column/box expectations.
- [Trade-off] Validator is no longer pure classic Sudoku. -> Mitigation: document behavior in specs and change notes; introduce mode toggles later only if product requirements demand it.
