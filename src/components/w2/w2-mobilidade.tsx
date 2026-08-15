import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

const cards = [
  { label: "Transporte", icon: "directions_bus", desc: "Pontos de ônibus e integração para chegar a qualquer lugar." },
  { label: "Combustível", icon: "local_gas_station", desc: "Postos de combustível a poucos metros da sua garagem." },
  { label: "Gastronomia", icon: "restaurant", desc: "Restaurantes para todo tipo de fome e de horário." },
  { label: "Cafeterias", icon: "local_cafe", desc: "Cafeterias para estudar, trabalhar e desacelerar." },
  { label: "Conveniência", icon: "storefront", desc: "Conveniências e mercados no ritmo do seu dia." },
  { label: "Saúde", icon: "local_hospital", desc: "Clínicas e hospitais sempre pertinho de você." },
];

/**
 * W2Mobilidade — "Mobilidade que gera valor". Same layout as the W1 "Fora dele"
 * section: 3×2 grid of bordered cards, each a category with a label, a Material
 * Symbol and a supporting line.
 */
export function W2Mobilidade() {
  return (
    <section className="py-[var(--space-section)]">
      <div className="px-[var(--space-gutter)]">
        <Reveal>
          <h2 className="font-normal leading-[1.15] tracking-[-0.01em]" style={{ fontSize: "var(--fs-2xl)" }}>
            <span className="text-white">Mobilidade que </span>
            <span className="text-[var(--accent)]">gera valor</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-[17px] sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={(i % 3) * 0.08}>
              <div className="flex h-full min-h-[160px] flex-col justify-between gap-8 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 md:min-h-[230px]">
                <div className="flex items-start justify-between">
                  <span className="text-sm uppercase tracking-[0.08em] text-white/80">{c.label}</span>
                  <Icon name={c.icon} weight={200} opsz={40} size={28} className="text-[var(--accent)]" />
                </div>
                <p className="max-w-[26ch] text-white" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
                  {c.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
