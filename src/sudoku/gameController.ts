import { getPuzzle } from "./puzzleProvider";
import { getConflictingIndices, isSolved } from "./rules";
import type { Board, GameSnapshot, Puzzle, PuzzleSelector } from "./types";

function boardFromClues(clues: number[]): Board {
  return clues.map((value) => (value === 0 ? null : value));
}

function fixedSetFromBoard(board: Board): Set<number> {
  const fixed = new Set<number>();
  board.forEach((value, index) => {
    if (value !== null) {
      fixed.add(index);
    }
  });
  return fixed;
}

export class GameController {
  private state: GameSnapshot;

  constructor(selector?: PuzzleSelector) {
    this.state = this.createSnapshot(getPuzzle(selector));
  }

  private createSnapshot(puzzle: Puzzle): GameSnapshot {
    const initialBoard = boardFromClues(puzzle.clues);
    const board = [...initialBoard];
    return {
      puzzle,
      initialBoard,
      board,
      fixed: fixedSetFromBoard(initialBoard),
      selectedIndex: null,
      conflicts: getConflictingIndices(board),
      solved: isSolved(board)
    };
  }

  private recompute(board: Board): void {
    this.state = {
      ...this.state,
      board,
      conflicts: getConflictingIndices(board),
      solved: isSolved(board)
    };
  }

  getSnapshot(): GameSnapshot {
    return {
      ...this.state,
      board: [...this.state.board],
      initialBoard: [...this.state.initialBoard],
      fixed: new Set(this.state.fixed),
      conflicts: new Set(this.state.conflicts)
    };
  }

  selectCell(index: number): void {
    if (index < 0 || index >= 81) {
      return;
    }
    this.state = { ...this.state, selectedIndex: index };
  }

  enterValue(value: number): boolean {
    if (value < 1 || value > 9) {
      return false;
    }
    const selectedIndex = this.state.selectedIndex;
    if (selectedIndex === null || this.state.fixed.has(selectedIndex)) {
      return false;
    }
    const board = [...this.state.board];
    board[selectedIndex] = value;
    this.recompute(board);
    return true;
  }

  clearSelectedCell(): boolean {
    const selectedIndex = this.state.selectedIndex;
    if (selectedIndex === null || this.state.fixed.has(selectedIndex)) {
      return false;
    }
    const board = [...this.state.board];
    board[selectedIndex] = null;
    this.recompute(board);
    return true;
  }

  reset(): void {
    const board = [...this.state.initialBoard];
    this.state = {
      ...this.state,
      board,
      selectedIndex: null,
      conflicts: getConflictingIndices(board),
      solved: isSolved(board)
    };
  }

  newGame(selector?: PuzzleSelector): void {
    this.state = this.createSnapshot(getPuzzle(selector));
  }

  applyBoardForTesting(board: Board): void {
    this.recompute([...board]);
  }
}
