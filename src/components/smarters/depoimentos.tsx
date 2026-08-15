"use client";

import { useRef } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

const depoimentos = [
  { quote: "Investi no W1 e em poucos meses já estava rentabilizando com short stay. Foi a melhor decisão que tomei.", name: "Ana Beatriz", role: "Investidora · W1" },
  { quote: "Saí do aluguel e realizei o sonho do apê. Localização, acabamento e atendimento impecáveis do início ao fim.", name: "Rodrigo Nunes", role: "Morador · W2" },
  { quote: "Acompanhamento próximo em cada etapa. Hoje indico a WSmart de olhos fechados para quem quer investir.", name: "Carlos Mendes", role: "Investidor · W1" },
  { quote: "A rentabilidade superou o que eu esperava. Em alta temporada, a ocupação é praticamente garantida.", name: "Fernanda Rocha", role: "Investidora · W1" },
  { quote: "Morar a 15 minutos de tudo mudou minha rotina. Trabalho, lazer e casa num raio curtíssimo.", name: "Diego Martins", role: "Morador · W1" },
];

function Stars() {
  return (
    <div className="flex gap-1" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-[var(--accent)]">
          <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.98l-4.94 2.6.94-5.5-4-3.9 5.53-.8z" />
        </svg>
      ))}
    </div>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
      <path
        d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Depoimentos — testimonial carousel. A left intro column (big quote mark +
 * heading + prev/next arrows) and a horizontally scrollable row of speech-bubble
 * cards (stars + quote + name), no avatars.
 */
export function Depoimentos() {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const row = rowRef.current;
    if (!row) return;
    const amount = Math.min(row.clientWidth * 0.9, 360);
    row.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden py-[var(--space-section)]">
      {/* Background glow */}
      <Image
        src="/renders/bg-depoimentos.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="relative z-10 grid w-full items-center gap-12 lg:grid-cols-[minmax(240px,0.8fr)_2fr]">
        {/* Left — intro + nav */}
        <div className="px-[var(--space-gutter)] lg:pr-0">
          <span aria-hidden className="block font-[var(--font-expanded)] leading-[0.7] text-[var(--accent)]" style={{ fontSize: "5rem" }}>
            &ldquo;
          </span>
          <Reveal>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-white/55">Depoimentos</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 max-w-[16ch] font-normal leading-[1.12] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-2xl)" }}>
              O que dizem quem já é <span className="text-[var(--accent)]">WSmart.</span>
            </h2>
          </Reveal>
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Anterior"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] text-white/80 transition-colors hover:border-white/50 hover:text-white"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Próximo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] text-white/80 transition-colors hover:border-white/50 hover:text-white"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>

        {/* Right — scrollable bubbles */}
        <div
          ref={rowRef}
          className="flex snap-x snap-mandatory gap-[17px] overflow-x-auto px-[var(--space-gutter)] pb-4 lg:pl-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {depoimentos.map((d) => (
            <article key={d.name} className="w-[300px] shrink-0 snap-start sm:w-[330px]">
              <div className="relative rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7">
                <Stars />
                <p className="mt-5 text-white/85" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
                  {d.quote}
                </p>
                {/* Speech-bubble tail */}
                <span
                  aria-hidden
                  className="absolute -bottom-2 left-9 h-4 w-4 rotate-45 border-b border-r border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                />
              </div>
              <div className="mt-6 pl-4">
                <p className="font-medium text-white" style={{ fontSize: "var(--fs-sm)" }}>{d.name}</p>
                <p className="text-white/50" style={{ fontSize: "var(--fs-xs)" }}>{d.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
