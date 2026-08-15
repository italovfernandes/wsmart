import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";

/* Teal gradient — vertical (top → bottom), per Figma stops */
const TEAL =
  "linear-gradient(180deg, #107c6c 23%, #3aa998 61%, #8dffee 100%)";

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
      <path d="M7 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * ParaMorar — "Tem um WSmart para você viver e investir sem limites." The
 * portrait bleeds to the left & bottom edges of the viewport and stands as tall
 * as the section; the claim sits in the right half with the gutter only on its
 * side. On mobile the image stacks on top of the text.
 */
export function ParaMorar() {
  return (
    <section
      className="relative overflow-hidden md:h-[100svh]"
      style={{ background: TEAL }}
    >
      {/* Portrait (man + setas) — full-bleed to the left & bottom, full height.
          object-contain keeps the whole figure + arrow ring visible. */}
      <div className="relative h-[54vh] w-full md:absolute md:inset-y-0 md:left-0 md:h-full md:w-[52%]">
        <Image
          src="/renders/para-morar.png"
          alt=""
          aria-hidden
          fill
          priority
          sizes="(max-width: 768px) 100vw, 52vw"
          className="object-contain object-bottom md:object-left-bottom"
        />
      </div>

      {/* Claim — right half */}
      <div className="relative flex flex-col justify-center px-[var(--space-gutter)] py-14 text-center md:ml-[52%] md:h-full md:py-0 md:pl-10 md:text-left">
        <Reveal>
          <h2
            className="font-normal leading-[1.12] tracking-[-0.02em] text-white"
            style={{ fontSize: "var(--fs-3xl)" }}
          >
            Tem um WSmart para você{" "}
            <span className="text-[#0e3830]">viver e investir</span> sem limites.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-[38ch] text-white/85 md:mx-0" style={{ fontSize: "var(--fs-sm)", lineHeight: "var(--leading-sm)" }}>
            Invista no mercado que mais cresce, que é mais rentável e mais seguro.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <ButtonLink href="/monte-o-seu" variant="dark" className="mt-8 self-center md:self-start">
            Investir agora
            <Chevron />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
