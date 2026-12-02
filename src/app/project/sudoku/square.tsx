"use client";

import { useCallback } from "react";
import styles from "./square.module.css";
import type { Board, BoardValue } from "./types";

function preventScroll(event: React.KeyboardEvent<HTMLInputElement>) {
  switch (event.key) {
    case "ArrowUp":
    case "ArrowDown":
    case "ArrowLeft":
    case "ArrowRight":
      event.preventDefault();
      break;
  }
}

export interface SquareProps {
  board: Board;
  inputs: (HTMLInputElement | null)[][];
  i: number;
  j: number;
  setValue: (i: number, j: number, v: BoardValue) => void;
}

export default function SudokuSquare(props: SquareProps) {
  const { board, inputs, i, j, setValue } = props;

  const handleInput = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      switch (event.key) {
        case "ArrowUp":
          inputs[i - 1]?.[j]?.focus();
          break;
        case "ArrowDown":
          inputs[i + 1]?.[j]?.focus();
          break;
        case "ArrowLeft":
          inputs[i]?.[j - 1]?.focus();
          break;
        case "ArrowRight":
          inputs[i]?.[j + 1]?.focus();
          break;
        case "Tab":
        case "Enter":
        case "Space":
          break;
        default:
          setValue(i, j, parseInt(event.key, 10) || undefined);
          break;
      }
    },
    [inputs, setValue, i, j],
  );

  return (
    <input
      ref={(r) => {
        inputs[i][j] = r;
      }}
      type="text"
      maxLength={1}
      pattern="[1-9]"
      className={[
        styles.square,
        (Math.floor(i / 3) + Math.floor(j / 3)) % 2 === 0
          ? styles.even
          : styles.odd,
      ]
        .filter((x) => x)
        .join(" ")}
      onChange={() => {}}
      onKeyDown={preventScroll}
      onKeyUp={handleInput}
      value={board[i][j] ?? ""}
    />
  );
}
