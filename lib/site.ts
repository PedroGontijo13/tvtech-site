export const CONTACT_URL = "https://www.linkedin.com/in/pedro-gontijo-b08989204";

/** Tints the 3D city (hover on a sign, billboard, demo stage). Pass null to clear. */
export function tintCity(hex: string | null) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("city:tint", { detail: hex }));
}
