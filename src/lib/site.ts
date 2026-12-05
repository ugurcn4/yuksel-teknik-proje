export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const sectionIds = {
  projects: "projects",
  categories: "sectors",
  services: "services",
  company: "company",
  contact: "contact",
} as const;
