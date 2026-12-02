import range from "@/lib/range";
import type { Board } from "./types";

export default function firstEmptySquare(board: Board) {
  for (const i of range(0, 8)) {
    for (const j of range(0, 8)) {
      if (!board[i][j]) {
        return [i, j];
      }
    }
  }
}
