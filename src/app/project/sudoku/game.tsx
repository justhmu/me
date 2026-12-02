"use client";

import { useState } from "react";
import SudokuActions from "./actions";
import SudokuBoard from "./board";
import easyBoard from "./boards/easy";
import styles from "./game.module.css";

export default function SudokuGame() {
  const [board, setBoard] = useState(easyBoard);

  return (
    <div className={styles.game}>
      <SudokuBoard board={board} setBoard={setBoard} />
      <SudokuActions board={board} setBoard={setBoard} />
    </div>
  );
}
