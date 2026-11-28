import Image from "next/image";

/**
 * W2Hero — page hero, same visual language as the W1 hero: full render, bottom
 * scrim, giant "W2" ghost, eyebrow + title bottom-left.
 */
const SCRIM =
  "linear-gradient(180deg, rgba(34,34,34,0) 0%, rgba(34,34,34,0.20) 45%, rgba(34,34,34,0.72) 80%, rgba(34,34,34,0.95) 100%)";

export function W2Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[var(--ink-800)]">
      <Image
        src="/renders/w2-card.jpg"
        alt="W2 · Universitário"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden className="absolute inset-0" style={{ background: SCRIM }} />

      {/* Giant W2 ghost, bottom-right */}
      <img
        src="/brand/ghost-w2.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-[-2%] right-[-3%] w-[46vw] max-w-[720px] opacity-70"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[62rem] px-[var(--space-gutter)] pb-[12vh]">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white sm:text-lg">
          W2 • Universitário
        </p>
        <h1
          className="mt-5 max-w-[24ch] font-normal leading-[1.08] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-4xl)" }}
        >
          À 200 metros do melhor
          <br />
          <span className="text-[var(--accent)]">Campus do Nordeste</span>
        </h1>
        <a
          href="https://www.gov.br/ufcg/pt-br/assuntos/noticias/2025/ufcg-avanca-dez-posicoes-no-ranking-universitario-da-folha"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-white/50 transition-colors hover:text-[var(--accent)] hover:underline"
          style={{ fontSize: "var(--fs-sm)" }}
        >
          Fonte: Folha de S. Paulo
        </a>
      </div>
    </section>
  );
}
