export const site = {
  name: "WSmart",
  tagline: "Imóvel em movimento",
  phone: "(83) 99195-7727",
  whatsapp: "https://wa.me/5583991957727",
  email: "contato@wsmartinc.com.br",
  address: "Rua Major Belmiro, São José — ao lado do Parque do Povo.",
  city: "Campina Grande / PB",
  instagram: "https://instagram.com/wsmartinc",
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Quem somos", href: "/quem-somos" },
  { label: "Empreendimentos", href: "/empreendimentos" },
  { label: "Monte o seu", href: "/monte-o-seu" },
  { label: "Smarters", href: "/smarters" },
  { label: "Contato", href: "/contato" },
];
