"use client";

import { useEffect, useState } from "react";

export default function useIncrementingNumber(
  value: number,
  options: { decimals?: number; increment?: number; period?: number } = {},
) {
  const { increment = 1, period = 5000 } = options;

  const [v, setValue] = useState(value);
  useEffect(() => {
    let active = true;

    function tick() {
      if (!active) {
        return;
      }

      setValue((v) => v + Math.random() * increment);

      setTimeout(tick, Math.round(period * Math.random() + period / 2));
    }

    tick();

    return () => {
      active = false;
    };
  }, [increment, period]);
  return v;
}
