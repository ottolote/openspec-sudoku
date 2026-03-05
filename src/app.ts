import { GameController } from "./sudoku/gameController";

export interface SudokuApp {
  controller: GameController;
  render: () => void;
  destroy: () => void;
}

function buildCellLabel(index: number): string {
  const row = Math.floor(index / 9) + 1;
  const col = (index % 9) + 1;
  return `Row ${row}, Column ${col}`;
}

export function createSudokuApp(root: HTMLElement): SudokuApp {
  const controller = new GameController({ seed: "sudoku-atelier" });
  let gameIndex = 0;

  root.innerHTML = `
    <main class="layout">
      <section class="panel">
        <header class="hero">
          <p class="eyebrow">Local Puzzle Lab</p>
          <h1>Sudoku Atelier</h1>
          <p class="subtitle">Keyboard and pointer friendly Sudoku for localhost practice.</p>
        </header>

        <section class="controls" aria-label="Game controls">
          <button type="button" data-action="new">New Puzzle</button>
          <button type="button" data-action="reset">Reset Puzzle</button>
        </section>

        <section class="board-wrap">
          <div class="board" role="grid" aria-label="Sudoku grid"></div>
        </section>

        <section class="digit-pad" aria-label="Digit pad">
          <button type="button" data-digit="1">1</button>
          <button type="button" data-digit="2">2</button>
          <button type="button" data-digit="3">3</button>
          <button type="button" data-digit="4">4</button>
          <button type="button" data-digit="5">5</button>
          <button type="button" data-digit="6">6</button>
          <button type="button" data-digit="7">7</button>
          <button type="button" data-digit="8">8</button>
          <button type="button" data-digit="9">9</button>
          <button type="button" data-action="clear" class="clear">Clear</button>
        </section>

        <p class="status" aria-live="polite"></p>
      </section>
    </main>
  `;

  const boardElement = root.querySelector<HTMLElement>(".board");
  const statusElement = root.querySelector<HTMLElement>(".status");
  if (!boardElement || !statusElement) {
    throw new Error("Failed to initialize UI");
  }

  const boardNode = boardElement;
  const statusNode = statusElement;

  const onClick = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const boardCell = target.closest<HTMLElement>("[data-index]");
    if (boardCell && boardNode.contains(boardCell)) {
      const index = Number(boardCell.dataset.index);
      controller.selectCell(index);
      render();
      return;
    }

    const digitButton = target.closest<HTMLElement>("[data-digit]");
    if (digitButton) {
      const digit = Number(digitButton.dataset.digit);
      controller.enterValue(digit);
      render();
      return;
    }

    const actionButton = target.closest<HTMLElement>("[data-action]");
    if (!actionButton) {
      return;
    }

    const action = actionButton.dataset.action;
    if (action === "reset") {
      controller.reset();
      render();
      return;
    }

    if (action === "new") {
      gameIndex += 1;
      controller.newGame({ index: gameIndex });
      render();
      return;
    }

    if (action === "clear") {
      controller.clearSelectedCell();
      render();
    }
  };

  const onKeyDown = (event: KeyboardEvent): void => {
    if (event.key >= "1" && event.key <= "9") {
      event.preventDefault();
      controller.enterValue(Number(event.key));
      render();
      return;
    }

    if (["Backspace", "Delete", "0"].includes(event.key)) {
      event.preventDefault();
      controller.clearSelectedCell();
      render();
    }
  };

  function render(): void {
    const snapshot = controller.getSnapshot();
    boardNode.innerHTML = "";

    for (let index = 0; index < 81; index += 1) {
      const value = snapshot.board[index];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cell";
      button.dataset.index = String(index);
      button.setAttribute("role", "gridcell");
      button.setAttribute("aria-label", buildCellLabel(index));
      button.textContent = value === null ? "" : String(value);

      if (snapshot.fixed.has(index)) {
        button.classList.add("fixed");
      }
      if (snapshot.selectedIndex === index) {
        button.classList.add("selected");
      }
      if (snapshot.conflicts.has(index)) {
        button.classList.add("conflict");
      }

      const row = Math.floor(index / 9);
      const col = index % 9;
      if ((row + 1) % 3 === 0 && row !== 8) {
        button.classList.add("thick-bottom");
      }
      if ((col + 1) % 3 === 0 && col !== 8) {
        button.classList.add("thick-right");
      }

      boardNode.append(button);
    }

    if (snapshot.solved) {
      statusNode.textContent = "Puzzle solved. Great work!";
      statusNode.dataset.state = "solved";
      return;
    }

    if (snapshot.conflicts.size > 0) {
      statusNode.textContent = "There are rule conflicts on the board.";
      statusNode.dataset.state = "conflict";
      return;
    }

    statusNode.textContent = "Choose a cell and enter 1-9 to play.";
    statusNode.dataset.state = "idle";
  }

  root.addEventListener("click", onClick);
  window.addEventListener("keydown", onKeyDown);
  render();

  return {
    controller,
    render,
    destroy: (): void => {
      root.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKeyDown);
      root.innerHTML = "";
    }
  };
}
