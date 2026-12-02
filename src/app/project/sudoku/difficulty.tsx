"use client";

import type { Dispatch, SetStateAction } from "react";
import { toast } from "@/components/toasts";
import classify from "@/lib/classify";
import styles from "./actions.module.css";
import easyBoard from "./boards/easy";
import hardBoard from "./boards/hard";
import mediumBoard from "./boards/medium";
import coordinateRange from "./coordinateRange";
import type { Board } from "./types";

export default function SudokuDifficulty(props: {
  setBoard: Dispatch<SetStateAction<Board>>;
  pending: boolean;
}) {
  const { setBoard, pending } = props;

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

  return (
    <div className={classify(styles.actions, { [styles.pending]: pending })}>
      <div className={styles.title}>Board</div>
      <button type="button" onClick={resetEasy} disabled={pending}>
        Easy
      </button>
      <button type="button" onClick={resetMedium} disabled={pending}>
        Medium
      </button>
      <button type="button" onClick={resetHard} disabled={pending}>
        Hard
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
