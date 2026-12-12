"use client";

import Image from "next/image";
import type { Destination } from "@/data/destination";
import SectionShell from "@/components/ui/SectionShell";

type DestinationDetailsProps = {
  destination: Destination;
  onBack: () => void;
};

export default function DestinationDetails({
  destination,
  onBack,
}: DestinationDetailsProps) {
  return (
    <SectionShell id="destinations" index="03" label="DESTINATIONS">
      <div className="px-5 py-8 md:px-10 md:py-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-wide transition hover:text-signal"
        >
          <span className="text-lg">←</span>
          Back to destinations
        </button>

        {/* Hero image */}
        <div className="relative min-h-[380px] overflow-hidden bg-ink md:min-h-[480px]">
          <Image
            src={destination.image}
            alt={destination.name}
            fill
            priority
            sizes="100vw"
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          <div className="absolute bottom-0 left-0 max-w-4xl p-6 text-white md:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-white/70">
              {destination.number} / 04, {destination.category}
            </p>

            <h1 className="mt-3 font-display text-5xl uppercase leading-[0.95] md:text-8xl">
              {destination.name}
            </h1>
          </div>
        </div>

        {/* Journal + info */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_0.7fr]">
          <div>
            <h2 className="font-display text-3xl uppercase md:text-5xl">
              Our visit experience
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-ink/75">
              {destination.description}
            </p>
          </div>

          <dl className="divide-y divide-ink/15 border-y border-ink/15 text-sm">
            {[
              ["Destination", `${destination.number} / 04`],
              ["Organization", destination.name],
              ["Location", destination.location],
              ["Status", "Visit completed"],
            ].map(([term, value]) => (
              <div key={term} className="py-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink/50">
                  {term}
                </dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </SectionShell>
  );
}