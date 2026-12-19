import type { Metadata } from "next";
import { FLEET_VEHICLES } from "@/data/fleet";
import { siteConfig } from "@/lib/site";

/**
 * Shared OpenGraph fields so route-level metadata preserves image, locale, and siteName.
 */
export function buildOpenGraph({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): NonNullable<Metadata["openGraph"]> {
  return {
    title,
    description,
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Premium Self-Drive Car Rentals in Varanasi`,
      },
    ],
  };
}

/**
 * Builds global WebSite + AutoRental (LocalBusiness) Schema.org JSON-LD
 * for Varanasi local SEO and branded Google Search recognition.
 */
export function buildAutoRentalJsonLd() {
  const baseUrl = siteConfig.url;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        name: siteConfig.name,
        alternateName: ["Auto Expert", "Auto Expert Self Drive Varanasi"],
        url: baseUrl,
        inLanguage: "en-IN",
      },
      {
        "@type": "AutoRental",
        "@id": `${baseUrl}/#business`,
        name: siteConfig.name,
        alternateName: ["Auto Expert", "Auto Expert Self Drive Varanasi"],
        description: siteConfig.description,
        url: baseUrl,
        telephone: "+91-93419-09911",
        priceRange: "₹2,000 - ₹5,000",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI, Bank Transfer",
        image: `${baseUrl}/og-image.png`,
        logo: `${baseUrl}/logo.png`,
        founder: {
          "@type": "Person",
          name: siteConfig.owner,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Pandeypur",
          addressLocality: "Varanasi",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Varanasi" },
          { "@type": "Place", name: "Pandeypur, Varanasi" },
          { "@type": "Airport", name: "Lal Bahadur Shastri International Airport (VNS)" },
          { "@type": "Place", name: "Varanasi Cantt" },
          { "@type": "Place", name: "Sarnath" },
          { "@type": "Place", name: "Assi Ghat" },
          { "@type": "Place", name: "Banaras Hindu University (BHU), Lanka" },
          { "@type": "Place", name: "Namo Ghat" },
          { "@type": "Place", name: "Godowlia & Kashi Vishwanath" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-93419-09911",
          contactType: "reservations",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Self-Drive Fleet in Varanasi",
          itemListElement: FLEET_VEHICLES.map((vehicle) => ({
            "@type": "Offer",
            priceCurrency: "INR",
            price: String(vehicle.dailyRateInr),
            itemOffered: {
              "@type": "Car",
              name: `${vehicle.brand} ${vehicle.name}`,
              brand: {
                "@type": "Brand",
                name: vehicle.brand,
              },
              seatingCapacity: vehicle.seats,
              bodyType: vehicle.bodyType,
              image: `${baseUrl}${vehicle.image}`,
            },
          })),
        },
      },
    ],
  };
}

/**
 * Builds BreadcrumbList JSON-LD for subpages.
 */
export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/**
 * Builds FAQPage JSON-LD matching the visible FAQs on the About page.
 */
export function buildAboutFaqJsonLd() {
  const faqs = [
    {
      question: "What documents are required to rent a self-drive car?",
      answer:
        "We keep documentation minimal: you only need a valid original Indian Driving Licence and a government photo ID (Aadhaar Card or Passport). You can share photos on WhatsApp ahead of time so your car is ready when you arrive.",
    },
    {
      question: "How does the security deposit work?",
      answer:
        "A modest refundable security deposit is collected at vehicle handover depending on the car category (sedan/hatchback vs. SUV/4×4). The exact amount is shared upfront before confirmation and refunded promptly upon safe return of the vehicle.",
    },
    {
      question: "Are you really open 24×7 in Pandeypur, Varanasi?",
      answer:
        "Yes. Our Pandeypur base operates 24 hours a day, 7 days a week—including late-night and early-morning Babatpur Airport and Varanasi Cantt handovers with prior WhatsApp or phone confirmation.",
    },
    {
      question: "Can I take the car for outstation trips from Varanasi?",
      answer:
        "Yes, our vehicles are available for both local Varanasi drives (Sarnath, Assi Ghat, Cantt, BHU) and outstation routes such as Prayagraj, Ayodhya, Lucknow, and Bodh Gaya. Simply mention your route when booking.",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
