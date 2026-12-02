import checkColumn from "./checkColumn";
import checkRow from "./checkRow";
import checkSector from "./checkSector";
import coordinateRange from "./coordinateRange";
import type { Board } from "./types";

export default function checkBoard(board: Board) {
  for (const x of coordinateRange) {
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
