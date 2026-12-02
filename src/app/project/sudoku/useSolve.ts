"use client";

import { useCallback, useTransition } from "react";
import { toast } from "@/components/toasts";
import useWorker from "@/hooks/useWorker";
import formatMsAsSec from "@/lib/formatMsAsSec";
import type {
  SolveSudokuArgs,
  SolveSudokuContext,
  SolveSudokuOptions,
} from "./solve";
import type { Board } from "./types";

/** Use a Sudoku solver that runs in a Web Worker. */
export default function useSolve(
  board: Board,
  setBoard: (b: Board) => void,
): [(options?: SolveSudokuOptions) => void, boolean] {
  const [pending, startTransition] = useTransition();

  const solveSudoku = useWorker<SolveSudokuArgs, SolveSudokuContext>(
    () =>
      new Worker(new URL("./solve", import.meta.url), {
        type: "module",
      }),
  );

  const solve = useCallback(
    (options?: SolveSudokuOptions) => {
      startTransition(async () => {
        const t = toast("Solving...", { spin: true, duration: 30000 });

        const {
          board: endState,
          iterations,
          stuck,
          timeout,
          solved,
          runtime,
        } = await solveSudoku(board, options);

        if (solved || stuck) {
          setBoard(endState);
        }

        if (stuck || timeout) {
          t.update(
            `${stuck ? "Stuck" : "Timed out"} after ${iterations} iterations in ${formatMsAsSec(runtime)} while solving sudoku.`,
          );
        } else if (solved) {
          t.update(
            `Sudoku solved after ${iterations} iterations in ${formatMsAsSec(runtime)}`,
          );
        } else {
          t.update("This sudoku has no solution.");
        }
      });
    },
    [board, solveSudoku, setBoard],
  );

  return [solve, pending];
}
