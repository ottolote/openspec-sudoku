import { describe, expect, it } from "vitest";
import { getConflictingIndices, isSolved } from "../src/sudoku/rules";
import type { Board } from "../src/sudoku/types";

function boardFrom(values: number[]): Board {
  return values.map((value) => (value === 0 ? null : value));
}

const ANTI_KNIGHT_SOLVED_VALUES = [
  1, 2, 3, 4, 5, 6, 7, 8, 9,
  4, 5, 6, 7, 8, 9, 1, 2, 3,
  7, 8, 9, 1, 2, 3, 4, 5, 6,
  2, 3, 4, 5, 6, 7, 8, 9, 1,
  5, 6, 7, 8, 9, 1, 2, 3, 4,
  8, 9, 1, 2, 3, 4, 5, 6, 7,
  3, 4, 5, 6, 7, 8, 9, 1, 2,
  6, 7, 8, 9, 1, 2, 3, 4, 5,
  9, 1, 2, 3, 4, 5, 6, 7, 8
];

describe("sudoku rules", () => {
  it("detects row and box conflicts", () => {
    const board = boardFrom([
      5, 3, 5, 0, 7, 0, 0, 0, 0,
      6, 0, 0, 1, 9, 5, 0, 0, 0,
      0, 9, 8, 0, 0, 0, 0, 6, 0,
      8, 0, 0, 0, 6, 0, 0, 0, 3,
      4, 0, 0, 8, 0, 3, 0, 0, 1,
      7, 0, 0, 0, 2, 0, 0, 0, 6,
      0, 6, 0, 0, 0, 0, 2, 8, 0,
      0, 0, 0, 4, 1, 9, 0, 0, 5,
      0, 0, 0, 0, 8, 0, 0, 7, 9
    ]);

    const conflicts = getConflictingIndices(board);
    expect(conflicts.has(0)).toBe(true);
    expect(conflicts.has(2)).toBe(true);
  });

  it("reports solved state only for complete valid board", () => {
    const solved = boardFrom(ANTI_KNIGHT_SOLVED_VALUES);
    const unsolved = [...solved];
    unsolved[80] = null;

    expect(isSolved(solved)).toBe(true);
    expect(isSolved(unsolved)).toBe(false);
  });

  it("detects knight-move conflicts for center positions", () => {
    const board = boardFrom([
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 5, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 5, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0
    ]);

    const conflicts = getConflictingIndices(board);
    expect(conflicts.has(31)).toBe(true);
    expect(conflicts.has(42)).toBe(true);
  });

  it("detects knight-move conflicts near board corners", () => {
    const board = boardFrom([
      7, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 7, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0
    ]);

    const conflicts = getConflictingIndices(board);
    expect(conflicts.has(0)).toBe(true);
    expect(conflicts.has(11)).toBe(true);
  });

  it("does not report solved for full board with knight conflict", () => {
    const invalidByKnight = boardFrom(ANTI_KNIGHT_SOLVED_VALUES);
    invalidByKnight[0] = 4;

    expect(isSolved(invalidByKnight)).toBe(false);
  });
});
