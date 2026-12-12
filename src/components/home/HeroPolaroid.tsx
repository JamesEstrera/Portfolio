"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { destinations } from "@/data/destination";

/** Point the hanging group swings from (far above = slow, natural swing). */
const PIVOT = "50% -140px";

/** Photo height compared to the red square (%). Above 100 = the head pops above the square. */
const PHOTO_HEIGHT = 106;

export default function HeroPolaroid() {
  const stageRef = useRef<HTMLDivElement>(null);

  // Sways toward the mouse.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduceMotion) return;

    let raf = 0;

    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const px =
          ((event.clientX - (rect.left + rect.width / 2)) / window.innerWidth) *
          2;
        stage.style.setProperty("--px", px.toFixed(3));
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      className="hero-in relative flex justify-center overflow-hidden px-5 pb-14 lg:px-8"
      style={{ ["--delay" as string]: "2.7s" }}
    >
      <div ref={stageRef} className="relative w-[270px] sm:w-[300px]">
        <div
          className="transition-transform duration-500 ease-out"
          style={{
            transformOrigin: PIVOT,
            transform: "rotate(calc(var(--px, 0) * 4deg))",
          }}
        >
          <div className="id-swing" style={{ transformOrigin: PIVOT }}>
            {/* String (comes in from the top edge) */}
            <span
              aria-hidden="true"
              className="mx-auto block h-[110px] w-px bg-ink"
            />

            {/* Clothespin */}
            <div
              aria-hidden="true"
              className="relative z-20 mx-auto -mb-6 h-12 w-6 rounded-sm bg-ink shadow-md"
            >
              <span className="absolute inset-x-0 top-1/2 h-px bg-paper/30" />
              <span className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-paper/60" />
            </div>

            <div className="relative">
              {/* Ticket stub peeking out behind the photo */}
              <div
                aria-hidden="true"
                className="absolute -right-12 bottom-8 z-0 w-36 rotate-[8deg] bg-signal p-3 text-white shadow-lg"
              >
                <div className="border-l-2 border-dashed border-white/50 pl-3">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] opacity-80">
                    Admit one
                  </p>
                  <p className="mt-1 font-display text-5xl leading-none">
                    {String(destinations.length).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide">
                    Stops / 1 day
                  </p>
                </div>
              </div>

              {/* Polaroid */}
              <div className="relative z-10 -rotate-3 bg-white p-3 pb-5 shadow-[0_30px_50px_-18px_rgba(0,0,0,0.35)] ring-1 ring-ink/10 transition-transform duration-500 hover:rotate-0">
                <div className="relative aspect-[4/5] w-full bg-signal">
                  <div
                    className="absolute inset-x-0 bottom-0"
                    style={{
                      height: `${PHOTO_HEIGHT}%`,
                      clipPath: "inset(-20% 0 0 0)",
                    }}
                  >
                    <Image
                      src="/images/profile.png"
                      alt="James Estrera"
                      fill
                      priority
                      sizes="300px"
                      className="object-contain object-bottom"
                    />
                  </div>
                </div>

                <div className="px-1 pt-3 text-center">
                  <p className="font-script text-4xl leading-none">
                    James Estrera
                  </p>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-wide text-ink/50">
                    Beyond the classroom, 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}