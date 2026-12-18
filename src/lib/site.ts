export const siteConfig = {
  name: "Auto Expert Self Drive",
  shortName: "Auto Expert",
  owner: "Rahul Singh",
  location: "Varanasi",
  hubAddress: "Pandeypur, Varanasi, Uttar Pradesh",
  region: "Pandeypur, Varanasi · Open 24×7",
  hours: "Open 24 Hours · 7 Days a Week",
  description:
    "Book well-maintained self-drive cars in Varanasi from our 24/7 Pandeypur hub with minimal documentation, transparent security deposits, and Babatpur Airport pickup.",
  keywords: [
    "self-drive car rental Varanasi",
    "car rentals in Pandeypur Varanasi",
    "Auto Expert Self Drive",
    "Rahul Singh Auto Expert Varanasi",
    "Babatpur airport self drive car",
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
