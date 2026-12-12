"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { destinations, type Destination } from "../../data/destination";
import DestinationDetails from "./DestinationDetails";
import SectionShell from "@/components/ui/SectionShell";

export default function DestinationsSection() {
  const [selected, setSelected] = useState<Destination | null>(null);
  const previous = useRef<Destination | null>(null);

  // Keep the reader at the top of this section when switching views.
  useEffect(() => {
    if (previous.current !== selected) {
      document.getElementById("destinations")?.scrollIntoView();
    }
    previous.current = selected;
  }, [selected]);

  if (selected) {
    return (
      <DestinationDetails
        destination={selected}
        onBack={() => setSelected(null)}
      />
    );
  }

  return (
    <SectionShell id="destinations" index="03" label="DESTINATIONS">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 px-5 py-8 md:px-10 md:py-10">
        <h2 className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">
          Selected
          <br />
          destinations
        </h2>

        <p className="max-w-xs text-sm leading-6 text-ink/60">
          Four stops from our educational tour. Choose one to read what we
          learned there.
        </p>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-2 md:p-8 xl:grid-cols-4">
        {destinations.map((destination) => (
          <button
            key={destination.number}
            type="button"
            onClick={() => setSelected(destination)}
            className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-ink p-5 text-left text-white"
          >
            <Image
              src={destination.image}
              alt={destination.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
              className="object-cover opacity-80 grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20" />

            <div className="relative flex items-start justify-between text-[11px] font-semibold uppercase tracking-wide">
              <span>{destination.number}</span>
              <span className="text-white/70">{destination.category}</span>
            </div>

            <div className="relative">
              <h3 className="font-display text-3xl uppercase leading-[0.98]">
                {destination.name}
              </h3>

              <div className="mt-4 flex items-end justify-between gap-4">
                <p className="text-xs text-white/70">{destination.location}</p>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-sm transition group-hover:border-signal group-hover:bg-signal">
                  →
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </SectionShell>
  );
}