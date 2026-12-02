"use client";

import { useEffect, useState } from "react";

export type ChangeValue<V> = (v: V) => V;
export type Options = {
  decimals?: number;
  increment?: number;
  period?: number;
};

export default function usePeriodicallyChangingValue<V>(
  value: V,
  change: ChangeValue<V>,
  options: Options = {},
) {
  const { period = 5000 } = options;

  const [v, setValue] = useState(value);
  useEffect(() => {
    let active = true;

    function tick() {
      if (!active) {
        return;
      }

      setValue(change);

      setTimeout(tick, Math.round(period * Math.random() + period / 2));
    }

    tick();

    return () => {
      active = false;
    };
  }, [change, period]);
  return v;
}
