import type { Localized } from "@/i18n/config";
import type { PhotoKey } from "@/content/media";
import type { SectorKey } from "@/content/sectors";

export type ProjectStatusKey = "completed" | "ongoing" | "planned";

export type TechnicalDetail = {
  label: Localized;
  value: Localized;
};

export type Project = {
  id: string;
  slug: string;
  title: Localized;
  category: SectorKey;
  location: Localized;
  year: number | null;
  status: ProjectStatusKey;
  statusLabel: Localized;
  featured: boolean;
  coverImage: PhotoKey;
  gallery: PhotoKey[];
  description: Localized;
  scope: Localized;
  responsibilityNote: Localized;
  technicalDetails: TechnicalDetail[];
  client: Localized | null;
  published: boolean;
  frame: "wide" | "portrait" | "landscape";
  isPlaceholder: boolean;
};

const completedLabel: Localized = { tr: "Tamamlandı", en: "Completed" };

export const projectStatusOptions: Array<{ key: ProjectStatusKey; label: Localized }> = [
  { key: "completed", label: completedLabel },
  { key: "ongoing", label: { tr: "Devam ediyor", en: "In progress" } },
  { key: "planned", label: { tr: "Projelendirme", en: "In design" } },
];

export const projects: Project[] = [
  {
    id: "proj-atakoy-gis",
    slug: "itm-342-atakoy-154-kv-gis-trafo-merkezi",
    title: {
      tr: "İTM.342 REF.154 kV Ataköy GIS Trafo Merkezi Yapım İşi",
      en: "ITM.342 REF.154 kV Atakoy GIS Substation Construction",
    },
    category: "industrial",
    location: { tr: "Ataköy, İstanbul", en: "Atakoy, Istanbul" },
    year: 2023,
    status: "completed",
    statusLabel: completedLabel,
    featured: true,
    coverImage: "atakoy4",
    gallery: ["atakoy4", "atakoy1", "atakoy2", "atakoy3"],
    description: {
      tr: "1400 Nolu DM ve Scada binasının anahtar teslim yapımı (açık teras su yalıtımı, bombeli alüminyum kapaklı giydirme cephe, L+J+M profilli fibercement dış cephe kaplaması) ile Ataköy GIS binası kaba, ince, mekanik ve çevre düzenleme işleri.",
      en: "Turnkey construction of 1400 DM & Scada building (terrace waterproofing, curved aluminium-capped curtain wall, L+J+M profile fibercement facade cladding) and structural, finishing, mechanical and site works of Atakoy GIS building.",
    },
    scope: {
      tr: "1400 Nolu DM ve Scada binası anahtar teslim yapımı, Ataköy GIS binası kaba/ince/mekanik işler ve çevre düzenlemesi",
      en: "Turnkey 1400 DM & Scada building, Atakoy GIS building structural, finishing, mechanical and site works",
    },
    responsibilityNote: {
      tr: "Oca 2022 – Ağu 2023 tarihleri arasında 1400 Nolu DM ve Scada yapım işi (açık teras su yalıtımı, bombeli alüminyum kapaklı giydirme cephe, fibercement dış cephe kaplama) ile Ataköy GIS binası kaba işler, ince işler, çevre düzenlemesi ve mekanik işler (yangın söndürme ve havalandırma sistemleri) üstlenilmiştir.",
      en: "Executed between Jan 2022 and Aug 2023: turnkey 1400 DM & Scada building (terrace waterproofing, curved aluminium curtain wall, fibercement cladding) and Atakoy GIS building civil, finishing, landscaping and mechanical works (fire suppression and ventilation).",
    },
    technicalDetails: [
      { label: { tr: "Proje dönemi", en: "Project period" }, value: { tr: "Oca 2022 – Ağu 2023", en: "Jan 2022 – Aug 2023" } },
      { label: { tr: "Gerilim seviyesi", en: "Voltage level" }, value: { tr: "154 kV GIS", en: "154 kV GIS" } },
      { label: { tr: "Cephe sistemi", en: "Facade system" }, value: { tr: "Bombeli alüminyum giydirme & fibercement", en: "Curved aluminium curtain wall & fibercement" } },
      { label: { tr: "Mekanik sistemler", en: "Mechanical systems" }, value: { tr: "Yangın söndürme & havalandırma", en: "Fire suppression & ventilation" } },
    ],
    client: null,
    published: true,
    frame: "wide",
    isPlaceholder: false,
  },
  {
    id: "proj-besyuzevler-gis",
    slug: "itm-258-besyuzevler-154-kv-gis-trafo-merkezi",
    title: {
      tr: "İTM.258 REF.154 kV Beşyüzevler GIS Trafo Merkezi Yapım İşi",
      en: "ITM.258 REF.154 kV Besyuzevler GIS Substation Construction",
    },
    category: "industrial",
    location: { tr: "Beşyüzevler, İstanbul", en: "Besyuzevler, Istanbul" },
    year: 2021,
    status: "completed",
    statusLabel: completedLabel,
    featured: true,
    coverImage: "besyuzevler3",
    gallery: ["besyuzevler3", "besyuzevler1", "besyuzevler2", "besyuzevler4"],
    description: {
      tr: "251 adet temel altı fore kazık ve 117 adet iksa kazığı ile zemin iyileştirme, GIS binası yapımı, yağmur suyu ve doğalgaz deplase işleri, saha yolları, asfaltlama ve çevre düzenlemesi.",
      en: "Ground improvement with 251 foundation bored piles and 117 shoring piles, GIS building construction, stormwater and natural gas utility relocations, site roads, asphalt paving and landscaping.",
    },
    scope: {
      tr: "Zemin iyileştirme (fore kazık & iksa), GIS binası yapımı, altyapı deplase, yol ve asfaltlama",
      en: "Ground improvement (bored & shoring piles), GIS building construction, utility relocation, roads and paving",
    },
    responsibilityNote: {
      tr: "Eyl 2020 – Ara 2021 döneminde 251 adet temel altı fore kazık, 117 adet iksa kazığı ve başlık kirişi imalatı, GIS binası yapımı ve çevre düzenlemesi, yağmur suyu ve doğalgaz deplase işleri ile saha yolları ve asfaltlama işleri tamamlanmıştır.",
      en: "Completed between Sep 2020 and Dec 2021: 251 foundation bored piles, 117 shoring piles with capping beam, GIS building construction and landscaping, stormwater and natural gas relocations, and site road paving.",
    },
    technicalDetails: [
      { label: { tr: "Proje dönemi", en: "Project period" }, value: { tr: "Eyl 2020 – Ara 2021", en: "Sep 2020 – Dec 2021" } },
      { label: { tr: "Temel altı kazık", en: "Foundation piles" }, value: { tr: "251 adet fore kazık", en: "251 bored piles" } },
      { label: { tr: "İksa sistemi", en: "Shoring system" }, value: { tr: "117 adet iksa kazığı ve başlık kirişi", en: "117 shoring piles & capping beam" } },
      { label: { tr: "Altyapı deplase", en: "Utility relocation" }, value: { tr: "Yağmur suyu ve doğalgaz", en: "Stormwater and natural gas" } },
    ],
    client: null,
    published: true,
    frame: "wide",
    isPlaceholder: false,
  },
  {
    id: "proj-mav-biyokutle",
    slug: "mav-biyokutle-154-kv-trafo-merkezi",
    title: {
      tr: "MAV Biyokütle 154 kV Trafo Merkezi Yapımı",
      en: "MAV Biomass 154 kV Substation Construction",
    },
    category: "industrial",
    location: { tr: "Türkiye", en: "Turkey" },
    year: 2020,
    status: "completed",
    statusLabel: completedLabel,
    featured: true,
    coverImage: "saltSahasi1",
    gallery: ["saltSahasi1"],
    description: {
      tr: "154 kV trafo merkezi kapsamında komple açık şalt sahası inşaat ve altyapı imalatları.",
      en: "Complete open switchyard civil and infrastructure construction for the 154 kV substation.",
    },
    scope: {
      tr: "TM komple açık şalt sahası yapımı",
      en: "Complete open switchyard construction",
    },
    responsibilityNote: {
      tr: "Şub 2020 – Eyl 2020 tarihleri arasında trafo merkezi komple açık şalt sahası yapımı üstlenilmiştir.",
      en: "Complete open switchyard construction was executed between Feb 2020 and Sep 2020.",
    },
    technicalDetails: [
      { label: { tr: "Proje dönemi", en: "Project period" }, value: { tr: "Şub 2020 – Eyl 2020", en: "Feb 2020 – Sep 2020" } },
      { label: { tr: "Gerilim seviyesi", en: "Voltage level" }, value: { tr: "154 kV", en: "154 kV" } },
      { label: { tr: "Kapsam", en: "Scope" }, value: { tr: "Komple açık şalt sahası", en: "Complete open switchyard" } },
    ],
    client: null,
    published: true,
    frame: "landscape",
    isPlaceholder: false,
  },
  {
    id: "proj-bartin-osb",
    slug: "itm-296-bartin-osb-380-kv-trafo-merkezi",
    title: {
      tr: "İTM.296 REF. 380 kV Bartın OSB Trafo Merkezi Yapım İşi",
      en: "ITM.296 REF. 380 kV Bartin OIZ Substation Construction",
    },
    category: "infrastructure",
    location: { tr: "Bartın OSB, Bartın", en: "Bartin OIZ, Bartin" },
    year: 2020,
    status: "completed",
    statusLabel: completedLabel,
    featured: true,
    coverImage: "saltSahasi1",
    gallery: ["saltSahasi1"],
    description: {
      tr: "380 kV Bartın Organize Sanayi Bölgesi Trafo Merkezi kapsamında kısmi açık şalt sahası yapım işleri.",
      en: "Partial open switchyard construction works for the 380 kV Bartin Organized Industrial Zone Substation.",
    },
    scope: {
      tr: "Kısmi olarak açık şalt sahası yapımı",
      en: "Partial open switchyard construction",
    },
    responsibilityNote: {
      tr: "Eki 2019 – Oca 2020 tarihleri arasında kısmi olarak açık şalt sahası yapımı gerçekleştirilmiştir.",
      en: "Partial open switchyard construction was carried out between Oct 2019 and Jan 2020.",
    },
    technicalDetails: [
      { label: { tr: "Proje dönemi", en: "Project period" }, value: { tr: "Eki 2019 – Oca 2020", en: "Oct 2019 – Jan 2020" } },
      { label: { tr: "Gerilim seviyesi", en: "Voltage level" }, value: { tr: "380 kV", en: "380 kV" } },
      { label: { tr: "Kapsam", en: "Scope" }, value: { tr: "Kısmi açık şalt sahası", en: "Partial open switchyard" } },
    ],
    client: null,
    published: true,
    frame: "landscape",
    isPlaceholder: false,
  },
  {
    id: "proj-asil-celik",
    slug: "asil-celik-tm-eih-154-kv",
    title: {
      tr: "Asil Çelik TM - EİH (154 kV)",
      en: "Asil Celik Substation & Transmission Line (154 kV)",
    },
    category: "industrial",
    location: { tr: "Türkiye", en: "Turkey" },
    year: 2019,
    status: "completed",
    statusLabel: completedLabel,
    featured: false,
    coverImage: "saltSahasi1",
    gallery: ["saltSahasi1"],
    description: {
      tr: "154 kV Asil Çelik Trafo Merkezi kapsamında komple açık şalt sahası yapım işleri.",
      en: "Complete open switchyard construction works for the 154 kV Asil Celik Substation.",
    },
    scope: {
      tr: "TM komple açık şalt sahası yapımı",
      en: "Complete open switchyard construction",
    },
    responsibilityNote: {
      tr: "Şub 2019 – Eki 2019 tarihleri arasında trafo merkezi komple açık şalt sahası yapımı tamamlanmıştır.",
      en: "Complete open switchyard construction was completed between Feb 2019 and Oct 2019.",
    },
    technicalDetails: [
      { label: { tr: "Proje dönemi", en: "Project period" }, value: { tr: "Şub 2019 – Eki 2019", en: "Feb 2019 – Oct 2019" } },
      { label: { tr: "Gerilim seviyesi", en: "Voltage level" }, value: { tr: "154 kV", en: "154 kV" } },
      { label: { tr: "Kapsam", en: "Scope" }, value: { tr: "Komple açık şalt sahası", en: "Complete open switchyard" } },
    ],
    client: null,
    published: true,
    frame: "landscape",
    isPlaceholder: false,
  },
];

export const flagshipProject: Project = projects[0];

export function getPublishedProjects(): Project[] {
  return projects.filter((project) => project.published);
}

export function getFeaturedProjects(limit = 4): Project[] {
  return getPublishedProjects()
    .filter((project) => project.featured)
    .slice(0, limit);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}

export function getSimilarProjects(project: Project, limit = 3): Project[] {
  const others = getPublishedProjects().filter((item) => item.slug !== project.slug);
  const sameCategory = others.filter((item) => item.category === project.category);
  const differentCategory = others.filter((item) => item.category !== project.category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}

export function getAvailableProjectYears(): number[] {
  const years = new Set<number>();
  for (const project of getPublishedProjects()) {
    if (project.year !== null) years.add(project.year);
  }
  return Array.from(years).sort((a, b) => b - a);
}

export function getAvailableProjectStatuses(): ProjectStatusKey[] {
  const seen = new Set<ProjectStatusKey>();
  for (const project of getPublishedProjects()) {
    seen.add(project.status);
  }
  return Array.from(seen);
}
