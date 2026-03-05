import { fireEvent } from "@testing-library/dom";
import { describe, expect, it } from "vitest";
import { createSudokuApp } from "../src/app";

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

function setupApp() {
  document.body.innerHTML = "<div id='app'></div>";
  const root = document.querySelector<HTMLElement>("#app");
  if (!root) {
    throw new Error("missing test app root");
  }
  return {
    root,
    app: createSudokuApp(root)
  };
}

describe("sudoku app integration", () => {
  it("renders initial puzzle grid", () => {
    const { root } = setupApp();
    const cells = root.querySelectorAll(".cell");
    expect(cells).toHaveLength(81);
  });

  it("supports valid keyboard input on editable cells", () => {
    const { root } = setupApp();
    const cell = root.querySelector<HTMLElement>("[data-index='2']");
    if (!cell) {
      throw new Error("missing cell");
    }

    fireEvent.click(cell);
    fireEvent.keyDown(window, { key: "4" });

    const updatedCell = root.querySelector<HTMLElement>("[data-index='2']");
    expect(updatedCell?.textContent).toBe("4");
  });

  it("shows invalid move feedback when conflicts exist", () => {
    const { root } = setupApp();
    const target = root.querySelector<HTMLElement>("[data-index='2']");
    if (!target) {
      throw new Error("missing cell");
    }

    fireEvent.click(target);
    fireEvent.keyDown(window, { key: "5" });

    expect(root.querySelectorAll(".cell.conflict").length).toBeGreaterThan(0);
    const status = root.querySelector(".status");
    expect(status?.textContent).toContain("conflicts");
  });

  it("resets puzzle state", () => {
    const { root } = setupApp();
    const target = root.querySelector<HTMLElement>("[data-index='2']");
    const resetButton = root.querySelector<HTMLElement>("[data-action='reset']");
    if (!target || !resetButton) {
      throw new Error("missing target elements");
    }

    fireEvent.click(target);
    fireEvent.keyDown(window, { key: "4" });
    fireEvent.click(resetButton);

    const updatedCell = root.querySelector<HTMLElement>("[data-index='2']");
    expect(updatedCell?.textContent).toBe("");
  });

  it("announces completion when final value solves board", () => {
    const { root, app } = setupApp();
    const snapshot = app.controller.getSnapshot();
    const editableIndex = snapshot.puzzle.clues.findIndex((value) => value === 0);
    if (editableIndex < 0) {
      throw new Error("expected at least one editable cell");
    }

    const almostSolved: Array<number | null> = [...ANTI_KNIGHT_SOLVED_VALUES];
    almostSolved[editableIndex] = null;
    app.controller.applyBoardForTesting(almostSolved);
    app.controller.selectCell(editableIndex);
    app.render();

    fireEvent.keyDown(window, { key: String(ANTI_KNIGHT_SOLVED_VALUES[editableIndex]) });

    const status = root.querySelector(".status");
    expect(status?.textContent).toContain("solved");
  });

  it("shows conflict feedback for anti-knight conflicts", () => {
    const { root, app } = setupApp();
    const board: Array<number | null> = Array(81).fill(null);
    board[31] = 5;
    board[42] = 5;

    app.controller.applyBoardForTesting(board);
    app.render();

    const first = root.querySelector<HTMLElement>("[data-index='31']");
    const second = root.querySelector<HTMLElement>("[data-index='42']");
    const status = root.querySelector(".status");

    expect(first?.classList.contains("conflict")).toBe(true);
    expect(second?.classList.contains("conflict")).toBe(true);
    expect(status?.textContent).toContain("conflicts");
  });
});
