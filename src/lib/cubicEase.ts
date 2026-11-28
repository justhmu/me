export default function cubicEase(from: number, to: number, p: number) {
  return (1 - (1 - p) ** 3) * (to - from) + from;
}
