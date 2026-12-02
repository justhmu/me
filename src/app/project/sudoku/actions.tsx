"use client";

import type { Dispatch, SetStateAction } from "react";
import { toast } from "@/components/toasts";
import classify from "@/lib/classify";
import range from "@/lib/range";
import easyBoard from "./boards/easy";
import mediumBoard from "./boards/medium";
import checkBoard from "./checkBoard";
import firstEmptySquare from "./firstEmptySquare";
import styles from "./game.module.css";
import type { Board } from "./types";
import useSolve from "./useSolve";

export default function SudokuActions(props: {
  board: Board;
  setBoard: Dispatch<SetStateAction<Board>>;
}) {
  const { board, setBoard } = props;

  function clear() {
    setBoard(range(0, 8).map(() => range(0, 8).map(() => undefined)));
    toast("Sudoku cleared.");
  }

  function resetEasy() {
    setBoard(easyBoard);
    toast("Sudoku reset.", { key: "sudoku-reset" });
  }

  function resetMedium() {
    setBoard(mediumBoard);
    toast("Sudoku reset.", { key: "sudoku-reset" });
  }

  function check() {
    toast(
      `The Sudoku board is ${checkBoard(board) ? (firstEmptySquare(board) ? "incomplete but valid" : "solved") : "invalid"}.`,
    );
  }

  const [solve, pending] = useSolve(board, setBoard);

  return (
    <div className={classify(styles.actions, { [styles.pending]: pending })}>
      <button
        type="button"
        className={styles.primary}
        onClick={() => solve()}
        disabled={pending}
      >
        Solve with Brute Force
      </button>
      <button
        type="button"
        className={styles.primary}
        onClick={() => solve({ algo: "pruned-search" })}
        disabled={pending}
      >
        Solve with Pruning
      </button>
      <button
        type="button"
        className={styles.primary}
        onClick={() => solve({ algo: "no-guessing" })}
        disabled={pending}
      >
        Solve Like a Human
      </button>
      <button type="button" onClick={check} disabled={pending}>
        Check
      </button>
      <button
        type="button"
        className={styles.subtle}
        onClick={clear}
        disabled={pending}
      >
        Clear
      </button>
      <button
        type="button"
        className={styles.subtle}
        onClick={resetEasy}
        disabled={pending}
      >
        Load Easy Board
      </button>
      <button
        type="button"
        className={styles.subtle}
        onClick={resetMedium}
        disabled={pending}
      >
        Load Medium Board
      </button>
    </div>
  );
}
