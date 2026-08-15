import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
      <path d="M7 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * W1Cafe — closing full-bleed CTA. A photo fills the section, a dark scrim keeps
 * the centered claim legible, and the primary button leads to "monte o seu".
 */
export function W1Cafe() {
  return (
    <section className="relative flex h-[100svh] items-center justify-center overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/renders/cafe.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "50% 30%" }}
      />
      {/* Scrim for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,12,12,0.35) 0%, rgba(10,12,12,0.5) 55%, rgba(10,12,12,0.6) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-[var(--space-gutter)] text-center">
        <Reveal>
          <h2
            className="max-w-[38ch] font-normal leading-[1.1] tracking-[-0.02em] text-white"
            style={{ fontSize: "var(--fs-4xl)" }}
          >
            Tão rápido quanto fazer um café,
            <br />
            <span className="text-[var(--accent)]">viu o W1 já pode ser seu.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 text-white/85" style={{ fontSize: "var(--fs-sm)" }}>
            Escolha de acordo com seus objetivos
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <ButtonLink href="/monte-o-seu" className="mt-8">
            Montar o meu
            <Chevron />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
