import { MessageCircle } from "lucide-react";
import { Container } from "@/components/layout";
import { ScrollReveal } from "@/components/motion";
import { buildWhatsAppUrl } from "@/lib/site";

/**
 * High-contrast dark CTA banner linking directly to WhatsApp booking.
 */
export function WhatsAppCtaBanner() {
  return (
    <section
      id="contact"
      aria-label="Book on WhatsApp"
      className="pb-section bg-background"
    >
      <Container>
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-card border border-border bg-foreground px-6 py-12 text-center text-background sm:px-12 sm:py-16 dark:bg-surface dark:text-foreground">
            {/* Subtle monochrome geometric ring accents */}
            <svg
              viewBox="0 0 800 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
            >
              <circle cx="680" cy="240" r="180" stroke="currentColor" strokeWidth="1" />
              <circle cx="680" cy="240" r="110" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="120" cy="70" r="130" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="relative z-10 mx-auto max-w-xl">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.5rem]">
                Drive Across <span className="text-accent">Varanasi</span> Today
              </h2>
              <p className="mt-4 text-sm leading-relaxed opacity-80 sm:text-base">
                Message us on WhatsApp to check live availability for your dates
                and pick up your car at Babatpur Airport or Varanasi Cantt.
              </p>

              <div className="mt-8 flex justify-center">
                <a
                  href={buildWhatsAppUrl(
                    "Hi Auto Expert Self Drive, I'd like to book a self-drive car in Varanasi today."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-button bg-background px-6 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-accent dark:text-accent-foreground dark:hover:bg-accent-hover"
                >
                  <MessageCircle className="h-4 w-4 text-accent dark:text-accent-foreground" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
