const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rawEmail = (
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_CONTACT_EMAIL) ||
  (typeof process !== "undefined" ? process.env?.VITE_CONTACT_EMAIL : undefined) ||
  ""
).trim();

export const brand = {
  name: "M Atlas",
  email: EMAIL_RE.test(rawEmail) ? rawEmail : "",
  phone: "9007 0740",
  phoneHref: "tel:+97690070740",
  address: {
    mn: "Улаанбаатар хот, Хан-Уул дүүрэг",
    en: "Khan-Uul District, Ulaanbaatar",
  },
  social: { facebook: "", instagram: "" },
};

export const hasUrl = (value) =>
  typeof value === "string" && /^https?:\/\//.test(value);
