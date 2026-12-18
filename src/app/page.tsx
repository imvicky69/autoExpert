import {
  FleetSection,
  HeroSection,
  KeyFeaturesSection,
  VaranasiLocationsSection,
  WhatsAppBookingSection,
  WhatsAppCtaBanner,
} from "@/components/sections";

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
