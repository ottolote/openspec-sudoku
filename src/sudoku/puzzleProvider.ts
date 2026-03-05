import { PUZZLES } from "./puzzles";
import type { Puzzle, PuzzleSelector } from "./types";

function positiveModulo(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor;
}

function hashSeed(seed: string): number {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) | 0;
  }
  return hash;
}

export function getPuzzle(selector?: PuzzleSelector): Puzzle {
  const { index, seed } = selector ?? {};

  if (typeof index === "number") {
    return PUZZLES[positiveModulo(index, PUZZLES.length)];
  }

  if (seed && seed.length > 0) {
    return PUZZLES[positiveModulo(hashSeed(seed), PUZZLES.length)];
  }

  return PUZZLES[0];
}
