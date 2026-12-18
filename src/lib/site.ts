export const siteConfig = {
  name: "Auto Expert Self Drive",
  shortName: "Auto Expert",
  location: "Varanasi",
  region: "Varanasi, Uttar Pradesh",
  description:
    "Book well-maintained self-drive cars in Varanasi with transparent INR pricing, Babatpur Airport pickup, and 24/7 roadside support for city and outstation drives.",
  keywords: [
    "self-drive car rental Varanasi",
    "car rentals in Varanasi",
    "Auto Expert Self Drive",
    "Babatpur airport self drive car",
    "SUV rental Varanasi",
  ],
  locale: "en_IN",
  contact: {
    whatsappNumber: "919999999999",
    displayPhone: "+91 99999 99999",
    serviceAreas: "Babatpur VNS Airport · Varanasi Cantt · Assi & Lanka",
  },
} as const;

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for Varanasi rental inquiries.
 */
export function buildWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hi Auto Expert Self Drive, I would like to book a self-drive car in Varanasi.";
  const text = encodeURIComponent(message?.trim() || defaultMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
