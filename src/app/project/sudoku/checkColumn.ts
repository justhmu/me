import coordinateRange from "./coordinateRange";
import type { Board } from "./types";

export default function checkColumn(board: Board, j: number) {
  const includes: boolean[] = new Array(9).fill(false);

  for (const i of coordinateRange) {
    const v = board[i][j];

    if (typeof v !== "number") {
      continue;
    }

    if (includes[v]) {
      return false;
    }

    includes[v] = true;
  }

  return true;
}
