import checkBoard from "../checkBoard";
import coordinateRange from "../coordinateRange";
import firstEmptySquare from "../firstEmptySquare";
import rectToSect from "../rectToSect";
import sectToRect from "../sectToRect";
import valueRange from "../valueRange";
import type { SolveSudokuContext } from ".";
import timedOut from "./timedOut";

export default function noGuessing(context: SolveSudokuContext): void {
  const { board } = context;

  const possible: Set<number>[][] = valueRange.map(() =>
    valueRange.map(() => new Set<number>(valueRange)),
  );

  while (
    !context.stuck &&
    !timedOut(context) &&
    firstEmptySquare(board) &&
    checkBoard(board)
  ) {
    context.stuck = true;

    // remove first order possibilities based on existing numbers in row, column, sector
    for (const i of coordinateRange) {
      for (const j of coordinateRange) {
        const [s, k] = rectToSect(i, j);
        const v = board[i][j];
        if (typeof v !== "number") {
          continue;
        }
        possible[i][j] = new Set([v]);

        // remove v as possibility for any other square in the same row, column, or sector
        for (const x of coordinateRange) {
          ++context.iterations;
          if (x !== i) {
            possible[x][j].delete(v);
          }
          if (x !== j) {
            possible[i][x].delete(v);
          }
          if (x !== k) {
            const [si, sj] = sectToRect(s, x);
            possible[si][sj].delete(v);
          }
        }
      }
    }

    // remove second order possibilities based on first order
    for (const s of coordinateRange) {
      for (const v of valueRange) {
        const possibleX = new Set<number>();
        const possibleY = new Set<number>();
        for (const k of coordinateRange) {
          const [i, j] = sectToRect(s, k);
          if (possible[i][j].has(v)) {
            possibleX.add(i);
            possibleY.add(j);
          }
        }

        // value only has one possible X within sector
        if (possibleX.size === 1) {
          const [i] = possibleX.values();

          // remove v as possibility for squares in same sector outside of column
          for (const k of coordinateRange) {
            const [ii, jj] = sectToRect(s, k);
            if (ii !== i) {
              possible[ii][jj].delete(v);
            }
          }

          // remove v as possibility for squares in same column outside of sector
          for (const j of coordinateRange) {
            const [ss] = rectToSect(i, j);
            if (ss === s) {
            } else {
              possible[i][j].delete(v);
            }
          }
        }

        // value only has one possible Y within sector
        if (possibleY.size === 1) {
          const [j] = possibleY.values();

          // remove v as possibility for squares in same sector outside of row
          for (const k of coordinateRange) {
            const [ii, jj] = sectToRect(s, k);
            if (jj !== j) {
              possible[ii][jj].delete(v);
            }
          }

          // remove v as possibility for squares in same row outside of sector
          for (const i of coordinateRange) {
            const [ss] = rectToSect(i, j);
            if (ss === s) {
              continue;
            }
            possible[i][j].delete(v);
          }
        }
      }
    }

    // find singular possibilities for each square
    for (const i of coordinateRange) {
      for (const j of coordinateRange) {
        if (typeof board[i][j] === "number") {
          continue;
        }
        ++context.iterations;

        if (possible[i][j].size === 1) {
          // square with only one possible v
          context.stuck = false;
          const [v] = possible[i][j].values();
          board[i][j] = v;
        } else {
          // find v which is only possible in one spot within row, column, or sector
          const [s, k] = rectToSect(i, j);
          for (const v of possible[i][j]) {
            let possibleOtherX = false;
            let possibleOtherY = false;
            let possibleOtherK = false;
            for (const x of coordinateRange) {
              if (x !== i && possible[x][j].has(v)) {
                possibleOtherX = true;
              }
              if (x !== j && possible[i][x].has(v)) {
                possibleOtherY = true;
              }
              if (x !== k) {
                const [ii, jj] = sectToRect(s, x);
                if (possible[ii][jj].has(v)) {
                  possibleOtherK = true;
                }
              }
            }
            if (!possibleOtherX || !possibleOtherY || !possibleOtherK) {
              context.stuck = false;
              board[i][j] = v;
            }
          }
        }
      }
    }
  }

  if (checkBoard(board)) {
    context.solved = true;
  }
  return;
}
