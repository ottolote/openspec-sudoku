# Purpose
Define the canonical Sudoku rule validation and completion criteria for gameplay.

## Requirements

### Requirement: Move validity enforcement
The system MUST enforce Sudoku constraints so that duplicate numbers in any row, column, or 3x3 subgrid, and duplicate numbers in cells separated by a knight's move, are treated as invalid gameplay state.

#### Scenario: Row conflict detection
- **WHEN** a user enters a value that duplicates another value in the same row
- **THEN** the system marks the move or affected cells as invalid

#### Scenario: Subgrid conflict detection
- **WHEN** a user enters a value that duplicates another value in the same 3x3 subgrid
- **THEN** the system marks the move or affected cells as invalid

#### Scenario: Knight-move conflict detection
- **WHEN** a user enters a value that duplicates another value in a cell that is a chess knight's move away
- **THEN** the system marks the move or affected cells as invalid

### Requirement: Completion detection
The system SHALL detect puzzle completion only when all cells are filled and no Sudoku rule violations exist.

#### Scenario: Solved puzzle
- **WHEN** the user fills the final empty cell and the resulting board has no conflicts
- **THEN** the system marks the puzzle as solved

#### Scenario: Filled but invalid puzzle
- **WHEN** all cells are filled but one or more conflicts remain
- **THEN** the system does not mark the puzzle as solved
