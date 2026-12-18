import type { Metadata } from "next";
import { AboutPageContent } from "@/components/sections/about-page-content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — Pandeypur, Varanasi (24×7)",
  description: `Learn about ${siteConfig.name}, owned by ${siteConfig.owner} in Pandeypur, Varanasi. Open 24×7 with minimal documentation, transparent security deposits, and well-maintained self-drive cars.`,
};

export default function AboutPage() {
  return (
    <main>
      <AboutPageContent />
    </main>
  );
}
