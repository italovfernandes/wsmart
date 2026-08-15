import Link from "next/link";
import { nav, site } from "@/lib/site";
import { ArrowIcon } from "@/components/ui/button";

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.16em] text-white/40">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

const linkCls =
  "text-white/65 transition-colors hover:text-[var(--accent)]";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--ink-800)]">
      <div className="px-[var(--space-gutter)] py-[var(--space-section)]">
        {/* Top row */}
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-white/45">
          <span>Imóvel em movimento</span>
          <span>Campina Grande — PB</span>
        </div>

        {/* Headline + CTA */}
        <div className="mt-12 flex flex-col gap-10 md:mt-16 md:flex-row md:items-end md:justify-between">
          <h2
            className="max-w-[13ch] font-normal leading-[1.02] tracking-[-0.02em] text-white"
            style={{ fontSize: "var(--fs-4xl)" }}
          >
            Vamos encontrar o{" "}
            <span className="text-[var(--accent)]">seu W?</span>
          </h2>
          <Link
            href="/monte-o-seu"
            className="group inline-flex items-center gap-3 border-b border-white/30 pb-3 text-sm uppercase tracking-[0.16em] text-white transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:min-w-[280px]"
          >
            Monte o seu
            <ArrowIcon className="ml-auto" />
          </Link>
        </div>

        {/* Bottom */}
        <div className="mt-20 flex flex-col gap-12 border-t border-white/10 pt-10 md:mt-28 md:flex-row md:justify-between">
          {/* Copyright */}
          <div className="flex flex-col justify-end">
            <p className="text-xs text-white/40">
              © 2026 WSmart · Wanderley Construtora
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-3">
            <FooterCol title="Navegação">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterCol>

            <FooterCol title="Contato">
              <li>
                <span className="block text-white/40">E.</span>
                <a href={`mailto:${site.email}`} className={linkCls}>
                  {site.email}
                </a>
              </li>
              <li>
                <span className="block text-white/40">P.</span>
                <a href={site.whatsapp} target="_blank" rel="noopener" className={linkCls}>
                  {site.phone}
                </a>
              </li>
            </FooterCol>

            <FooterCol title="Redes">
              <li>
                <a href={site.instagram} target="_blank" rel="noopener" className={linkCls}>
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener" className={linkCls}>
                  WhatsApp
                </a>
              </li>
            </FooterCol>
          </div>
        </div>
      </div>
    </footer>
  );
}
