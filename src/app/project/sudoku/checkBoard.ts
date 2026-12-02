import range from "@/lib/range";
import checkColumn from "./checkColumn";
import checkRow from "./checkRow";
import checkSector from "./checkSector";
import type { Board } from "./types";

export default function checkBoard(board: Board) {
  for (const x of range(0, 8)) {
    if (
      !checkRow(board, x) ||
      !checkColumn(board, x) ||
      !checkSector(board, x)
    ) {
      return false;
    }
  }
  return true;
}
