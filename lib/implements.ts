import type { Category, Sex } from "./types";

export type ImplementId = "SP" | "DT" | "JT" | "HT";

const MEN_WEIGHTS: Record<Category, Record<ImplementId, number>> = {
  U12: { SP: 2, DT: 0.6, JT: 0.4, HT: 2 },
  U14: { SP: 3, DT: 0.8, JT: 0.5, HT: 3 },
  U16: { SP: 4, DT: 1, JT: 0.6, HT: 4 },
  U18: { SP: 5, DT: 1.5, JT: 0.7, HT: 5 },
  U20: { SP: 6, DT: 1.75, JT: 0.8, HT: 6 },
  U23: { SP: 7.26, DT: 2, JT: 0.8, HT: 7.26 },
  Senior: { SP: 7.26, DT: 2, JT: 0.8, HT: 7.26 },
  M35: { SP: 7.26, DT: 2, JT: 0.8, HT: 7.26 },
  M40: { SP: 7.26, DT: 2, JT: 0.8, HT: 7.26 },
  M45: { SP: 7.26, DT: 2, JT: 0.8, HT: 7.26 },
  M50: { SP: 6, DT: 1.5, JT: 0.7, HT: 6 },
  M55: { SP: 6, DT: 1.5, JT: 0.7, HT: 6 },
  M60: { SP: 5, DT: 1, JT: 0.6, HT: 5 },
  M65: { SP: 5, DT: 1, JT: 0.6, HT: 5 },
  M70: { SP: 4, DT: 1, JT: 0.5, HT: 4 },
};

const WOMEN_WEIGHTS: Record<Category, Record<ImplementId, number>> = {
  U12: { SP: 2, DT: 0.6, JT: 0.4, HT: 2 },
  U14: { SP: 3, DT: 0.8, JT: 0.4, HT: 3 },
  U16: { SP: 3, DT: 0.8, JT: 0.5, HT: 3 },
  U18: { SP: 3, DT: 1, JT: 0.5, HT: 3 },
  U20: { SP: 4, DT: 1, JT: 0.6, HT: 4 },
  U23: { SP: 4, DT: 1, JT: 0.6, HT: 4 },
  Senior: { SP: 4, DT: 1, JT: 0.6, HT: 4 },
  M35: { SP: 4, DT: 1, JT: 0.6, HT: 4 },
  M40: { SP: 4, DT: 1, JT: 0.6, HT: 4 },
  M45: { SP: 4, DT: 1, JT: 0.6, HT: 4 },
  M50: { SP: 3, DT: 1, JT: 0.5, HT: 3 },
  M55: { SP: 3, DT: 1, JT: 0.5, HT: 3 },
  M60: { SP: 3, DT: 1, JT: 0.5, HT: 3 },
  M65: { SP: 3, DT: 1, JT: 0.5, HT: 3 },
  M70: { SP: 3, DT: 1, JT: 0.5, HT: 3 },
};

export function getImplementWeight(
  category: Category,
  sex: Sex,
  implement: ImplementId,
): number | null {
  const weights = sex === "M" ? MEN_WEIGHTS : WOMEN_WEIGHTS;
  return weights[category]?.[implement] ?? null;
}
