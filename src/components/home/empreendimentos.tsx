import Image from "next/image";
import { ButtonLink, ArrowIcon } from "@/components/ui/button";
import { cn } from "@/components/ui/primitives";

type Empreendimento = {
  tag: string;
  image: string;
  ghost: string;
  side: "left" | "right";
  title: string;
  subtitle: [string, string];
  href: string;
  source?: { label: string; href: string };
};

const empreendimentos: Empreendimento[] = [
  {
    tag: "W1",
    image: "/renders/w1-card.jpg",
    ghost: "/brand/ghost-w1.png",
    side: "left",
    title: "W1 Parque do Povo",
    subtitle: [
      "À 200 metros do maior ponto turístico do estado da Paraíba.",
      "Rentabilize ao máximo em 40 dias de São João",
    ],
    href: "/empreendimentos/w1",
  },
  {
    tag: "W2",
    image: "/renders/w2-card.jpg",
    ghost: "/brand/ghost-w2.png",
    side: "right",
    title: "W2 Universitário",
    subtitle: [
      "Em frente à melhor universidade de porte médio do Nordeste.",
      "Receita garantida de Janeiro a Janeiro",
    ],
    href: "/empreendimentos/w2",
    source: {
      label: "Folha de S. Paulo",
      href: "https://www.gov.br/ufcg/pt-br/assuntos/noticias/2025/ufcg-avanca-dez-posicoes-no-ranking-universitario-da-folha",
    },
  },
];

/* Bottom scrim (per Figma): transparent → #222222, ramping in fast toward the base. */
const SCRIM =
  "linear-gradient(180deg, rgba(34,34,34,0) 0%, rgba(34,34,34,0.24) 25%, rgba(34,34,34,0.62) 50%, rgba(34,34,34,1) 90%)";

function Card({ tag, image, ghost, side, title, subtitle, href, source }: Empreendimento) {
  const isRight = side === "right";
  return (
    <div className="relative h-[100svh] w-full overflow-hidden bg-[var(--ink-800)]">
      {/* Render (portrait — object-cover keeps the tower centred; good for mobile too) */}
      <Image
        src={image}
        alt={title}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Bottom scrim */}
      <div aria-hidden className="absolute inset-0" style={{ background: SCRIM }} />

      {/* Ghost logo — position absolute, opposite the content, bleeding off-edge */}
      <img
        src={ghost}
        alt=""
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-[-2%] w-[42vw] max-w-[640px] opacity-70",
          isRight ? "left-[-3%]" : "right-[-3%]",
        )}
      />

      {/* Top row: tag · divider · "no centro de tudo" */}
      <div className="absolute inset-x-0 top-10 px-[var(--space-gutter)]">
        <div className="flex items-center justify-between border-b border-white/25 pb-4">
          <span className="text-lg font-semibold tracking-tight text-white">{tag}</span>
          <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-white">
            <span className="inline-block h-1.5 w-1.5 bg-white" aria-hidden />
            No centro de tudo
          </span>
        </div>
      </div>

      {/* Bottom content */}
      <div
        className={cn(
          "absolute top-1/2 flex max-w-[54rem] -translate-y-1/2 flex-col px-[var(--space-gutter)]",
          isRight ? "right-0 items-end text-right" : "left-0 items-start text-left",
        )}
      >
        <h2
          className="font-normal leading-[1.05] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-4xl)" }}
        >
          {title}
        </h2>
        <p
          className="mt-5 text-pretty text-white/85"
          style={{ fontSize: "var(--fs-sm)", lineHeight: "var(--leading-md)" }}
        >
          {subtitle[0]}
          <br />
          {subtitle[1]}
        </p>
        {source && (
          <a
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-white/55 underline-offset-2 transition-colors hover:text-[var(--accent)] hover:underline"
            style={{ fontSize: "var(--fs-xs)" }}
          >
            Fonte: {source.label}
          </a>
        )}
        <ButtonLink href={href} className="mt-8">
          Saiba mais
          <ArrowIcon />
        </ButtonLink>
      </div>
    </div>
  );
}

/**
 * Empreendimentos — stacking cards. Each card pins (sticky top-0, 100vh) and
 * the next one scrolls up and overlaps it (rising z-index).
 */
export function Empreendimentos() {
  return (
    <section className="relative">
      {empreendimentos.map((e, i) => (
        <div
          key={e.tag}
          className="sticky top-0 h-[100svh]"
          style={{ zIndex: i + 1 }}
        >
          <Card {...e} />
        </div>
      ))}
    </section>
  );
}
