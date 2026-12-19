import type { Metadata } from "next";
import {
  FleetSection,
  HeroSection,
  KeyFeaturesSection,
  VaranasiLocationsSection,
  WhatsAppBookingSection,
  WhatsAppCtaBanner,
} from "@/components/sections";
import { buildOpenGraph } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: buildOpenGraph({
    title: `${siteConfig.name} — Car Rentals in ${siteConfig.location}`,
    description: siteConfig.description,
    path: "/",
  }),
};

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <WhatsAppBookingSection />
      <FleetSection />
      <VaranasiLocationsSection />
      <KeyFeaturesSection />
      <WhatsAppCtaBanner />
    </main>
  );
}
