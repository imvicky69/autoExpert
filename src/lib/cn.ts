export type ClassValue = string | number | boolean | null | undefined;

/**
 * Joins truthy class name values into a single space-separated string.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs
    .filter((value): value is string | number => {
      return typeof value === "string" ? value.trim().length > 0 : typeof value === "number";
    })
    .join(" ");
}
