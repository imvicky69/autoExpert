import type { VaranasiLocation } from "@/types";

export const VARANASI_LOCATIONS: readonly VaranasiLocation[] = [
  {
    id: "kashi-vishwanath",
    name: "Kashi Vishwanath",
    subtitle: "Sacred Jyotirlinga & Ganga Dwar Corridor",
    area: "Old Kashi · Godowlia Access",
    driveFromPandeypur: "~20 min from Pandeypur",
    shortDescription:
      "Visit the golden Jyotirlinga temple and the expansive Kashi Vishwanath Dham connecting directly to the Ganga.",
    detailedDescription:
      "One of India's most revered spiritual sites, Shri Kashi Vishwanath Temple links seamlessly to the riverfront via the Kashi Vishwanath Corridor. Ideal for early morning Mangala Aarti or evening darshan.",
    highlights: [
      "Direct corridor walkway from Gate 4 and Ganga Dwar",
      "Best visited early morning (4–7 AM) or post-8 PM",
      "Close proximity to Dashashwamedh Ghat & Godowlia",
    ],
    parkingTip:
      "Park comfortably at Maidagin (Town Hall) or Godowlia Multi-Level Parking, then take a short e-rickshaw or 6-minute walk to Gate 4.",
    recommendedCar: "Hyundai Aura or Tata Punch (easy city manoeuvring)",
    image: "/images/locations/kashi-vishwanath.jpg",
  },
  {
    id: "sarnath",
    name: "Sarnath",
    subtitle: "Dhamek Stupa & Buddhist Heritage",
    area: "North-East Varanasi",
    driveFromPandeypur: "~15 min from Pandeypur",
    shortDescription:
      "Drive along calm, tree-lined roads to the serene site where Lord Buddha delivered his first sermon.",
    detailedDescription:
      "Just a 15-minute self-drive from our 24×7 Pandeypur hub, Sarnath offers wide roads, tranquil monastic gardens, the towering Dhamek Stupa, and the Archaeological Museum housing the Ashoka Lion Capital.",
    highlights: [
      "Fastest heritage route from our Pandeypur pickup hub",
      "Dhamek Stupa, Chaukhandi Stupa & Mulagandhakuti Vihara",
      "Spacious parking zones right outside the monument complex",
    ],
    parkingTip:
      "Wide, smooth roads all the way from Pandeypur with dedicated tourist parking adjacent to the main archaeological park.",
    recommendedCar: "Maruti Suzuki Dzire or Toyota Glanza",
    image: "/images/locations/sarnath.jpg",
  },
  {
    id: "assi-ghat",
    name: "Assi Ghat",
    subtitle: "Subah-e-Banaras & Southern Riverfront",
    area: "Southern Varanasi · Lanka Side",
    driveFromPandeypur: "~25 min from Pandeypur",
    shortDescription:
      "Experience sunrise Ganga Aarti, riverside yoga, boat rides, and Banaras' lively café culture.",
    detailedDescription:
      "At the southern confluence of the Assi and Ganga rivers, Assi Ghat blends timeless morning rituals with easy road access, making it a favourite start point for sunrise boat tours and evening strolls.",
    highlights: [
      "Subah-e-Banaras classical music and sunrise Aarti at 5:30 AM",
      "Easy boat hire toward Dashashwamedh and Manikarnika",
      "Surrounded by iconic Banarasi cafés and BHU Lanka road",
    ],
    parkingTip:
      "Drive straight down toward Assi Crossing where dedicated four-wheeler parking bays sit steps away from the ghat promenade.",
    recommendedCar: "Maruti Suzuki Brezza or Kia Carens",
    image: "/images/locations/assi-ghat.jpg",
  },
  {
    id: "namo-ghat",
    name: "Namo Ghat",
    subtitle: "Modern Promenade & Namaste Sculptures",
    area: "Rajghat · Northern Riverfront",
    driveFromPandeypur: "~15 min from Pandeypur",
    shortDescription:
      "Varanasi's newest riverfront landmark featuring the iconic Namaste sculptures, wide walkways, and open parking.",
    detailedDescription:
      "Formerly Khidkiya Ghat, Namo Ghat is built for modern comfort with wide pedestrian decks, amphitheatres, floating CNG/boat jetties, and expansive parking right by the Ganga.",
    highlights: [
      "Iconic towering Namaste sculptures illuminated after sunset",
      "Clean, spacious boardwalks ideal for families and evening drives",
      "Direct road access without narrow old-city traffic",
    ],
    parkingTip:
      "One of the most car-friendly ghats in Varanasi—drive directly into the paved Namo Ghat parking plaza.",
    recommendedCar: "Mahindra Scorpio-N or Maruti Suzuki Ertiga",
    image: "/images/locations/namo-ghat.jpg",
  },
  {
    id: "bhu",
    name: "BHU Campus",
    subtitle: "New Vishwanath Mandir & Green Boulevards",
    area: "Lanka · Southern Varanasi",
    driveFromPandeypur: "~25 min from Pandeypur",
    shortDescription:
      "Cruise through Asia's largest residential university campus and visit the serene white-marble Vishwanath Temple.",
    detailedDescription:
      "Banaras Hindu University's 1,300-acre campus feels like a peaceful botanical retreat inside Varanasi. Drive effortlessly past the historic Lanka Gate to the towering New Vishwanath Temple and Bharat Kala Bhavan museum.",
    highlights: [
      "Wide, shaded avenues ideal for relaxed self-drive cruising",
      "77-metre tall Shri Vishwanath Mandir (Birla Temple) gardens",
      "Bharat Kala Bhavan art and heritage museum nearby",
    ],
    parkingTip:
      "Enter via Lanka Gate (Singhdwar); ample shaded car parking is available right next to the New Vishwanath Temple complex.",
    recommendedCar: "Mahindra Thar OG or Maruti Suzuki Brezza",
    image: "/images/locations/bhu.jpg",
  },
  {
    id: "godowlia-manikarnika",
    name: "Godowlia & Manikarnika",
    subtitle: "Old Kashi Silk Lanes & Ancient Ghats",
    area: "Central Heritage · Dashashwamedh",
    driveFromPandeypur: "~20 min from Pandeypur",
    shortDescription:
      "Explore the historic pulse of Godowlia Crossing, Banarasi saree markets, Dashashwamedh, and sacred Manikarnika Ghat.",
    detailedDescription:
      "Godowlia is the historic crossroads leading to Dashashwamedh Ghat's grand evening Ganga Aarti and ancient Manikarnika Ghat. Drive to the outer corridor hubs and soak in centuries of living Banarasi heritage on foot.",
    highlights: [
      "Gateway to Dashashwamedh evening Maha Aarti & Manikarnika Ghat",
      "Famous kachori, lassi, and heritage Banarasi silk lanes",
      "Best experienced at dusk with a river boat view",
    ],
    parkingTip:
      "Four-wheelers stop at Godowlia Multi-Level Parking or Benia Bagh Parking before pedestrian-only temple and ghat lanes begin.",
    recommendedCar: "Tata Punch or Maruti Suzuki Dzire",
    image: "/images/locations/godowlia-manikarnika.jpg",
  },
];
