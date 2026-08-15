"use client";

import { useEffect, useRef } from "react";

/**
 * W1CityReveal — scroll stage (200vh). Opens on phrase 1 over black; the
 * Parque do Povo photo fades in and pans top → bottom as you scroll; when its
 * lower half (the obelisk) comes into view, phrase 2 fades in.
 */
export function W1CityReveal() {
  const trackRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const p1Ref = useRef<HTMLHeadingElement>(null);
  const p2Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const img = imgRef.current;
    const imgWrap = imgWrapRef.current;
    const p1 = p1Ref.current;
    const p2 = p2Ref.current;
    let raf = 0;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));

    const apply = () => {
      raf = 0;
      const scrollable = track.offsetHeight - window.innerHeight;
      const p =
        scrollable > 0
          ? clamp(-track.getBoundingClientRect().top / scrollable)
          : 0;

      if (p1) p1.style.opacity = String(1 - clamp(p / 0.15));
      if (imgWrap) imgWrap.style.opacity = String(clamp((p - 0.05) / 0.18));
      if (img) img.style.objectPosition = `50% ${12 + clamp((p - 0.15) / 0.85) * 76}%`;
      if (p2) p2.style.opacity = String(clamp((p - 0.7) / 0.2));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const phrase =
    "absolute z-10 max-w-[24ch] text-balance px-[var(--space-gutter)] text-center font-normal leading-[1.1] tracking-[-0.02em] text-white";

  return (
    <section ref={trackRef} className="relative h-[200vh] bg-[var(--bg-page)]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Photo */}
        <div ref={imgWrapRef} className="absolute inset-0" style={{ opacity: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src="/renders/parque-do-povo.jpg"
            alt="Parque do Povo — Campina Grande"
            className="h-full w-full object-cover"
            style={{ objectPosition: "50% 12%" }}
          />
        </div>

        {/* Phrase 1 */}
        <h2 ref={p1Ref} className={phrase} style={{ fontSize: "var(--fs-4xl)" }}>
          No lugar que fez Campina nascer pro mundo...
        </h2>

        {/* Phrase 2 */}
        <h2 ref={p2Ref} className={phrase} style={{ fontSize: "var(--fs-4xl)", opacity: 0 }}>
          é onde seu mundo de investimentos começa.
        </h2>
      </div>
    </section>
  );
}
