import { publish } from "./listeners";
import type { ToastData } from "./types";

export let queue: ToastData[] = [];

export function getSnapshot() {
  return queue;
}

export function mutate(q: ToastData[]) {
  queue = q;
  publish();
}

export function removeItem(key: string) {
  mutate(queue.filter((t) => t.key !== key));
}

export function updateItem(key: string, delta: Partial<ToastData>) {
  mutate(
    queue.map((t) =>
      t.key === key
        ? {
            ...t,
            ...delta,
          }
        : t,
    ),
  );
}

export function expireItem(key: string) {
  updateItem(key, {
    expiring: true,
    toid: setTimeout(removeItem.bind(null, key), 500),
  });
}
