import Image from "next/image";

/**
 * W1Hero — page hero, same visual language as the empreendimento card: full
 * render, bottom scrim, giant "W1" ghost, eyebrow + title bottom-left.
 */
const SCRIM =
  "linear-gradient(180deg, rgba(34,34,34,0) 0%, rgba(34,34,34,0.20) 45%, rgba(34,34,34,0.72) 80%, rgba(34,34,34,0.95) 100%)";

export function W1Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[var(--ink-800)]">
      <Image
        src="/renders/w1-card.jpg"
        alt="W1 · Parque do Povo"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden className="absolute inset-0" style={{ background: SCRIM }} />

      {/* Giant W1 ghost, bottom-right */}
      <img
        src="/brand/ghost-w1.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-[-2%] right-[-3%] w-[46vw] max-w-[720px] opacity-70"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[54rem] px-[var(--space-gutter)] pb-[12vh]">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white sm:text-lg">
          W1 • Parque do Povo
        </p>
        <h1
          className="mt-5 max-w-[22ch] text-balance font-normal leading-[1.08] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-4xl)" }}
        >
          Um mês de rentabilidade que vale por um ano:{" "}
          <span className="text-[var(--accent)]">ao lado do Parque do Povo.</span>
        </h1>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/60 bg-[var(--accent)]/10 px-4 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden />
          <span className="font-semibold uppercase tracking-[0.12em] text-white" style={{ fontSize: "var(--fs-xs)" }}>
            Fachada ativa + 02 Lojas
          </span>
        </div>
      </div>
    </section>
  );
}
