"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "./primitives";

/**
 * Nebula — a soft, slowly drifting aqua glow blob. Purely decorative depth.
 */
export function Nebula({
  className,
  size = 520,
}: {
  className?: string;
  size?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none absolute -z-0 rounded-full", className)}
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle, rgba(141,255,238,0.16), rgba(121,226,211,0.05) 45%, transparent 70%)",
        filter: "blur(20px)",
      }}
      animate={reduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/**
 * SetasOutline — the brand "setas" (cycle arrows) blown up as a large
 * background motif: fill → none, stroke #3E3D3D at a constant 1px
 * (vector-effect keeps the stroke 1px regardless of scale). Aspect ratio is
 * locked by the viewBox.
 */
export function SetasOutline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 58 47"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden
    >
      <path
        d="M51.8143 23.0084L51.7916 22.3419C51.593 16.3405 49.0988 10.723 44.7691 6.52526C40.43 2.31683 34.7193 0 28.6886 0C24.964 0 21.4061 0.863814 18.1148 2.56611C14.9755 4.18977 12.2014 6.55592 10.0939 9.40864C9.7433 9.88321 9.74063 10.5231 10.0872 11.0003L11.271 12.6306C14.9488 6.54526 21.5901 2.7794 28.6886 2.7794C33.9608 2.7794 38.9624 4.7963 42.7722 8.45818C46.5714 12.1094 48.7856 17.007 49.0069 22.2472L49.0388 23.0044L43.9919 16.0552L43.3307 20.1557L47.9937 26.5769C48.5656 27.3648 49.4534 27.8167 50.4265 27.8167C51.3997 27.8167 52.2875 27.3648 52.8607 26.5769L57.3344 20.4169L56.6732 16.3165L51.8129 23.0084H51.8143Z"
        fill="none"
        stroke="#3E3D3D"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M46.0634 33.8995C42.3856 39.9848 35.7443 43.7507 28.6458 43.7507C23.3736 43.7507 18.372 41.7338 14.5622 38.0719C10.763 34.4207 8.54882 29.5231 8.32754 24.2829L8.29555 23.5257L13.3425 30.4749L14.0037 26.3744L9.34066 19.9531C8.76878 19.1653 7.88097 18.7134 6.90785 18.7134C5.93472 18.7134 5.04691 19.1653 4.4737 19.9531L0 26.1131L0.661186 30.2136L5.52148 23.5217L5.54414 24.1882C5.74276 30.1896 8.23689 35.807 12.5666 40.0048C16.9057 44.2132 22.6165 46.5301 28.6472 46.5301C32.3717 46.5301 35.9296 45.6663 39.2209 43.964C42.3602 42.3403 45.1343 39.9741 47.2418 37.1214C47.5924 36.6469 47.5951 36.007 47.2485 35.5298L46.0648 33.8995H46.0634Z"
        fill="none"
        stroke="#3E3D3D"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * MovementMark — a clean, self-rotating "cycle" glyph (two curved arrows)
 * echoing the brand's movement concept. Crisp at any size, unlike the raw
 * artboard SVG.
 */
export function MovementMark({
  size = 56,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      style={{ filter: "drop-shadow(0 0 14px rgba(141,255,238,0.45))" }}
    >
      <path
        d="M38 18a15 15 0 0 0-27-3"
        stroke="var(--color-brand)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M11 6v9h9" stroke="var(--color-brand)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M10 30a15 15 0 0 0 27 3"
        stroke="var(--color-brand-soft)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M37 42v-9h-9" stroke="var(--color-brand-soft)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}

/**
 * OrbitRings — concentric rotating rings echoing the brand "movement" mark.
 * Used as a hero/section accent.
 */
export function OrbitRings({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const rings = [
    { size: 220, dur: 26, dir: 1, dash: "3 10" },
    { size: 360, dur: 40, dir: -1, dash: "1 14" },
    { size: 520, dur: 60, dir: 1, dash: "2 18" },
  ];
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 flex items-center justify-center", className)}
    >
      {rings.map((r, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border"
          style={{
            width: r.size,
            height: r.size,
            borderColor: "transparent",
            backgroundImage:
              "conic-gradient(from 0deg, transparent 0 70%, rgba(141,255,238,0.35) 85%, transparent 100%)",
            WebkitMask:
              "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px))",
          }}
          animate={reduce ? undefined : { rotate: r.dir * 360 }}
          transition={{ duration: r.dur, repeat: Infinity, ease: "linear" }}
        />
      ))}
      {/* faint static ticks */}
      {rings.map((r, i) => (
        <div
          key={`t${i}`}
          className="absolute rounded-full border border-dashed border-white/[0.06]"
          style={{ width: r.size, height: r.size, borderStyle: "dashed" as const }}
        />
      ))}
    </div>
  );
}
