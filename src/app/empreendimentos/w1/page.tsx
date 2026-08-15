import type { Metadata } from "next";
import { W1Hero } from "@/components/w1/w1-hero";
import { W1Stats } from "@/components/w1/w1-stats";
import { W1CityReveal } from "@/components/w1/w1-city-reveal";
import { W1ForaDele } from "@/components/w1/w1-fora-dele";
import { W1Gallery } from "@/components/w1/w1-gallery";
import { W1Plantas } from "@/components/w1/w1-plantas";
import { W1Tudo } from "@/components/w1/w1-tudo";
import { W1Cafe } from "@/components/w1/w1-cafe";

export const metadata: Metadata = {
  title: "W1 — Parque do Povo",
  description:
    "W1 · Parque do Povo, em Campina Grande. À 200 metros do maior ponto turístico da Paraíba. Todo primeiro passo merece ser incrível.",
};

export default function W1Page() {
  return (
    <>
      <W1Hero />
      <W1Stats />
      <W1CityReveal />
      <W1ForaDele />
      <W1Gallery />
      <W1Tudo />
      <W1Plantas />
      <W1Cafe />
    </>
  );
}
