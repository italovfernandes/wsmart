"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/reveal";

const timeline = [
  { year: "1980", text: "Família Wanderley se torna referência em empreendedorismo." },
  { year: "2010", text: "Surge a Wanderley Construções." },
  { year: "2019", text: "Entrega de 385 unidades habitacionais." },
  { year: "2020–2026", text: "640 unidades em construção." },
  { year: "2023", text: "Criação do sistema W de Construção." },
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ACCENT = "var(--accent)";
const OFF_DOT = "rgba(255,255,255,0.18)";
const ON_LINE = "rgba(255,255,255,0.28)";
const OFF_LINE = "rgba(255,255,255,0.1)";
const OFF_YEAR = "rgba(255,255,255,0.28)";
const ON_DESC = "rgba(255,255,255,0.65)";
const OFF_DESC = "rgba(255,255,255,0.22)";

/**
 * TimelineMovimento — horizontal timeline that comes alive on scroll. Across a
 * sticky track the highlight sweeps from the first milestone to the last: the
 * active one keeps its accent dot / year / copy, the others dim to grey. Styles
 * are written imperatively so the highlight and the copy never fall out of sync.
 */
export function TimelineMovimento() {
  const trackRef = useRef<HTMLElement>(null);
  const dotRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const yearRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const descRefs = useRef<Array<HTMLParagraphElement | null>>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const apply = () => {
      const scrollable = track.offsetHeight - window.innerHeight;
      const p = scrollable > 0 ? clamp(-track.getBoundingClientRect().top / scrollable) : 0;
      const active = Math.min(timeline.length - 1, Math.max(0, Math.floor(p * timeline.length)));

      dotRefs.current.forEach((el, i) => {
        if (el) el.style.background = i === active ? ACCENT : OFF_DOT;
      });
      lineRefs.current.forEach((el, i) => {
        if (el) el.style.borderTopColor = i === active ? ON_LINE : OFF_LINE;
      });
      yearRefs.current.forEach((el, i) => {
        if (el) el.style.color = i === active ? ACCENT : OFF_YEAR;
      });
      descRefs.current.forEach((el, i) => {
        if (el) el.style.color = i === active ? ON_DESC : OFF_DESC;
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

  return (
    <section ref={trackRef} className="relative mt-[12vh] h-[220vh] md:mt-[8vh]">
      <div className="sticky top-0 flex h-[100svh] items-center py-[var(--space-section)]">
        <div className="w-full px-[var(--space-gutter)]">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/55">Timeline</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-normal leading-[1.12] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-2xl)" }}>
              Uma história em <span className="text-[var(--accent)]">movimento.</span>
            </h2>
          </Reveal>

          <ol className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
            {timeline.map((t, i) => (
              <li key={t.year}>
                {/* Node + dashed connector */}
                <div className="flex items-center gap-3">
                  <span
                    ref={(el) => { dotRefs.current[i] = el; }}
                    aria-hidden
                    className="h-3 w-3 shrink-0 rounded-full transition-colors duration-500"
                    style={{ background: i === 0 ? ACCENT : OFF_DOT }}
                  />
                  <span
                    ref={(el) => { lineRefs.current[i] = el; }}
                    aria-hidden
                    className="h-px flex-1 border-t border-dashed transition-colors duration-500"
                    style={{ borderTopColor: i === 0 ? ON_LINE : OFF_LINE }}
                  />
                </div>
                <p
                  ref={(el) => { yearRefs.current[i] = el; }}
                  className="mt-6 font-normal leading-none tracking-[-0.02em] transition-colors duration-500 [font-variant-numeric:lining-nums_tabular-nums]"
                  style={{ fontSize: "var(--fs-xl)", color: i === 0 ? ACCENT : OFF_YEAR }}
                >
                  {t.year}
                </p>
                <p
                  ref={(el) => { descRefs.current[i] = el; }}
                  className="mt-4 max-w-[26ch] transition-colors duration-500"
                  style={{ fontSize: "var(--fs-sm)", lineHeight: "var(--leading-sm)", color: i === 0 ? ON_DESC : OFF_DESC }}
                >
                  {t.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
