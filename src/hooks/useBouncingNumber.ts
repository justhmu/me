"use client";

import usePeriodicallyChangingValue from "./usePeriodicallyChangingValue";

export type Options = Readonly<{
  decimals?: number;
  maxDelta?: number;
  period?: number;
}>;

export default function useBouncingNumber(
  value: number,
  options: Options = {},
) {
  const defaultMaxDelta = 0.5 * value;
  const { maxDelta = defaultMaxDelta } = options;

  function changeNumber() {
    return value + (Math.random() > 0.5 ? 1 : -1) * maxDelta * Math.random();
  }

  return usePeriodicallyChangingValue(value, changeNumber, options);
}
