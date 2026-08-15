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
          className="mt-5 max-w-[20ch] text-balance font-normal leading-[1.08] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-4xl)" }}
        >
          Todo primeiro passo merece ser{" "}
          <span className="text-[var(--accent)]">incrível!</span>
        </h1>
        <p className="mt-6 text-[var(--text-secondary)]" style={{ fontSize: "var(--fs-md)" }}>
          Conheça nosso primeiro empreendimento
        </p>
      </div>
    </section>
  );
}
