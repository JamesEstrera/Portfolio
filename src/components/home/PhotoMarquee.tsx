"use client";

import Image from "next/image";
import { galleryPhotos } from "@/data/gallery";

type RowProps = {
  photos: typeof galleryPhotos;
  reverse?: boolean;
  duration?: string;
};

function MarqueeRow({ photos, reverse = false, duration = "45s" }: RowProps) {
  // Same group rendered twice; the track moves exactly -50% for a seamless loop.
  const group = (copy: number) => (
    <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1}>
      {photos.map((photo) => (
        <figure
          key={`${copy}-${photo.id}`}
          className="group relative h-52 w-72 shrink-0 overflow-hidden bg-ink md:h-64 md:w-96"
        >
          <Image
            src={photo.image}
            alt={copy === 0 ? photo.title : ""}
            fill
            sizes="(max-width: 768px) 288px, 384px"
            className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-4 text-xs font-semibold uppercase tracking-wide text-white">
            {photo.title}
          </figcaption>
        </figure>
      ))}
    </div>
  );

  return (
    <div className="marquee overflow-hidden">
      <div
        className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {group(0)}
        {group(1)}
      </div>
    </div>
  );
}

export default function PhotoMarquee() {
  const half = Math.ceil(galleryPhotos.length / 2);

  return (
    <section
      aria-label="Tour photo highlights"
      className="relative space-y-4 border-b border-ink/15 py-8"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-paper to-transparent md:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-paper to-transparent md:w-28" />

      <MarqueeRow photos={galleryPhotos.slice(0, half)} duration="50s" />
      <MarqueeRow photos={galleryPhotos.slice(half)} reverse duration="60s" />
    </section>
  );
}