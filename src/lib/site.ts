export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.yukselteknikproje.com").replace(/\/$/, "");

/** Set NEXT_PUBLIC_ALLOW_INDEXING=true in production once real content replaces placeholders. */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

export const sectionIds = {
  about: "company",
  projects: "projects",
  categories: "sectors",
  services: "services",
  principles: "principles",
  experience: "experience",
  references: "references",
  contact: "contact",
} as const;

export const companyLinks = {
  linkedinFounder: "https://www.linkedin.com/in/kubilay-y%C3%BCksel-817240140/",
  linkedinVanity: "kubilay-yüksel-817240140",
} as const;

export const contactConfig: {
  address: { tr: string; en: string } | null;
  phoneDisplay: string | null;
  phoneHref: string | null;
  email: string | null;
  whatsappDigits: string | null;
} = {
  address: {
    tr: "SAHİL MAH. ŞEHİT POLİS MEMURU ABDÜLHAMİT KAYA CAD. NO:3 İÇ KAPI NO: 10 ÇİFTLİKKÖY/YALOVA",
    en: "SAHİL MAH. ŞEHİT POLİS MEMURU ABDÜLHAMİT KAYA CAD. NO:3 İÇ KAPI NO: 10 ÇİFTLİKKÖY/YALOVA",
  },
  phoneDisplay: "+90 542 457 33 99",
  phoneHref: "tel:+905424573399",
  email: "info@yukselteknikproje.com",
  whatsappDigits: "905424573399",
};

export function getWhatsAppHref(message: string): string | null {
  if (!contactConfig.whatsappDigits) return null;
  const digits = contactConfig.whatsappDigits.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
