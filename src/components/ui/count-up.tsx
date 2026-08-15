"use client";

import { useEffect, useRef, useState } from "react";

/**
 * CountUp — animates a number from 0 → value when it scrolls into view.
 * With `replay`, it resets and re-animates every time the element re-enters
 * the viewport; otherwise it animates only once.
 */
export function CountUp({
  value,
  decimals = 0,
  duration = 1600,
  prefix = "",
  suffix = "",
  className,
  replay = false,
}: {
  value: number;
  decimals?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  replay?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const rafRef = useRef(0);
  const inViewRef = useRef(false);
  const doneRef = useRef(false);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = () => {
      cancelAnimationFrame(rafRef.current);
      if (reduce) {
        setDisplay(value);
        return;
      }
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        setDisplay(value * eased);
        if (t < 1) rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!inViewRef.current) {
            inViewRef.current = true;
            if (replay || !doneRef.current) {
              doneRef.current = true;
              animate();
            }
          }
        } else if (inViewRef.current) {
          inViewRef.current = false;
          if (replay) {
            cancelAnimationFrame(rafRef.current);
            setDisplay(0);
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration, replay]);

  const formatted = display.toFixed(decimals).replace(".", ",");

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
