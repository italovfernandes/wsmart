import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";

const stats = [
  { label: "Valorização", text: "Imóveis próximos a pontos turísticos valorizam mais de", value: 500, suffix: "%" },
  { label: "Eventos", text: "Parque do Povo recebe mais de", value: 40, unit: "/ Ano" },
  { label: "Economia", text: "São João de Campina movimenta", value: 1, suffix: "bi" },
];

/**
 * W1Stats — three bordered big-number cards, full-height section.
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
                <p className="max-w-[28ch] text-white/90" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
                  {s.text}
                </p>
                <p className="mt-4 pb-1 font-normal leading-[1.25] tracking-[-0.02em] text-[var(--accent)] [font-variant-numeric:lining-nums_tabular-nums]" style={{ fontSize: "clamp(3.5rem, 6vw, 5rem)" }}>
                  <CountUp value={s.value} />
                  {s.suffix && <span>{s.suffix}</span>}
                  {s.unit && <span className="ml-2 text-2xl text-[var(--accent-muted)]">{s.unit}</span>}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
