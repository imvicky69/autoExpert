"use client";

import Image from "next/image";
import { CheckCheck, Clock, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout";
import { ScrollReveal } from "@/components/motion";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

/**
 * Replaces the app-download section with a direct WhatsApp concierge booking showcase.
 */
export function WhatsAppBookingSection() {
  return (
    <section
      id="whatsapp-booking"
      aria-label="Instant WhatsApp Booking in Varanasi"
      className="py-section bg-background"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clean dual-card WhatsApp conversation & instant confirmation preview */}
          <ScrollReveal className="lg:col-span-6">
            <div className="relative mx-auto max-w-[460px] pt-2 pb-10 sm:pb-6">
              {/* Minimal phone UI frame */}
              <div className="relative rounded-[28px] border border-border bg-surface p-3 sm:mr-14">
                <div className="overflow-hidden rounded-[20px] border border-border bg-background">
                  {/* Chat header */}
                  <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">
                        AE
                      </span>
                      <div>
                        <p className="font-heading text-sm font-bold leading-tight text-foreground">
                          {siteConfig.shortName} Varanasi
                        </p>
                        <p className="flex items-center gap-1.5 text-[11px] text-muted">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                          Replies in minutes
                        </p>
                      </div>
                    </div>
                    <MessageCircle className="h-4 w-4 text-muted" aria-hidden="true" />
                  </div>

                  {/* Chat thread */}
                  <div className="space-y-3 p-4 text-xs leading-relaxed">
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-foreground px-3.5 py-2.5 text-background">
                      Hi, looking for a Scorpio-N or Brezza from Babatpur Airport tomorrow at 10:00 AM.
                    </div>

                    <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-border bg-surface px-3.5 py-2.5 text-foreground">
                      <p className="font-medium">
                        Both are available in Varanasi.
                      </p>
                      <p className="mt-1 text-muted">
                        Scorpio-N is ₹5,000/day and Brezza is ₹2,500/day. Share your Driving Licence &amp; Aadhaar photo here to lock your pickup.
                      </p>
                      <span className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-muted">
                        10:02 AM
                        <CheckCheck className="h-3 w-3 text-accent" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="ml-auto flex max-w-[75%] items-center gap-2 rounded-2xl rounded-br-sm border border-border bg-background px-3 py-2 text-foreground">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="truncate font-medium">
                        LBS Airport · VNS Arrivals
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping trip confirmation summary card */}
              <div className="relative z-10 mt-4 rounded-card border border-border bg-background p-4 sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[252px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Instant Booking
                  </span>
                  <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-medium text-foreground">
                    Verified KYC
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-button bg-surface p-1">
                    <Image
                      src="/images/fleet/scorpio-n.png"
                      alt="Mahindra Scorpio-N"
                      width={800}
                      height={480}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-bold text-foreground">
                      Mahindra Scorpio-N
                    </p>
                    <p className="text-xs font-semibold text-muted">
                      ₹5,000 <span className="font-normal">/ day</span>
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    24/7 Handover
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-accent" aria-hidden="true" />
                    Zero App Needed
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Editorial copy & direct WhatsApp action */}
          <ScrollReveal delay={0.08} className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Instant Concierge
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Book Directly on WhatsApp
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              No extra app to install or lengthy paperwork. Message our 24×7
              Pandeypur desk on WhatsApp to confirm live availability, complete
              minimal DL &amp; Aadhaar KYC in minutes, and pick up your car at
              Pandeypur, Babatpur Airport, or Cantt.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Minimal documentation
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Transparent security deposit
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  "Hi Auto Expert Self Drive, I want to check car availability in Varanasi."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-button bg-foreground px-6 text-base font-medium tracking-tight text-background transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href="#fleet"
                className="inline-flex h-12 items-center justify-center rounded-button border border-border bg-background px-6 text-base font-medium tracking-tight text-foreground transition-colors duration-150 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                View Daily Rates
              </a>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
