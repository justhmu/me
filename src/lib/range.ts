export default function range(from: number, to: number, step = 1): number[] {
  const output: number[] = [];
  for (let i = from; i <= to; i += step) {
    output.push(i);
  }
  return output;
}
