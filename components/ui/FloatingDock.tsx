"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Command, Globe } from "lucide-react";
import { getLenis } from "@/hooks/useLenis";
import { useLanguage } from "@/lib/language";

type Chapter = {
  id: string;
  num: string;
  labelEn: string;
  labelId: string;
};

const CHAPTERS: Chapter[] = [
  { id: "top", num: "00", labelEn: "IDE", labelId: "IDE" },
  { id: "about", num: "01", labelEn: "About", labelId: "Tentang" },
  { id: "projects", num: "02", labelEn: "Work", labelId: "Karya" },
  { id: "gallery", num: "03", labelEn: "Gallery", labelId: "Galeri" },
  { id: "contact", num: "04", labelEn: "Contact", labelId: "Kontak" },
];

export function scrollToSection(id: string) {
  const lenis = getLenis();
  if (id === "top") {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

export function FloatingDock() {
  const [activeId, setActiveId] = useState<string>("top");
  const { lang, toggleLang } = useLanguage();

  useEffect(() => {
    const ids = CHAPTERS.map((c) => c.id).filter((id) => id !== "top");
    const visibleMap = new Map<string, number>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (visibleMap.size === 0) {
          if (window.scrollY < window.innerHeight * 0.8) {
            setActiveId("top");
          }
          return;
        }

        let bestId = "top";
        let bestRatio = -1;
        for (const [id, ratio] of visibleMap.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActiveId(bestId);
      },
      { threshold: [0.1, 0.35, 0.6] }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }

    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapter navigation"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] max-w-[95vw]"
    >
      <div
        className="flex items-center gap-1 px-2 py-1.5 rounded-full border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
        style={{
          background: "rgba(10, 10, 12, 0.78)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <div className="flex items-center gap-0.5 sm:gap-1">
          {CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollToSection(ch.id)}
                className="relative px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap"
                style={{
                  color: isActive ? "#080808" : "rgba(240, 236, 228, 0.72)",
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="floating-dock-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: "#c8a882" }}
                  />
                )}
                <span className="relative z-10 font-mono text-[10px] opacity-75">
                  {ch.num}
                </span>
                <span className="relative z-10 hidden sm:inline">
                  {lang === "en" ? ch.labelEn : ch.labelId}
                </span>
              </button>
            );
          })}
        </div>

        <span className="h-4 w-px bg-white/10 mx-1" aria-hidden />

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
          aria-label="Open command palette"
          title="Command Palette (Ctrl+K / ⌘K)"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-mono text-[#f0ece4]/80 hover:text-[#c8a882] hover:bg-white/5 transition-colors"
        >
          <Command className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">K</span>
        </button>

        <button
          type="button"
          onClick={toggleLang}
          aria-label="Toggle language"
          title={lang === "en" ? "Switch to Indonesian" : "Ganti ke Bahasa Inggris"}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-mono text-[#c8a882] hover:bg-white/5 transition-colors"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{lang.toUpperCase()}</span>
        </button>
      </div>
    </nav>
  );
}

export default FloatingDock;
