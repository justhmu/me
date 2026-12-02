import coordinateRange from "./coordinateRange";
import sectToRect from "./sectToRect";
import type { Board } from "./types";

export default function checkSector(board: Board, s: number) {
  const includes: boolean[] = new Array(9).fill(false);

  for (const k of coordinateRange) {
    const [i, j] = sectToRect(s, k);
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
