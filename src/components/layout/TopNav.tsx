"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Destinations", href: "#destinations" },
  { label: "Documents", href: "#documentation" },
  { label: "Learnings", href: "#learnings" },
  { label: "Gallery", href: "#gallery" },
];

export default function TopNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/15 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1500px] items-center justify-between px-5 md:px-10">
        <a
          href="#overview"
          className="font-display text-2xl uppercase tracking-wide"
        >
          James<sup className="ml-0.5 text-[10px]">®</sup>
        </a>

        <p className="hidden text-[10px] leading-4 text-ink/60 lg:block">
          Educational tour portfolio
          <br />
          HCDC BSIT, 2026
        </p>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-semibold uppercase tracking-wide transition hover:text-signal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="h-3 w-3 rounded-full bg-ink" />

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-ink/15 bg-paper md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/10 px-5 py-4 font-display text-3xl uppercase"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}