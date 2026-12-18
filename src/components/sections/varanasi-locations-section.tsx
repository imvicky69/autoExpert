"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Car,
  Clock,
  MapPin,
  MessageCircle,
  ParkingCircle,
  X,
} from "lucide-react";
import { Container } from "@/components/layout";
import { AUTOMOTIVE_EASE, ScrollReveal } from "@/components/motion";
import { VARANASI_LOCATIONS } from "@/data/locations";
import { buildWhatsAppUrl } from "@/lib/site";
import type { VaranasiLocation } from "@/types";

/**
 * Minimal editorial grid highlighting top Varanasi destinations with interactive
 * "Know More" modal details tailored for self-drive visitors.
 */
export function VaranasiLocationsSection() {
  const [selectedLocation, setSelectedLocation] = useState<VaranasiLocation | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedLocation) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedLocation(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedLocation]);

  return (
    <section
      id="locations"
      aria-label="Top Locations in Varanasi"
      className="border-t border-border bg-background py-section"
    >
      <Container>
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Explore Kashi by Road
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
                Top Places in <span className="text-accent">Varanasi</span>
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-muted">
                From our 24×7 Pandeypur hub, every iconic ghat, temple, and
                heritage avenue in Varanasi is within a short self-drive.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-accent"
            >
              <span>Plan your route with us</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VARANASI_LOCATIONS.map((loc, index) => (
            <ScrollReveal
              key={loc.id}
              delay={Math.min(index * 0.05, 0.25)}
              yOffset={20}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors duration-150 hover:border-foreground/20 hover:bg-surface-hover">
                {/* Clean 4:3 landmark photograph */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
                  <Image
                    src={loc.image}
                    alt={`${loc.name}, Varanasi`}
                    width={960}
                    height={720}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                {/* Minimal editorial card content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
                      <span className="truncate">{loc.area}</span>
                      <span className="shrink-0 text-accent">
                        {loc.driveFromPandeypur}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-heading text-xl font-bold tracking-tight text-foreground">
                      {loc.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {loc.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-4">
                    <span className="text-xs font-medium text-muted">
                      {loc.subtitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedLocation(loc)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-button px-2.5 py-1.5 text-xs font-semibold text-foreground transition-colors duration-150 hover:bg-background hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <span>Know More</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>

      {/* Accessible "Know More" Modal */}
      <AnimatePresence>
        {selectedLocation ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedLocation(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-xs dark:bg-background/80"
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-modal-title"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }
              }
              transition={{ duration: 0.24, ease: AUTOMOTIVE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card border border-border bg-background"
            >
              <button
                type="button"
                onClick={() => setSelectedLocation(null)}
                aria-label="Close location details"
                className="absolute top-3.5 right-3.5 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background/95 text-foreground transition-colors hover:bg-surface"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
                <Image
                  src={selectedLocation.image}
                  alt={`${selectedLocation.name} in Varanasi`}
                  width={960}
                  height={720}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {selectedLocation.area}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {selectedLocation.driveFromPandeypur}
                  </span>
                </div>

                <h3
                  id="location-modal-title"
                  className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
                >
                  {selectedLocation.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {selectedLocation.detailedDescription}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-foreground">
                  {selectedLocation.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-button border border-border bg-surface p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground">
                      <ParkingCircle
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                      Self-Drive Parking Tip
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {selectedLocation.parkingTip}
                    </p>
                  </div>

                  <div className="rounded-button border border-border bg-surface p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground">
                      <Car className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Recommended Fleet
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {selectedLocation.recommendedCar}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    onClick={() => setSelectedLocation(null)}
                    className="inline-flex h-11 items-center gap-2 rounded-button bg-accent px-5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
                  >
                    <span>Book a Car for This Trip</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Auto Expert Self Drive, I want to book a self-drive car in Varanasi to visit ${selectedLocation.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-button border border-border bg-surface px-5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
