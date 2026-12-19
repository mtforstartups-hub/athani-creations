"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { getAssetUrl } from "@/lib/media";

interface ParallaxBandProps {
  imageSrc: string;
  imageAlt: string;
  children: React.ReactNode;
}

export function ParallaxBand({
  imageSrc,
  imageAlt,
  children,
}: ParallaxBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updatePosition = () => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const centerProgress =
        (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
      const clamped = Math.max(-1, Math.min(1, centerProgress));
      const offsetPx = clamped * -42;

      bg.style.transform = `translate3d(0, ${offsetPx.toFixed(1)}px, 0) scale(1.22)`;
      rafId = 0;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    updatePosition();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y border-gold/30 bg-obsidian text-ivory"
    >
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{ transform: "translate3d(0, 0, 0) scale(1.22)" }}
        aria-hidden="true"
      >
        <Image
          src={getAssetUrl(imageSrc)}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle Obsidian Veil for High Editorial Contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-obsidian/78"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-obsidian/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-obsidian/80 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}
