"use client";

import { useEffect, useState } from "react";

export default function useBouncingNumber(
  value: number,
  options: { decimals?: number; maxDelta?: number; period?: number } = {},
) {
  const { maxDelta = 0.5 * value, period = 5000 } = options;

  const [v, setValue] = useState(value);
  useEffect(() => {
    let active = true;

    function tick() {
      if (!active) {
        return;
      }

      setValue(
        value + (Math.random() > 0.5 ? 1 : -1) * maxDelta * Math.random(),
      );

      setTimeout(tick, Math.round(period * Math.random() + period / 2));
    }

    tick();

    return () => {
      active = false;
    };
  }, [value, maxDelta, period]);
  return v;
}
