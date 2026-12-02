"use client";

import { useSyncExternalStore } from "react";
import classify from "@/lib/classify";
import newId from "@/lib/newId";
import Spinner from "./spinner";
import styles from "./toast.module.css";

export type Listener = () => void;
export interface ToastData {
  key: string;
  text: string;
  expiring?: boolean;
  toid?: ReturnType<typeof setTimeout>;
  spin: boolean;
}

const listeners = new Set<Listener>();
let queue: ToastData[] = [];

function publish() {
  for (const l of listeners) {
    l();
  }
}

function mutate(q: ToastData[]) {
  queue = q;
  publish();
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function processRemoval(expired: ToastData) {
  mutate(queue.filter((t) => t !== expired));
}

function processExpiration(t: ToastData) {
  t.expiring = true;
  mutate(queue.slice()); // trigger expiration animation
  t.toid = setTimeout(processRemoval.bind(null, t), 500);
}

export function getSnapshot() {
  return queue;
}

const defaultDuration = 5000;

export function toast(
  text: string,
  options: {
    key?: string;
    duration?: number;
    spin?: boolean;
  } = {},
) {
  const { key = newId(), duration = defaultDuration, spin = false } = options;

  if (duration < 0) {
    throw { message: `Invalid duration: ${duration}` };
  }

  const current: ToastData = queue.find((q) => q.key === key) ?? {
    key,
    text,
    spin,
  };
  current.expiring = false;
  clearTimeout(current.toid);
  const expire = processExpiration.bind(null, current);
  current.toid = setTimeout(expire, duration);
  mutate(queue.filter((t) => t !== current).concat([current]));

  function update(
    text: string,
    options: { duration?: number; spin?: boolean } = {},
  ) {
    clearTimeout(current.toid);
    Object.assign(current, { text, spin: options.spin });
    current.toid = setTimeout(expire, options.duration ?? defaultDuration);
    mutate(queue.slice());
  }

  return { expire, update, key };
}

function useToasts() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export default function Toasts() {
  const toasts = useToasts();
  return (
    <div className={styles.toasts}>
      {toasts.map((t) => {
        const { key, text } = t;
        return (
          <div
            key={key}
            className={classify(styles.toast, {
              [styles.expiring]: t.expiring,
              [styles.spin]: t.spin,
            })}
          >
            {t.spin && <Spinner className={styles.spinner} />}
            {text}
          </div>
        );
      })}
    </div>
  );
}
