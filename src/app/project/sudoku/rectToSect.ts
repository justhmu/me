/** Convert rectangular to sectorial coordinates.
 * @param i row number (zero based)
 * @param j column number (zero based)
 */
export default function rectToSect(i: number, j: number) {
  return [
    Math.floor(i / 3) * 3 + Math.floor(j / 3),
    Math.floor(i % 3) * 3 + (j % 3),
  ];
}
