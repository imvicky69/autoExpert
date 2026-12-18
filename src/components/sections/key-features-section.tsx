import { FileCheck2, Headphones, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout";
import { ScrollReveal } from "@/components/motion";

const KEY_FEATURES = [
  {
    icon: ShieldCheck,
    title: "Sanitized & Serviced Fleet",
    description:
      "Every vehicle undergoes a multi-point safety inspection and interior sanitization before handover.",
  },
  {
    icon: Headphones,
    title: "24/7 Varanasi Support",
    description:
      "Direct WhatsApp and phone assistance around the clock for city drives and highway routes.",
  },
  {
    icon: MapPin,
    title: "Airport & City Pickups",
    description:
      "Convenient handovers at Babatpur VNS Airport, Varanasi Cantt Junction, Sigra, and Lanka.",
  },
  {
    icon: FileCheck2,
    title: "Transparent INR Pricing",
    description:
      "Clear daily tariffs starting at ₹2,000 with instant WhatsApp KYC and zero hidden surprises.",
  },
] as const;

/**
 * Four-column feature strip highlighting Varanasi self-drive reliability and service.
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
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Taking Care of Every Drive
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Key Features
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-muted">
              Built around reliability, clean cars, and hassle-free pickups
              across <span className="font-medium text-foreground">Varanasi</span>.
            </p>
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
