import { fireEvent } from "@testing-library/dom";
import { describe, expect, it } from "vitest";
import { createSudokuApp } from "../src/app";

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

    const almostSolved: Array<number | null> = [...snapshot.puzzle.solution];
    almostSolved[editableIndex] = null;
    app.controller.applyBoardForTesting(almostSolved);
    app.controller.selectCell(editableIndex);
    app.render();

    fireEvent.keyDown(window, { key: String(snapshot.puzzle.solution[editableIndex]) });

    const status = root.querySelector(".status");
    expect(status?.textContent).toContain("solved");
  });
});
