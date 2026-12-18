"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

const FOOTER_LINKS = [
  { label: "Home", href: "#" },
  { label: "WhatsApp Booking", href: "#whatsapp-booking" },
  { label: "Our Fleet", href: "#fleet" },
  { label: "Key Features", href: "#features" },
] as const;

/**
 * Minimal footer with brand wordmark, section links, and a direct WhatsApp quick-quote input.
 */
export function FooterSection() {
  const [note, setNote] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = note.trim()
      ? `Hi Auto Expert Self Drive Varanasi, inquiry: ${note.trim()}`
      : undefined;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="border-t border-border bg-background py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand & Varanasi service areas */}
          <div className="md:col-span-5">
            <a
              href="#"
              aria-label={`${siteConfig.name} home`}
              className="inline-flex items-center"
            >
              <Image
                src="/logo.png"
                alt={siteConfig.name}
                width={2048}
                height={683}
                className="h-9 w-auto object-contain dark:invert dark:hue-rotate-180"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.contact.serviceAreas}
            </p>
            <div className="mt-6 flex items-center gap-5 text-xs text-muted">
              <span>&copy; {new Date().getFullYear()} {siteConfig.name}</span>
              <span>Varanasi, UP</span>
            </div>
          </div>

          {/* Minimal links */}
          <nav aria-label="Footer navigation" className="md:col-span-3">
            <ul className="space-y-2.5 text-sm font-medium text-foreground">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-muted transition-colors duration-150 hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Direct WhatsApp quick inquiry */}
          <div className="md:col-span-4">
            <p className="font-heading text-sm font-bold text-foreground">
              Quick WhatsApp Inquiry
            </p>
            <p className="mt-1 text-xs text-muted">
              Enter your car choice or travel dates to message us instantly.
            </p>
            <form onSubmit={handleSubmit} className="mt-3.5 flex items-center gap-2">
              <label htmlFor="footer-whatsapp-note" className="sr-only">
                Car model or rental dates
              </label>
              <input
                id="footer-whatsapp-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Scorpio-N for 2 days"
                className="h-11 min-w-0 flex-1 rounded-button border border-border bg-surface px-3.5 text-sm text-foreground placeholder:text-muted focus:border-foreground focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send inquiry on WhatsApp"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-button bg-foreground text-background transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </Container>
    </footer>
  );
}
