import { useEffect, useRef, useState } from "react";
import cubicEase from "@/lib/cubicEase";

export default function useEasingNumber(endValue: number, duration = 1000) {
  const [current, setCurrent] = useState(endValue);
  const startValueRef = useRef(current);

  useEffect(() => {
    const startValue = startValueRef.current;
    const difference = endValue - startValue;

    if (difference === 0) {
      return;
    }

    let startTime: number | null = null;
    let animationFrameId: number;

    function tick(timestamp: number) {
      if (!startTime) {
        startTime = timestamp;
      }

      const progress = Math.min(1, (timestamp - startTime) / duration);

      setCurrent(cubicEase(startValue, endValue, progress));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(tick);
      } else {
        startValueRef.current = endValue;
        setCurrent(endValue);
      }
    }

    animationFrameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [endValue, duration]);

  return current;
}
