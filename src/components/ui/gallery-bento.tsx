"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/icon";

type Item = { src: string; caption: string };

/**
 * GalleryBento — the bento grid whose tiles open a fullscreen lightbox on click,
 * with keyboard (Esc / ← / →) and on-screen navigation.
 */
export function GalleryBento({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback(
    (dir: -1 | 1) =>
      setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, go]);

  return (
    <>
      <div className="bento-w1 mt-10">
        {items.map((it, i) => (
          <button
            key={it.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Ampliar: ${it.caption}`}
            className="group relative overflow-hidden rounded-[var(--radius-md)] border border-white/8 text-left"
          >
            <Image
              src={it.src}
              alt={it.caption}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-colors duration-300 group-hover:from-black/70" />
            {/* Zoom affordance */}
            <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/30 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
              <Icon name="zoom_in" weight={300} size={20} className="text-white" />
            </span>
            <figcaption className="absolute bottom-3 left-4 text-sm font-medium text-white">
              {it.caption}
            </figcaption>
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          {/* Close */}
          <button
            type="button"
            onClick={close}
            aria-label="Fechar"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60"
          >
            <Icon name="close" weight={300} size={22} />
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            aria-label="Anterior"
            className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 sm:left-8"
          >
            <Icon name="chevron_left" weight={300} size={26} />
          </button>

          {/* Image */}
          <figure className="relative flex max-h-full max-w-6xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={items[open].src}
              alt={items[open].caption}
              className="max-h-[82vh] w-auto rounded-[var(--radius-md)] object-contain"
            />
            <figcaption className="mt-4 text-sm text-white/70">
              {items[open].caption} · {open + 1}/{items.length}
            </figcaption>
          </figure>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(1); }}
            aria-label="Próximo"
            className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 sm:right-8"
          >
            <Icon name="chevron_right" weight={300} size={26} />
          </button>
        </div>
      )}
    </>
  );
}
