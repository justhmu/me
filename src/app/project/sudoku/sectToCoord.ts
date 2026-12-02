/** Convert sector to coordinates.
 * @param s Sector number (zero based, row first)
 * @param k Cell number (zero based, row first)
 */
export default function sectToCoord(s: number, k: number) {
  return [
    Math.floor(s / 3) * 3 + Math.floor(k / 3),
    Math.floor(s % 3) * 3 + (k % 3),
  ];
}
