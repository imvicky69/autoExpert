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
