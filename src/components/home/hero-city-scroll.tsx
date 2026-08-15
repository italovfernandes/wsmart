"use client";

import { useEffect, useRef } from "react";
import { ButtonLink, ArrowIcon } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SetasOutline } from "@/components/ui/decor";

/**
 * HeroCityScroll — one video scrubbed by scroll: Earth (hero) → aerial Campina
 * Grande (the "cidade da virada"). Progress is computed natively (no framer
 * useScroll) and opacities are written straight to the DOM in a rAF so the
 * transitions are fully deterministic and monotonic:
 *   • hero content dissolves out over 0 → 15% and STAYS gone
 *   • city content dissolves in over 72% → 92% (opacity only, no movement)
 */
export function HeroCityScroll() {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLImageElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const video = videoRef.current;
    const hero = heroRef.current;
    const city = cityRef.current;
    const stars = starsRef.current;
    const scrim = scrimRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    const apply = () => {
      raf = 0;
      const scrollable = track.offsetHeight - window.innerHeight;
      const p =
        scrollable > 0
          ? Math.min(1, Math.max(0, -track.getBoundingClientRect().top / scrollable))
          : 0;

      const heroOp = 1 - Math.min(1, p / 0.15);
      const cityOp = Math.min(1, Math.max(0, (p - 0.72) / 0.2));

      if (video && video.duration && !Number.isNaN(video.duration)) {
        video.currentTime = p * video.duration;
      }
      if (hero) hero.style.opacity = String(heroOp);
      if (city) city.style.opacity = String(cityOp);
      // Black scrim at 30% — dissolves in/out together with whichever text shows.
      if (scrim) scrim.style.opacity = String(0.3 * Math.max(heroOp, cityOp));
      if (stars) {
        stars.style.opacity = String((reduce ? 0.6 : 0.85) * (1 - Math.min(1, p / 0.4)));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={trackRef} className="relative h-[320vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-black">
        {/* Scroll-scrubbed video (Earth → city). No autoplay/loop. */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/renders/hero-static.jpg"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          onLoadedData={(e) => {
            const v = e.currentTarget;
            v.currentTime = 0;
            // Force the first frame to paint — otherwise mobile shows a black
            // frame until you navigate away and back.
            v.play().then(() => v.pause()).catch(() => {});
          }}
        >
          <source src="/video/hero-earth-scrub.mp4" type="video/mp4" />
        </video>

        {/* Stars overlay */}
        <img
          ref={starsRef}
          src="/renders/estrelas.png"
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0.85 }}
        />

        {/* Black scrim (20%) — contrast that dissolves in/out with the text */}
        <div
          ref={scrimRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-black"
          style={{ opacity: 0.3 }}
        />
        {/* Top scrim — nav legibility over bright video frames */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent"
        />

        {/* ── HERO layer (content + movement mark, fades together) ── */}
        <div ref={heroRef} className="absolute inset-0 z-10" style={{ opacity: 1 }}>
          {/* Big outlined "setas" background motif — spins in a slow loop */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 w-[170%] -translate-x-1/2 -translate-y-1/2 md:w-[90%]">
            <SetasOutline className="w-full [animation:spin_16s_linear_infinite]" />
          </div>

          <div className="relative flex h-full w-full flex-col items-center justify-center px-[var(--space-gutter)] text-center">
            <h1
              className="mx-auto max-w-[18ch] text-balance font-normal leading-[1.08] tracking-[-0.02em] text-white"
              style={{ fontSize: "var(--fs-5xl)" }}
            >
              Investidor, mova-se junto com a{" "}
              <span className="text-[var(--accent)]">WSmart</span>
            </h1>
            <div className="mt-10">
              <ButtonLink href="/monte-o-seu">
                Investir agora
                <ArrowIcon />
              </ButtonLink>
            </div>
          </div>

        </div>

        {/* ── CITY layer (cidade da virada) — dissolve only ── */}
        <div
          ref={cityRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-[var(--space-gutter)] text-center"
          style={{ opacity: 0 }}
        >
          <Icon
            name="location_on"
            fill={1}
            weight={100}
            grade={0}
            opsz={24}
            size={52}
            className="text-[var(--accent)]"
            style={{ filter: "drop-shadow(0 0 16px rgba(141,255,238,0.55))" }}
          />
          <span className="mt-3 rounded-md bg-black/60 px-4 py-1.5 text-[12px] font-medium uppercase leading-[18px] tracking-[0.16em] text-white backdrop-blur">
            Campina Grande
          </span>
          <h2
            className="mt-8 max-w-[12ch] text-balance font-normal leading-[1.05] tracking-[-0.02em] text-white"
            style={{ fontSize: "var(--fs-5xl)" }}
          >
            A cidade da sua virada
          </h2>
        </div>
      </div>
    </section>
  );
}
