export type ThemeMode = "light" | "dark";

export type FleetCategory =
  | "all"
  | "hatchback-sedan"
  | "compact-suv"
  | "mpv-7seater"
  | "4x4-suv";

export interface FleetVehicle {
  id: string;
  name: string;
  brand: string;
  category: Exclude<FleetCategory, "all">;
  bodyType: string;
  seats: number;
  dailyRateInr: number;
  image: string;
  featured?: boolean;
}

export interface VaranasiLocation {
  id: string;
  name: string;
  subtitle: string;
  area: string;
  driveFromPandeypur: string;
  shortDescription: string;
  detailedDescription: string;
  highlights: readonly string[];
  parkingTip: string;
  recommendedCar: string;
  image: string;
}
