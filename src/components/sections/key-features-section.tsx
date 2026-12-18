import Link from "next/link";
import { ArrowUpRight, FileCheck2, Headphones, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout";
import { ScrollReveal } from "@/components/motion";

const KEY_FEATURES = [
  {
    icon: ShieldCheck,
    title: "Sanitized & Serviced Fleet",
    description:
      "Every vehicle undergoes multi-point mechanical checks and cabin sanitization before handover.",
  },
  {
    icon: Headphones,
    title: "24×7 Pandeypur Hub",
    description:
      "Round-the-clock vehicle pickup, return, and roadside assistance across Varanasi at +91 93419 09911.",
  },
  {
    icon: FileCheck2,
    title: "Minimal Documentation",
    description:
      "Simple 2-document KYC via WhatsApp—just your Driving Licence and Aadhaar or Passport.",
  },
  {
    icon: MapPin,
    title: "Fair Security Deposit",
    description:
      "Refundable security deposits disclosed upfront with zero hidden fees and prompt return settlement.",
  },
] as const;

/**
 * Four-column feature strip highlighting Pandeypur 24x7 availability,
 * minimal documentation, and fair deposit policies.
 */
export function KeyFeaturesSection() {
  return (
    <section
      id="features"
      aria-label="Key Service Features"
      className="border-t border-border bg-background py-section"
    >
      <Container>
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Taking Care of Every Drive
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Key Features
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-muted">
                Built around reliability, clean cars, and 24×7 pickups from{" "}
                <span className="font-medium text-foreground">
                  Pandeypur, Varanasi
                </span>
                .
              </p>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-accent"
            >
              <span>About our policies &amp; founder</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title} delay={index * 0.06} yOffset={20}>
                <article className="flex h-full flex-col justify-between rounded-card border border-border bg-surface p-6 transition-colors duration-150 hover:border-foreground/20 hover:bg-surface-hover">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-border bg-background text-foreground">
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-heading text-lg font-bold tracking-tight text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
