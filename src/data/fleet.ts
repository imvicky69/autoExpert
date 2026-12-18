import type { FleetCategory, FleetVehicle } from "@/types";

export interface FleetCategoryOption {
  id: FleetCategory;
  label: string;
}

export const FLEET_CATEGORIES: readonly FleetCategoryOption[] = [
  { id: "all", label: "All Cars" },
  { id: "hatchback-sedan", label: "Hatchbacks & Sedans" },
  { id: "compact-suv", label: "Compact SUVs" },
  { id: "mpv-7seater", label: "7-Seater MPVs" },
  { id: "4x4-suv", label: "4×4 & Flagship SUVs" },
];

export const FLEET_VEHICLES: readonly FleetVehicle[] = [
  {
    id: "mahindra-scorpio-n",
    name: "Scorpio-N",
    brand: "Mahindra",
    category: "4x4-suv",
    bodyType: "Flagship SUV",
    seats: 7,
    dailyRateInr: 5000,
    image: "/images/fleet/scorpio-n.png",
    featured: true,
  },
  {
    id: "mahindra-thar-og",
    name: "Thar OG",
    brand: "Mahindra",
    category: "4x4-suv",
    bodyType: "4×4 Off-Road SUV",
    seats: 4,
    dailyRateInr: 4500,
    image: "/images/fleet/thar-og.png",
    featured: true,
  },
  {
    id: "tata-hexa",
    name: "Hexa",
    brand: "Tata",
    category: "mpv-7seater",
    bodyType: "7-Seater SUV",
    seats: 7,
    dailyRateInr: 3000,
    image: "/images/fleet/hexa.png",
  },
  {
    id: "maruti-ertiga",
    name: "Ertiga",
    brand: "Maruti Suzuki",
    category: "mpv-7seater",
    bodyType: "7-Seater MPV",
    seats: 7,
    dailyRateInr: 3000,
    image: "/images/fleet/ertiga.webp",
  },
  {
    id: "kia-carens",
    name: "Kia Carens",
    brand: "Kia",
    category: "mpv-7seater",
    bodyType: "7-Seater MPV",
    seats: 7,
    dailyRateInr: 3000,
    image: "/images/fleet/carens.png",
  },
  {
    id: "maruti-brezza",
    name: "Brezza",
    brand: "Maruti Suzuki",
    category: "compact-suv",
    bodyType: "Compact SUV",
    seats: 5,
    dailyRateInr: 2500,
    image: "/images/fleet/brezza.webp",
  },
  {
    id: "tata-punch",
    name: "Punch",
    brand: "Tata",
    category: "compact-suv",
    bodyType: "Compact SUV",
    seats: 5,
    dailyRateInr: 2000,
    image: "/images/fleet/punch.webp",
  },
  {
    id: "maruti-dzire",
    name: "Dzire",
    brand: "Maruti Suzuki",
    category: "hatchback-sedan",
    bodyType: "Compact Sedan",
    seats: 5,
    dailyRateInr: 2000,
    image: "/images/fleet/dzire.webp",
  },
  {
    id: "hyundai-aura",
    name: "Aura",
    brand: "Hyundai",
    category: "hatchback-sedan",
    bodyType: "Compact Sedan",
    seats: 5,
    dailyRateInr: 2000,
    image: "/images/fleet/aura.webp",
  },
  {
    id: "toyota-glanza",
    name: "Glanza",
    brand: "Toyota",
    category: "hatchback-sedan",
    bodyType: "Premium Hatchback",
    seats: 5,
    dailyRateInr: 2000,
    image: "/images/fleet/glanza.webp",
  },
];

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatInr(amount: number): string {
  return inrFormatter.format(amount);
}
