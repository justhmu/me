import range from "@/lib/range";
import checkBoard from "../checkBoard";
import firstEmptySquare from "../firstEmptySquare";
import sectToCoord from "../sectToCoord";
import type { SolveSudokuContext } from ".";
import timedOut from "./timedOut";

export default function noGuessing(context: SolveSudokuContext): void {
  const { board } = context;

  while (
    !context.stuck &&
    !timedOut(context) &&
    firstEmptySquare(board) &&
    checkBoard(board)
  ) {
    context.stuck = true;
    for (const i of range(0, 8)) {
      for (const j of range(0, 8)) {
        if (typeof board[i][j] === "number") {
          continue;
        }
        ++context.iterations;

        const available = new Set<number>(range(1, 9));
        const s = Math.floor(i / 3) * 3 + Math.floor(j / 3);
        for (const k of range(0, 8)) {
          available.delete(board[i][k] ?? 0);
          available.delete(board[k][j] ?? 0);
          const [si, sj] = sectToCoord(s, k);
          available.delete(board[si][sj] ?? 0);
        }

        if (available.size === 1) {
          context.stuck = false;
          board[i][j] = Array.from(available.values())[0];
        }
      }
    }
  }

  if (checkBoard(board)) {
    context.solved = true;
  }
  return;
}
