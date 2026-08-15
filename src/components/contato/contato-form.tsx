"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/components/ui/primitives";

const INTERESSES = ["W1", "W2", "W3", "Ainda decidindo"];

const inputBase =
  "h-14 w-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-base text-white placeholder:text-white/40 transition-colors focus:border-[var(--accent)] focus:outline-none";

export function ContatoForm() {
  const [interesse, setInteresse] = useState<string>("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--accent)]">
          <Icon name="check" weight={300} size={32} className="text-[var(--accent)]" />
        </span>
        <h3 className="mt-8 font-normal leading-[1.15] tracking-[-0.02em] text-white" style={{ fontSize: "var(--fs-xl)" }}>
          Recebemos sua mensagem!
        </h3>
        <p className="mt-4 text-white/70" style={{ fontSize: "var(--fs-md)" }}>
          Em breve nosso time entrará em contato.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.1em] text-white/60">Nome</span>
          <input required type="text" name="nome" autoComplete="name" placeholder="Seu nome" className={inputBase} />
        </label>
        <label className="block">
          <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.1em] text-white/60">Telefone</span>
          <input required type="tel" name="telefone" autoComplete="tel" placeholder="(00) 00000-0000" className={inputBase} />
        </label>
      </div>

      <label className="block">
        <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.1em] text-white/60">E-mail</span>
        <input required type="email" name="email" autoComplete="email" placeholder="voce@email.com" className={inputBase} />
      </label>

      <div>
        <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.1em] text-white/60">Interesse</span>
        <div className="flex flex-wrap gap-3">
          {INTERESSES.map((opt) => {
            const on = interesse === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={on}
                onClick={() => setInteresse(opt)}
                className={cn(
                  "flex h-12 items-center rounded-[var(--radius-md)] border px-6 text-sm transition-all duration-200",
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
      </div>

      <label className="block">
        <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.1em] text-white/60">Mensagem</span>
        <textarea name="mensagem" rows={4} placeholder="Como podemos te ajudar?" className={cn(inputBase, "h-auto resize-none py-4")} />
      </label>

      <button
        type="submit"
        className="flex h-14 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent)] px-8 text-base font-medium text-[var(--ink-800)] transition-all duration-300 hover:brightness-110"
      >
        Enviar mensagem
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
          <path d="M4 10h11M10 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}
