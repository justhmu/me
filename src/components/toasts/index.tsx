"use client";

import { useSyncExternalStore } from "react";
import classify from "@/lib/classify";
import newId from "@/lib/newId";
import Spinner from "../spinner";
import styles from "./index.module.css";
import { subscribe } from "./listeners";
import { expireItem, getSnapshot, mutate, queue, updateItem } from "./queue";
import type { ToastData } from "./types";

const defaultDuration = 5000;

export type Options = Readonly<{
  key?: string;
  duration?: number;
  spin?: boolean;
}>;

export function toast(text: string, options: Options = {}) {
  const { key = newId(), duration = defaultDuration, spin = false } = options;

  if (duration < 0) {
    throw { message: `Invalid duration: ${duration}` };
  }

  const expire = expireItem.bind(null, key);
  const current: ToastData = {
    key,
    text,
    spin,
    expiring: false,
    toid: setTimeout(expire, duration),
  };
  const existing = queue.find((q) => q.key === key);
  if (existing) {
    clearTimeout(existing.toid);
    updateItem(key, current);
  } else {
    mutate(queue.concat([current]));
  }

  function update(text: string, options: Options = {}) {
    return toast(text, { ...options, key });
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
