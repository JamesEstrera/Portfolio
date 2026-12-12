export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1500px] px-5 py-16 md:px-10 md:py-24">
        <div className="relative">
          <h2 className="font-display text-[17vw] uppercase leading-[0.88] md:text-[11vw] 2xl:text-[10rem]">
            Let&apos;s explore
            <br />
            together<span className="text-signal">.</span>
          </h2>

          {/* Hand-drawn arrow + script note */}
          <div className="pointer-events-none absolute right-0 top-0 hidden w-64 -rotate-6 lg:block">
            <p className="font-script text-4xl text-paper/90">
              thanks for visiting
            </p>
            <svg
              viewBox="0 0 200 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-2 w-48 text-signal"
              aria-hidden="true"
            >
              <path d="M5 60 C 50 10, 110 10, 185 45" />
              <path d="M165 28 L187 46 L160 56" />
            </svg>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-8 border-t border-paper/15 pt-8 text-xs text-paper/60 md:flex-row md:items-end">
          <div>
            <p className="font-display text-2xl uppercase tracking-wide text-paper">
              James Estrera
            </p>
            <p className="mt-2">
              Beyond the Classroom. An educational tour digital portfolio.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <p>© 2026 James. All rights reserved.</p>

            <a
              href="#overview"
              className="bg-signal px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:bg-white hover:text-ink"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}