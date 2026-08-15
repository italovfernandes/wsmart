import type { Metadata } from "next";
import { Zalando_Sans, Zalando_Sans_Expanded } from "next/font/google";
import "material-symbols/outlined.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { ConditionalChrome } from "@/components/conditional-chrome";

// Body + headings (variable weight 200–900, incl. italic)
const zalando = Zalando_Sans({
  variable: "--font-zalando",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Display / numerals / ghost watermark (Expanded, incl. real italic)
const zalandoExpanded = Zalando_Sans_Expanded({
  variable: "--font-zalando-expanded",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wsmart.com.br"),
  title: {
    default: "WSmart — Imóvel em movimento",
    template: "%s · WSmart",
  },
  description:
    "A WSmart é uma plataforma inteligente para rentabilizar seu investimento imobiliário ou comprar o apê dos seus sonhos. Localizações únicas, arquitetura de vanguarda e design exclusivo em Campina Grande/PB.",
  keywords: [
    "WSmart",
    "Wanderley Construtora",
    "investimento imobiliário",
    "Campina Grande",
    "short stay",
    "W1 Parque do Povo",
    "flats",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "WSmart",
    title: "WSmart — Imóvel em movimento",
    description:
      "Espaços inteligentes para viver e investir sem limites. Conheça a WSmart.",
  },
  icons: {
    icon: [{ url: "/brand/movement.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${zalando.variable} ${zalandoExpanded.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <ConditionalChrome />
      </body>
    </html>
  );
}
