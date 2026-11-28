import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

type Item = { label: string; icon: string };
type Group = { title: string; cols: number; items: Item[] };

const groups: Group[] = [
  {
    title: "Viver",
    cols: 3,
    items: [
      { label: "Decks Molhados", icon: "deck" },
      { label: "Churrasqueira", icon: "outdoor_grill" },
      { label: "Bar", icon: "local_bar" },
      { label: "Firepit", icon: "local_fire_department" },
      { label: "Piscinas", icon: "pool" },
    ],
  },
  {
    title: "Wellness",
    cols: 2,
    items: [
      { label: "Spa & Relax", icon: "spa" },
      { label: "Espaço Mulher", icon: "self_care" },
      { label: "Paisagismo", icon: "yard" },
      { label: "Sauna", icon: "sauna" },
    ],
  },
  {
    title: "Eficiência",
    cols: 2,
    items: [
      { label: "DeliveryBox", icon: "package_2" },
      { label: "Market", icon: "storefront" },
      { label: "Lavanderia", icon: "local_laundry_service" },
      { label: "Adm", icon: "business_center" },
      { label: "PetCare", icon: "pets" },
    ],
  },
  {
    title: "Entretenimento",
    cols: 2,
    items: [
      { label: "Cinema", icon: "movie" },
      { label: "Academia", icon: "fitness_center" },
      { label: "Brinquedoteca", icon: "toys" },
      { label: "Salão de Jogos", icon: "sports_esports" },
    ],
  },
  {
    title: "Produtividade",
    cols: 2,
    items: [
      { label: "Coffee Lounge", icon: "local_cafe" },
      { label: "Coworking", icon: "laptop_mac" },
      { label: "Sala de Podcast", icon: "podcasts" },
    ],
  },
  {
    title: "Celebração",
    cols: 2,
    items: [
      { label: "Salão de Festas", icon: "celebration" },
      { label: "Cozinha", icon: "kitchen" },
      { label: "Co-Kitchen", icon: "soup_kitchen" },
    ],
  },
];

/**
 * W1Tudo — "Tudo que você precisa está aqui!". Six bordered cards, each a
 * category with a title and an inner grid of icon sub-cards (Material Symbols),
 * following the reference layout in our card style.
 */
export function W1Tudo() {
  return (
    <section className="py-[var(--space-section)]">
      <div className="px-[var(--space-gutter)]">
        <Reveal>
          <h2 className="font-normal leading-[1.15] tracking-[-0.01em]" style={{ fontSize: "var(--fs-2xl)" }}>
            <span className="text-white">Tudo que você precisa</span>
            <br />
            <span className="text-[var(--accent)]">está aqui!</span>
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
                    <div key={it.label} className="flex w-20 flex-col items-center gap-2 text-center">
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
