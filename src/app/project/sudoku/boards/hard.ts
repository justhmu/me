/** biome-ignore-all lint/suspicious/noSparseArray: undefined represents empty squares */
import type { Board } from "../types";

const hardBoard: Board = [
  [, 8],
  [, , 3, , , 1, 6, , 7],
  [, , , 3, , 9, 8],
  [, , 9, , , , 4, 1],
  [, 3, 8, , , , 9, , 5],
  [, , , 9, , 7],
  [6, , , 2],
  [3, , , , 6, 4],
  [, 5, , , , , , 9],
];

export default hardBoard;
