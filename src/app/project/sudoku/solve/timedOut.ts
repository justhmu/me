import type { SolveSudokuContext } from ".";

const maximumRuntime = 10 * 1000;

export default function timedOut(r: SolveSudokuContext) {
  if (r.timeout) {
    return true;
  }
  if (performance.now() - r.start > maximumRuntime) {
    r.timeout = true;
    return true;
  }
  return false;
}
