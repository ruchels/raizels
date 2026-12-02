"use client";

import React from "react";
import { Award, ArrowUpRight, Cpu, ShieldCheck, Building2 } from "lucide-react";
import { CTF_DOMAINS, PROJECTS } from "@/constants";
import { useLanguage } from "@/lib/language";

export function ImpactHighlights() {
  const { lang } = useLanguage();
  const isId = lang === "id";

  return (
    <section
      id="impact"
      className="relative w-full bg-[#080808] text-[#f0ece4] py-24 px-6 sm:px-10 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#c8a882] mb-3">
              {isId ? "Dampak & Kredensial" : "Proof & Impact"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              {isId
                ? "Sistem Nyata. Teruji di Kompetisi."
                : "Shipped Systems. Battle-Tested."}
            </h2>
          </div>
          <p className="text-sm text-neutral-400 max-w-md">
            {isId
              ? "Bukan sekadar demo—sistem yang dipakai instansi nyata dan teruji di kompetisi keamanan siber."
              : "Not just demos—production systems deployed for real institutions and tested in cybersecurity competitions."}
          </p>
        </div>

        {/* Top Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          {/* LKS Cyber Security Card */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0d0d10] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(200,168,130,0.14) 0%, transparent 70%)",
              }}
            />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c8a882]/10 border border-[#c8a882]/30 text-[#c8a882] text-xs font-mono mb-5">
                <Award className="w-3.5 h-3.5" />
                <span>
                  {isId
                    ? "Juara 2 · LKS Cyber Security Provinsi Kepri (2026)"
                    : "2nd Place · LKS Cyber Security Riau Islands (2026)"}
                </span>
              </div>
              <h3 className="text-2xl font-semibold mb-2">
                {isId
                  ? "Kompetisi Keamanan Siber 7 Bidang"
                  : "7-Domain Cybersecurity Competition"}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                {isId
                  ? "Menguji ketahanan analisis, eksploitasi, dan forensik di tujuh kategori utama CTF tingkat provinsi."
                  : "Tested across seven core offensive & defensive CTF disciplines at the provincial championship level."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CTF_DOMAINS.map((domain) => (
                <span
                  key={domain}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-neutral-300"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>

          {/* Government Production Systems */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0d0d10] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 text-xs font-mono mb-5">
                <Building2 className="w-3.5 h-3.5 text-[#c8a882]" />
                <span>Kantor Imigrasi Kelas I TPI Tanjungpinang</span>
              </div>
              <h3 className="text-2xl font-semibold mb-2">
                {isId ? "Digitalisasi Alur Instansi" : "Production Gov-Tech Systems"}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                {isId
                  ? "Membangun BAP Online dan SIMANTAP untuk mempercepat administrasi pemeriksaan dan notifikasi WhatsApp otomatis."
                  : "Built BAP Online & SIMANTAP to digitize investigation reporting workflows with automated WhatsApp notifications."}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
              <div>
                <div className="text-2xl font-semibold text-[#c8a882]">2</div>
                <div className="text-xs text-neutral-400">
                  {isId ? "Sistem Aktif" : "Live Systems"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-[#c8a882]">100%</div>
                <div className="text-xs text-neutral-400">
                  {isId ? "Alur Terdigitalisasi" : "Digital Workflow"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Flagship Quick Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROJECTS.map((p) => (
            <a
              key={p.id}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-[#0d0d10] p-5 hover:border-[#c8a882]/50 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-3">
                  <span>{p.id}</span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-[#c8a882] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h4 className="text-base font-semibold text-[#f0ece4] group-hover:text-[#c8a882] transition-colors">
                  {p.title}
                </h4>
                <p className="text-xs text-neutral-400 mt-1.5 line-clamp-2">
                  {isId ? p.descriptionId : p.description}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#c8a882]/90 pt-3 border-t border-white/5">
                {p.id === "04" ? (
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Cpu className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="truncate">{isId ? p.impactId : p.impact}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ImpactHighlights;
