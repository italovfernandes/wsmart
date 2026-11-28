import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";

type Stat = {
  label: string;
  text: string;
  value?: number;
  prefix?: string;
  suffix?: string;
  unit?: string;
  source: { label: string; href: string };
};

const stats: Stat[] = [
  {
    label: "Valorização",
    text: "Imóveis próximos a pontos turísticos valorizam mais.",
    source: { label: "USP", href: "https://revistas.usp.br/ecoa/en/article/view/111684" },
  },
  {
    label: "São João",
    text: "pessoas apenas no São João",
    value: 3,
    prefix: "+",
    unit: "milhões",
    source: {
      label: "Prefeitura de Campina Grande",
      href: "https://campinagrande.pb.gov.br/campina-grande-celebra-sucesso-da-42a-edicao-do-maior-sao-joao-do-mundo/",
    },
  },
  {
    label: "Economia",
    text: "movimentados no São João",
    value: 800,
    prefix: "+",
    unit: "milhões",
    source: {
      label: "Jornal da Paraíba",
      href: "https://jornaldaparaiba.com.br/economia/sao-joao-de-campina-grande-festa-movimentou-mais-de-r-800-milhoes-em-2026",
    },
  },
];

/**
 * W1Stats — three bordered big-number cards, full-height section. Each card
 * carries a sourced claim about the region; a card may lead with a statement
 * only (no figure) or with a big accent number.
 */
export function W1Stats() {
  return (
    <section className="flex min-h-[100svh] items-center py-24">
      <div className="grid w-full gap-[17px] px-[var(--space-gutter)] md:grid-cols-3">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}>
            <div className="flex h-full min-h-[260px] flex-col justify-between gap-8 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 md:min-h-[480px]">
              <p className="text-sm uppercase tracking-[0.08em] text-white/80">{s.label}</p>
              <div>
                {s.value != null ? (
                  <>
                    <p className="max-w-[28ch] text-white/90" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
                      {s.text}
                    </p>
                    <p className="mt-4 pb-1 font-normal leading-[1.25] tracking-[-0.02em] text-[var(--accent)] [font-variant-numeric:lining-nums_tabular-nums]" style={{ fontSize: "clamp(3.5rem, 6vw, 5rem)" }}>
                      {s.prefix && <span>{s.prefix}</span>}
                      <CountUp value={s.value} />
                      {s.suffix && <span>{s.suffix}</span>}
                      {s.unit && <span className="ml-2 text-2xl text-[var(--accent-muted)]">{s.unit}</span>}
                    </p>
                  </>
                ) : (
                  <p className="max-w-[20ch] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--accent)]" style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)" }}>
                    {s.text}
                  </p>
                )}
                <a
                  href={s.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block text-white/50 underline-offset-2 transition-colors hover:text-[var(--accent)] hover:underline"
                  style={{ fontSize: "var(--fs-xs)" }}
                >
                  Fonte: {s.source.label}
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
