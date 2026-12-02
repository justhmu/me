import range from "@/lib/range";
import type { Board } from "./types";

export default function checkRow(board: Board, i: number) {
  const includes: boolean[] = new Array(9).fill(false);

  for (const j of range(0, 8)) {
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
