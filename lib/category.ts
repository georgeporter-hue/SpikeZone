import type { Category } from "./types";

export function getCategory(
  birthDate: string,
  seasonYear = new Date().getFullYear()
): Category {
  const birthYear = new Date(birthDate).getFullYear();
  const age = seasonYear - birthYear;

  if (age <= 11) return "U12";
  if (age <= 13) return "U14";
  if (age <= 15) return "U16";
  if (age <= 17) return "U18";
  if (age <= 19) return "U20";
  if (age <= 22) return "U23";
  if (age <= 34) return "Senior";
  if (age <= 39) return "M35";
  if (age <= 44) return "M40";
  if (age <= 49) return "M45";
  if (age <= 54) return "M50";
  if (age <= 59) return "M55";
  if (age <= 64) return "M60";
  if (age <= 69) return "M65";
  if (age <= 74) return "M70";

  throw new Error("SpikeZone todavía no admite categorías superiores a M70.");
}
