"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/button";

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
      <path d="M7 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * WDabliu — 200vh scroll stage. A tall rooftop image pans as you scroll; once
 * you enter the last 100vh, the claim + CTA fade in. Same mechanic as the W1
 * reveal.
 */
export function WDabliu() {
  const trackRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const img = imgRef.current;
    const content = contentRef.current;
    const scrim = scrimRef.current;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));

    const apply = () => {
      const scrollable = track.offsetHeight - window.innerHeight;
      const p = scrollable > 0 ? clamp(-track.getBoundingClientRect().top / scrollable) : 0;
      if (img) img.style.objectPosition = `50% ${10 + p * 80}%`;
      const c = clamp((p - 0.5) / 0.2); // fades in across the last 100vh
      if (content) content.style.opacity = String(c);
      // Subtle 10% black scrim that fades in with the claim, for legibility.
      if (scrim) scrim.style.opacity = String(0.1 * c);
    };
    apply();
    window.addEventListener("scroll", apply, { passive: true });
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
    };
  }, []);

  return (
    <section ref={trackRef} className="relative h-[200vh] bg-[var(--bg-page)]">
      <div className="sticky top-0 flex h-[100svh] items-end justify-center overflow-hidden">
        <img
          ref={imgRef}
          src="/renders/w-dabliu.jpg"
          alt="Área de lazer WSmart"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: "50% 10%" }}
        />

        {/* 10% black scrim — fades in with the claim */}
        <div ref={scrimRef} aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: 0 }} />

        {/* Content */}
        <div
          ref={contentRef}
          className="relative z-10 mb-[15vh] flex flex-col items-center px-[var(--space-gutter)] text-center"
          style={{ opacity: 0 }}
        >
          <h2
            className="max-w-[18ch] font-normal leading-[1.1] tracking-[-0.02em] text-white"
            style={{ fontSize: "var(--fs-4xl)" }}
          >
            W ou Dabliu,
            <br />
            <span className="text-[var(--accent)]">você escolhe, você monta.</span>
          </h2>
          <p className="mt-4 text-white/85" style={{ fontSize: "var(--fs-sm)" }}>
            Escolha de acordo com seus objetivos
          </p>
          <ButtonLink href="/monte-o-seu" className="mt-8">
            Montar o meu
            <Chevron />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
