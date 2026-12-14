"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type DocumentViewerProps = {
  title: string;
  description?: string;
  fileUrl?: string;
  images?: string[];
  onClose: () => void;
};

export default function DocumentViewer({
  title,
  description,
  fileUrl,
  images,
  onClose,
}: DocumentViewerProps) {
  const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(fileUrl || "");
  const hasGallery = !!images && images.length > 0;
  const [index, setIndex] = useState(0);

  const count = images?.length ?? 0;
  const showPrevious = () => setIndex((value) => (value - 1 + count) % count);
  const showNext = () => setIndex((value) => (value + 1) % count);

  // Keyboard: Esc closes, arrows change picture
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (!hasGallery) return;
      if (event.key === "ArrowLeft") setIndex((v) => (v - 1 + count) % count);
      if (event.key === "ArrowRight") setIndex((v) => (v + 1) % count);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasGallery, count, onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="document-title"
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-paper text-ink shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-ink/15 p-5 md:p-6">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-signal">
              DOCUMENT
            </p>

            <h2
              id="document-title"
              className="mt-1 truncate font-display text-2xl uppercase md:text-3xl"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close document viewer"
            className="shrink-0 border border-ink px-4 py-2 text-xs font-semibold transition hover:bg-ink hover:text-paper"
          >
            CLOSE ✕
          </button>
        </div>

        {/* Content */}
        <div className="min-h-[350px] p-5 md:p-7">
          {hasGallery ? (
            <div>
              {/* Big picture */}
              <div className="relative flex h-[50vh] min-h-[300px] items-center justify-center bg-ink/[0.05]">
                <img
                  key={images![index]}
                  src={images![index]}
                  alt={`${title} photo ${index + 1}`}
                  className="max-h-full max-w-full object-contain"
                />

                <span className="absolute left-3 top-3 bg-ink px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>

                {count > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-ink text-paper transition hover:bg-signal"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-ink text-paper transition hover:bg-signal"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {count > 1 && (
                <div
                  className="mt-3 grid gap-2"
                  style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
                >
                  {images!.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show photo ${i + 1}`}
                      className={`relative aspect-[4/3] overflow-hidden border-2 transition ${
                        i === index
                          ? "border-signal"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {description && (
                <p className="mt-5 max-w-2xl text-sm leading-7 text-ink/65">
                  {description}
                </p>
              )}
            </div>
          ) : fileUrl ? (
            isImage ? (
              <div className="flex max-h-[65vh] justify-center overflow-auto bg-ink/[0.04] p-3">
                <img
                  src={fileUrl}
                  alt={title}
                  className="h-auto max-h-[60vh] max-w-full object-contain"
                />
              </div>
            ) : (
              <iframe
                src={fileUrl}
                title={title}
                className="h-[65vh] min-h-[350px] w-full border border-ink/15 bg-white"
              />
            )
          ) : (
            <div className="flex min-h-[350px] flex-col items-center justify-center border border-dashed border-ink/30 p-8 text-center">
              <span className="font-display text-6xl text-signal">▤</span>

              <h3 className="mt-5 font-display text-3xl uppercase">
                Document preview
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-ink/65">
                {description ||
                  "Your educational tour document will appear here once a file is added."}
              </p>

              <p className="mt-6 flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-ink/50">
                <span className="h-2 w-2 rounded-full bg-signal" />
                AWAITING DOCUMENT FILE
              </p>
            </div>
          )}
        </div>

        <div className="h-[3px] w-full bg-signal" />
      </div>
    </div>
  );
}