## 1. Rule Engine Updates

- [ ] 1.1 Add anti-knight conflict detection in `src/sudoku/rules.ts` using knight-offset checks for filled cells
- [ ] 1.2 Merge anti-knight matches into the existing conflict set so both cells in each conflict pair are marked
- [ ] 1.3 Ensure `isSolved` behavior remains derived from `getConflictingIndices(board).size === 0` with no separate branch

## 2. Validation Coverage

- [ ] 2.1 Add unit tests in `tests/rules.test.ts` for knight-move conflicts in center-cell positions
- [ ] 2.2 Add unit tests in `tests/rules.test.ts` for knight-move conflicts near board edges/corners
- [ ] 2.3 Add/adjust solved-state tests to verify a fully filled board with a knight conflict is not solved

## 3. Integration Verification

- [ ] 3.1 Verify game state conflict reporting in `src/sudoku/gameController.ts` reflects anti-knight violations through existing rule calls
- [ ] 3.2 Run the test suite and fix any regressions caused by the new rule behavior
- [ ] 3.3 Confirm UI conflict feedback remains consistent when anti-knight conflicts are present
