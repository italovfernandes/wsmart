"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/components/ui/primitives";

type Key = "w1" | "w2";

const EMP: Record<
  Key,
  {
    tag: string;
    image: string;
    ghost: string;
    headline: string;
    details: { icon: string; text: string }[];
  }
> = {
  w1: {
    tag: "W1",
    image: "/renders/w1-card.jpg",
    ghost: "/brand/ghost-w1.png",
    headline: "O primeiro W a gente nunca esquece.",
    details: [
      { icon: "location_on", text: "Parque do Povo" },
      { icon: "apartment", text: "25 andares" },
      { icon: "king_bed", text: "Flats à Aptos 03 quartos" },
    ],
  },
  w2: {
    tag: "W2",
    image: "/renders/w2-card.jpg",
    ghost: "/brand/ghost-w2.png",
    headline: "Uma escolha genial.",
    details: [
      { icon: "location_on", text: "Universidade — Campina Grande" },
      { icon: "apartment", text: "20 andares" },
      { icon: "king_bed", text: "Flats à Aptos 03 quartos" },
    ],
  },
};

const FIELDS = [
  { key: "perfil", label: "Você é", options: ["Sou Investidor", "Sou Morador"] },
  { key: "tipologia", label: "Tipo de apartamento", options: ["Flat", "Apto 1Q", "Apto 2Q1S", "Apto 3Q1S"] },
  { key: "andar", label: "Preferência de andar", options: ["Andar mais baixo", "Andar mais alto", "Ainda não sei"] },
  { key: "vaga", label: "Vaga de garagem", options: ["Preciso", "Não preciso"] },
  {
    key: "pagamento",
    label: "Forma de pagamento",
    options: ["Financiamento bancário", "Financiamento direto com a construtora", "Pagamento integral"],
  },
] as const;

const CARD_SCRIM =
  "linear-gradient(180deg, rgba(20,20,20,0) 0%, rgba(20,20,20,0.15) 40%, rgba(20,20,20,0.72) 78%, rgba(20,20,20,0.96) 100%)";

export function MonteFlow() {
  const [selected, setSelected] = useState<Key | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const reset = () => {
    setSelected(null);
    setAnswers({});
    setSubmitted(false);
  };

  if (selected && submitted) {
    return <Confirmation emp={selected} onRestart={reset} />;
  }
  if (selected) {
    return (
      <Form
        emp={selected}
        answers={answers}
        onPick={(k, v) => setAnswers((a) => ({ ...a, [k]: v }))}
        onChangeEmp={setSelected}
        onBack={() => setSelected(null)}
        onSubmit={() => setSubmitted(true)}
      />
    );
  }
  return <Selection onSelect={setSelected} />;
}

