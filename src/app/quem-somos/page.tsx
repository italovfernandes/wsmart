import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { MovimentoIntro } from "@/components/quem-somos/movimento-intro";
import { TimelineMovimento } from "@/components/quem-somos/timeline-movimento";

export const metadata: Metadata = {
  title: "Quem somos",
  description:
    "W de World, W de WSmart. Com mais de 10 anos de história, a Wanderley Construtora dá vida à WSmart — uma plataforma inteligente para viver e investir. Imóvel em movimento.",
};

const selos = [
  { code: "ISO 9001", text: "Sistema de Gestão da Qualidade" },
  { code: "PBQP-H Nível A", text: "Qualidade e Produtividade no Habitat" },
  { code: "Selo Casa Azul + CAIXA", text: "Nível Safira — CAIXA Econômica" },
];

export default function QuemSomosPage() {
  return (
    <>
      {/* Hero (scroll-triggered World video) + narrative */}
      <MovimentoIntro />

      {/* Imóvel em movimento — full-bleed statement */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[var(--bg-page)]">
        {/* Desktop */}
        <Image
          src="/renders/em-movimento-desktop.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="hidden object-cover object-center md:block"
        />
        {/* Mobile */}
        <Image
          src="/renders/em-movimento-mobile.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover object-center md:hidden"
        />
        <div aria-hidden className="absolute inset-0 bg-black/15" />
        <Reveal className="relative z-10 px-[var(--space-gutter)]">
          <h2 className="text-center font-normal leading-[1.1] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-4xl)" }}>
            Imóvel em <span className="text-[var(--accent)]">movimento</span>
          </h2>
        </Reveal>
      </section>

      {/* Timeline — scroll-driven highlight */}
      <TimelineMovimento />

      {/* Reconhecimento */}
      <section className="flex min-h-[100svh] items-center py-[var(--space-section)]">
        <div className="w-full px-[var(--space-gutter)]">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/55">Reconhecimento</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-normal leading-[1.12] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-2xl)" }}>
              Qualidade <span className="text-[var(--accent)]">certificada.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-[17px] md:grid-cols-3">
            {selos.map((s, i) => (
              <Reveal key={s.code} delay={i * 0.08}>
                <div className="flex h-full min-h-[150px] flex-col justify-between gap-6 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 md:min-h-[220px]">
                  <Icon name="verified" weight={200} opsz={40} size={36} className="text-[var(--accent)]" />
                  <div>
                    <p className="font-medium text-white" style={{ fontSize: "var(--fs-lg)" }}>{s.code}</p>
                    <p className="mt-2 text-white/70" style={{ fontSize: "var(--fs-sm)" }}>{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2026 · WSmart — closing brand statement (same treatment as "Imóvel em movimento") */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[var(--bg-page)]">
        <Image
          src="/renders/quem-close-concreto.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,12,12,0.5) 0%, rgba(10,12,12,0.55) 45%, rgba(10,12,12,0.72) 100%)",
          }}
        />
        <Reveal className="relative z-10 px-[var(--space-gutter)]">
          <h2 className="text-center font-normal leading-[1.14] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-3xl)" }}>
            <span className="text-[var(--accent)]">2026 · WSmart</span>
            <br />
            inovação de quem tem história.
          </h2>
        </Reveal>
      </section>
    </>
  );
}
