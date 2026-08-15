import type { Metadata } from "next";
import { MonteFlow } from "@/components/monte/monte-flow";

export const metadata: Metadata = {
  title: "Monte o seu",
  description:
    "Escolha entre W1 e W2 e monte a sua unidade: perfil, tipologia, andar, garagem e forma de pagamento. Em breve nosso time entra em contato.",
};

export default function MonteOSeuPage() {
  return <MonteFlow />;
}
