import type { Localized } from "@/i18n/config";

export type Principle = {
  key: string;
  title: Localized;
  body: Localized;
};

export type CompanyDocument = {
  key: string;
  title: Localized;
  description: Localized;
  /** Public PDF path or external URL. Keep null until the real file is uploaded. */
  href: string | null;
  meta: Localized;
};

export type ReferenceEntry = {
  key: string;
  name: string;
  sector: Localized;
  /** Publicly verified collaborator/client only. Empty array until verified list is supplied. */
  note?: Localized;
};

export type ProfileTimelineItem = {
  key: string;
  period: Localized;
  role: Localized;
  organization: Localized;
  detail: Localized;
};

export const principles: Principle[] = [
  {
    key: "single-responsibility",
    title: {
      tr: "Açık sorumluluk sınırı",
      en: "Clear scope responsibility",
    },
    body: {
      tr: "Her projede tasarım, kontrol veya uygulama kapsamında üstlendiğimiz işler sözleşme ve teknik şartnamelerle net biçimde tanımlanır.",
      en: "In every project, the scope we take on for design, review or execution is defined clearly in contracts and technical specifications.",
    },
  },
  {
    key: "code-compliance",
    title: {
      tr: "Yönetmelik ve hesap disiplini",
      en: "Code and calculation discipline",
    },
    body: {
      tr: "Taşıyıcı sistem ve altyapı kararları yürürlükteki deprem, yapı ve ulaştırma yönetmeliklerine uygun hesaplarla belgelenir.",
      en: "Structural and infrastructure decisions are backed by calculations aligned with current seismic, building and transport codes.",
    },
  },
  {
    key: "field-drawing-alignment",
    title: {
      tr: "Saha ile proje uyumu",
      en: "Drawing-to-site alignment",
    },
    body: {
      tr: "Çizim masasındaki kararların şantiyede uygulanabilir, denetlenebilir ve ekonomik biçimde karşılık bulmasına odaklanıyoruz.",
      en: "Decisions made at the drawing board are developed to be buildable, inspectable and cost-aware on site.",
    },
  },
  {
    key: "transparent-reporting",
    title: {
      tr: "Şeffaf süreç ve dokümantasyon",
      en: "Transparent process and records",
    },
    body: {
      tr: "İş programı, metraj, revizyon ve teslim dokümanları işverenle düzenli ve izlenebilir biçimde paylaşılır.",
      en: "Programmes, quantities, revisions and handover documents are shared with the client in a regular, traceable format.",
    },
  },
];

/**
 * Real verified references/partners should be added here only with permission.
 * Left empty intentionally so no fictional client or partner is displayed.
 */
export const references: ReferenceEntry[] = [];

/**
 * PDF catalog & certification slots ready for real files in /public/docs/...
 */
export const companyDocuments: CompanyDocument[] = [
  {
    key: "catalog",
    title: {
      tr: "Firma tanıtım kataloğu (PDF)",
      en: "Company profile brochure (PDF)",
    },
    description: {
      tr: "Hizmet kapsamı, mühendislik yaklaşımı ve güncel proje portföyünü içeren dijital katalog.",
      en: "Digital brochure covering services, engineering approach and current project portfolio.",
    },
    href: null,
    meta: { tr: "PDF eklenecek", en: "PDF to be added" },
  },
  {
    key: "certificates",
    title: {
      tr: "Yetki belgeleri ve sertifikalar (PDF)",
      en: "Qualifications and certificates (PDF)",
    },
    description: {
      tr: "Doğrulanmış kalite, mesleki yeterlilik ve tescil belgelerinin güncel dökümü.",
      en: "Current record of verified quality, professional qualification and registration documents.",
    },
    href: null,
    meta: { tr: "PDF eklenecek", en: "PDF to be added" },
  },
];

/**
 * Founder profile data for Kubilay Yüksel.
 * Only verifiable identity/source fields are populated; unverified career dates,
 * degrees or past employers are left explicitly awaiting confirmation from LinkedIn.
 */
