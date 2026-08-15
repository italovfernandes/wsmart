import type { CSSProperties } from "react";
import { cn } from "./primitives";

/**
 * Icon — Material Symbols Outlined (self-hosted via the `material-symbols`
 * package; font CSS imported once in layout.tsx). Exposes the variable axes
 * FILL / wght / GRAD / opsz. Example: <Icon name="location_on" fill={1} weight={100} size={52} />
 */
export function Icon({
  name,
  fill = 0,
  weight = 400,
  grade = 0,
  opsz = 24,
  size,
  className,
  style,
}: {
  name: string;
  fill?: 0 | 1;
  weight?: number;
  grade?: number;
  opsz?: number;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden
      className={cn("material-symbols-outlined select-none leading-none", className)}
      style={{
        fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opsz}`,
        fontSize: size ?? opsz,
        ...style,
      }}
    >
      {name}
    </span>
  );
}
