import HeroPolaroid from "./HeroPolaroid";

export default function HeroSection() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-ink/15 pt-[68px]"
    >
      <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[1.15fr_0.85fr]">
        {/* LEFT: headline */}
        <div className="relative z-20 flex flex-col justify-between px-5 pb-10 pt-10 md:px-10 lg:min-h-[700px] lg:pt-14">
          <div>
            <p
              className="hero-in mb-6 text-[11px] font-semibold tracking-wide"
              style={{ ["--delay" as string]: "2.5s" }}
            >
              <span className="text-signal">01</span> / 06
            </p>

            <h1
              className="hero-in font-display text-[17vw] uppercase leading-[1] tracking-tight sm:text-[15vw] lg:text-[10.5vw] 2xl:text-[10rem]"
              style={{ ["--delay" as string]: "2.6s" }}
            >
              Explore.
              <br />
              Discover.
              <br />
              Experience.
            </h1>
          </div>

          <div
            className="hero-in mt-10 max-w-sm"
            style={{ ["--delay" as string]: "2.9s" }}
          >
            <p className="text-sm leading-6 text-ink/70">
              We turn a one-day educational tour into stories, places and
              lessons from beyond the classroom.
            </p>

            <a
              href="#destinations"
              className="mt-6 inline-block bg-signal px-6 py-3.5 text-[11px] font-semibold uppercase tracking-wide text-white transition hover:bg-ink"
            >
              Explore destinations
            </a>
          </div>
        </div>

        {/* RIGHT: portrait */}
        <HeroPolaroid />
      </div>
    </section>
  );
}