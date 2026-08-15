"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionHead } from "@/components/ui/section-head";

const videos = [
  { src: "/renders/recepcao.jpg", title: "Tour completo pelo W1" },
  { src: "/renders/w2-lazer-poster.jpg", title: "Áreas comuns do W2" },
  { src: "/renders/para-morar.png", title: "Quem investe, conta a experiência" },
];

/** PlayButton — refined outlined play control (ring + triangle). */
function PlayButton({ size = 88 }: { size?: number }) {
  return (
    <span
      className="flex items-center justify-center rounded-full border border-white/70 bg-white/5 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]/10"
      style={{ height: size, width: size }}
    >
      <svg viewBox="0 0 24 24" fill="none" style={{ height: size * 0.4, width: size * 0.4 }} aria-hidden>
        <path
          d="M8 5.5v13l11-6.5-11-6.5z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
          className="text-white transition-colors duration-300 group-hover:text-[var(--accent)]"
        />
      </svg>
    </span>
  );
}

/**
 * Videos — a big featured player on top (mirrors one of the thumbnails) and a
 * row of three thumbnails below; picking a thumbnail promotes it to the player.
 */
export function Videos() {
  const [active, setActive] = useState(0);
  const featured = videos[active];

  return (
    <section className="flex min-h-[100svh] items-center py-[var(--space-section)]">
      <div className="w-full px-[var(--space-gutter)]">
        <SectionHead eyebrow="Vídeos" title="Aperte o play e" accent="conheça por dentro." />

        {/* Featured player */}
        <button
          type="button"
          className="group relative mt-14 block aspect-video w-full overflow-hidden rounded-[var(--radius-md)] border border-white/10 text-left"
        >
          <Image
            key={featured.src}
            src={featured.src}
            alt={featured.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/35 transition-colors duration-300 group-hover:bg-black/25" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <PlayButton size={96} />
          </span>
          <span className="absolute bottom-6 left-7 max-w-[80%] font-normal text-white" style={{ fontSize: "var(--fs-xl)" }}>
            {featured.title}
          </span>
        </button>

        {/* Thumbnails */}
        <div className="mt-[17px] grid gap-[17px] sm:grid-cols-3">
          {videos.map((v, i) => {
            const on = i === active;
            return (
              <button
                key={v.title}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                className="group relative block aspect-video w-full overflow-hidden rounded-[var(--radius-md)] border text-left transition-colors"
                style={{ borderColor: on ? "var(--accent)" : "rgba(255,255,255,0.1)" }}
              >
                <Image src={v.src} alt={v.title} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover" />
                <div
                  className="absolute inset-0 transition-colors duration-300"
                  style={{ background: on ? "rgba(0,0,0,0.15)" : "rgba(0,0,0,0.45)" }}
                />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <PlayButton size={52} />
                </span>
                <span className="absolute bottom-3 left-4 max-w-[85%] font-medium text-white" style={{ fontSize: "var(--fs-sm)" }}>
                  {v.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
