import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHead } from "@/components/ui/section-head";
import { Depoimentos } from "@/components/smarters/depoimentos";
import { Videos } from "@/components/smarters/videos";

export const metadata: Metadata = {
  title: "Smarters",
  description:
    "Cresça com a gente: conteúdos, lifestyle e a experiência real de quem já comprou um WSmart.",
};

const lifestyle = [
  { src: "/renders/life-cafe-br.jpg", caption: "Café" },
  { src: "/renders/life-estilo-br.jpg", caption: "Estilo" },
  { src: "/renders/life-movimento-br.jpg", caption: "Movimento" },
  { src: "/renders/life-arlivre-br.jpg", caption: "Ar livre" },
  { src: "/renders/life-casa-br.jpg", caption: "Em casa" },
  { src: "/renders/life-bemestar-br.jpg", caption: "Bem-estar" },
];

export default function SmartersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-[var(--space-gutter)] py-[16vh]">
        <Image
          src="/renders/smarters-hero.jpg"
          alt=""
          aria-hidden
          fill
          priority
          sizes="100vw"
          className="object-cover object-[64%_center] md:object-right"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--bg-page) 0%, rgba(26,26,26,0.82) 34%, rgba(26,26,26,0.35) 62%, rgba(26,26,26,0) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[46rem]">
          <Reveal>
            <p className="uppercase tracking-[0.22em] text-white" style={{ fontSize: "var(--fs-xs)" }}>
              Smarters
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-[24ch] font-normal leading-[1.08] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-3xl)" }}>
              Cresça com a gente e veja a{" "}
              <span className="text-[var(--accent)]">experiência de quem já comprou.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[56ch] text-white/70" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
              Acesse conteúdos, inspire-se com o lifestyle WSmart e conheça as histórias de
              quem já vive — e rentabiliza — em movimento.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Depoimentos — carousel */}
      <Depoimentos />

      {/* Lifestyle */}
      <section className="flex min-h-[100svh] items-center py-[var(--space-section)]">
        <div className="w-full px-[var(--space-gutter)]">
          <SectionHead eyebrow="Lifestyle" title="O jeito WSmart de" accent="viver." />
          <div className="mt-14 grid grid-cols-2 gap-[17px] md:grid-cols-3">
            {lifestyle.map((l, i) => (
              <Reveal key={l.src} delay={(i % 3) * 0.06}>
                <figure className="group relative aspect-square overflow-hidden rounded-[var(--radius-md)] border border-white/8">
                  <Image src={l.src} alt={l.caption} fill sizes="(max-width:768px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-3 left-4 text-sm font-medium text-white">{l.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vídeos — featured player + thumbnails */}
      <Videos />
    </>
  );
}
