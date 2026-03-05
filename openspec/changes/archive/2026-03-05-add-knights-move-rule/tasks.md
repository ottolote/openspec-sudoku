## 1. Rule Engine Updates

- [x] 1.1 Add anti-knight conflict detection in `src/sudoku/rules.ts` using knight-offset checks for filled cells
- [x] 1.2 Merge anti-knight matches into the existing conflict set so both cells in each conflict pair are marked
- [x] 1.3 Ensure `isSolved` behavior remains derived from `getConflictingIndices(board).size === 0` with no separate branch

## 2. Validation Coverage

- [x] 2.1 Add unit tests in `tests/rules.test.ts` for knight-move conflicts in center-cell positions
- [x] 2.2 Add unit tests in `tests/rules.test.ts` for knight-move conflicts near board edges/corners
- [x] 2.3 Add/adjust solved-state tests to verify a fully filled board with a knight conflict is not solved

## 3. Integration Verification

- [x] 3.1 Verify game state conflict reporting in `src/sudoku/gameController.ts` reflects anti-knight violations through existing rule calls
- [x] 3.2 Run the test suite and fix any regressions caused by the new rule behavior
- [x] 3.3 Confirm UI conflict feedback remains consistent when anti-knight conflicts are present