export const founderProfile = {
  name: "Kubilay Yüksel",
  title: {
    tr: "İnşaat Mühendisi — Statik & Çelik Proje | Taahhüt İşleri",
    en: "Civil Engineer — Structural & Steel Design | Contracting",
  } satisfies Localized,
  linkedinUrl: "https://www.linkedin.com/in/kubilay-y%C3%BCksel-817240140/",
  linkedinVanity: "kubilay-yüksel-817240140",
  summary: {
    tr: "Balıkesir Üniversitesi İnşaat Mühendisliği mezunu (2016) olan Kubilay Yüksel; yüksek gerilim trafo merkezleri (154 kV GIS ve 380 kV açık şalt sahaları), betonarme ve çelik yapı projeleri, renovasyon ve güçlendirme uygulamaları alanlarında saha şefliği ve proje müdürlüğü görevleri yürütmektedir.",
    en: "A Civil Engineering graduate from Balıkesir University (2016), Kubilay Yüksel has led site supervision and project management across high-voltage substations (154 kV GIS and 380 kV open switchyards), reinforced concrete and steel structures, and structural strengthening works.",
  } satisfies Localized,
  experience: [
    {
      key: "erdeger",
      period: { tr: "Eki 2023 – Günümüz", en: "Oct 2023 – Present" },
      role: { tr: "Proje Müdürü / İnşaat Mühendisi", en: "Project Manager / Civil Engineer" },
      organization: { tr: "Erdeğer İnşaat (Yalova, Türkiye)", en: "Erdeğer Construction (Yalova, Turkey)" },
      detail: {
        tr: "Renault Bayi renovasyon çalışması ile Ford Bayi betonarme ve çelik güçlendirme çalışmalarının proje yönetimi.",
        en: "Project management of Renault Dealership renovation and Ford Dealership reinforced concrete and steel strengthening works.",
      },
    },
    {
      key: "gungor",
      period: { tr: "Şub 2019 – Eki 2023", en: "Feb 2019 – Oct 2023" },
      role: { tr: "Şantiye Şefi", en: "Site Chief" },
      organization: { tr: "Güngör Elektrik Sanayi ve Ticaret Ltd. Şti. (Ankara, Türkiye)", en: "Güngör Elektrik San. ve Tic. Ltd. Şti. (Ankara, Turkey)" },
      detail: {
        tr: "154 kV ve 380 kV trafo merkezleri (Ataköy GIS, Beşyüzevler GIS, Habipler TM, Bartın OSB, MAV Biyokütle, Asil Çelik) inşaat ve şalt sahası uygulamaları.",
        en: "Civil and switchyard construction for 154 kV and 380 kV substations (Ataköy GIS, Beşyüzevler GIS, Habipler, Bartın OIZ, MAV Biomass, Asil Çelik).",
      },
    },
    {
      key: "myigit",
      period: { tr: "Şub 2017 – Nis 2018", en: "Feb 2017 – Apr 2018" },
      role: { tr: "İnşaat Mühendisi", en: "Civil Engineer" },
      organization: { tr: "M. Yiğit İnşaat", en: "M. Yiğit Construction" },
      detail: {
        tr: "Saha mühendisliği ve yapısal imalat takibi.",
        en: "Site engineering and structural works supervision.",
      },
    },
  ] satisfies ProfileTimelineItem[],
  education: {
    tr: "Balıkesir Üniversitesi — İnşaat Mühendisliği (2012 – 2016)",
    en: "Balıkesir University — Civil Engineering (2012 – 2016)",
  } satisfies Localized,
  focusAreas: {
    tr: [
      "154 kV GIS ve 380 kV açık şalt trafo merkezi inşaatları",
      "Betonarme ve çelik yapı projeleri ile güçlendirme uygulamaları",
      "Zemin iyileştirme, saha yolları ve anahtar teslim taahhüt koordinasyonu",
    ],
    en: [
      "154 kV GIS and 380 kV open switchyard substation construction",
      "Reinforced concrete and steel structural design and strengthening",
      "Ground improvement, site roads and turnkey contracting coordination",
    ],
  } satisfies Localized<string[]>,
};
