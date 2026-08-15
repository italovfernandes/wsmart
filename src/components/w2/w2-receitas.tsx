import { Reveal } from "@/components/ui/reveal";

const cards = [
  {
    word: "Concentração",
    text: "Mais de 40% da demanda por aluguel concentra-se em regiões universitárias.",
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
                <p className="max-w-[34ch] text-white/90" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
                  {c.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
