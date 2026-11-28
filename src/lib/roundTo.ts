export default function roundTo(decimals: number, num: number) {
  return Math.floor(num * 10 ** decimals) / 10 ** decimals;
}
