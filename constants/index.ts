export const SITE = {
  name: "Ruchel Afwa Mabrur",
  shortName: "Raizel",
  role: "Developer · Cybersecurity · AI",
  tagline: "Membangun sistem di persimpangan web, keamanan siber, dan AI.",
  email: "ruchelafwa@gmail.com",
  location: "Batam, Indonesia",
};

export const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS = [
  {
    id: "01",
    title: "Raizel AI",
    category: "AI Coding Assistant",
    year: "2026",
    description:
      "Experimental AI system for codebase understanding, file operations, artifact generation, and streaming responses.",
    descriptionId:
      "Sistem AI eksperimental untuk pemahaman codebase, operasi file, generasi artefak, dan respons streaming.",
    impact: "Multi-step tool execution & real-time streaming",
    impactId: "Eksekusi multi-tool & streaming real-time",
    link: "https://raizel-ai.vercel.app",
    github: "https://github.com/ruchels/raizel-ai",
    tags: ["Next.js", "React", "TypeScript", "OpenAI SDK", "Tailwind CSS"],
    color: "#a78bfa",
  },
  {
    id: "02",
    title: "BAP Online",
    category: "Government Administration System",
    year: "2026",
    description:
      "Web-based investigation report (BAP) system for Kantor Imigrasi Kelas I TPI Tanjungpinang with Google Apps Script & Fonnte WhatsApp notifications.",
    descriptionId:
      "Sistem berbasis web untuk Berita Acara Pemeriksaan Kantor Imigrasi Kelas I TPI Tanjungpinang dengan integrasi Google Apps Script & notifikasi Fonnte.",
    impact: "Deployed in production · Automated WhatsApp alerts",
    impactId: "Dipakai di instansi · Notifikasi WhatsApp otomatis",
    link: "https://bap-online-inteldakimtpi.vercel.app",
    github: "https://github.com/ruchels/bap-online-inteldakimtpi",
    tags: ["JavaScript", "HTML & CSS", "Google Apps Script", "Google Sheets"],
    color: "#f59e0b",
  },
  {
    id: "03",
    title: "SIMANTAP",
    category: "Internal Operations Platform",
    year: "2026",
    description:
      "Digital internal workflow & administration platform built for Kantor Imigrasi Kelas I TPI Tanjungpinang.",
    descriptionId:
      "Platform digital alur operasional internal Kantor Imigrasi Kelas I TPI Tanjungpinang.",
    impact: "Streamlined internal document tracking",
    impactId: "Digitalisasi alur dokumen internal instansi",
    link: "https://github.com/ruchels",
    github: "https://github.com/ruchels",
    tags: ["JavaScript", "Web App", "Google Apps Script"],
    color: "#38bdf8",
  },
  {
    id: "04",
    title: "Apex Breacher",
    category: "Security Experiment",
    year: "2026",
    description:
      "Cybersecurity experimentation tooling inspired by LKS Cyber Security competitions for vulnerability analysis and exploitation.",
    descriptionId:
      "Tooling eksperimen keamanan siber terinspirasi dari kompetisi LKS Cyber Security untuk eksploitasi dan analisis kerentanan.",
    impact: "Built for 7-domain CTF workflows",
    impactId: "Dirancang untuk alur CTF 7 bidang keamanan",
    link: "https://github.com/ruchels",
    github: "https://github.com/ruchels",
    tags: ["Cybersecurity", "Python", "Scripting"],
    color: "#ef4444",
  },
];

export const CTF_DOMAINS = [
  "Web Exploitation",
  "Cryptography",
  "Digital Forensics",
  "Reverse Engineering",
  "OSINT",
  "Steganography",
  "Binary Exploitation",
];

export const SKILLS = [
  { name: "Web Exploitation & CTF", level: 92 },
  { name: "Next.js / React / TypeScript", level: 90 },
  { name: "Digital Forensics & Reverse Eng", level: 88 },
  { name: "AI Agents & OpenAI SDK", level: 85 },
  { name: "Google Apps Script & APIs", level: 88 },
  { name: "Linux & Networking", level: 90 },
  { name: "Cryptography & Steganography", level: 84 },
  { name: "Tailwind CSS & Frontend", level: 86 },
];

export const STACK = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "OpenAI SDK",
  "JavaScript", "Python", "Linux", "Networking", "Google Apps Script",
  "Cryptography", "Reverse Engineering", "Digital Forensics", "Vercel", "Git",
];

export const EXPERIENCE = [
  {
    year: "2026 — Now",
    role: "Mahasiswa Teknologi Informasi (Semester 1)",
    company: "Universitas Internasional Batam",
    description:
      "Fokus pada rekayasa perangkat lunak, arsitektur sistem cerdas, dan eksplorasi implementasi AI agentik.",
  },
  {
    year: "2026",
    role: "Juara 2 LKS Cyber Security",
    company: "Tingkat Provinsi Kepulauan Riau",
    description:
      "Menguji 7 bidang kompetisi: Web Exploitation, Cryptography, Digital Forensics, Reverse Engineering, OSINT, Steganography, dan Binary Exploitation.",
  },
  {
    year: "2026",
    role: "Web & Systems Developer",
    company: "Kantor Imigrasi Kelas I TPI Tanjungpinang",
    description:
      "Mengembangkan sistem praktis BAP Online dan SIMANTAP untuk digitalisasi administrasi dan alur Berita Acara Pemeriksaan.",
  },
  {
    year: "2026",
    role: "Teknik Komputer dan Jaringan",
    company: "SMKN 4 Tanjungpinang",
    description:
      "Membangun fondasi kuat dalam jaringan komputer, administrasi server Linux, protokol internet, dan keamanan dasar sistem.",
  },
];
