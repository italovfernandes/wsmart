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
 * W2Close — closing full-bleed CTA. Facade photo fills the section, a dark scrim
 * keeps the centered claim legible, and the primary button leads to "monte o seu".
 */
export function W2Close() {
  return (
    <section className="relative flex h-[100svh] items-center justify-center overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/renders/w2-close.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "50% 40%" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,12,12,0.4) 0%, rgba(10,12,12,0.5) 55%, rgba(10,12,12,0.65) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-[var(--space-gutter)] text-center">
        <Reveal>
          <h2
            className="max-w-[22ch] font-normal leading-[1.1] tracking-[-0.02em] text-white"
            style={{ fontSize: "var(--fs-4xl)" }}
          >
            Perto do campus,
            <br />
            perto do <span className="text-[var(--accent)]">seu futuro.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 text-white/85" style={{ fontSize: "var(--fs-sm)" }}>
            Escolha de acordo com seus objetivos
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <ButtonLink href="/monte-o-seu" className="mt-8">
            Quero montar meu W2
            <Chevron />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
