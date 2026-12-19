const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://autoexpert.vercel.app";

export const siteConfig = {
  url: rawSiteUrl.replace(/\/+$/, ""),
  name: "Auto Expert Self Drive",
  shortName: "Auto Expert",
  owner: "Rahul Singh",
  location: "Varanasi",
  hubAddress: "Pandeypur, Varanasi, Uttar Pradesh",
  region: "Pandeypur, Varanasi · Open 24×7",
  hours: "Open 24 Hours · 7 Days a Week",
  description:
    "Auto Expert Self Drive offers well-maintained self-drive car rentals in Varanasi from our 24×7 Pandeypur hub. Minimal documentation, fair security deposits, and Babatpur Airport pickup starting at ₹2,000/day.",
  keywords: [
    "Auto Expert Self Drive",
    "Auto Expert Self Drive Varanasi",
    "Auto Expert Varanasi",
    "self-drive car rental in Varanasi",
    "self drive cars Varanasi",
    "car rental Pandeypur Varanasi",
    "Babatpur airport self drive car rental",
    "Varanasi Cantt car rental",
    "Rahul Singh Auto Expert Varanasi",
    "24x7 car rental Varanasi",
  ],
  locale: "en_IN",
  contact: {
    whatsappNumber: "919341909911",
    displayPhone: "+91 93419 09911",
    telHref: "tel:+919341909911",
    serviceAreas: "Pandeypur Hub (24×7) · Babatpur VNS Airport · Cantt · Lanka",
  },
} as const;

export const PICKUP_LOCATIONS = [
  "Pandeypur Hub (Open 24×7)",
  "Lal Bahadur Shastri Airport (Babatpur)",
  "Varanasi Cantt Railway Station",
  "Sigra / Assi Ghat / Lanka",
] as const;

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for Varanasi rental inquiries.
 */
export function buildWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hi Auto Expert Self Drive, I would like to book a self-drive car in Varanasi.";
  const text = encodeURIComponent(message?.trim() || defaultMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
