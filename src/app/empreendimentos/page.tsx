import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, BlurWords } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { CountUp } from "@/components/ui/count-up";
import { ButtonLink, ArrowIcon } from "@/components/ui/button";
import { SectionHead } from "@/components/ui/section-head";
import { FifteenMin } from "@/components/home/fifteen-min";

export const metadata: Metadata = {
  title: "Empreendimentos",
  description:
    "Conheça a família W: W1 Parque do Povo, W2 Universitário e W3 Mirante. Localizações que valem ouro, 15-Minute Living e arquitetura inteligente em Campina Grande.",
};

const HERO_SCRIM =
  "linear-gradient(180deg, rgba(26,26,26,0) 0%, rgba(26,26,26,0.25) 45%, rgba(26,26,26,0.75) 80%, rgba(26,26,26,0.96) 100%)";

const empreendimentos = [
  {
    tag: "W1",
    image: "/renders/w1-card.jpg",
    title: "Faça seu show",
    local: "200m do Parque do Povo",
    href: "/empreendimentos/w1",
    live: true,
  },
  {
    tag: "W2",
    image: "/renders/w2-card.jpg",
    title: "Inove e mude com a gente",
    local: "Centro universitário",
    href: "/empreendimentos/w2",
    live: true,
  },
  {
    tag: "W3",
    image: "/renders/fachada-03.jpg",
    title: "Faça parte do futuro do Mirante",
    local: "Aptos amplos",
    href: "#",
    live: false,
  },
];

const solidez = [
  { value: 19.1, decimals: 1, suffix: "%", label: "Rentabilidade média anual" },
  { value: 12.9, decimals: 1, suffix: "%", label: "Valorização patrimonial" },
  { value: 6.2, decimals: 1, suffix: "%", label: "Retorno com aluguel" },
  { value: 7.73, decimals: 2, prefix: "+", suffix: "%", label: "Valorização em 2024" },
];

const cidade = [
  { icon: "workspace_premium", text: "Eleita a melhor cidade para se viver." },
  { icon: "emoji_events", text: "Prêmio de melhor cidade do interior do Nordeste (IPS Brasil e Jornal da Paraíba)." },
  { icon: "trending_up", text: "Em um ano, a demanda por short stay cresceu mais de 28% em Campina Grande." },
  { icon: "payments", text: "A receita média dos anfitriões cresceu mais de 34% no último ano." },
];

