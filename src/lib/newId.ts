const characterSet =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function newId(length = 12) {
  const bytes = new Uint8Array(length);
  self.crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => characterSet[b % characterSet.length])
    .join("");
}
