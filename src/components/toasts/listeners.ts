import type { Listener } from "./types";

export const listeners = new Set<Listener>();

export function publish() {
  for (const l of listeners) {
    l();
  }
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
