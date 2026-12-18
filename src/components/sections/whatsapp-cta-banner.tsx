import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/layout";
import { ScrollReveal } from "@/components/motion";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

/**
 * High-contrast dark CTA banner linking directly to WhatsApp booking and the Contact page.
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
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Pandeypur, Varanasi · Open 24×7
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.5rem]">
                Drive Across <span className="text-accent">Varanasi</span> Today
              </h2>
              <p className="mt-4 text-sm leading-relaxed opacity-80 sm:text-base">
                Message us on WhatsApp or call{" "}
                <span className="font-semibold tabular-nums">
                  {siteConfig.contact.displayPhone}
                </span>{" "}
                to lock in your self-drive vehicle at our Pandeypur hub or
                Babatpur Airport.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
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
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-button border border-background/25 px-6 text-sm font-semibold text-background transition-colors duration-150 hover:bg-background/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:border-border dark:text-foreground dark:hover:bg-surface-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Form</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
