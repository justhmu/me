import range from "@/lib/range";
import checkBoard from "../checkBoard";
import firstEmptySquare from "../firstEmptySquare";
import type { SolveSudokuContext } from ".";
import timedOut from "./timedOut";

export default function bruteForce(context: SolveSudokuContext): void {
  if (timedOut(context)) {
    return;
  }

  const { board } = context;

  const [i, j] = firstEmptySquare(board) ?? [];
  if (typeof i === "number" && typeof j === "number") {
    for (const x of range(1, 9)) {
      ++context.iterations;
      board[i][j] = x;

      bruteForce(context);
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
