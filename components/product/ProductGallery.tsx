"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { getAssetUrl } from "@/lib/media";

interface ProductGalleryProps {
  name: string;
  subtitle: string;
  cardImage: string;
  altImage: string;
  bannerImage: string;
  region: string;
  priceOnEnquiry: boolean;
}

export function ProductGallery({
  name,
  subtitle,
  cardImage,
  altImage,
  bannerImage,
  region,
  priceOnEnquiry,
}: ProductGalleryProps) {
  const slides = [
    {
      id: "primary",
      src: getAssetUrl(cardImage),
      alt: `${name} — ${subtitle}`,
      fitClass: "object-cover",
    },
    {
      id: "alternate",
      src: getAssetUrl(altImage),
      alt: `${name} — ${subtitle} alternate angle`,
      fitClass: "object-cover",
    },
    {
      id: "banner",
      src: getAssetUrl(bannerImage),
      alt: `${name} — ${subtitle} wide view`,
      fitClass: "object-contain bg-sand",
    },
  ] as const;

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, slides.length]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <div>
      {/* Main Image Stage */}
      <div className="group relative aspect-square w-full overflow-hidden rounded-sm border border-gold/25 bg-sand">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          aria-label={`Open full view of ${name} (image ${activeIndex + 1} of ${slides.length})`}
        >
          <Image
            src={activeSlide.src}
            alt={activeSlide.alt}
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 55vw"
            className={`${activeSlide.fitClass} transition-transform duration-500 group-hover:scale-[1.02]`}
          />
        </button>

        <span className="pointer-events-none absolute left-4 top-4 rounded-sm bg-obsidian/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold backdrop-blur-xs">
          {region}
        </span>

        {priceOnEnquiry && (
          <span className="pointer-events-none absolute right-4 top-4 rounded-sm border border-gold/40 bg-ivory/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso backdrop-blur-xs">
            Bespoke
          </span>
        )}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-obsidian/70 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:text-gold"
          aria-label="Zoom image"
          title="Zoom image"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Pure Image Thumbnails (No Text Labels) */}
      <div className="mt-3.5 flex items-center gap-3">
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-sm border bg-sand transition-all sm:h-24 sm:w-24 ${
                isActive
                  ? "border-gold ring-1 ring-gold"
                  : "border-gold/20 opacity-75 hover:border-gold/60 hover:opacity-100"
              }`}
              aria-pressed={isActive}
              aria-label={`View image ${idx + 1} of ${slides.length}`}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} image gallery`}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-obsidian text-ivory transition-colors hover:border-gold hover:text-gold sm:right-6 sm:top-6"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goPrev}
            className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 text-ivory transition-colors hover:border-gold hover:text-gold sm:left-6 sm:h-11 sm:w-11"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 text-ivory transition-colors hover:border-gold hover:text-gold sm:right-6 sm:h-11 sm:w-11"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="relative h-[68vh] w-full max-w-5xl">
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="mt-4 flex flex-col items-center gap-3">
            <p className="text-xs font-medium tracking-[0.16em] text-gold">
              {activeIndex + 1} / {slides.length}
            </p>
            <div className="flex items-center gap-2.5">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${slides.length}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-7 bg-gold"
                      : "w-2 bg-ivory/45 hover:bg-ivory/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
