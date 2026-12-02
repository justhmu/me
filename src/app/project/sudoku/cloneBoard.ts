import type { Board } from "./types";

export default function cloneBoard(board: Board): Board {
  return board.map((row) => row.map((x) => x));
}
