"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * POP_HEIGHT: how tall the photo area is compared to the red circle (in %).
 *   100 = photo stays fully inside the circle
 *   128 = the head pops out above the circle (current)
 *   140 = bigger photo, more pop
 */
const POP_HEIGHT = 128;

export default function HeroPortrait() {
  const stageRef = useRef<HTMLDivElement>(null);

  // 3D tilt that follows the mouse.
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
        const py =
          ((event.clientY - (rect.top + rect.height / 2)) / window.innerHeight) *
          2;

        stage.style.setProperty("--px", px.toFixed(3));
        stage.style.setProperty("--py", py.toFixed(3));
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
      className="hero-in relative flex items-center justify-center px-5 pb-12 pt-28 lg:px-8"
      style={{ ["--delay" as string]: "2.7s" }}
    >
      <div ref={stageRef} className="relative w-full max-w-[440px]">
        {/* Handwritten note + arrow, sits above-left of the circle */}
        <div className="pointer-events-none absolute -top-24 left-0 z-20 -rotate-6">
          <p className="font-script text-3xl leading-[1.05] md:text-5xl">
            Beyond the
            <br />
            Classroom
          </p>

          <svg
            viewBox="0 0 120 50"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ml-24 -mt-1 w-24 text-signal"
            aria-hidden="true"
          >
            <path d="M4 8 C 40 4, 80 14, 104 40" />
            <path d="M90 36 L105 42 L106 25" />
          </svg>
        </div>

        {/* Badge */}
        <div className="relative">
          {/* Badge: tilts with the mouse, floats gently */}
          <div
            className="transition-transform duration-300 ease-out"
            style={{
              transform:
                "perspective(900px) rotateY(calc(var(--px, 0) * 9deg)) rotateX(calc(var(--py, 0) * -7deg))",
            }}
          >
            <div className="portrait-float">
              <div className="relative aspect-square w-full">
                {/* Red circle */}
                <div className="absolute inset-0 rounded-full bg-signal" />

                {/* Photo: clipped at the bottom by the circle, free at the top */}
                <div
                  className="absolute inset-x-0 bottom-0 overflow-hidden rounded-b-full"
                  style={{ height: `${POP_HEIGHT}%` }}
                >
                  <Image
                    src="/images/profile.png"
                    alt="James Estrera"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Caption */}
        <div className="mt-10 flex items-end justify-between border-t border-ink/15 pt-4">
          <span className="font-display text-2xl uppercase leading-none">
            James Estrera
          </span>
          <span className="text-right text-[11px] font-semibold uppercase leading-4 tracking-wide text-ink/60">
            Student / Explorer
            <br />
            Learner
          </span>
        </div>
      </div>
    </div>
  );
}