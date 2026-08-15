"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav } from "@/lib/site";
import { cn } from "@/components/ui/primitives";
import { ButtonLink, ArrowIcon } from "@/components/ui/button";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      // Hide on scroll down, reveal on scroll up; always show near the top.
      if (y < 16) setHidden(false);
      else if (y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the bar visible while the mobile menu is open.
  const isHidden = hidden && !open;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 will-change-transform transition-[transform,background-color,backdrop-filter] duration-300 ease-out",
        isHidden ? "-translate-y-full" : "translate-y-0",
        scrolled && !isHidden ? "bg-[var(--bg-page)]/80 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="flex h-[72px] w-full items-center justify-between px-[var(--space-gutter)]">
        {/* Logo — 40px tall, proportional width */}
        <Link href="/" className="flex items-center" aria-label="WSmart — início">
          <Image
            src="/brand/logo-wordmark.svg"
            alt="WSmart"
            width={144}
            height={64}
            priority
            className="h-10 w-auto"
          />
        </Link>

        {/* Desktop nav — right edge, 14px */}
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "text-sm text-white transition-colors hover:text-[var(--accent)]",
                isActive(item.href) ? "font-semibold" : "font-normal",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 -mr-2 flex h-10 w-10 items-center justify-center lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          <div className="flex flex-col gap-1.5">
            <span className={cn("h-0.5 w-5 bg-current transition-transform", open && "translate-y-2 rotate-45")} />
            <span className={cn("h-0.5 w-5 bg-current transition-opacity", open && "opacity-0")} />
            <span className={cn("h-0.5 w-5 bg-current transition-transform", open && "-translate-y-2 -rotate-45")} />
          </div>
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex h-[100dvh] flex-col justify-between bg-black lg:hidden"
          >
            {/* Logo — mirrors the navbar position */}
            <div className="flex h-[72px] shrink-0 items-center px-[var(--space-gutter)]">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center" aria-label="WSmart — início">
                <Image
                  src="/brand/logo-wordmark.svg"
                  alt="WSmart"
                  width={144}
                  height={64}
                  className="h-10 w-auto"
                />
              </Link>
            </div>

            <nav className="flex flex-col px-[var(--space-gutter)] pb-12">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "block py-3 text-2xl transition-colors",
                      isActive(item.href)
                        ? "font-medium text-white"
                        : "font-normal text-white/40 hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * nav.length }}
              >
                <ButtonLink
                  href="/monte-o-seu"
                  onClick={() => setOpen(false)}
                  className="mt-8 w-full"
                >
                  Montar o meu
                  <ArrowIcon />
                </ButtonLink>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
