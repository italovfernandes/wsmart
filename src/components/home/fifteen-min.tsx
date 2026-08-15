"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BlurWords } from "@/components/ui/reveal";

type Pin = { label: string; left: string; top: string };

const defaultPins: Pin[] = [
  { label: "Padarias", left: "20%", top: "66%" },
  { label: "Mercados", left: "40%", top: "76%" },
  { label: "Hospitais", left: "57%", top: "69%" },
  { label: "Shoppings", left: "75%", top: "73%" },
];

/**
 * FifteenMin ("15-Minute Living") — a dark aerial map of Campina Grande with
 * the claim centred and location pins popping in around it. Configurable so it
 * can be reused across pages (home vs. empreendimentos) with its own title,
 * optional paragraph and pin placement.
 */
export function FifteenMin({
  eyebrow = "15-Minute Living",
  titleTop = "Em qualquer WSmart você",
  titleAccent = "estará perto de tudo",
  paragraph,
  pins = defaultPins,
}: {
  eyebrow?: string;
  titleTop?: string;
  titleAccent?: string;
  paragraph?: string;
  pins?: Pin[];
}) {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-black">
      {/* Aerial map */}
      <Image
        src="/renders/map-15min.jpg"
        alt="Vista aérea de Campina Grande"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Focus vignette for the headline */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 58% at 50% 44%, rgba(0,0,0,0.5), transparent 72%)",
        }}
      />

      {/* Location pins */}
      {pins.map((p, i) => (
        <motion.span
          key={p.label + i}
          className="absolute flex -translate-x-1/2 items-center gap-2 rounded-md border border-white/10 bg-black/60 px-3 py-1.5 backdrop-blur"
          style={{ left: p.left, top: p.top }}
          initial={reduce ? undefined : { opacity: 0, scale: 0.7 }}
          whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.5 + i * 0.12, type: "spring", stiffness: 320, damping: 20 }}
        >
          <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
          <span className="text-[12px] font-medium uppercase leading-[18px] tracking-[0.14em] text-white">
            {p.label}
          </span>
        </motion.span>
      ))}

      {/* Headline */}
      <div className="relative z-10 flex flex-col items-center px-[var(--space-gutter)] text-center">
        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 10 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[0.22em] text-white"
          style={{ fontSize: "var(--fs-xs)" }}
        >
          {eyebrow}
        </motion.p>
        <h2
          className="mt-5 max-w-[26ch] font-normal leading-[1.12] tracking-[-0.02em] text-white"
          style={{ fontSize: "var(--fs-4xl)" }}
        >
          <BlurWords text={titleTop} className="block" />
          <BlurWords text={titleAccent} className="block" wordClassName="text-[var(--accent)]" delay={0.3} />
        </h2>
        {paragraph && (
          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 10 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mx-auto mt-7 max-w-[56ch] text-white/80"
            style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}
          >
            {paragraph}
          </motion.p>
        )}
      </div>
    </section>
  );
}
