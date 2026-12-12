
import Image from "next/image";

type DestinationCardProps = {
  number: string;
  name: string;
  location: string;
  description: string;
  category: string;
  image?: string;
  onClick?: () => void;
};

export default function DestinationCard({
  number,
  name,
  location,
  description,
  category,
  image,
  onClick,
}: DestinationCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d1420] text-left transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/40 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
    >
      {/* Destination Image */}
      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-950 via-[#101c2c] to-[#080d16]">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            loading={number === "01" ? "eager" : "lazy"}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <>
            <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(0,217,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.15)_1px,transparent_1px)] [background-size:25px_25px]" />

            <div className="absolute h-36 w-36 rounded-full border border-cyan-400/20 transition-transform duration-700 group-hover:scale-125" />

            <div className="absolute h-24 w-24 rounded-full border border-cyan-400/30" />

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-400/10 text-2xl text-cyan-300 shadow-[0_0_35px_rgba(0,217,255,0.15)]">
              ✦
            </div>

            <span className="absolute bottom-12 text-[10px] tracking-widest text-cyan-300/60">
              PHOTO COMING SOON
            </span>
          </>
        )}

        <span className="absolute left-5 top-5 rounded-full border border-cyan-400/30 bg-black/50 px-3 py-1 text-[9px] tracking-widest text-cyan-300">
          {category}
        </span>

        <span className="absolute bottom-4 right-5 text-5xl font-black text-white/20">
          {number}
        </span>
      </div>

      {/* Destination Information */}
      <div className="p-6">
        <p className="text-[10px] tracking-[0.2em] text-cyan-400">
          {location}
        </p>

        <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-cyan-300">
          {name}
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          {description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-[10px] tracking-widest text-slate-500">
            EXPLORE DESTINATION
          </span>

          <span className="text-sm text-cyan-400 transition group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </button>
  );
}
