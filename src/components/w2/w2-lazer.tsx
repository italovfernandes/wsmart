"use client";

import { useEffect, useRef } from "react";

/**
 * W2Lazer — merges the "O estilo college" and "Let It Be" highlights into one
 * scroll-scrubbed section. A single common-areas video is scrubbed by scroll
 * (basketball → gym → pub → pool). The college claim holds over the first half
 * (court + gym); once the pub take enters (~51% of the clip) the claims cross-
 * fade to the "Let It Be" pub message. Progress drives video.currentTime and
 * text opacity straight to the DOM in a rAF, like the home hero.
 */
const SWAP = 0.51; // pub take enters here (≈6.2s of 12.1s)

export function W2Lazer() {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const collegeRef = useRef<HTMLDivElement>(null);
  const pubRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const video = videoRef.current;
    const college = collegeRef.current;
    const pub = pubRef.current;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));

    let raf = 0;
    const apply = () => {
      raf = 0;
      const scrollable = track.offsetHeight - window.innerHeight;
      const p = scrollable > 0 ? clamp(-track.getBoundingClientRect().top / scrollable) : 0;

      if (video && video.duration && !Number.isNaN(video.duration)) {
        video.currentTime = p * video.duration;
      }
      // College holds until SWAP, then fades out over a short window; pub fades
      // in just after, so the two cross-fade right on the cut.
      const collegeOp = 1 - clamp((p - (SWAP - 0.05)) / 0.06);
      const pubOp = clamp((p - (SWAP + 0.01)) / 0.06);
      if (college) college.style.opacity = String(collegeOp);
      if (pub) pub.style.opacity = String(pubOp);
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

  const claim =
    "absolute inset-0 z-10 flex flex-col items-center justify-center px-[var(--space-gutter)] text-center";

  return (
    <section ref={trackRef} className="relative h-[320vh] bg-black">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-black">
        {/* Scroll-scrubbed common-areas video */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster="/renders/w2-lazer-poster.jpg"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          onLoadedMetadata={(e) => {
            e.currentTarget.currentTime = 0;
          }}
        >
          <source src="/video/w2-lazer-scrub.mp4" type="video/mp4" />
        </video>

        {/* Scrim for legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,12,12,0.35) 0%, rgba(10,12,12,0.5) 55%, rgba(10,12,12,0.62) 100%)",
          }}
        />

        {/* College claim */}
        <div ref={collegeRef} className={claim} style={{ opacity: 1 }}>
          <h2
            className="max-w-[22ch] font-normal leading-[1.1] tracking-[-0.02em] text-white"
            style={{ fontSize: "var(--fs-4xl)" }}
          >
            O estilo college
            <br />
            <span className="text-[var(--accent)]">de várias formas.</span>
          </h2>
          <p className="mt-4 max-w-[46ch] text-white/85" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
            Quadra de Basquete + Academia.
          </p>
        </div>

        {/* Pub claim */}
        <div ref={pubRef} className={claim} style={{ opacity: 0 }}>
          <h2
            className="max-w-[22ch] font-normal leading-[1.1] tracking-[-0.02em] text-white"
            style={{ fontSize: "var(--fs-4xl)" }}
          >
            Let It Be.
          </h2>
          <p className="mt-4 max-w-[46ch] text-white/85" style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}>
            Relaxe, e deixa estar — viva no seu Pub privado.
          </p>
        </div>
      </div>
    </section>
  );
}
