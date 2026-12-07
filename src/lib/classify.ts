export type ClassifyArg =
  | undefined
  | null
  | string
  | string[]
  | Record<string, boolean | null | undefined>;

export default function classify(...args: ClassifyArg[]) {
  const classNames = new Set<string>();

  for (const arg of args) {
    if (!arg) {
      // null or undefined
    } else if (Array.isArray(arg)) {
      for (const c of arg) {
        if (c && typeof c === "string") {
          classNames.add(c);
        }
      }
    } else {
      switch (typeof arg) {
        case "string":
          for (const c of arg.split(" ")) {
            classNames.add(c);
          }
          break;
        case "object":
          for (const [c, include] of Object.entries(arg)) {
            if (include) {
              classNames.add(c);
            } else {
              classNames.delete(c);
            }
          }
      }
    }
  }

  return Array.from(classNames).join(" ");
}
