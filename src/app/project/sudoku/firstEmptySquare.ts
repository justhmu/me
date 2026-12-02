import coordinateRange from "./coordinateRange";
import type { Board } from "./types";

export default function firstEmptySquare(board: Board) {
  for (const i of coordinateRange) {
    for (const j of coordinateRange) {
      if (!board[i][j]) {
        return [i, j];
      }
    }
  }
}
