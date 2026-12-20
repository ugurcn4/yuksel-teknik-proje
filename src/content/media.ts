import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/config";

import viaductPiers from "@/assets/photos/viaduct-piers.jpg";
import interchangeAerial from "@/assets/photos/interchange-aerial.jpg";
import residentialBalconies from "@/assets/photos/residential-balconies.jpg";
import industrialAerial from "@/assets/photos/industrial-aerial.jpg";
import commercialFacade from "@/assets/photos/commercial-facade.jpg";
import damReservoir from "@/assets/photos/dam-reservoir.jpg";
import tunnelRoad from "@/assets/photos/tunnel-road.jpg";
import residentialCorner from "@/assets/photos/residential-corner.jpg";
import factoryComplex from "@/assets/photos/factory-complex.jpg";
import officeTower from "@/assets/photos/office-tower.jpg";
import concreteFrame from "@/assets/photos/concrete-frame.jpg";
import besyuzevler1 from "@/assets/photos/projects/besyuzevler-1.jpg";
import besyuzevler2 from "@/assets/photos/projects/besyuzevler-2.jpg";
import besyuzevler3 from "@/assets/photos/projects/besyuzevler-3.jpg";
import besyuzevler4 from "@/assets/photos/projects/besyuzevler-4.jpg";
import atakoy1 from "@/assets/photos/projects/atakoy-1.jpg";
import atakoy2 from "@/assets/photos/projects/atakoy-2.jpg";
import atakoy3 from "@/assets/photos/projects/atakoy-3.jpg";
import atakoy4 from "@/assets/photos/projects/atakoy-4.jpg";
import saltSahasi1 from "@/assets/photos/projects/salt-sahasi-1.jpg";

export type Photo = {
  src: StaticImageData;
  alt: Localized;
  /** CSS object-position, used to keep the subject in frame when cropped. */
  focus?: string;
  credit: { author: string; source: "Pexels" | "Arşiv"; url: string };
};

const pexels = (author: string, id: number, slug: string) =>
  ({ author, source: "Pexels", url: `https://www.pexels.com/photo/${slug}-${id}/` }) as const;

