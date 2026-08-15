import type { Metadata } from "next";
import { W2Hero } from "@/components/w2/w2-hero";
import { W2Receitas } from "@/components/w2/w2-receitas";
import { W2Gallery } from "@/components/w2/w2-gallery";
import { W2Mobilidade } from "@/components/w2/w2-mobilidade";
import { W2Lazer } from "@/components/w2/w2-lazer";
import { W2Tudo } from "@/components/w2/w2-tudo";
import { W2Plantas } from "@/components/w2/w2-plantas";
import { W2Close } from "@/components/w2/w2-close";

export const metadata: Metadata = {
  title: "W2 — Universitário",
  description:
    "W2 · Universitário, a 200 metros do maior Campus da cidade. Investimento com demanda previsível, sustentado pelo crescimento contínuo das instituições de ensino.",
};

export default function W2Page() {
  return (
    <>
      <W2Hero />
      <W2Receitas />
      <W2Gallery />
      <W2Mobilidade />
      <W2Lazer />
      <W2Tudo />
      <W2Plantas />
      <W2Close />
    </>
  );
}
