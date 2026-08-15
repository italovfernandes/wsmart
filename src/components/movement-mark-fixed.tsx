"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/ui/icon";

/**
 * MovementMarkFixed — fixed bottom-right. While scrolling it shows the brand
 * "setas" rotating with the scroll, with the scroll percentage centered inside
 * (0–95%). At ≥96% it swaps to a circular "back to top" button.
 */
export function MovementMarkFixed() {
  const setasRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const showRef = useRef(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.round((y / max) * 100)) : 0;

      const shouldShow = pct >= 96;
      if (shouldShow !== showRef.current) {
        showRef.current = shouldShow;
        setShowButton(shouldShow);
      }
      if (setasRef.current) setasRef.current.style.transform = `rotate(${y * 0.2}deg)`;
      if (pctRef.current) pctRef.current.textContent = String(pct);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-8 right-8 z-40">
      {/* Progress: rotating setas + centered percentage (0–95%) */}
      <div
        aria-hidden
        className={`relative h-14 w-14 items-center justify-center ${showButton ? "hidden" : "flex"}`}
      >
        <div ref={setasRef} className="will-change-transform">
          <Image src="/brand/setas.svg" alt="" width={58} height={47} className="h-12 w-auto" />
        </div>
        <span
          ref={pctRef}
          className="absolute inset-0 flex items-center justify-center font-medium"
          style={{ fontSize: "10px", color: "#9AA0A6" }}
        >
          0
        </span>
      </div>

      {/* Back to top (≥96%) */}
      <button
        type="button"
        aria-label="Voltar ao topo"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`pointer-events-auto h-14 w-14 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 ${showButton ? "flex" : "hidden"}`}
        style={{ border: "3px solid #3E3D3D" }}
      >
        <Icon name="arrow_upward" size={24} weight={400} className="text-[var(--accent)]" />
      </button>
    </div>
  );
}
