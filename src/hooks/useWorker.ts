/// <reference lib="webworker" />

"use client";

// WorkerGlobalScope is now recognized in this file
declare const self: DedicatedWorkerGlobalScope;

import { useEffect, useState } from "react";
import newId from "@/lib/newId";

interface PendingRequest<R> {
  resolve: (result: R) => void;
  reject: (error: Error) => void;
}

interface State<R> {
  worker?: Worker;
  requests: Map<string, PendingRequest<R>>;
}

function createState<R>(): State<R> {
  return { requests: new Map() };
}

export default function useWorker<A extends unknown[], R>(
  createWorker: () => Worker,
): (...args: A) => Promise<R> {
  const [state] = useState(createState<R>);

  useEffect(() => {
    state.worker = createWorker();
    state.worker.onmessage = (
      e: MessageEvent<{ id: string; result?: R; error?: Error }>,
    ) => {
      const { id, result, error } = e.data;

      const { resolve, reject } = state.requests.get(id) ?? {};

      if (!resolve || !reject) {
        return;
      }

      if (reject && error) {
        reject(error);
      }

      if (resolve && result) {
        resolve(result);
      }

      state.requests.delete(id);
    };
    state.worker.onerror = console.error;

    return () => state.worker?.terminate();
  }, [createWorker, state]);

  function work(...args: A) {
    return new Promise<R>((resolve, reject) => {
      const worker = state.worker;

      if (!worker) {
        reject("Worker not ready.");
        return;
      }

      const id = newId();

      state.requests.set(id, { resolve, reject });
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
