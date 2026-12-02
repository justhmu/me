"use client";

import { toast } from "@/components/toasts";
import classify from "@/lib/classify";
import styles from "./actions.module.css";
import checkBoard from "./checkBoard";
import firstEmptySquare from "./firstEmptySquare";
import type { SolveSudokuOptions } from "./solve";
import type { Board } from "./types";

export default function SudokuSolving(props: {
  board: Board;
  solve: (options?: SolveSudokuOptions) => void;
  pending: boolean;
}) {
  const { board, solve, pending } = props;

  function check() {
    toast(
      `The Sudoku is ${checkBoard(board) ? (firstEmptySquare(board) ? "incomplete but valid" : "solved") : "invalid"}.`,
    );
  }

  return (
    <div className={classify(styles.actions, { [styles.pending]: pending })}>
      <div className={styles.title}>Solve</div>
      <button
        type="button"
        className={styles.primary}
        onClick={() => solve()}
        disabled={pending}
      >
        Brute Force
      </button>
      <button
        type="button"
        className={styles.primary}
        onClick={() => solve({ algo: "pruned-search" })}
        disabled={pending}
      >
        Pruning
      </button>
      <button
        type="button"
        className={styles.primary}
        onClick={() => solve({ algo: "no-guessing" })}
        disabled={pending}
      >
        Like a Human
      </button>
      <button type="button" onClick={check} disabled={pending}>
        Check Board
      </button>
    </div>
  );
}
