import type { Metadata } from "next";
import { ContactPageContent } from "@/components/sections/contact-page-content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & WhatsApp Booking — Varanasi",
  description: `Contact ${siteConfig.name} in Pandeypur, Varanasi (open 24×7). Call ${siteConfig.contact.displayPhone} or submit a quick WhatsApp car rental inquiry.`,
};

export default function ContactPage() {
  return (
    <main>
      <ContactPageContent />
    </main>
  );
}
