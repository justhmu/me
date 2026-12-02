"use client";

import usePeriodicallyChangingValue from "./usePeriodicallyChangingValue";

export default function useIncrementingNumber(
  value: number,
  options: { decimals?: number; increment?: number; period?: number } = {},
) {
  const { increment = 1 } = options;

  function changeNumber(v: number) {
    return v + Math.random() * increment;
  }

  return usePeriodicallyChangingValue(value, changeNumber, options);
}
