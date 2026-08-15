import { Reveal } from "@/components/ui/reveal";
import { GalleryBento } from "@/components/ui/gallery-bento";

/* Order maps to the bento grid areas a..i */
const items = [
  { src: "/renders/w2-g1.jpg", caption: "Piscina" },
  { src: "/renders/w2-g2.jpg", caption: "Rooftop" },
  { src: "/renders/w2-g3.jpg", caption: "Academia" },
  { src: "/renders/w2-g4.jpg", caption: "Salão de festas" },
  { src: "/renders/w2-g5.jpg", caption: "Coworking" },
  { src: "/renders/w2-g6.jpg", caption: "Espaço gourmet" },
  { src: "/renders/w2-g7.jpg", caption: "Lobby" },
  { src: "/renders/w2-g8.jpg", caption: "Espaço kids" },
  { src: "/renders/w2-g9.jpg", caption: "Deck" },
];

/**
 * W2Gallery — "Sim, ele é genial em cada detalhe." Bento grid of renders,
 * mirroring the W1 gallery layout and 8px card radius.
 */
export function W2Gallery() {
  return (
    <section className="py-[var(--space-section)]">
      <div className="px-[var(--space-gutter)]">
        <Reveal>
          <h2 className="max-w-[22ch] font-normal leading-[1.15] tracking-[-0.01em]" style={{ fontSize: "var(--fs-2xl)" }}>
            <span className="text-white">Sim, ele é genial em </span>
            <span className="text-[var(--accent)]">cada detalhe.</span>
          </h2>
        </Reveal>

        <GalleryBento items={items} />
      </div>
    </section>
  );
}
