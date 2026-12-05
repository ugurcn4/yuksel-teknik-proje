import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Photo } from "@/content/media";
import { cx } from "@/lib/cx";

const frames = {
  panorama: "aspect-panorama",
  wide: "aspect-wide",
  landscape: "aspect-landscape",
  portrait: "aspect-portrait",
} as const;

type ProjectFigureProps = {
  photo: Photo;
  locale: Locale;
  frame: keyof typeof frames;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

export function ProjectFigure({ photo, locale, frame, sizes, priority, className, imageClassName }: ProjectFigureProps) {
  return (
    <div className={cx("relative overflow-hidden bg-paper-2", frames[frame], className)}>
      <Image
        src={photo.src}
        alt={photo.alt[locale]}
        fill
        sizes={sizes}
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        placeholder="blur"
        className={cx("object-cover", imageClassName)}
        style={{ objectPosition: photo.focus }}
      />
    </div>
  );
}
