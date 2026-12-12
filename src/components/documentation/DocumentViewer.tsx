"use client";

type DocumentViewerProps = {
  title: string;
  description?: string;
  fileUrl?: string;
  onClose: () => void;
};

export default function DocumentViewer({
  title,
  description,
  fileUrl,
  onClose,
}: DocumentViewerProps) {
  const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(fileUrl || "");

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="document-title"
        className="relative w-full max-w-4xl overflow-hidden bg-paper text-ink shadow-2xl"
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
          {fileUrl ? (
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