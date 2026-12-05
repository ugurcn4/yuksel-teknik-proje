import type { Localized } from "@/i18n/config";

/** Temporary data. Mirrors the planned Sanity `service` schema. */
export type Service = {
  key: string;
  name: Localized;
  summary: Localized;
};

export const services: Service[] = [
  {
    key: "engineering",
    name: { tr: "Tasarım ve mühendislik", en: "Design and engineering" },
    summary: {
      tr: "Statik, geoteknik ve altyapı projelerinin hazırlanması ve kontrolü.",
      en: "Structural, geotechnical and infrastructure design and design checks.",
    },
  },
  {
    key: "construction",
    name: { tr: "Yapım", en: "Construction" },
    summary: {
      tr: "Betonarme, çelik ve altyapı imalatlarının sahada yürütülmesi.",
      en: "Delivering concrete, steel and civil works on site.",
    },
  },
  {
    key: "management",
    name: { tr: "Proje ve şantiye yönetimi", en: "Project and site management" },
    summary: {
      tr: "İş programı, alt yükleniciler, kalite ve iş güvenliği koordinasyonu.",
      en: "Programme, subcontractor, quality and safety coordination.",
    },
  },
  {
    key: "cost",
    name: { tr: "Planlama ve maliyet kontrolü", en: "Planning and cost control" },
    summary: {
      tr: "Metraj, bütçe ve hakediş süreçlerinin takibi.",
      en: "Quantities, budgets and progress payments, tracked.",
    },
  },
  {
    key: "rehabilitation",
    name: { tr: "Güçlendirme ve bakım", en: "Strengthening and maintenance" },
    summary: {
      tr: "Mevcut yapıların değerlendirilmesi, onarımı ve güçlendirilmesi.",
      en: "Assessing, repairing and strengthening existing structures.",
    },
  },
];
