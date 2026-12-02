export default function formatMsAsSec(ms: number) {
  return `${(ms / 1000).toFixed(1)}s`;
}
