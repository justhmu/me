/** biome-ignore-all lint/suspicious/noSparseArray: undefined represents empty squares */
import type { Board } from "../types";

const easyBoard: Board = [
  [7, 5, 2, , 4, 8, , ,],
  [6, , , , , 7, 8, 5, 4],
  [, 8, , 3, 1, 5, , 7],
  [4, 3, , 9, , , , , 8],
  [2, , , , , 4, 9, 1],
  [5, , , , , , , 6],
  [, , 9, 1, 8, , 7, ,],
  [, , 5, 7, 3, , , , 6],
  [, 6, 7, , 5, , 3, 9],
];

export default easyBoard;