export const photos = {
  viaductPiers: {
    src: viaductPiers,
    alt: {
      tr: "Akşam ışığında, yüksek beton ayaklar üzerinde kıvrılarak ilerleyen bir otoyol viyadüğü",
      en: "A curving motorway viaduct on tall concrete piers in evening light",
    },
    focus: "50% 35%",
    credit: pexels("Anderson Wei", 33473266, "modern-elevated-highway-with-concrete-pillars"),
  },
  interchangeAerial: {
    src: interchangeAerial,
    alt: {
      tr: "Gün batımında havadan görülen, köprülü ve çok katlı bir otoyol kavşağı",
      en: "Aerial view of a multi-level motorway interchange at sunset",
    },
    focus: "60% 50%",
    credit: pexels("Benjamin White", 12929014, "aerial-panorama-of-intricate-highway-interchange"),
  },
  residentialBalconies: {
    src: residentialBalconies,
    alt: {
      tr: "Cam korkuluklu, kademeli konsol balkonlara sahip çok katlı bir konut binası",
      en: "A multi-storey residential building with stepped cantilevered balconies and glass balustrades",
    },
    focus: "50% 40%",
    credit: pexels("Nici Gottstein", 10282820, "concrete-building-with-balconies"),
  },
  industrialAerial: {
    src: industrialAerial,
    alt: {
      tr: "Depolama tankları, boru köprüleri ve üretim binalarından oluşan bir endüstriyel tesisin havadan görünümü",
      en: "Aerial view of an industrial plant with storage tanks, pipe racks and production halls",
    },
    focus: "55% 50%",
    credit: pexels("Tom Fisk", 6754764, "drone-shot-of-industrial-buildings"),
  },
  commercialFacade: {
    src: commercialFacade,
    alt: {
      tr: "Açık gökyüzü altında beton paneller ve cam giydirme cepheden oluşan bir ticari yapı",
      en: "A commercial building of concrete panels and a glazed curtain wall under a clear sky",
    },
    focus: "45% 60%",
    credit: pexels("高 长华", 39491868, "minimalist-modern-architectural-building-facade"),
  },
  damReservoir: {
    src: damReservoir,
    alt: {
      tr: "Dağlık bir vadide, santral binası ve dolusavaklarıyla bir beton baraj",
      en: "A concrete dam with its powerhouse and spillways in a mountain valley",
    },
    focus: "60% 60%",
    credit: pexels("Donovan Kelly", 27623570, "a-large-hydroelectric-dam-with-a-large-water-reservoir"),
  },
  tunnelRoad: {
    src: tunnelRoad,
    alt: {
      tr: "Kayalık bir yamaçtaki tünel ağzına uzanan iki şeritli asfalt yol",
      en: "A two-lane road leading to a tunnel portal cut into a rocky hillside",
    },
    focus: "50% 55%",
    credit: pexels("Lincoln Collective", 1403449, "road-tunnel-photo"),
  },
  residentialCorner: {
    src: residentialCorner,
    alt: {
      tr: "Mavi gökyüzüne karşı, geniş balkonlu bir konut binasının köşesi",
      en: "The corner of a residential building with deep balconies against a blue sky",
    },
    focus: "65% 50%",
    credit: pexels("Pexels contributor", 33650451, "modern-brutalist-apartment-building-under-clear-sky"),
  },
  factoryComplex: {
    src: factoryComplex,
    alt: {
      tr: "Yeşil tarlalar arasında, çatıları güneş panelli geniş bir fabrika yerleşkesi",
      en: "A large factory campus with solar-panelled roofs among green fields",
    },
    focus: "50% 50%",
    credit: pexels("Sarowar Hussain", 33626643, "aerial-view-of-industrial-factory-complex"),
  },
  officeTower: {
    src: officeTower,
    alt: {
      tr: "Çapraz desenli beyaz cephesi ve şerit pencereleriyle bir ofis kulesi",
      en: "An office tower with a white diagonal-patterned facade and ribbon windows",
    },
    focus: "40% 40%",
    credit: pexels("Jan van der Wolf", 29126359, "modern-geometric-office-building-design"),
  },
  concreteFrame: {
    src: concreteFrame,
    alt: {
      tr: "İnşaat halindeki çok katlı bir yapının yalın beton taşıyıcı sistemi",
      en: "The bare concrete structural frame of a multi-storey building under construction",
    },
    focus: "40% 50%",
    credit: pexels("Mathias Reding", 7108783, "urban-multistory-building-at-construction-site"),
  },
  besyuzevler1: {
    src: besyuzevler1,
    alt: {
      tr: "Beşyüzevler 154 kV GIS Trafo Merkezi çevre düzenlemesi, asfalt yol ve giriş yapısı",
      en: "Besyuzevler 154 kV GIS Substation site works, asphalt road and entrance building",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
  besyuzevler2: {
    src: besyuzevler2,
    alt: {
      tr: "Beşyüzevler 154 kV GIS Trafo Merkezi ana bina cephesi ve saha yolu",
      en: "Besyuzevler 154 kV GIS Substation main building facade and site road",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
  besyuzevler3: {
    src: besyuzevler3,
    alt: {
      tr: "Beşyüzevler 154 kV GIS Trafo Merkezi binası, yükleme rampası ve asfalt saha",
      en: "Besyuzevler 154 kV GIS Substation building, loading platform and asphalt yard",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
  besyuzevler4: {
    src: besyuzevler4,
    alt: {
      tr: "Beşyüzevler 154 kV GIS Trafo Merkezi iç mekan yüksek gerilim trafo ve şalt ekipmanları",
      en: "Besyuzevler 154 kV GIS Substation indoor high-voltage transformer and switchgear",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
  atakoy1: {
    src: atakoy1,
    alt: {
      tr: "Ataköy 154 kV GIS Trafo Merkezi binası ve saha yollarının havadan görünümü",
      en: "Aerial view of Atakoy 154 kV GIS Substation building and site roads",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
  atakoy2: {
    src: atakoy2,
    alt: {
      tr: "Ataköy 154 kV GIS Trafo Merkezi çatı ve dış cephe imalatlarının havadan görünümü",
      en: "Aerial view of Atakoy 154 kV GIS Substation roof and exterior facade works",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
  atakoy3: {
    src: atakoy3,
    alt: {
      tr: "Ataköy 154 kV GIS Trafo Merkezi TEİAŞ binası ve çevre düzenlemesi",
      en: "Atakoy 154 kV GIS Substation TEIAS building and site landscaping",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
  atakoy4: {
    src: atakoy4,
    alt: {
      tr: "Ataköy 1400 Nolu DM ve Scada binası bombeli alüminyum giydirme cephe ve fibercement kaplama",
      en: "Atakoy 1400 DM and Scada building curved aluminium curtain wall and fibercement cladding",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
  saltSahasi1: {
    src: saltSahasi1,
    alt: {
      tr: "Yüksek gerilim açık şalt sahası ve trafo merkezi yapılarının havadan görünümü",
      en: "Aerial view of high-voltage open switchyard and substation structures",
    },
    focus: "50% 50%",
    credit: { author: "Yüksel Teknik Proje", source: "Arşiv", url: "https://www.yukselteknikproje.com" },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const heroVideo = {
  src: "/media/hero-timelapse.mp4",
  poster: "/media/hero-timelapse-poster.jpg",
  label: {
    tr: "Otoyol kavşağı, viyadük, baraj, tünel ve endüstriyel tesis görsellerinden oluşan sessiz tanıtım klibi",
    en: "Silent engineering showreel featuring motorway interchange, viaduct, dam, tunnel and industrial facility",
  } satisfies Localized,
  credit: { author: "Pexels", source: "Pexels", url: "https://www.pexels.com/" },
};

export const constructionVideo = {
  src: "/media/construction-site.mp4",
  placeholder: "/media/construction-site-placeholder.jpg",
  label: {
    tr: "Vinç ve ekiplerin çalıştığı bir şantiye, sessiz video",
    en: "A construction site with a crane and crews at work, silent video",
  } satisfies Localized,
  credit: { author: "The Capturist", source: "Pexels", url: "https://www.pexels.com/video/construction-site-with-crane-and-workers-31290739/" },
};

export const mediaCredits = Array.from(
  new Map(
    [...Object.values(photos).map((p) => p.credit), constructionVideo.credit].map((credit) => [credit.url, credit]),
  ).values(),
);
