import { workerize } from "@/hooks/useWorker";
import cloneBoard from "../cloneBoard";
import type { Board } from "../types";
import bruteForce from "./bruteForce";
import noGuessing from "./noGuessing";
import prunedSearch from "./prunedSearch";

export interface SolveSudokuOptions {
  algo?: "brute-force" | "pruned-search" | "no-guessing";
}
export type SolveSudokuArgs = [board: Board, options?: SolveSudokuOptions];

export interface SolveSudokuContext {
  board: Board;
  start: number;
  iterations: number;
  runtime: number;
  solved: boolean;
  stuck: boolean;
  timeout: boolean;
}

export default function solveSudoku(
  ...args: SolveSudokuArgs
): SolveSudokuContext {
  const [board, options = {}] = args;
  const { algo = "brute-force" } = options;

  const algos: Record<string, (c: SolveSudokuContext) => void> = {
    "brute-force": bruteForce,
    "pruned-search": prunedSearch,
    "no-guessing": noGuessing,
  };

  const context: SolveSudokuContext = {
    board: cloneBoard(board),
    start: performance.now(),
    iterations: 0,
    runtime: 0,
    solved: false,
    stuck: false,
    timeout: false,
  };
  algos[algo](context);
  context.runtime = performance.now() - context.start;

  return context;
}

workerize<SolveSudokuArgs>(solveSudoku);
