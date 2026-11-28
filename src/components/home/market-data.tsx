import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { GrowthChart } from "@/components/home/growth-chart";

/**
 * MarketData ("Dados") — the FGV rentabilidade proof point. Two blocks: the
 * claim + source on the left, a giant gradient "19%" and its upward chart on
 * the right, over a starfield.
 */
export function MarketData() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden py-24">
      {/* Starfield */}
      <Image
        src="/renders/estrelas.png"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
      />

      <div className="relative grid w-full items-center gap-12 px-[var(--space-gutter)] md:grid-cols-2 md:gap-16">
        {/* ── Left: claim + source ── */}
        <div>
          <Reveal>
            <h2
              className="max-w-[16ch] text-balance font-normal leading-[1.2] tracking-[-0.01em] text-white"
              style={{ fontSize: "var(--fs-2xl)" }}
            >
              O único mercado que te faz rentabilizar 19% ao ano (FGV)
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p
              className="mt-6 max-w-[46ch] text-[var(--text-muted)]"
              style={{ fontSize: "var(--fs-xs)", lineHeight: "var(--leading-xs)" }}
            >
              FGV IBRE em parceria com o QuintoAndar: a rentabilidade média do
              investimento imobiliário (aluguel + valorização) chegou a 19,1% ao
              ano em grandes capitais analisadas, sendo aproximadamente 6,2%
              provenientes do aluguel e 12,9% da valorização.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1" style={{ fontSize: "var(--fs-xs)" }}>
              <a
                href="https://ibre.fgv.br/blog-da-conjuntura-economica/artigos/rentabilidade-do-investimento-em-imoveis-esta-acima-do-pre"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/55 underline-offset-2 transition-colors hover:text-[var(--accent)] hover:underline"
              >
                Fonte: FGV IBRE
              </a>
              <a
                href="https://publicfiles.data.quintoandar.com.br/research/estudo_fgv_ibre_rentabilidade.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/55 underline-offset-2 transition-colors hover:text-[var(--accent)] hover:underline"
              >
                Estudo FGV IBRE × QuintoAndar (PDF)
              </a>
            </div>
          </Reveal>
        </div>

        {/* ── Right: big number + chart ── */}
        <div className="flex flex-col items-end">
          <Reveal>
            <div
              className="font-expanded leading-[0.9] tracking-[-0.04em] [font-variant-numeric:lining-nums_tabular-nums]"
              style={{ fontSize: "clamp(6rem, 15vw, 15rem)" }}
            >
              <CountUp value={19} suffix="%" replay className="text-gradient-numeric" />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="w-full">
            <GrowthChart className="mt-6 h-auto w-full max-w-[560px] self-end" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
