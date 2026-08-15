import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

const cards = [
  { label: "Arte", icon: "theater_comedy", desc: "Teatro e Parques" },
  { label: "Saúde", icon: "local_hospital", desc: "Hospital, Clínicas, Laboratórios e farmácias" },
  { label: "Gastronomia", icon: "restaurant", desc: "Padarias, Bares e Restaurantes" },
  { label: "Utilidades", icon: "local_gas_station", desc: "Postos de Combustível, Integração de Ônibus" },
  { label: "Compras", icon: "storefront", desc: "Maior Centro Comercial da Cidade" },
  { label: "Esportes", icon: "directions_run", desc: "Pista Corrida e Academias" },
];

/**
 * W1ForaDele — "Fora dele a sua vida fica no centro de tudo". 3×2 grid of
 * bordered cards; a category Material Symbol replaces the placeholder heart.
 */
export function W1ForaDele() {
  return (
    <section className="py-[var(--space-section)]">
      <div className="px-[var(--space-gutter)]">
        <Reveal>
          <h2 className="font-normal leading-[1.15] tracking-[-0.01em]" style={{ fontSize: "var(--fs-2xl)" }}>
            <span className="text-white">Fora dele a sua vida fica</span>
            <br />
            <span className="text-[var(--accent)]">no centro de tudo</span>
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
