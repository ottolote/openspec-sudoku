# Purpose
Define the main browser UI behavior for rendering and interacting with Sudoku puzzles.

## Requirements

### Requirement: Interactive Sudoku grid rendering
The system MUST render a 9x9 Sudoku grid in the browser, with visual distinction between fixed clues and user-editable cells.

#### Scenario: Initial puzzle display
- **WHEN** a puzzle is loaded
- **THEN** the UI displays exactly 81 cells arranged into nine 3x3 subgrids

### Requirement: Cell input and controls
The system SHALL allow players to select editable cells and enter values 1-9 using keyboard and pointer interactions.

#### Scenario: Entering a value into an editable cell
- **WHEN** the user selects an editable cell and enters a digit from 1 to 9
- **THEN** the selected cell updates to the entered value

### Requirement: Local game lifecycle controls
The system SHALL provide controls to start a new puzzle and reset the current puzzle to its original state.

#### Scenario: Reset current puzzle
- **WHEN** the user activates the reset control
- **THEN** all user-entered values are cleared and the original clue layout is restored

#### Scenario: Start new puzzle
- **WHEN** the user activates the new game control
- **THEN** the UI loads a different valid puzzle state and re-renders the board
