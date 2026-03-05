import { describe, expect, it } from "vitest";
import { GameController } from "../src/sudoku/gameController";
import type { Board } from "../src/sudoku/types";

describe("game controller", () => {
  it("reports anti-knight conflicts through snapshot state", () => {
    const controller = new GameController({ index: 0 });
    const board: Board = Array(81).fill(null);
    board[31] = 5;
    board[42] = 5;

    controller.applyBoardForTesting(board);

    const snapshot = controller.getSnapshot();
    expect(snapshot.conflicts.has(31)).toBe(true);
    expect(snapshot.conflicts.has(42)).toBe(true);
    expect(snapshot.solved).toBe(false);
  });
});