/* ── Step 1 — selection ─────────────────────────────────────────── */
function Selection({ onSelect }: { onSelect: (k: Key) => void }) {
  return (
    <section className="py-[12vh]">
      <div className="px-[var(--space-gutter)]">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white sm:text-lg">
          Monte o seu
        </p>
        <h1
          className="mt-5 max-w-[20ch] font-normal leading-[1.08] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-4xl)" }}
        >
          Vamos começar a configurar{" "}
          <span className="text-[var(--accent)]">seu W?</span>
        </h1>
      </div>

      {/* Full-bleed cards, edge-to-edge, no gap, no radius */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2">
        {(Object.keys(EMP) as Key[]).map((k) => (
          <SelectCard key={k} k={k} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}

function SelectCard({ k, onSelect }: { k: Key; onSelect: (k: Key) => void }) {
  const e = EMP[k];
  return (
    <button
      type="button"
      onClick={() => onSelect(k)}
      className="group relative flex h-[82vh] min-h-[560px] w-full flex-col justify-end overflow-hidden text-left"
    >
      <Image
        src={e.image}
        alt={`${e.tag} · ${e.headline}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />
      <div aria-hidden className="absolute inset-0" style={{ background: CARD_SCRIM }} />
      <img
        src={e.ghost}
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-[-3%] top-[6%] w-[38%] max-w-[280px] opacity-60"
      />

      {/* Tag */}
      <span className="absolute left-8 top-8 text-lg font-semibold tracking-tight text-white">
        {e.tag}
      </span>

      {/* Content */}
      <div className="relative z-10 p-8">
        <h2
          className="max-w-[16ch] font-normal leading-[1.1] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-2xl)" }}
        >
          {e.headline}
        </h2>
        <ul className="mt-6 space-y-2.5">
          {e.details.map((d) => (
            <li key={d.text} className="flex items-center gap-3 text-white/85">
              <Icon name={d.icon} weight={200} opsz={24} size={20} className="text-[var(--accent)]" />
              <span style={{ fontSize: "var(--fs-sm)" }}>{d.text}</span>
            </li>
          ))}
        </ul>
        <span className="mt-8 inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent)] px-6 text-sm font-medium text-[var(--ink-800)] transition-all duration-300 group-hover:brightness-110" style={{ height: 44 }}>
          Montar meu {e.tag}
          <Chevron />
        </span>
      </div>
    </button>
  );
}

/* ── Step 2 — form ──────────────────────────────────────────────── */
function Form({
  emp,
  answers,
  onPick,
  onChangeEmp,
  onBack,
  onSubmit,
}: {
  emp: Key;
  answers: Record<string, string>;
  onPick: (k: string, v: string) => void;
  onChangeEmp: (k: Key) => void;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const e = EMP[emp];
  const complete = FIELDS.every((f) => answers[f.key]);

  return (
    <section className="mx-auto max-w-[52rem] px-[var(--space-gutter)] py-[14vh] md:px-[max(var(--space-gutter),2rem)]">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
      >
        <Icon name="arrow_back" weight={300} size={18} />
        Voltar
      </button>

      <h1
        className="mt-8 font-normal leading-[1.08] tracking-[-0.02em] text-white"
        style={{ fontSize: "var(--fs-3xl)" }}
      >
        Monte a sua unidade
      </h1>
      <p className="mt-4 text-white/70" style={{ fontSize: "var(--fs-md)" }}>
        Escolha as características abaixo — é rápido.
      </p>

      <form
        className="mt-14 space-y-12"
        onSubmit={(ev) => {
          ev.preventDefault();
          if (complete) onSubmit();
        }}
      >
        {/* Empreendimento — pre-selected from the chosen card, still switchable */}
        <fieldset>
          <legend className="mb-4 text-sm font-semibold uppercase tracking-[0.1em] text-white/60">
            Empreendimento
          </legend>
          <div className="flex flex-wrap gap-3">
            {(Object.keys(EMP) as Key[]).map((k) => {
              const on = emp === k;
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onChangeEmp(k)}
                  className={cn(
                    "flex h-14 items-center rounded-[var(--radius-md)] border px-7 text-base transition-all duration-200",
                    on
                      ? "border-transparent bg-[var(--accent)] font-medium text-[var(--ink-800)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-white/80 hover:border-white/40 hover:text-white",
                  )}
                >
                  {EMP[k].tag}
                </button>
              );
            })}
          </div>
        </fieldset>

        {FIELDS.map((f) => (
          <fieldset key={f.key}>
            <legend className="mb-4 text-sm font-semibold uppercase tracking-[0.1em] text-white/60">
              {f.label}
            </legend>
            <div className="flex flex-wrap gap-3">
              {f.options.map((opt) => {
                const on = answers[f.key] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onPick(f.key, opt)}
                    className={cn(
                      "flex h-14 items-center rounded-[var(--radius-md)] border px-7 text-base transition-all duration-200",
                      on
                        ? "border-transparent bg-[var(--accent)] font-medium text-[var(--ink-800)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-white/80 hover:border-white/40 hover:text-white",
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}

        <button
          type="submit"
          disabled={!complete}
          className={cn(
            "flex h-14 items-center justify-center gap-2 rounded-[var(--radius-md)] px-8 text-base font-medium transition-all duration-300",
            complete
              ? "bg-[var(--accent)] text-[var(--ink-800)] hover:brightness-110"
              : "cursor-not-allowed bg-white/10 text-white/40",
          )}
        >
          Quero montar meu {e.tag}
          <Chevron />
        </button>
      </form>
    </section>
  );
}

/* ── Step 3 — confirmation ──────────────────────────────────────── */
function Confirmation({ emp, onRestart }: { emp: Key; onRestart: () => void }) {
  const e = EMP[emp];
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-[var(--space-gutter)] py-[14vh] text-center">
      {/* Same photo as the W1 "mais fácil que fazer um café" closing section */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/renders/cafe.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "50% 35%" }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,12,12,0.45) 0%, rgba(10,12,12,0.55) 55%, rgba(10,12,12,0.68) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <span
          className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-[var(--accent)]"
          aria-hidden
        >
          <Icon name="check" weight={300} size={64} className="text-[var(--accent)]" />
        </span>
        <h1
          className="mt-10 max-w-[36ch] font-normal leading-[1.12] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-3xl)" }}
        >
          Tão rápido quanto fazer um café,
          <br />
          viu o <span className="text-[var(--accent)]">{e.tag}</span> já pode ser seu.
        </h1>
        <p className="mt-6 text-white/85" style={{ fontSize: "var(--fs-md)" }}>
          Em breve nosso time entrará em contato.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onRestart}
            className="flex h-12 items-center rounded-[var(--radius-md)] border border-white/30 bg-white/10 px-6 text-sm text-white/90 backdrop-blur-sm transition-colors hover:border-white/60 hover:text-white"
          >
            Montar outro
          </button>
          <Link
            href={`/empreendimentos/${emp}`}
            className="flex h-12 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent)] px-6 text-sm font-medium text-[var(--ink-800)] transition-all hover:brightness-110"
          >
            Explorar {e.tag}
            <Chevron />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
      <path d="M7 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
