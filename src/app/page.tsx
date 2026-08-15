import { HeroCityScroll } from "@/components/home/hero-city-scroll";
import { MarketData } from "@/components/home/market-data";
import { Empreendimentos } from "@/components/home/empreendimentos";
import { FifteenMin } from "@/components/home/fifteen-min";
import { ParaMorar } from "@/components/home/para-morar";
import { WDabliu } from "@/components/home/w-dabliu";

export default function Home() {
  return (
    <>
      <HeroCityScroll />
      <MarketData />
      <Empreendimentos />
      <FifteenMin />
      <ParaMorar />
      <WDabliu />
    </>
  );
}
