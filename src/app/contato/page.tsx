import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { ContatoForm } from "@/components/contato/contato-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a WSmart. WhatsApp, e-mail e nosso endereço em Campina Grande, ao lado do Parque do Povo.",
};

const canais = [
  { icon: "chat", label: "WhatsApp", value: site.phone, href: site.whatsapp },
  { icon: "mail", label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  { icon: "photo_camera", label: "Instagram", value: "@wsmartinc", href: site.instagram },
];

export default function ContatoPage() {
  return (
    <>
      {/* Hero + form */}
      <section className="flex min-h-[100svh] items-center py-[16vh]">
        <div className="grid w-full gap-16 px-[var(--space-gutter)] lg:grid-cols-[1fr_1.1fr]">
          {/* Left — intro + channels */}
          <div>
            <Reveal>
              <p className="uppercase tracking-[0.22em] text-white" style={{ fontSize: "var(--fs-xs)" }}>
                Contato
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 max-w-[16ch] font-normal leading-[1.08] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-3xl)" }}>
                Vamos conversar sobre o{" "}
                <span className="text-[var(--accent)]">seu próximo W?</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[46ch] text-white/70" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
                Nosso time está pronto para te ajudar a investir ou realizar o sonho do apê.
                Escolha o canal que preferir.
              </p>
            </Reveal>

            <div className="mt-10 space-y-3">
              {canais.map((c, i) => (
                <Reveal key={c.label} delay={0.12 + i * 0.06}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener" : undefined}
                    className="group flex items-center gap-4 rounded-[var(--radius-md)] bg-[var(--bg-surface)] p-5 transition-colors hover:bg-white/[0.06]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-white/[0.06]">
                      <Icon name={c.icon} weight={200} size={24} className="text-[var(--accent)]" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.1em] text-white/55">{c.label}</span>
                      <span className="block text-white transition-colors group-hover:text-[var(--accent)]" style={{ fontSize: "var(--fs-md)" }}>{c.value}</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <Reveal delay={0.1}>
            <div className="rounded-[var(--radius-md)] bg-[var(--bg-surface)]/50 p-8 md:p-10">
              <ContatoForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Localização */}
      <section className="relative flex min-h-[70svh] items-end overflow-hidden md:min-h-[62vh]">
        <Image src="/renders/map-15min.jpg" alt="Localização WSmart" fill sizes="100vw" className="object-cover object-center" />
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,12,12,0.2) 0%, rgba(10,12,12,0.5) 60%, rgba(10,12,12,0.92) 100%)" }} />
        <div className="relative z-10 w-full px-[var(--space-gutter)] pb-[var(--space-section)]">
          <Reveal>
            <p className="uppercase tracking-[0.22em] text-white" style={{ fontSize: "var(--fs-xs)" }}>Onde estamos</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 max-w-[24ch] font-normal leading-[1.1] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-2xl)" }}>
              No coração de Campina Grande, ao lado do{" "}
              <span className="text-[var(--accent)]">Parque do Povo.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 flex items-center gap-3 text-white/85" style={{ fontSize: "var(--fs-lg)" }}>
              <Icon name="location_on" fill={1} weight={200} size={26} className="text-[var(--accent)]" />
              {site.address}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
