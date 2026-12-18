"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/layout";
import { AUTOMOTIVE_EASE, ScrollReveal } from "@/components/motion";
import { cn } from "@/lib/cn";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

const SERVICE_PILLARS = [
  {
    icon: Clock,
    eyebrow: "Always Available",
    title: "24×7 Pandeypur Operations",
    description:
      "Whether your flight lands at Babatpur after midnight or your train arrives at Varanasi Cantt at dawn, our Pandeypur hub operates 24/7 for prompt vehicle handover and returns.",
  },
  {
    icon: FileCheck2,
    eyebrow: "Zero Paperwork Hassle",
    title: "Minimal Documentation",
    description:
      "No lengthy office forms or physical bundles. Share a clear photo of your valid Driving Licence and Aadhaar Card (or Passport) on WhatsApp for quick pre-pickup verification.",
  },
  {
    icon: Wallet,
    eyebrow: "Upfront & Fair",
    title: "Transparent Security Deposit",
    description:
      "Every booking comes with a clearly stated refundable security deposit upfront—no surprise deductions. Deposits are refunded promptly after a quick return check.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Fleet Standards",
    title: "Mechanically Inspected Cars",
    description:
      "From Tata Punch and Maruti Dzire to Mahindra Scorpio-N and Thar OG, every vehicle undergoes regular servicing, tyre checks, AC checks, and cabin sanitization.",
  },
] as const;

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Car",
    description:
      "Pick from our 10 well-maintained sedans, compact SUVs, 7-seater MPVs, or 4×4 SUVs starting at ₹2,000/day.",
  },
  {
    step: "02",
    title: "Share Minimal KYC",
    description:
      "Send your Driving Licence and Aadhaar Card on WhatsApp (+91 93419 09911) along with your pickup time.",
  },
  {
    step: "03",
    title: "Pick Up 24×7 in Pandeypur",
    description:
      "Collect your keys from our Pandeypur hub anytime, or request scheduled handover at Babatpur Airport or Cantt.",
  },
] as const;

const FAQS = [
  {
    question: "What documents are required to rent a self-drive car?",
    answer:
      "We keep documentation minimal: you only need a valid original Indian Driving Licence and a government photo ID (Aadhaar Card or Passport). You can share photos on WhatsApp ahead of time so your car is ready when you arrive.",
  },
  {
    question: "How does the security deposit work?",
    answer:
      "A modest refundable security deposit is collected at vehicle handover depending on the car category (sedan/hatchback vs. SUV/4×4). The exact amount is shared upfront before confirmation and refunded promptly upon safe return of the vehicle.",
  },
  {
    question: "Are you really open 24×7 in Pandeypur, Varanasi?",
    answer:
      "Yes. Our Pandeypur base operates 24 hours a day, 7 days a week—including late-night and early-morning Babatpur Airport and Varanasi Cantt handovers with prior WhatsApp or phone confirmation.",
  },
  {
    question: "Can I take the car for outstation trips from Varanasi?",
    answer:
      "Yes, our vehicles are available for both local Varanasi drives (Sarnath, Assi Ghat, Cantt, BHU) and outstation routes such as Prayagraj, Ayodhya, Lucknow, and Bodh Gaya. Simply mention your route when booking.",
  },
] as const;

/**
 * Detailed About page covering service standards, Rahul Singh (Owner),
 * 24x7 Pandeypur hub, minimal documentation, and security deposit transparency.
 */
