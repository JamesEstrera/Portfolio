"use client";

import { useEffect, useState } from "react";

const LETTERS = "JAMES".split("");

export default function IntroLoader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = reduceMotion ? 300 : 2000;
    const start = performance.now();
    const timers: ReturnType<typeof setTimeout>[] = [];
    let raf = 0;

    // Always open at the top (hero), not where the browser left off or at a #link.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (window.location.hash) {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    document.body.style.overflow = "hidden";

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }

      timers.push(
        setTimeout(() => {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          setExiting(true);
        }, 300)
      );
      timers.push(
        setTimeout(() => {
          setDone(true);
          document.body.style.overflow = "";
        }, 1300)
      );
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex flex-col justify-between bg-paper px-6 py-8 text-ink transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] md:px-12 md:py-10 ${
        exiting ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center justify-between text-[11px] font-semibold tracking-wide">
        <span>Educational tour portfolio</span>
        <span>2026</span>
      </div>

      <div>
        <div className="flex overflow-hidden pb-2">
          {LETTERS.map((letter, i) => (
            <span
              key={i}
              className="intro-letter font-display text-[26vw] uppercase leading-[0.9] md:text-[18vw]"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              {letter}
            </span>
          ))}
          <span
            className="intro-letter font-display text-[26vw] leading-[0.9] text-signal md:text-[18vw]"
            style={{ animationDelay: `${LETTERS.length * 90}ms` }}
          >
            .
          </span>
        </div>

        <p className="intro-fade font-script text-3xl md:text-5xl">
          Beyond the Classroom
        </p>
      </div>

      <div>
        <div className="mb-4 flex items-end justify-between">
          <span className="text-[11px] font-semibold tracking-wide">
            Loading
          </span>
          <span className="font-display text-6xl tabular-nums leading-none md:text-8xl">
            {String(progress).padStart(3, "0")}
          </span>
        </div>

        <div className="h-[3px] w-full bg-ink/10">
          <div className="h-full bg-signal" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}