# Purpose
Define the main specification for Sudoku puzzle sourcing and reset behavior.

## Requirements

### Requirement: Valid puzzle provisioning
The system MUST provide only valid Sudoku puzzles with at least one unique solution for gameplay initialization.

#### Scenario: Load initial puzzle
- **WHEN** a new game session starts
- **THEN** the system provides a puzzle whose clue configuration satisfies Sudoku validity constraints

### Requirement: Deterministic puzzle selection
The system SHALL support deterministic puzzle selection behavior so the same seed or index resolves to the same puzzle.

#### Scenario: Reproduce a puzzle by seed
- **WHEN** the puzzle provider is asked for a puzzle using a previously used deterministic selector
- **THEN** the same puzzle grid is returned

### Requirement: Puzzle reset consistency
The system MUST preserve the original puzzle snapshot so reset operations restore the exact starting clue layout.

#### Scenario: Reset after multiple edits
- **WHEN** a user has entered several values and triggers reset
- **THEN** the active board exactly matches the puzzle state originally provided at game start
