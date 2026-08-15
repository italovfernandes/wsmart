import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

type Item = { label: string; icon: string };
type Group = { title: string; cols: number; items: Item[] };

const groups: Group[] = [
  {
    title: "Vivência",
    cols: 2,
    items: [
      { label: "Pub", icon: "sports_bar" },
      { label: "Sala de Jogos", icon: "sports_esports" },
      { label: "Coworking", icon: "laptop_mac" },
      { label: "Praça", icon: "park" },
    ],
  },
  {
    title: "Celebração",
    cols: 2,
    items: [
      { label: "Área Gourmet", icon: "outdoor_grill" },
      { label: "Salão de Festas", icon: "celebration" },
    ],
  },
  {
    title: "Saúde e Bem-estar",
    cols: 2,
    items: [
      { label: "Academia", icon: "fitness_center" },
      { label: "Quadra Poliesportiva", icon: "sports_basketball" },
      { label: "Piscina", icon: "pool" },
      { label: "Sauna", icon: "sauna" },
    ],
  },
  {
    title: "Kids",
    cols: 2,
    items: [
      { label: "Espaço Kids", icon: "toys" },
      { label: "Playground", icon: "attractions" },
    ],
  },
  {
    title: "Tech",
    cols: 2,
    items: [
      { label: "Energia Solar", icon: "solar_power" },
      { label: "Coleta Seletiva", icon: "recycling" },
      { label: "Automação de Iluminação", icon: "lightbulb" },
      { label: "App de Gestão", icon: "smartphone" },
    ],
  },
  {
    title: "Utilidade",
    cols: 3,
    items: [
      { label: "Lojas", icon: "storefront" },
      { label: "Lavanderia", icon: "local_laundry_service" },
      { label: "Conveniência", icon: "local_convenience_store" },
    ],
  },
];

/**
 * W2Tudo — "Conheça mais do W2 — Universitário". Bordered category cards, each
 * with an inner grid of icon sub-cards, following the W1 "Tudo que você precisa"
 * layout.
 */
export function W2Tudo() {
  return (
    <section className="py-[var(--space-section)]">
      <div className="px-[var(--space-gutter)]">
        <Reveal>
          <h2 className="font-normal leading-[1.15] tracking-[-0.01em]" style={{ fontSize: "var(--fs-2xl)" }}>
            <span className="text-white">Conheça mais do </span>
            <span className="text-[var(--accent)]">W2 — Universitário</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-[17px] md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7">
                <h3 className="text-center text-sm font-semibold uppercase tracking-[0.08em] text-white/80">
                  {g.title}
                </h3>
                <div
                  className="mt-7 grid justify-center gap-x-3 gap-y-6"
                  style={{ gridTemplateColumns: `repeat(${g.cols}, auto)` }}
                >
                  {g.items.map((it) => (
                    <div key={it.label} className="flex w-20 flex-col items-center gap-2 text-center sm:w-24">
                      <div className="flex h-16 w-16 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)]">
                        <Icon name={it.icon} weight={200} opsz={40} size={28} className="text-white" />
                      </div>
                      <span className="text-xs leading-tight text-[var(--text-secondary)]">{it.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
