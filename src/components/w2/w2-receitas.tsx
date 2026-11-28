import { Reveal } from "@/components/ui/reveal";

const cards = [
  {
    word: "Concentração",
    text: "Em 2026 a procura por aluguel em regiões universitárias cresceu mais de 50%.",
    source: { label: "Rede Netimóveis BH", href: "https://rede98.com.br/noticias/bh-regiao/demanda-alugueis-bairros-falculdades-bh/" },
  },
  {
    word: "Recorrência",
    text: "Demanda constante e renovada por novos estudantes todos os semestres.",
  },
  {
    word: "Liquidez",
    text: "Menor vacância e maior liquidez, facilitando locação e revenda.",
  },
  {
    word: "Previsibilidade",
    text: "Demanda previsível, sustentada pelo crescimento contínuo das instituições de ensino.",
  },
];

/**
 * W2Receitas — "Receitas anuais para seu W2". Two-per-row bordered cards in the
 * W1 stats card language: a defining word (uppercase label) on top and the claim
 * below.
 */
export function W2Receitas() {
  return (
    <section className="py-[var(--space-section)]">
      <div className="px-[var(--space-gutter)]">
        <Reveal>
          <h2 className="font-normal leading-[1.15] tracking-[-0.01em]" style={{ fontSize: "var(--fs-2xl)" }}>
            <span className="text-white">Receitas anuais para </span>
            <span className="text-[var(--accent)]">seu W2</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-[17px] md:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.word} delay={(i % 2) * 0.08}>
              <div className="flex h-full min-h-[168px] flex-col justify-between gap-6 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 md:min-h-[300px]">
                <p className="text-sm uppercase tracking-[0.08em] text-white/80">{c.word}</p>
                <div>
                  <p className="max-w-[34ch] text-white/90" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
                    {c.text}
                  </p>
                  {"source" in c && c.source && (
                    <a
                      href={c.source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-white/50 underline-offset-2 transition-colors hover:text-[var(--accent)] hover:underline"
                      style={{ fontSize: "var(--fs-xs)" }}
                    >
                      Fonte: {c.source.label}
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
