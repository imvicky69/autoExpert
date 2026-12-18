"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AUTOMOTIVE_EASE } from "@/components/motion";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

/**
 * Persistent floating WhatsApp contact pill anchored across all pages.
 */
export function FloatingWhatsApp() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={buildWhatsAppUrl(
        "Hi Auto Expert Self Drive Varanasi, I would like to book a self-drive car."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${siteConfig.name} (${siteConfig.contact.displayPhone})`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.4, ease: AUTOMOTIVE_EASE }}
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2.5 rounded-full border border-border/20 bg-foreground px-3.5 text-sm font-semibold text-background transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:right-6 sm:bottom-6 sm:px-5"
    >
      <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5 text-whatsapp"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.703-.641-3-1.297-4.953-4.328-5.109-4.531-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.672.516.25.609.844 2.078.922 2.234.078.156.125.328.031.531-.094.203-.156.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.313-.141.625.172.297.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.297.141.484.125.656-.078.188-.203.766-.891.969-1.203.203-.297.406-.25.688-.156.281.109 1.797.844 2.109 1 .297.156.5.234.578.359.078.125.078.734-.172 1.438z" />
        </svg>
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
