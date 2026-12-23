const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function cleanEmail(value: unknown): string {
  const email = cleanText(value, 160).toLowerCase();
  return EMAIL.test(email) ? email : "";
}

export function cleanPhone(value: unknown): string {
  return cleanText(value, 40);
}

export function cleanInstagram(value: unknown): string {
  let text = cleanText(value, 200);
  if (!text) return "";
  text = text.replace(/^https?:\/\/(www\.)?instagram\.com\//i, "");
  text = text.replace(/[/?#].*$/, "");
  text = text.replace(/^@+/, "");
  return text.slice(0, 80);
}

export function contactOrMissing(value: string): string {
  return value || "Not provided";
}

export function isHoneypotFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim() !== "";
}
