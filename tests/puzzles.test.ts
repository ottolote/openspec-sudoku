import { describe, expect, it } from "vitest";
import { getConflictingIndices } from "../src/sudoku/rules";
import { PUZZLES } from "../src/sudoku/puzzles";

describe("puzzle fixtures", () => {
  it("use solutions compatible with active rule set", () => {
    for (const puzzle of PUZZLES) {
      const conflicts = getConflictingIndices(puzzle.solution);
      expect(conflicts.size, puzzle.id).toBe(0);
    }
  });

  it("keep clues consistent with solutions", () => {
    for (const puzzle of PUZZLES) {
      puzzle.clues.forEach((clue, index) => {
        if (clue !== 0) {
          expect(clue, `${puzzle.id}:${index}`).toBe(puzzle.solution[index]);
        }
      });
    }
  });
});
