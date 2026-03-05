## Why

Standard Sudoku validation currently allows equal values in cells that are a knight's move apart. For the intended puzzle variant, this makes the game accept board states that should be invalid and can mislead players during solving.

## What Changes

- Extend gameplay validation to enforce an additional anti-knight constraint: two cells separated by a chess knight move cannot contain the same digit.
- Apply the anti-knight constraint during move validation and solved-state checks so invalid knight conflicts prevent puzzle completion.
- Define expected behavior for conflict detection so UI and game logic remain consistent with existing row/column/subgrid conflict handling.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `sudoku-gameplay-rules`: Update rule validity requirements to include anti-knight conflict detection in addition to row, column, and subgrid constraints.

## Impact

- Affected specs: `openspec/specs/sudoku-gameplay-rules/spec.md` (via change delta spec).
- Affected code: board validation logic and any completion-check routines that rely on rule validation.
- Affected UX behavior: cells violating knight-move uniqueness will be treated as invalid similarly to existing conflicts.
