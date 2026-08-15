import { Reveal } from "@/components/ui/reveal";
import { GalleryBento } from "@/components/ui/gallery-bento";

/* Order matters — maps to bento grid areas a..i */
const items = [
  { src: "/renders/piscina.jpg", caption: "Piscina" },
  { src: "/renders/piscina-aquecida.jpg", caption: "Piscina aquecida" },
  { src: "/renders/spa.jpg", caption: "Spa" },
  { src: "/renders/academia.jpg", caption: "Academia" },
  { src: "/renders/recepcao.jpg", caption: "Recepção" },
  { src: "/renders/bar.jpg", caption: "Bar" },
  { src: "/renders/brinquedoteca.jpg", caption: "Brinquedoteca" },
  { src: "/renders/petcare.jpg", caption: "Petcare" },
  { src: "/renders/lounge.jpg", caption: "Lounge" },
];

/**
 * W1Gallery ("Dentro dele") — bento grid mirroring the landing page layout,
 * cards rounded to 8px.
 */
export function W1Gallery() {
  return (
    <section className="py-[var(--space-section)]">
      <div className="px-[var(--space-gutter)]">
        <Reveal>
          <h2 className="max-w-[20ch] font-normal leading-[1.15] tracking-[-0.01em]" style={{ fontSize: "var(--fs-2xl)" }}>
            <span className="text-white">Dentro dele tudo fica no </span>
            <span className="text-[var(--accent)]">centro da sua vida</span>
          </h2>
        </Reveal>

        <GalleryBento items={items} />
      </div>
    </section>
  );
}
