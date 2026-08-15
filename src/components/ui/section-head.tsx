import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { cn } from "./primitives";

/**
 * SectionHead — shared eyebrow + two-tone heading + optional lead, matching the
 * pattern used across the empreendimento pages.
 */
export function SectionHead({
  eyebrow,
  title,
  accent,
  sub,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  accent?: ReactNode;
  sub?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/55">
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={cn(
            "mt-4 font-normal leading-[1.12] tracking-[-0.02em]",
            align === "center" && "mx-auto",
          )}
          style={{ fontSize: "var(--fs-2xl)" }}
        >
          <span className="text-white">{title}</span>
          {accent && (
            <>
              {" "}
              <span className="text-[var(--accent)]">{accent}</span>
            </>
          )}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.1}>
          <p
            className={cn("mt-6 max-w-[62ch] text-white/70", align === "center" && "mx-auto")}
            style={{ fontSize: "var(--fs-md)", lineHeight: "var(--leading-md)" }}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
