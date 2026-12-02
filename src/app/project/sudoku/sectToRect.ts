/** Convert sectorial to rectangular coordinates.
 * @param s Sector number (zero based, row first)
 * @param k Cell number (zero based, row first)
 */
export default function sectToRect(s: number, k: number) {
  return [
    Math.floor(s / 3) * 3 + Math.floor(k / 3),
    Math.floor(s % 3) * 3 + (k % 3),
  ];
}
