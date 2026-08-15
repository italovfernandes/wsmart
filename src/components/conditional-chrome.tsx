"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { MovementMarkFixed } from "@/components/movement-mark-fixed";

/**
 * Chrome (footer + fixed scroll-progress mark) that is hidden on the "Monte o
 * seu" flow so the focus stays on the short form pages.
 */
export function ConditionalChrome() {
  const pathname = usePathname();
  const bare = pathname?.startsWith("/monte-o-seu");
  if (bare) return null;
  return (
    <>
      <SiteFooter />
      <MovementMarkFixed />
    </>
  );
}
