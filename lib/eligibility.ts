import type { Category, Sex } from "./types";

export type Modality = "outdoor" | "short-track";

const OUTDOOR: Record<Category, string[]> = {
  U12: ["60m","500m","1000m","2000m","60mH","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  U14: ["80m","150m","500m","1000m","3000m","80mH","220mH","1000mSC","2000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  U16: ["100m","300m","600m","1000m","3000m","100mH","300mH","1500mSC","3000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  U18: ["100m","200m","400m","800m","1500m","3000m","5000m","100mH","110mH","400mH","3000mSC","5000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  U20: ["100m","200m","400m","800m","1500m","3000m","5000m","100mH","110mH","400mH","3000mSC","5000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  U23: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","100mH","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  Senior: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","100mH","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  M35: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  M40: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  M45: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  M50: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  M55: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  M60: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  M65: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
  M70: ["100m","200m","400m","800m","1500m","3000m","5000m","10000m","110mH","400mH","3000mSC","10000mRW","LJ","HJ","TJ","PV","SP","DT","JT","HT"],
};

const SHORT_TRACK: Record<Category, string[]> = {
  U12: ["60m","500m","1000m","60mH","600m","LJ","HJ","TJ","PV","SP"],
  U14: ["60m","80m","500m","1000m","2000m","60mH","80mH","LJ","HJ","TJ","PV","SP"],
  U16: ["60m","300m","600m","1000m","3000m","60mH","LJ","HJ","TJ","PV","SP"],
  U18: ["60m","200m","400m","800m","1500m","3000m","60mH","LJ","HJ","TJ","PV","SP"],
  U20: ["60m","200m","400m","800m","1500m","3000m","60mH","LJ","HJ","TJ","PV","SP"],
  U23: ["60m","200m","400m","800m","1500m","3000m","60mH","LJ","HJ","TJ","PV","SP"],
  Senior: ["60m","200m","400m","800m","1500m","3000m","60mH","LJ","HJ","TJ","PV","SP"],
  M35: ["60m","200m","400m","800m","1500m","3000m","60mH","3000mRW","LJ","HJ","TJ","PV","SP"],
  M40: ["60m","200m","400m","800m","1500m","3000m","60mH","3000mRW","LJ","HJ","TJ","PV","SP"],
  M45: ["60m","200m","400m","800m","1500m","3000m","60mH","3000mRW","LJ","HJ","TJ","PV","SP"],
  M50: ["60m","200m","400m","800m","1500m","3000m","60mH","3000mRW","LJ","HJ","TJ","PV","SP"],
  M55: ["60m","200m","400m","800m","1500m","3000m","60mH","3000mRW","LJ","HJ","TJ","PV","SP"],
  M60: ["60m","200m","400m","800m","1500m","3000m","60mH","3000mRW","LJ","HJ","TJ","PV","SP"],
  M65: ["60m","200m","400m","800m","1500m","3000m","60mH","3000mRW","LJ","HJ","TJ","PV","SP"],
  M70: ["60m","200m","400m","800m","1500m","3000m","60mH","3000mRW","LJ","HJ","TJ","PV","SP"],
};

export function isEventAllowed(
  category: Category,
  sex: Sex,
  modality: Modality,
  eventId: string,
): boolean {
  let events = modality === "outdoor"
    ? OUTDOOR[category]
    : SHORT_TRACK[category];

  // Master outdoor track: pruebas específicas por edad y sexo.
  if (modality === "outdoor" && category.startsWith("M")) {
    const masterFlat = ["100m","200m","400m","800m","1500m","5000m","10000m"];
    const masterWalk = ["5000mRW"];

    let masterTrack = [...masterFlat, ...masterWalk];

    if (sex === "F") {
      if (category === "M35") masterTrack.push("100mH");
      else if (["M40","M45","M50","M55","M60","M65"].includes(category)) masterTrack.push("80mH");
      else if (category === "M70") masterTrack.push("80mH");

      if (["M35","M40","M45","M50"].includes(category)) masterTrack.push("400mH");
      else if (["M55","M60","M65"].includes(category)) masterTrack.push("300mH");
      else if (category === "M70") masterTrack.push("200mH");
      
      masterTrack.push("2000mSC");
    } else {
      if (["M35","M40","M45"].includes(category)) masterTrack.push("110mH");
      else if (["M50","M55","M60","M65"].includes(category)) masterTrack.push("100mH");
      else if (category === "M70") masterTrack.push("80mH");

      if (["M35","M40","M45","M50","M55"].includes(category)) masterTrack.push("400mH");
      else if (["M60","M65","M70"].includes(category)) masterTrack.push("300mH");

      if (["M35","M40","M45","M50","M55"].includes(category)) masterTrack.push("3000mSC");
      else masterTrack.push("2000mSC");
    }

    // Mantener los saltos y lanzamientos Master.
    const fieldEvents = ["LJ","HJ","TJ","PV","SP","DT","JT","HT"];
    events = [...masterTrack, ...fieldEvents];
  }

  if (!events?.includes(eventId)) return false;

  if (eventId === "100mH" && sex !== "F" && !category.startsWith("M")) return false;
  if (eventId === "110mH" && sex !== "M") return false;

  return true;
}

export function getAllowedEvents(
  category: Category,
  sex: Sex,
  modality: Modality,
  eventIds: string[],
): string[] {
  return eventIds.filter((eventId) =>
    isEventAllowed(category, sex, modality, eventId)
  );
}
