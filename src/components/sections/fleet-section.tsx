"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Users } from "lucide-react";
import { Container } from "@/components/layout";
import { AUTOMOTIVE_EASE, ScrollReveal } from "@/components/motion";
import {
  FLEET_CATEGORIES,
  FLEET_VEHICLES,
  formatInr,
} from "@/data/fleet";
import { cn } from "@/lib/cn";
import { buildWhatsAppUrl } from "@/lib/site";
import type { FleetCategory, FleetVehicle } from "@/types";

function VehicleCard({
  vehicle,
  featuredLayout,
}: {
  vehicle: FleetVehicle;
  featuredLayout?: boolean;
}) {
  const bookingUrl = buildWhatsAppUrl(
    `Hi Auto Expert Self Drive, I would like to book the ${vehicle.brand} ${vehicle.name} (${formatInr(vehicle.dailyRateInr)}/day) in Varanasi.`
  );

  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between rounded-card border border-border bg-surface p-5 transition-colors duration-150 hover:border-foreground/20 hover:bg-surface-hover sm:p-6",
        featuredLayout && "lg:p-7"
      )}
    >
      {/* Top metadata row */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            {vehicle.brand}
          </p>
          <h3
            className={cn(
              "mt-1 font-heading font-bold tracking-tight text-foreground",
              featuredLayout ? "text-xl sm:text-2xl" : "text-lg"
            )}
          >
            {vehicle.name}
          </h3>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted">
          <Users className="h-3 w-3" aria-hidden="true" />
          {vehicle.seats} Seats
        </span>
      </div>

      {/* Vehicle studio cutout */}
      <div
        className={cn(
          "relative my-4 flex items-center justify-center overflow-hidden",
          featuredLayout ? "aspect-[16/9]" : "aspect-[5/3]"
        )}
      >
        <Image
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.name} self-drive car in Varanasi`}
          width={800}
          height={480}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Bottom pricing & WhatsApp book action */}
      <div className="flex items-end justify-between gap-3 border-t border-border/80 pt-4">
        <div>
          <p className="text-[11px] font-medium text-muted">
            {vehicle.bodyType}
          </p>
          <p className="mt-0.5 font-heading text-xl font-extrabold tracking-tight tabular-nums text-foreground">
            {formatInr(vehicle.dailyRateInr)}
            <span className="text-xs font-medium text-muted"> / day</span>
          </p>
        </div>

        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Book ${vehicle.brand} ${vehicle.name} on WhatsApp`}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-button bg-background px-3.5 text-xs font-semibold text-foreground ring-1 ring-border transition-colors duration-150 hover:bg-accent hover:text-accent-foreground hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span>Book</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

/**
 * Self-drive vehicle fleet showcase for Varanasi with interactive category filtering
 * and transparent INR daily tariffs.
 */
export function FleetSection() {
  const [activeCategory, setActiveCategory] = useState<FleetCategory>("all");
  const prefersReducedMotion = useReducedMotion();

  const filteredVehicles =
    activeCategory === "all"
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === activeCategory);

  const isAllView = activeCategory === "all";

  return (
    <section
      id="fleet"
      aria-label="Our Varanasi Vehicle Fleet"
      className="border-t border-border bg-background py-section"
    >
      <Container>
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Transparent Daily Rates
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
              Our Vehicle Fleet
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-muted">
              Choose from fuel-efficient sedans, compact city crossovers,
              spacious 7-seaters, and rugged SUVs—all sanitized and ready across
              Varanasi.
            </p>
          </div>
        </ScrollReveal>

        {/* Category filter pills */}
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {FLEET_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "relative cursor-pointer rounded-button px-4 py-2 text-xs font-semibold tracking-tight transition-colors duration-150 sm:text-sm",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isSelected
                    ? "text-background"
                    : "border border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : "fleet-filter-active-pill"
                    }
                    transition={{ duration: 0.25, ease: AUTOMOTIVE_EASE }}
                    className="absolute inset-0 rounded-button bg-foreground"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Fleet Grid: symmetrical 2 + 4 + 4 layout in "All", 2 or 3 cols when filtered */}
        {isAllView ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {filteredVehicles.map((vehicle, index) => {
              const isFeatured = Boolean(vehicle.featured);
              return (
                <ScrollReveal
                  key={vehicle.id}
                  delay={Math.min(index * 0.04, 0.25)}
                  yOffset={18}
                  className={cn(
                    isFeatured ? "lg:col-span-6" : "lg:col-span-3"
                  )}
                >
                  <VehicleCard vehicle={vehicle} featuredLayout={isFeatured} />
                </ScrollReveal>
              );
            })}
          </div>
        ) : (
          <div
            className={cn(
              "mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2",
              filteredVehicles.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
            )}
          >
            {filteredVehicles.map((vehicle, index) => (
              <ScrollReveal
                key={vehicle.id}
                delay={index * 0.05}
                yOffset={18}
              >
                <VehicleCard
                  vehicle={vehicle}
                  featuredLayout={filteredVehicles.length === 2}
                />
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Bottom fleet inquiry action */}
        <ScrollReveal delay={0.12}>
          <div className="mt-10 flex justify-center">
            <a
              href={buildWhatsAppUrl(
                "Hi Auto Expert Self Drive, please share weekly/outstation rates for Varanasi."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-button border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span>Request Multi-Day &amp; Outstation Rates ({FLEET_VEHICLES.length} models)</span>
              <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
