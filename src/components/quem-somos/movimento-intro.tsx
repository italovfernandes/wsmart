"use client";

import { useEffect, useRef } from "react";
import { Reveal, BlurWords } from "@/components/ui/reveal";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * MovimentoIntro — Quem somos opening. The "World" video is scrubbed by scroll
 * (its currentTime follows the scroll progress) behind the "W de World / W de
 * WSmart" claim with the star overlay on top. As you reach the end of the track
 * the video and claim dissolve and the narrative that follows takes over on a
 * clean background.
 */
export function MovimentoIntro() {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const video = videoRef.current;
    const overlay = overlayRef.current;
    let raf = 0;

    const apply = () => {
      raf = 0;
      const scrollable = track.offsetHeight - window.innerHeight;
      const p = scrollable > 0 ? clamp(-track.getBoundingClientRect().top / scrollable) : 0;
      // Scrub the clip with scroll.
      if (video && video.duration && !Number.isNaN(video.duration)) {
        video.currentTime = p * video.duration;
      }
      // Dissolve video + claim toward the end of the track.
      const fade = 1 - clamp((p - 0.65) / 0.3);
      if (video) video.style.opacity = String(fade);
      if (overlay) overlay.style.opacity = String(fade);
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
    <>
      {/* Hero track — scroll-scrubbed World video, dissolves at the end */}
      <section ref={trackRef} className="relative h-[170vh] bg-[var(--bg-page)]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            poster="/renders/world-poster.jpg"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-bottom"
            onLoadedMetadata={(e) => {
              e.currentTarget.currentTime = 0;
            }}
          >
            <source src="/video/world-scrub.mp4" type="video/mp4" />
          </video>

          {/* Overlay — scrim + stars + claim; dissolves together on scroll */}
          <div ref={overlayRef} className="absolute inset-0">
            <div aria-hidden className="absolute inset-0 bg-[rgba(10,12,14,0.42)]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/renders/estrelas.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              style={{ opacity: 0.9 }}
            />
            <div className="relative flex h-full w-full flex-col items-center justify-center px-[var(--space-gutter)] text-center">
              <Reveal>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/70 sm:text-lg">
                  Quem somos
                </p>
              </Reveal>
              <h1 className="mt-6 font-normal leading-[1.05] tracking-[-0.02em]" style={{ fontSize: "var(--fs-5xl)" }}>
                <BlurWords text="W de World." className="block text-white" />
                <BlurWords text="W de WSmart." className="block" wordClassName="text-[var(--accent)]" />
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative — clean background */}
      <section className="flex min-h-[100svh] items-center py-[var(--space-section-lg)]">
        <div className="mx-auto max-w-[62rem] px-[var(--space-gutter)]">
          <div className="space-y-8 text-white/85" style={{ fontSize: "var(--fs-lg)", lineHeight: "var(--leading-lg)" }}>
            <Reveal>
              <p>
                Fundada em 2010, a Wanderley Construções leva adiante a história da família
                Wanderley, presente há mais de 80 anos em Campina Grande.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                O mundo é feito de movimento. É ele quem faz a vida acontecer, quem faz as
                coisas se transformarem. É o movimento que inspira, o movimento que faz a
                gente acreditar que tudo é possível. O movimento está no bater de asas em
                direção à liberdade, naquela jogada inesquecível. O movimento está dentro
                de você.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                A Wanderley Construtora dá vida à sua nova
                marca: viva, fluida e, claro, que se move em direção ao seu investimento.
                Conheça a WSmart, uma plataforma inteligente para rentabilizar seu
                investimento ou simplesmente comprar o apê dos seus sonhos. Com localizações
                únicas, arquitetura de vanguarda e design exclusivo, vai ter sempre um
                WSmart perto do que mais importa: você.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Aqui, você ganha de todas as formas: nas vivências que ele te proporciona,
                na rentabilidade com aluguel por short stay, no encontro com os amigos, no
                investimento que faz seu dinheiro render. Você ganha em tudo, porque aqui
                seu imóvel vive em movimento.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
