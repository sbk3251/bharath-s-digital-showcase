import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

export function AnimatedCounter({
  value,
  suffix = "",
  decimals = 0,
  fallback,
}: {
  value?: number;
  suffix?: string;
  decimals?: number;
  fallback: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState<string>(fallback);

  useEffect(() => {
    if (value === undefined) {
      setDisplay(fallback);
      return;
    }
    if (prefersReduced) {
      setDisplay(`${value.toFixed(decimals)}${suffix}`);
      return;
    }
    if (!inView) return;

    let frameId = 0;
    const duration = 950;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(
        decimals > 0 ? `${current.toFixed(decimals)}${suffix}` : `${Math.round(current)}${suffix}`,
      );
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(decimals > 0 ? `${value.toFixed(decimals)}${suffix}` : `${value}${suffix}`);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, suffix, decimals, fallback, inView, prefersReduced]);

  return <span ref={ref}>{display}</span>;
}