export default function EmpreendimentosPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[var(--ink-800)]">
        <Image src="/renders/fachada-01.jpg" alt="" aria-hidden fill priority sizes="100vw" className="object-cover object-center" />
        <div aria-hidden className="absolute inset-0" style={{ background: HERO_SCRIM }} />
        <div className="relative z-10 w-full px-[var(--space-gutter)] pb-[14vh]">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white sm:text-lg">
              Família W
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1
              className="mt-5 max-w-[20ch] font-normal leading-[1.05] tracking-[-0.02em] text-white"
              style={{ fontSize: "var(--fs-5xl)" }}
            >
              Só falta você na{" "}
              <span className="text-[var(--accent)]">nossa família W.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Cards — full-bleed, edge-to-edge, no gap/radius (like "Monte o seu") */}
      <section className="grid grid-cols-1 md:grid-cols-3">
        {empreendimentos.map((e) => {
          const cardClass = "group relative flex h-[82vh] min-h-[560px] flex-col justify-end overflow-hidden";
          const inner = (
            <>
              <Image src={e.image} alt={`${e.tag} — ${e.title}`} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0" style={{ background: HERO_SCRIM }} />
              <span className="absolute left-8 top-8 text-lg font-semibold tracking-tight text-white">{e.tag}</span>
              {!e.live && (
                <span className="absolute right-8 top-8 rounded-full border border-white/40 px-3 py-1 text-xs uppercase tracking-[0.1em] text-white/80">
                  Em breve
                </span>
              )}
              <div className="relative z-10 p-8">
                <h2 className="max-w-[16ch] font-normal leading-[1.1] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-xl)" }}>
                  {e.title}
                </h2>
                <p className="mt-3 flex items-center gap-2 text-white/85" style={{ fontSize: "var(--fs-sm)" }}>
                  <Icon name="location_on" weight={200} size={18} className="text-[var(--accent)]" />
                  {e.local}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                  {e.live ? "Conhecer" : "Novidades em breve"}
                  {e.live && <ArrowIcon />}
                </span>
              </div>
            </>
          );
          return e.live ? (
            <Link key={e.tag} href={e.href} className={cardClass}>
              {inner}
            </Link>
          ) : (
            <div key={e.tag} className={`${cardClass} cursor-default`}>
              {inner}
            </div>
          );
        })}
      </section>

      {/* 15-Minute Living — solid black, text only (no map) */}
      <section className="flex min-h-[100svh] items-center justify-center bg-black px-[var(--space-gutter)] text-center">
        <div className="max-w-[46rem]">
          <Reveal>
            <p className="uppercase tracking-[0.22em] text-white/80" style={{ fontSize: "var(--fs-xs)" }}>
              15-Minute Living
            </p>
          </Reveal>
          <h2 className="mt-5 font-normal leading-[1.12] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-4xl)" }}>
            <BlurWords text="Onde estiver, desbrave a" className="block" />
            <BlurWords text="cidade em até quinze minutos." className="block" wordClassName="text-[var(--accent)]" delay={0.3} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-7 max-w-[56ch] text-white/70" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
              Viver com tudo o que importa a poucos minutos de distância: trabalho,
              bem-estar, lazer, gastronomia, serviços e mobilidade integrados numa rotina
              mais leve, prática e consciente. Mais do que proximidade física, o conceito
              valoriza tempo, qualidade de vida e pertencimento.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Localizações que valem ouro — aerial map + location pins */}
      <FifteenMin
        eyebrow="Localizações que valem ouro"
        titleTop="Seu CEP nunca"
        titleAccent="foi tão desejado."
        paragraph="Cada W carrega algo em comum: endereços pensados com o coração, lugares que vão levar você além."
        pins={[
          { label: "Padarias", left: "15%", top: "24%" },
          { label: "Mercados", left: "83%", top: "30%" },
          { label: "Hospitais", left: "17%", top: "80%" },
          { label: "Shoppings", left: "82%", top: "78%" },
        ]}
      />

      {/* Arquitetura, Design e Eficiência — image bleeds to the screen edge */}
      <section className="grid min-h-[100svh] items-stretch md:grid-cols-2">
        {/* Image — full-bleed to the left & vertical edges */}
        <div className="relative h-[58vh] w-full md:h-auto">
          <Image src="/renders/recepcao.jpg" alt="Arquitetura e design" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
        </div>
        {/* Text — with the gutter on its side */}
        <div className="flex items-center px-[var(--space-gutter)] py-[var(--space-section)]">
          <div>
            <SectionHead eyebrow="Arquitetura, Design e Eficiência" title="Quando falamos que somos Smart, a gente" accent="leva a sério." />
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[54ch] text-white/70" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
                Nossos projetos são pensados para potencializar seu investimento: unidades
                cuidadosamente planejadas, cálculo de fluxos de pessoas, design inovador na
                medida certa, preço inteligente e valor ao máximo.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pensados pra quem investe — solidez do mercado */}
      <section className="flex min-h-[100svh] items-center py-[var(--space-section)]">
        <div className="w-full px-[var(--space-gutter)]">
          <SectionHead
            eyebrow="Pensados pra quem investe, na vida e no futuro"
            title="A solidez do"
            accent="mercado imobiliário."
          />
          <div className="mt-14 grid auto-rows-fr gap-[17px] sm:grid-cols-2 lg:grid-cols-4">
            {solidez.map((s, i) => (
              <Reveal key={s.label} delay={(i % 4) * 0.08}>
                <div className="flex h-full min-h-[180px] flex-col justify-between gap-6 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7">
                  <p className="font-normal leading-[1.1] tracking-[-0.02em] text-[var(--accent)] [font-variant-numeric:lining-nums_tabular-nums]" style={{ fontSize: "clamp(2.6rem, 5vw, 3.4rem)" }}>
                    <CountUp value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} replay />
                  </p>
                  <p className="text-white/85" style={{ fontSize: "var(--fs-sm)", lineHeight: "var(--leading-sm)" }}>{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {/* Qualitative cards — reworked with a prominent icon so they don't get
              lost next to the big numbers; same height as the stat cards. */}
          <div className="mt-[17px] grid auto-rows-fr gap-[17px] md:grid-cols-2">
            {[
              { icon: "insights", text: "Neste 2026 já tivemos a 2ª maior valorização dos últimos 11 anos." },
              { icon: "verified_user", text: "Ativo real, com potencial de renda e crescimento." },
            ].map((c) => (
              <Reveal key={c.text}>
                <div className="flex h-full min-h-[180px] flex-col justify-between gap-6 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7">
                  <span className="flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)]">
                    <Icon name={c.icon} weight={200} opsz={40} size={30} className="text-[var(--accent)]" />
                  </span>
                  <p className="max-w-[42ch] text-white/90" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Campina Grande — full-bleed statement */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[var(--bg-page)]">
        <Image src="/renders/campina.jpg" alt="Campina Grande" fill sizes="100vw" className="object-cover object-center" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(10,12,12,0.4) 0%, rgba(10,12,12,0.35) 50%, rgba(10,12,12,0.6) 100%)" }}
        />
        <div className="relative z-10 px-[var(--space-gutter)] text-center">
          <Reveal>
            <p className="uppercase tracking-[0.22em] text-white/85" style={{ fontSize: "var(--fs-xs)" }}>
              A cidade que mais cresce
            </p>
          </Reveal>
          <h2 className="mt-5 font-normal leading-[1.08] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-4xl)" }}>
            <BlurWords text="Campina Grande" className="block" />
            <BlurWords text="A bola da vez." className="block" wordClassName="text-[var(--accent)]" delay={0.3} />
          </h2>
        </div>
      </section>

      {/* Campina Grande — proof points */}
      <section className="flex min-h-[100svh] items-center py-[var(--space-section)]">
        <div className="w-full px-[var(--space-gutter)]">
          <SectionHead eyebrow="Campina Grande" title="Uma cidade em" accent="plena ascensão." />
          <div className="mt-14 grid gap-[17px] sm:grid-cols-2">
            {cidade.map((c, i) => (
              <Reveal key={c.text} delay={(i % 2) * 0.08}>
                <div className="flex h-full items-start gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7">
                  <Icon name={c.icon} weight={200} opsz={32} size={26} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <p className="text-white/85" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-16 flex justify-center">
              <ButtonLink href="/monte-o-seu">
                Quero investir com a WSmart
                <ArrowIcon />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
