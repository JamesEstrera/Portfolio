"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor: a small dot that sticks to the mouse and a larger ring that
 * trails behind it. The ring grows over links/buttons and shrinks on click.
 * It is disabled on touch screens and when reduced motion is requested.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reduceMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;

    const show = (visible: boolean) => {
      const opacity = visible ? "1" : "0";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const onMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      show(true);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const interactive = target?.closest(
        "a, button, [role='button'], input, textarea, select, label"
      );
      ring.dataset.state = interactive ? "hover" : "idle";
    };

    const onDown = () => ring.setAttribute("data-down", "true");
    const onUp = () => ring.removeAttribute("data-down");
    const onLeave = () => show(false);
    const onEnter = () => show(true);

    const loop = () => {
      ringX += (x - ringX) * 0.16;
      ringY += (y - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        data-state="idle"
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[300] h-10 w-10 rounded-full border-2 border-white opacity-0 mix-blend-difference transition-[width,height,background-color,opacity] duration-300 data-[state=hover]:h-16 data-[state=hover]:w-16 data-[state=hover]:bg-white data-[down=true]:h-6 data-[down=true]:w-6"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[300] h-2 w-2 rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-300"
      />
    </>
  );
}