export function AboutPageContent() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Page Hero */}
      <section className="border-b border-border bg-background py-14 sm:py-20">
        <Container>
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium tracking-wide text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>{siteConfig.region}</span>
              </div>
              <h1 className="font-heading text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Reliable Self-Drive Mobility Across{" "}
                <span className="text-accent">Varanasi</span>, 24×7
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                Auto Expert Self Drive delivers clean, precision-maintained
                Indian cars from our 24/7 Pandeypur hub—built on honest INR
                pricing, minimal documentation, and personal accountability.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Owner Section: Rahul Singh + Portrait Placeholder */}
      <section aria-label="Founder and Ownership" className="py-section bg-background">
        <Container>
          <ScrollReveal>
            <div className="grid grid-cols-1 items-center gap-10 rounded-card border border-border bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
              {/* Owner Portrait */}
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[360px] overflow-hidden rounded-card border border-border bg-background">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                    <Image
                      src="/owner.jpeg"
                      alt={`${siteConfig.owner}, Founder and Owner of ${siteConfig.name} in Varanasi`}
                      width={960}
                      height={1280}
                      priority
                      className="h-full w-full object-cover object-bottom"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3.5">
                    <div>
                      <p className="font-heading text-base font-bold text-foreground">
                        {siteConfig.owner}
                      </p>
                      <p className="text-xs font-medium text-muted">
                        Founder &amp; Owner · Varanasi
                      </p>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Owner Story & Commitment */}
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Leadership &amp; Standards
                </p>
                <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Personally Backed by {siteConfig.owner}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Auto Expert Self Drive was established in Varanasi by{" "}
                  <span className="font-semibold text-foreground">
                    {siteConfig.owner}
                  </span>{" "}
                  with a straightforward standard: travellers and locals deserve
                  mechanically sound, spotless self-drive vehicles without broker
                  markups, complicated paperwork, or opaque security deposit
                  rules.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Every car in our fleet—from fuel-efficient Hyundai Aura and
                  Tata Punch models to family 7-seaters and flagship Mahindra
                  SUVs—is personally overseen for service intervals, cabin
                  hygiene, and punctual delivery at any hour.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-button border border-border bg-background p-4">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Primary Hub
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-foreground">
                        {siteConfig.hubAddress}
                      </p>
                    </div>
                  </div>
                  <a
                    href={siteConfig.contact.telHref}
                    className="flex items-start gap-3 rounded-button border border-border bg-background p-4 transition-colors hover:border-foreground/30"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Direct Desk (24×7)
                      </p>
                      <p className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">
                        {siteConfig.contact.displayPhone}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Service Standards, Minimal Documentation & Security Deposits */}
      <section
        aria-label="Service Standards and Policies"
        className="border-t border-border bg-background py-section"
      >
        <Container>
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Why Drivers Trust Us
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Built for Effortless Self-Drive Rentals
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-muted">
                Every policy is designed to get you on the road faster—with full
                clarity on documentation, pricing, and 24/7 support in Pandeypur
                and across Varanasi.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICE_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.title} delay={index * 0.06} yOffset={20}>
                  <article className="flex h-full flex-col justify-between rounded-card border border-border bg-surface p-7 transition-colors duration-150 hover:border-foreground/20">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-border bg-background">
                          <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                          {pillar.eyebrow}
                        </span>
                      </div>
                      <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Pandeypur 24x7 Hub & 3-Step Rental Process */}
      <section
        aria-label="Pandeypur 24x7 Hub and Rental Process"
        className="border-t border-border bg-background py-section"
      >
        <Container>
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Pandeypur, Varanasi · 24×7
                </p>
                <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  From Inquiry to Keys in 3 Steps
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Conveniently located in Pandeypur with quick access to Babatpur
                Airport, Cantt Junction, Sarnath, and central Varanasi.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {HOW_IT_WORKS.map((item, index) => (
              <ScrollReveal key={item.step} delay={index * 0.07} yOffset={18}>
                <article className="h-full rounded-card border border-border bg-surface p-7">
                  <span className="font-heading text-2xl font-extrabold text-accent">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Checklist summary */}
          <ScrollReveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-card border border-border bg-background p-6 sm:px-8">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground">
                <span className="inline-flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  Valid Driving Licence
                </span>
                <span className="inline-flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  Aadhaar / Passport
                </span>
                <span className="inline-flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  Refundable Security Deposit
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center gap-2 rounded-button bg-accent px-4 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  <span>Book Now</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    "Hi Rahul ji, I want to know more about renting a self-drive car from Pandeypur, Varanasi."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-button border border-border bg-surface px-4 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover"
                >
                  <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Frequently Asked Questions */}
      <section aria-label="Rental FAQs" className="border-t border-border bg-background py-section">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Quick Answers
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground">
                Rental FAQs
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Clear details on KYC, refundable security deposits, and 24×7
                pickup support from our Pandeypur, Varanasi hub.
              </p>
            </ScrollReveal>

            <div className="space-y-3 lg:col-span-8">
              {FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="rounded-card border border-border bg-surface"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-heading text-base font-bold text-foreground">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted transition-transform duration-200",
                          isOpen && "rotate-180 text-foreground"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: AUTOMOTIVE_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-border/70 px-6 pt-4 pb-5 text-sm leading-relaxed text-muted">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
