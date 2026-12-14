import Image from "next/image";

type DocumentCardProps = {
  title: string;
  category: string;
  description: string;
  date?: string;
  image?: string;
  images?: string[];
  onClick?: () => void;
};

export default function DocumentCard({
  title,
  category,
  description,
  date,
  image,
  images,
  onClick,
}: DocumentCardProps) {
  const collage = images && images.length > 1 ? images.slice(0, 4) : null;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-full w-full flex-col border border-ink/15 bg-white/40 text-left transition hover:border-ink hover:bg-white"
    >
      <div className="relative flex h-48 w-full shrink-0 items-center justify-center overflow-hidden bg-ink/[0.06] md:h-56">
        {collage ? (
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-0.5 bg-white">
            {collage.map((src, i) => (
              <div
                key={src}
                className={`relative overflow-hidden bg-ink/10 ${
                  collage.length === 3 && i === 0 ? "row-span-2" : ""
                }`}
              >
                <Image
                  src={src}
                  alt={`${title} photo ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        ) : image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : (
          <span className="text-[11px] font-semibold uppercase tracking-wide text-ink/40">
            Preview coming soon
          </span>
        )}

        <span className="absolute left-4 top-4 bg-ink px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white">
          {category}
        </span>

        {collage && (
          <span className="absolute bottom-4 right-4 bg-signal px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            {String(collage.length).padStart(2, "0")} photos
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-display text-2xl uppercase leading-tight md:text-3xl">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-ink/65">{description}</p>

        <div className="mt-auto flex items-center justify-between border-t border-ink/15 pt-5 text-[11px] font-semibold uppercase tracking-wide">
          <span className="text-ink/50">{date || "Documentation"}</span>
          <span className="transition group-hover:text-signal">
            View document →
          </span>
        </div>
      </div>
    </button>
  );
}