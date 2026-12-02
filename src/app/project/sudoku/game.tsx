"use client";

import { useState } from "react";
import SudokuBoard from "./board";
import easyBoard from "./boards/easy";
import SudokuDifficulty from "./difficulty";
import styles from "./game.module.css";
import SudokuSolving from "./solving";
import useSolve from "./useSolve";

export default function SudokuGame() {
  const [board, setBoard] = useState(easyBoard);
  const [solve, pending] = useSolve(board, setBoard);

  return (
    <div className={styles.game}>
      <SudokuDifficulty setBoard={setBoard} pending={pending} />
      <SudokuBoard board={board} setBoard={setBoard} />
      <SudokuSolving board={board} solve={solve} pending={pending} />
    </div>
  );
}
