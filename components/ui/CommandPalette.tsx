"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Terminal,
  Compass,
  Shield,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  Globe,
  Search,
  X,
} from "lucide-react";
import { CTF_DOMAINS, PROJECTS, SITE, STACK } from "@/constants";
import { useLanguage } from "@/lib/language";
import { scrollToSection } from "@/components/ui/FloatingDock";

type CommandItem = {
  id: string;
  group: "terminal" | "navigate" | "actions";
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [terminalOutput, setTerminalOutput] = useState<{
    cmd: string;
    lines: string[];
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { lang, toggleLang } = useLanguage();

  useEffect(() => {
    const openPalette = () => {
      setQuery("");
      setSelectedIndex(0);
      setOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setSelectedIndex(0);
          }
          return !prev;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", openPalette);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", openPalette);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(id);
  }, [open]);

  const commands = useMemo<CommandItem[]>(() => {
    const isId = lang === "id";
    return [
      {
        id: "cmd-whoami",
        group: "terminal",
        label: "whoami",
        hint: isId ? "Profil singkat & identitas" : "Identity & role summary",
        keywords: "whoami profile bio ruchel raizel",
        icon: <Terminal className="w-4 h-4 text-[#c8a882]" />,
        run: () =>
          setTerminalOutput({
            cmd: "$ whoami",
            lines: [
              `${SITE.name} (${SITE.shortName})`,
              `Role: ${SITE.role}`,
              `Base: ${SITE.location}`,
              isId
                ? "Fokus: Rekayasa web, keamanan siber (CTF), dan AI agentik."
                : "Focus: Web engineering, cybersecurity (CTF), and agentic AI.",
            ],
          }),
      },
      {
        id: "cmd-ctf",
        group: "terminal",
        label: "ctf --achievements",
        hint: isId
          ? "Juara 2 LKS Cyber Security Kepri (7 bidang)"
          : "2nd Place LKS Cyber Security Kepri (7 domains)",
        keywords: "ctf security lks cyber achievement forensik",
        icon: <Shield className="w-4 h-4 text-[#c8a882]" />,
        run: () =>
          setTerminalOutput({
            cmd: "$ ctf --achievements",
            lines: [
              isId
                ? "🏆 Juara 2 LKS Cyber Security — Provinsi Kepulauan Riau (2026)"
                : "🏆 2nd Place LKS Cyber Security — Riau Islands Province (2026)",
              `Domains: ${CTF_DOMAINS.join(" · ")}`,
            ],
          }),
      },
      {
        id: "cmd-projects",
        group: "terminal",
        label: "ls ./projects",
        hint: isId ? "Daftar flagship projects" : "List flagship projects",
        keywords: "projects raizel bap simantap apex",
        icon: <Sparkles className="w-4 h-4 text-[#c8a882]" />,
        run: () =>
          setTerminalOutput({
            cmd: "$ ls ./projects",
            lines: PROJECTS.map(
              (p) => `[${p.id}] ${p.title} — ${isId ? p.impactId : p.impact}`
            ),
          }),
      },
      {
        id: "cmd-stack",
        group: "terminal",
        label: "cat stack.json",
        hint: isId ? "Tech stack utama" : "Core tech stack",
        keywords: "stack tech nextjs react python linux",
        icon: <Terminal className="w-4 h-4 text-[#c8a882]" />,
        run: () =>
          setTerminalOutput({
            cmd: "$ cat stack.json",
            lines: [STACK.join(" · ")],
          }),
      },
      {
        id: "nav-top",
        group: "navigate",
        label: isId ? "00 · Kembali ke IDE Hero" : "00 · Back to IDE Hero",
        hint: "#top",
        keywords: "top hero ide vscode",
        icon: <Compass className="w-4 h-4 text-neutral-400" />,
        run: () => {
          setOpen(false);
          scrollToSection("top");
        },
      },
      {
        id: "nav-about",
        group: "navigate",
        label: isId ? "01 · Tentang & Perjalanan" : "01 · About & Journey",
        hint: "#about",
        keywords: "about story journey uib",
        icon: <Compass className="w-4 h-4 text-neutral-400" />,
        run: () => {
          setOpen(false);
          scrollToSection("about");
        },
      },
      {
        id: "nav-projects",
        group: "navigate",
        label: isId ? "02 · Galeri Proyek" : "02 · Project Showcase",
        hint: "#projects",
        keywords: "projects showcase parallax",
        icon: <Compass className="w-4 h-4 text-neutral-400" />,
        run: () => {
          setOpen(false);
          scrollToSection("projects");
        },
      },
      {
        id: "nav-flagship",
        group: "navigate",
        label: isId ? "Flagship & Dampak Nyata" : "Flagship & Impact",
        hint: "#flagship",
        keywords: "flagship impact metrics case study",
        icon: <Compass className="w-4 h-4 text-neutral-400" />,
        run: () => {
          setOpen(false);
          scrollToSection("flagship");
        },
      },
      {
        id: "nav-contact",
        group: "navigate",
        label: isId ? "04 · Hubungi Saya" : "04 · Contact Me",
        hint: "#contact",
        keywords: "contact email linkedin",
        icon: <Compass className="w-4 h-4 text-neutral-400" />,
        run: () => {
          setOpen(false);
          scrollToSection("contact");
        },
      },
      {
        id: "act-email",
        group: "actions",
        label: copied
          ? isId
            ? "Email tersalin!"
            : "Email copied!"
          : isId
          ? `Salin Email (${SITE.email})`
          : `Copy Email (${SITE.email})`,
        hint: "Clipboard",
        keywords: "copy email mail ruchel",
        icon: copied ? (
          <Check className="w-4 h-4 text-emerald-400" />
        ) : (
          <Copy className="w-4 h-4 text-neutral-400" />
        ),
        run: () => {
          navigator.clipboard?.writeText(SITE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "act-github",
        group: "actions",
        label: "Open GitHub (@ruchels)",
        hint: "External",
        keywords: "github repo code",
        icon: <ExternalLink className="w-4 h-4 text-neutral-400" />,
        run: () => {
          window.open("https://github.com/ruchels", "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
      {
        id: "act-lang",
        group: "actions",
        label: isId ? "Ganti Bahasa → English (EN)" : "Switch Language → Indonesia (ID)",
        hint: lang.toUpperCase(),
        keywords: "language bahasa english indonesia en id",
        icon: <Globe className="w-4 h-4 text-[#c8a882]" />,
        run: () => toggleLang(),
      },
    ];
  }, [lang, copied, toggleLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q)
    );
  }, [query, commands]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-start justify-center pt-[12vh] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            aria-label="Close command palette"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl rounded-2xl border border-white/15 bg-[#0c0c0f]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-[#c8a882] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={
                  lang === "id"
                    ? "Ketik perintah (whoami, ctf, projects) atau cari section..."
                    : "Type a command (whoami, ctf, projects) or jump to section..."
                }
                className="w-full bg-transparent text-sm text-[#f0ece4] placeholder:text-neutral-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Inline terminal output */}
            {terminalOutput && (
              <div className="px-4 py-3 bg-[#070709] border-b border-white/10 font-mono text-xs">
                <div className="flex items-center justify-between text-[#c8a882] mb-1.5">
                  <span>{terminalOutput.cmd}</span>
                  <button
                    type="button"
                    onClick={() => setTerminalOutput(null)}
                    className="text-[10px] text-neutral-500 hover:text-neutral-300"
                  >
                    clear
                  </button>
                </div>
                <div className="space-y-1 text-neutral-300">
                  {terminalOutput.lines.map((line, idx) => (
                    <div key={idx} className="leading-relaxed">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Command list */}
            <div className="max-h-[52vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-neutral-500">
                  {lang === "id" ? "Perintah tidak ditemukan." : "No matching commands."}
                </div>
              ) : (
                filtered.map((item, i) => {
                  const active = i === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(i)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors ${
                        active ? "bg-white/10" : "hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {item.icon}
                        <span className="text-sm text-[#f0ece4] truncate font-medium">
                          {item.label}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-neutral-500 shrink-0 ml-3">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span>↑↓ navigate · ↵ run · esc close</span>
              <span className="text-[#c8a882]/80">raizel.sh</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CommandPalette;
