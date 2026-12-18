import {
  FleetSection,
  FooterSection,
  HeroSection,
  KeyFeaturesSection,
  WhatsAppBookingSection,
  WhatsAppCtaBanner,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <WhatsAppBookingSection />
        <FleetSection />
        <KeyFeaturesSection />
        <WhatsAppCtaBanner />
      </main>
      <FooterSection />
    </>
  );
}
