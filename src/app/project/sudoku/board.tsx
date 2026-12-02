"use client";

import type { Dispatch, SetStateAction } from "react";
import styles from "./board.module.css";
import cloneBoard from "./cloneBoard";
import coordinateRange from "./coordinateRange";
import SudokuSquare from "./square";
import type { Board, BoardValue } from "./types";

export interface SudokuBoardProps {
  board: Board;
  setBoard: Dispatch<SetStateAction<Board>>;
}

export default function SudokuBoard(props: SudokuBoardProps) {
  const { board, setBoard } = props;

  const inputs: (HTMLInputElement | null)[][] = coordinateRange.map(() => []);

  function setValue(i: number, j: number, v: BoardValue) {
    setBoard((d) => {
      const b = cloneBoard(d);
      b[i][j] = v;
      return b;
    });
  }

  return (
    <div className={styles.board}>
      {coordinateRange.map((i) => (
        <div key={`row-${i}`} className={styles.row}>
          {coordinateRange.map((j) => {
            return (
              <SudokuSquare
                key={`square-${i}-${j}`}
                inputs={inputs}
                board={board}
                i={i}
                j={j}
                setValue={setValue}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
