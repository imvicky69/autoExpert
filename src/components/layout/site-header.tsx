"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { AUTOMOTIVE_EASE } from "@/components/motion";
import { cn } from "@/lib/cn";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Fleet", href: "/#fleet" },
  { label: "Locations", href: "/#locations" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Shared responsive top navigation bar with official wordmark, desktop links,
 * and a mobile hamburger trigger that opens a slide-over side overlay drawer.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname === `${href}/`;
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-xs">
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            onClick={() => setDrawerOpen(false)}
            className="inline-flex shrink-0 items-center rounded-button focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <Image
              src="/logo.png"
              alt={siteConfig.name}
              width={2048}
              height={683}
              priority
              className="h-9 w-auto object-contain sm:h-11 dark:invert dark:hue-rotate-180"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isActiveRoute(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors duration-150",
                    active
                      ? "font-semibold text-foreground"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.contact.telHref}
              className="hidden items-center gap-1.5 text-xs font-semibold tabular-nums text-muted transition-colors duration-150 hover:text-foreground lg:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{siteConfig.contact.displayPhone}</span>
            </a>

            <Link
              href="/contact"
              className="hidden h-9 items-center justify-center rounded-button bg-foreground px-4 text-sm font-medium tracking-tight text-background transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-button border border-border bg-surface text-foreground transition-colors duration-150 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Slide-over side overlay drawer (sibling to header so fixed viewport positioning is unconstrained) */}
      <AnimatePresence>
        {drawerOpen ? (
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 md:hidden"
          >
            {/* Backdrop scrim */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-foreground/55 backdrop-blur-xs dark:bg-background/80"
              aria-hidden="true"
            />

            {/* Sliding right panel */}
            <motion.aside
              initial={prefersReducedMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: "100%" }}
              transition={{ duration: 0.3, ease: AUTOMOTIVE_EASE }}
              className="fixed inset-y-0 right-0 flex w-[min(86vw,340px)] flex-col justify-between border-l border-border bg-background p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                  <Link
                    href="/"
                    onClick={() => setDrawerOpen(false)}
                    aria-label={`${siteConfig.name} home`}
                    className="inline-flex items-center"
                  >
                    <Image
                      src="/logo.png"
                      alt={siteConfig.name}
                      width={2048}
                      height={683}
                      className="h-8 w-auto object-contain dark:invert dark:hue-rotate-180"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-button border border-border bg-surface text-foreground transition-colors hover:bg-surface-hover"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile sections" className="mt-6 flex flex-col gap-1.5">
                  {NAV_LINKS.map((link) => {
                    const active = isActiveRoute(link.href);
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setDrawerOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-button px-3.5 py-3 text-base font-medium transition-colors duration-150",
                          active
                            ? "bg-surface font-semibold text-foreground"
                            : "text-muted hover:bg-surface hover:text-foreground"
                        )}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          className={cn(
                            "h-4 w-4",
                            active ? "text-accent" : "text-muted/60"
                          )}
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-3 border-t border-border pt-5">
                <div className="flex items-start gap-2 rounded-button bg-surface px-3.5 py-2.5 text-xs text-muted">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{siteConfig.region}</span>
                </div>

                <Link
                  href="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-button bg-accent px-4 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  <span>Book a Car</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={siteConfig.contact.telHref}
                    className="flex h-10 items-center justify-center gap-1.5 rounded-button border border-border bg-surface text-xs font-semibold text-foreground transition-colors hover:bg-surface-hover"
                  >
                    <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Call 24×7</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 items-center justify-center gap-1.5 rounded-button bg-foreground text-xs font-semibold text-background transition-opacity hover:opacity-90"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-whatsapp" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
