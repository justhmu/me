/** biome-ignore-all lint/suspicious/noSparseArray: undefined represents empty squares */
import type { Board } from "../types";

const mediumBoard: Board = [
  [9, , , 1, , 4, 5, ,],
  [, , 7, , 8, , , 6],
  [8, , , 9, , 3, , , 1],
  [, , 3, , , , 6, ,],
  [, 1, , 4, , , , , ,],
  [7, , 8, , , , 2, , ,],
  [, 4, , 3, , 7],
  [, , , , , 1, 4],
  [, 7, , , , , , 9],
];

export default mediumBoard;
