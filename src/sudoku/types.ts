export type CellValue = number | null;
export type Board = CellValue[];

export interface Puzzle {
  id: string;
  difficulty: "easy" | "medium" | "hard";
  clues: number[];
  solution: number[];
}

export interface PuzzleSelector {
  seed?: string;
  index?: number;
}

export interface GameSnapshot {
  puzzle: Puzzle;
  initialBoard: Board;
  board: Board;
  fixed: Set<number>;
  selectedIndex: number | null;
  conflicts: Set<number>;
  solved: boolean;
}
