"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { galleryPhotos } from "@/data/gallery";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type RowProps = {
  items: typeof galleryPhotos;
  offset: number; // index of items[0] inside galleryPhotos
  reverse?: boolean;
  duration?: string;
  onSelect: (index: number) => void;
};

function MarqueeRow({
  items,
  offset,
  reverse = false,
  duration = "50s",
  onSelect,
}: RowProps) {
  // The same group is rendered twice; the track moves exactly -50% for a seamless loop.
  const group = (copy: number) => (
    <div key={copy} className="flex shrink-0 gap-4 pr-4" aria-hidden={copy === 1}>
      {items.map((photo, i) => (
        <button
          key={`${copy}-${photo.id}`}
          type="button"
          tabIndex={copy === 1 ? -1 : 0}
          onClick={() => onSelect(offset + i)}
          aria-label={`View ${photo.title}`}
          className="group relative h-52 w-72 shrink-0 overflow-hidden bg-ink text-left md:h-64 md:w-96"
        >
          {photo.image && (
            <Image
              src={photo.image}
              alt=""
              fill
              sizes="(max-width: 768px) 288px, 384px"
              className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

          <span className="absolute left-4 top-4 bg-black/60 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white">
            PHOTO {photo.number}
          </span>

          <span className="absolute inset-x-0 bottom-0 p-4 text-sm font-bold text-white">
            {photo.title}
          </span>

          <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-signal transition-all duration-500 group-hover:w-full" />
        </button>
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

export default function PhotoGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto =
    selectedIndex !== null ? galleryPhotos[selectedIndex] : null;

  const half = Math.ceil(galleryPhotos.length / 2);

  const showPrevious = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  };

  const showNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % galleryPhotos.length);
  };

  const closeViewer = () => setSelectedIndex(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  return (
    <>
      {/* Heading */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 px-5 py-8 md:px-10 md:py-10">
        <h2 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">
          Captured
          <br />
          moments<span className="text-signal">.</span>
        </h2>

        <div className="max-w-xs">
          <p className="text-sm leading-6 text-ink/60">
            Places, activities and experiences from our educational tour.
            Select a photo to view it larger.
          </p>
          <p className="mt-3 text-[11px] font-semibold tracking-wide">
            {String(galleryPhotos.length).padStart(2, "0")} PHOTOS
          </p>
        </div>
      </div>

      {/* Moving photos */}
      <div className="relative space-y-4 py-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-paper to-transparent md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-paper to-transparent md:w-24" />

        <MarqueeRow
          items={galleryPhotos.slice(0, half)}
          offset={0}
          duration="50s"
          onSelect={setSelectedIndex}
        />
        <MarqueeRow
          items={galleryPhotos.slice(half)}
          offset={half}
          reverse
          duration="60s"
          onSelect={setSelectedIndex}
        />
      </div>

      {/* Fullscreen viewer */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md md:p-8"
          onClick={closeViewer}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden bg-ink text-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-4 md:px-7">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-signal">
                  PHOTO {selectedPhoto.number}
                </p>
                <h3 className="mt-1 font-display text-2xl uppercase md:text-3xl">
                  {selectedPhoto.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeViewer}
                aria-label="Close photo viewer"
                className="flex items-center gap-2 border border-white/20 px-3 py-2 text-xs font-semibold transition hover:border-signal hover:bg-signal"
              >
                <span className="hidden sm:inline">CLOSE</span>
                <X size={16} />
              </button>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[1fr_280px]">
              <div className="relative flex min-h-[350px] items-center justify-center bg-black md:min-h-[480px] lg:min-h-[560px]">
                {selectedPhoto.image && (
                  <Image
                    src={selectedPhoto.image}
                    alt={selectedPhoto.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 75vw"
                    className="object-contain p-4 md:p-6"
                  />
                )}
              </div>

              <aside className="flex flex-col justify-between border-t border-white/10 p-6 lg:border-l lg:border-t-0">
                <div>
                  <p className="text-sm leading-7 text-white/70">
                    {selectedPhoto.description}
                  </p>

                  <dl className="mt-8 divide-y divide-white/10 border-y border-white/10 text-sm">
                    <div className="flex justify-between py-3">
                      <dt className="text-white/50">Collection</dt>
                      <dd className="font-medium">Educational Tour</dd>
                    </div>
                    <div className="flex justify-between py-3">
                      <dt className="text-white/50">Photo</dt>
                      <dd className="font-medium">
                        {String(selectedIndex! + 1).padStart(2, "0")} /{" "}
                        {String(galleryPhotos.length).padStart(2, "0")}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={showPrevious}
                      className="flex flex-1 items-center justify-center gap-2 border border-white/20 px-3 py-3 text-xs font-semibold transition hover:border-white"
                    >
                      <ChevronLeft size={16} />
                      PREV
                    </button>

                    <button
                      type="button"
                      onClick={showNext}
                      className="flex flex-1 items-center justify-center gap-2 bg-signal px-3 py-3 text-xs font-semibold transition hover:bg-white hover:text-ink"
                    >
                      NEXT
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  <p className="mt-4 text-center text-[10px] text-white/40">
                    Arrow keys to navigate, Esc to close
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}
    </>
  );
}