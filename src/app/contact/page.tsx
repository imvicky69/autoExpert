import type { Metadata } from "next";
import { ContactPageContent } from "@/components/sections/contact-page-content";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd, buildOpenGraph } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const contactDescription = `Contact ${siteConfig.name} in Pandeypur, Varanasi (open 24×7). Call ${siteConfig.contact.displayPhone} or submit a quick WhatsApp car rental inquiry.`;

export const metadata: Metadata = {
  title: "Contact & WhatsApp Booking — Varanasi",
  description: contactDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: buildOpenGraph({
    title: `Contact ${siteConfig.name} — Book in Varanasi (${siteConfig.contact.displayPhone})`,
    description: contactDescription,
    path: "/contact",
  }),
};

export default function ContactPage() {
  return (
    <main>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactPageContent />
    </main>
  );
}
