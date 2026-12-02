/// <reference lib="webworker" />

"use client";

// WorkerGlobalScope is now recognized in this file
declare const self: DedicatedWorkerGlobalScope;

import { useEffect, useMemo } from "react";
import newId from "@/lib/newId";

export default function useWorker<A extends unknown[], R>(
  createWorker: () => Worker,
): (...args: A) => Promise<R> {
  const ref = useMemo<{
    worker?: Worker;
    requests: Map<
      string,
      { resolve: (result: R) => void; reject: (error: Error) => void }
    >;
  }>(() => ({ requests: new Map() }), []);

  useEffect(() => {
    ref.worker = createWorker();
    ref.worker.onmessage = (
      e: MessageEvent<{ id: string; result?: R; error?: Error }>,
    ) => {
      const { id, result, error } = e.data;

      const { resolve, reject } = ref.requests.get(id) ?? {};

      if (!resolve || !reject) {
        return;
      }

      if (reject && error) {
        reject(error);
      }

      if (resolve && result) {
        resolve(result);
      }

      ref.requests.delete(id);
    };
    ref.worker.onerror = console.error;

    return () => ref.worker?.terminate();
  }, [createWorker, ref]);

  function work(...args: A) {
    return new Promise<R>((resolve, reject) => {
      const worker = ref.worker;

      if (!worker) {
        reject("Worker not ready.");
        return;
      }

      const id = newId();

      ref.requests.set(id, { resolve, reject });
      worker.postMessage({ id, args });
    });
  }

  return work;
}

export function workerize<A extends unknown[]>(f: (...args: A) => unknown) {
  if (
    typeof DedicatedWorkerGlobalScope !== "undefined" &&
    self instanceof DedicatedWorkerGlobalScope
  ) {
    self.onmessage = (event: MessageEvent<{ id: string; args: A }>) => {
      const { id, args } = event.data;
      try {
        const result = f(...args);
        self.postMessage({ id, result });
      } catch (error) {
        self.postMessage({ id, error });
      }
    };
  }
}
