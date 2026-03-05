import type { Board } from "./types";

const SIZE = 9;
const KNIGHT_DELTAS: ReadonlyArray<readonly [number, number]> = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2]
];

function toIndex(row: number, col: number): number {
  return row * SIZE + col;
}

function isWithinBounds(row: number, col: number): boolean {
  return row >= 0 && row < SIZE && col >= 0 && col < SIZE;
}

function collectGroupConflicts(indices: number[], board: Board, conflictSet: Set<number>): void {
  const valueToIndices = new Map<number, number[]>();

  for (const index of indices) {
    const value = board[index];
    if (value === null) {
      continue;
    }
    const bucket = valueToIndices.get(value) ?? [];
    bucket.push(index);
    valueToIndices.set(value, bucket);
  }

  for (const groupIndices of valueToIndices.values()) {
    if (groupIndices.length > 1) {
      for (const index of groupIndices) {
        conflictSet.add(index);
      }
    }
  }
}

export function getConflictingIndices(board: Board): Set<number> {
  const conflicts = new Set<number>();

  for (let row = 0; row < SIZE; row += 1) {
    const rowIndices: number[] = [];
    for (let col = 0; col < SIZE; col += 1) {
      rowIndices.push(row * SIZE + col);
    }
    collectGroupConflicts(rowIndices, board, conflicts);
  }

  for (let col = 0; col < SIZE; col += 1) {
    const colIndices: number[] = [];
    for (let row = 0; row < SIZE; row += 1) {
      colIndices.push(row * SIZE + col);
    }
    collectGroupConflicts(colIndices, board, conflicts);
  }

  for (let boxRow = 0; boxRow < 3; boxRow += 1) {
    for (let boxCol = 0; boxCol < 3; boxCol += 1) {
      const boxIndices: number[] = [];
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          const absoluteRow = boxRow * 3 + row;
          const absoluteCol = boxCol * 3 + col;
          boxIndices.push(absoluteRow * SIZE + absoluteCol);
        }
      }
      collectGroupConflicts(boxIndices, board, conflicts);
    }
  }

  for (let row = 0; row < SIZE; row += 1) {
    for (let col = 0; col < SIZE; col += 1) {
      const sourceIndex = toIndex(row, col);
      const sourceValue = board[sourceIndex];
      if (sourceValue === null) {
        continue;
      }

      for (const [deltaRow, deltaCol] of KNIGHT_DELTAS) {
        const targetRow = row + deltaRow;
        const targetCol = col + deltaCol;
        if (!isWithinBounds(targetRow, targetCol)) {
          continue;
        }

        const targetIndex = toIndex(targetRow, targetCol);
        if (board[targetIndex] === sourceValue) {
          conflicts.add(sourceIndex);
          conflicts.add(targetIndex);
        }
      }
    }
  }

  return conflicts;
}

export function isFilled(board: Board): boolean {
  return board.every((value) => value !== null);
}

export function isSolved(board: Board): boolean {
  return isFilled(board) && getConflictingIndices(board).size === 0;
}
