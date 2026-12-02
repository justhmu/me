import range from "@/lib/range";
import checkBoard from "../checkBoard";
import checkColumn from "../checkColumn";
import checkRow from "../checkRow";
import checkSector from "../checkSector";
import firstEmptySquare from "../firstEmptySquare";
import type { SolveSudokuContext } from ".";
import timedOut from "./timedOut";

export default function prunedSearch(context: SolveSudokuContext): void {
  if (timedOut(context)) {
    return;
  }

  const { board } = context;

  const [i, j] = firstEmptySquare(board) ?? [];
  if (typeof i === "number" && typeof j === "number") {
    for (const x of range(1, 9)) {
      ++context.iterations;
      board[i][j] = x;

      const sector = Math.floor(i / 3) * 3 + Math.floor(j / 3);
      if (
        !checkRow(board, i) ||
        !checkColumn(board, j) ||
        !checkSector(board, sector)
      ) {
        continue;
      }

      prunedSearch(context);
      if (context.solved) {
        return;
      }
    }
    board[i][j] = undefined;
    return;
  }

  if (checkBoard(board)) {
    context.solved = true;
  }
}
