"use client";

import type { Dispatch, SetStateAction } from "react";
import { toast } from "@/components/toasts";
import classify from "@/lib/classify";
import easyBoard from "./boards/easy";
import hardBoard from "./boards/hard";
import mediumBoard from "./boards/medium";
import checkBoard from "./checkBoard";
import coordinateRange from "./coordinateRange";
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
    setBoard(coordinateRange.map(() => coordinateRange.map(() => undefined)));
    toast("Cleared.");
  }

  function resetEasy() {
    setBoard(easyBoard);
    toast("Reset to Easy.", { key: "sudoku-reset" });
  }

  function resetMedium() {
    setBoard(mediumBoard);
    toast("Reset to Medium.", { key: "sudoku-reset" });
  }

  function resetHard() {
    setBoard(hardBoard);
    toast("Reset to Hard.", { key: "sudoku-reset" });
  }

  function check() {
    toast(
      `The Sudoku is ${checkBoard(board) ? (firstEmptySquare(board) ? "incomplete but valid" : "solved") : "invalid"}.`,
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
      <button
        type="button"
        className={styles.subtle}
        onClick={resetHard}
        disabled={pending}
      >
        Load Hard Board
      </button>
      <button
        type="button"
        className={styles.subtle}
        onClick={clear}
        disabled={pending}
      >
        Clear
      </button>
    </div>
  );
}
