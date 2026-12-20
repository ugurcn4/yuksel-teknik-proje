"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { cx } from "@/lib/cx";
import { ShareControls } from "./ShareControls";

export type GalleryItem = {
  id: string;
  src: StaticImageData;
  alt: string;
  focus?: string;
  shareUrl: string;
  creditAuthor: string;
};

type GalleryCopy = {
  galleryHeading: string;
  openLightbox: string;
  closeLightbox: string;
  previousPhoto: string;
  nextPhoto: string;
  photoCounter: string;
  shareHeading: string;
  shareNative: string;
  shareLinkedIn: string;
  shareX: string;
  shareWhatsApp: string;
  copyLink: string;
  copied: string;
};

type ProjectGalleryProps = {
  items: GalleryItem[];
  projectTitle: string;
  copy: GalleryCopy;
};

export function ProjectGallery({ items, projectTitle, copy }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openAt = (index: number) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setActiveIndex(null);
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without native `closedby="any"` support (e.g. Safari).
    const supportsClosedBy = "closedBy" in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    if (!supportsClosedBy) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div>
      <div className="grid gap-x-grid gap-y-8 md:grid-cols-2 lg:grid-cols-12">
        {items.map((item, index) => {
          const isWide = index === 0 && items.length % 2 === 1;
          return (
            <figure
              key={item.id}
              className={cx("group", isWide ? "md:col-span-2 lg:col-span-12" : "lg:col-span-6")}
            >
              <button
                type="button"
                onClick={() => openAt(index)}
                aria-label={`${copy.openLightbox}: ${item.alt}`}
                className={cx(
                  "relative block w-full overflow-hidden bg-paper-2 text-left",
                  isWide ? "aspect-wide" : "aspect-landscape",
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={isWide ? "(min-width: 64rem) 90vw, 100vw" : "(min-width: 64rem) 45vw, (min-width: 48rem) 50vw, 100vw"}
                  placeholder="blur"
                  loading="lazy"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  style={{ objectPosition: item.focus }}
                />
                <span className="absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-control bg-basalt text-on-basalt opacity-90 transition-opacity duration-150 group-hover:opacity-100">
                  <Maximize2 aria-hidden size={18} strokeWidth={1.5} />
                </span>
              </button>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-caption text-muted">
                <span>{item.alt}</span>
                <span>{item.creditAuthor}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Native top-layer modal dialog for accessible fullscreen lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-label={copy.galleryHeading}
        className="on-basalt m-auto max-h-dvh w-full max-w-page bg-basalt p-0 text-on-basalt backdrop:bg-basalt"
      >
        {activeItem && activeIndex !== null && (
          <div className="flex max-h-dvh flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-ink-2 px-4 py-3 sm:px-6">
              <p className="text-small text-on-basalt-muted tabular-nums">
                {copy.photoCounter} {activeIndex + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label={copy.closeLightbox}
                className="inline-flex size-11 items-center justify-center rounded-control border border-ink-2 text-on-basalt transition-colors duration-150 hover:border-on-basalt"
              >
                <X aria-hidden size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 py-6 sm:px-14">
              <div className="relative aspect-landscape w-full max-h-[68dvh] overflow-hidden bg-ink">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={copy.previousPhoto}
                    className="absolute left-2 inline-flex size-11 items-center justify-center rounded-control bg-basalt/90 text-on-basalt border border-ink-2 transition-colors duration-150 hover:border-on-basalt sm:left-4"
                  >
                    <ChevronLeft aria-hidden size={22} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={copy.nextPhoto}
                    className="absolute right-2 inline-flex size-11 items-center justify-center rounded-control bg-basalt/90 text-on-basalt border border-ink-2 transition-colors duration-150 hover:border-on-basalt sm:right-4"
                  >
                    <ChevronRight aria-hidden size={22} strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-4 border-t border-ink-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="max-w-measure text-small text-on-basalt">{activeItem.alt}</p>
              <ShareControls
                url={activeItem.shareUrl}
                title={`${projectTitle} - ${activeItem.alt}`}
                copy={copy}
                compact
                className="[&_a]:border-ink-2 [&_a]:text-on-basalt [&_a:hover]:border-on-basalt [&_button]:border-ink-2 [&_button]:text-on-basalt [&_button:hover]:border-on-basalt"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
