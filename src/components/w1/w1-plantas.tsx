"use client";

import { useEffect, useRef } from "react";

const plantas = [
  { tab: "Flat 23,41m²", src: "/renders/w1-flat-01.png" },
  { tab: "Flat 33,36m²", src: "/renders/w1-flat-02.png" },
  { tab: "Flat 31,00m²", src: "/renders/w1-flat-03.png" },
  { tab: "2 quartos 47,13m²", src: "/renders/w1-2q.png" },
  { tab: "3 quartos 70,21m²", src: "/renders/w1-3q.png" },
];

const ACCENT = "var(--accent)";
const OFF_TEXT = "rgba(255,255,255,0.42)";
const OFF_TICK = "rgba(255,255,255,0.35)";
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * W1Plantas — scroll-scrubbed floor plans (300vh track / sticky 100vh stage).
 * Scroll progress is split into 3 equal steps so the visitor is forced to pass
 * through every plan. Plans cross-fade near each boundary and the active tab
 * (accent text + longer tick) is driven imperatively in the SAME frame as the
 * images — no React re-render — so tab and plan can never fall out of sync.
 * Tabs are also clickable to jump to a step.
 */
export function W1Plantas() {
  const trackRef = useRef<HTMLElement>(null);
  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const tickRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const apply = () => {
      const scrollable = track.offsetHeight - window.innerHeight;
      const p =
        scrollable > 0 ? clamp(-track.getBoundingClientRect().top / scrollable) : 0;
      const fp = p * plantas.length; // 0..3
      const active = Math.min(plantas.length - 1, Math.max(0, Math.floor(fp)));

      imgRefs.current.forEach((im, i) => {
        if (!im) return;
        let o = 1;
        if (fp <= i) o = 1 - clamp((i - fp) / 0.2); // fading in
        else if (fp >= i + 1) o = 1 - clamp((fp - (i + 1)) / 0.2); // fading out
        im.style.opacity = String(clamp(o));
      });

      labelRefs.current.forEach((el, i) => {
        if (el) el.style.color = i === active ? ACCENT : OFF_TEXT;
      });
      tickRefs.current.forEach((el, i) => {
        if (!el) return;
        const on = i === active;
        el.style.width = on ? "28px" : "16px";
        el.style.background = on ? ACCENT : OFF_TICK;
      });
    };

    apply();
    window.addEventListener("scroll", apply, { passive: true });
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
    };
  }, []);

  const jumpTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    const absTop = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: absTop + ((i + 0.5) / plantas.length) * scrollable,
      behavior: "smooth",
    });
  };

  return (
    <section ref={trackRef} className="relative h-[500vh] bg-[var(--bg-page)]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-[var(--space-gutter)] py-[9vh]">
        {/* Title */}
        <h2
          className="font-normal leading-[1.1] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-2xl)" }}
        >
          Possibilidades trazem
          <br />
          <span className="text-[var(--accent)]">mais rentabilidades.</span>
        </h2>

        {/* Tabs + plan */}
        <div className="mt-[7vh] grid flex-1 grid-cols-1 gap-10 md:grid-cols-[26%_1fr] md:items-start">
          {/* Left — selector */}
          <div>
            <p className="font-medium text-white" style={{ fontSize: "var(--fs-sm)" }}>
              Conheça as plantas
            </p>

            <ul className="mt-[9vh] space-y-6">
              {plantas.map((pl, i) => (
                <li key={pl.src}>
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    className="group flex w-full items-center gap-3 text-left"
                  >
                    <span
                      ref={(el) => {
                        labelRefs.current[i] = el;
                      }}
                      className="whitespace-nowrap uppercase tracking-[0.06em] transition-colors duration-300"
                      style={{
                        fontSize: "var(--fs-2xs)",
                        color: i === 0 ? ACCENT : OFF_TEXT,
                      }}
                    >
                      {pl.tab}
                    </span>
                    <span
                      ref={(el) => {
                        tickRefs.current[i] = el;
                      }}
                      className="h-px shrink-0 transition-all duration-300"
                      style={{
                        width: i === 0 ? 28 : 16,
                        background: i === 0 ? ACCENT : OFF_TICK,
                      }}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — cross-fading plans */}
          <div className="relative min-h-[40vh] w-full bg-white md:h-full">
            {plantas.map((pl, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={pl.src}
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                src={pl.src}
                alt={`Planta — ${pl.tab}`}
                className="absolute inset-0 h-full w-full object-contain object-center"
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
