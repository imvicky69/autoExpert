"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Fleet", href: "/#fleet" },
  { label: "Varanasi Places", href: "/#locations" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Minimal footer with brand wordmark, Pandeypur 24x7 hub details, page links,
 * and a direct WhatsApp quick-quote input.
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
    <footer className="border-t border-border bg-background pt-12 pb-24 sm:pt-16 sm:pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand, Pandeypur 24x7 address & direct phone */}
          <div className="md:col-span-5">
            <Link
              href="/"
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
            </Link>

            <div className="mt-4 space-y-2 text-sm text-muted">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{siteConfig.contact.serviceAreas}</span>
              </p>
              <p>
                <a
                  href={siteConfig.contact.telHref}
                  className="inline-flex items-center gap-2 font-semibold tabular-nums text-foreground transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{siteConfig.contact.displayPhone} · {siteConfig.hours}</span>
                </a>
              </p>
            </div>

          </div>

          {/* Minimal navigation links */}
          <nav aria-label="Footer navigation" className="md:col-span-3">
            <p className="font-heading text-xs font-bold uppercase tracking-wider text-foreground">
              Explore
            </p>
            <ul className="mt-3 space-y-2.5 text-sm font-medium">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-muted transition-colors duration-150 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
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
              Enter your car choice or travel dates to message us at{" "}
              <span className="font-medium text-foreground">
                {siteConfig.contact.displayPhone}
              </span>
              .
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

        {/* Bottom legal & Xweet credit bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.name}
            </span>
            <span>Owner: {siteConfig.owner}</span>
          </div>

          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://xweet.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
            >
              Xweet
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
