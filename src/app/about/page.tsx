import type { Metadata } from "next";
import { AboutPageContent } from "@/components/sections/about-page-content";
import { JsonLd } from "@/components/seo/json-ld";
import {
  buildAboutFaqJsonLd,
  buildBreadcrumbJsonLd,
  buildOpenGraph,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const aboutDescription = `About ${siteConfig.name}, owned by ${siteConfig.owner} in Pandeypur, Varanasi. Open 24×7 with minimal documentation, transparent security deposits, and well-maintained self-drive cars.`;

export const metadata: Metadata = {
  title: "About Us — Pandeypur, Varanasi (24×7)",
  description: aboutDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: buildOpenGraph({
    title: `About ${siteConfig.name} — Pandeypur, Varanasi (24×7)`,
    description: aboutDescription,
    path: "/about",
  }),
};

export default function AboutPage() {
  return (
    <main>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <JsonLd data={buildAboutFaqJsonLd()} />
      <AboutPageContent />
    </main>
  );
}
