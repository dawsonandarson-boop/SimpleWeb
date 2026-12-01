export type PlatformStat = {
  label: string;
  value: string;
};

export type PlatformProfile = {
  id: "htb" | "thm";
  name: string;
  short: string;
  handle: string;
  profileUrl: string;
  rank: string;
  focus: string;
  stats: PlatformStat[];
  badges: string[];
  lastUpdated: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  accentGlow: string;
};

// ============================================================
// PROFIL HACK THE BOX & TRYHACKME — 03
//
// TODO: ISI DATA PROFIL DI SINI
// 1. handle      -> username publik kamu
// 2. profileUrl  -> tempel link profil (kosongkan "" kalau belum mau ditampilkan)
// 3. rank        -> rank yang tampil di profil
// 4. stats       -> angka statis; update manual kapan saja
// 5. badges      -> contoh: ["Pro Hacker", "Season 8"]
// 6. lastUpdated -> tanggal snapshot, mis. "Dec 2026"
//
// Data ini sengaja statis supaya tidak butuh backend/API key.
// Kalau mau badge resmi, lihat komentar embed di
// src/components/Platforms.astro.
// ============================================================

export const platforms: PlatformProfile[] = [
  {
    id: "htb",
    name: "Hack The Box",
    short: "HTB",
    handle: "your_htb_username", // TODO
    profileUrl: "", // TODO: https://app.hackthebox.com/profile/XXXXXX
    rank: "Unranked", // TODO
    focus: "Web challenges · Seasonal machines",
    stats: [
      { label: "Global rank", value: "—" }, // TODO
      { label: "Machines", value: "0" }, // TODO
      { label: "Challenges", value: "0" }, // TODO
    ],
    badges: [], // TODO: contoh ["Pro Hacker", "Season 8"]
    lastUpdated: "—", // TODO: contoh "Dec 2026"
    accentText: "text-[#9fef00]",
    accentBg: "bg-[#9fef00]/10",
    accentBorder: "border-[#9fef00]/25",
    accentGlow: "bg-[#9fef00]/10",
  },
  {
    id: "thm",
    name: "TryHackMe",
    short: "THM",
    handle: "your_thm_username", // TODO
    profileUrl: "", // TODO: https://tryhackme.com/p/your_username
    rank: "Unranked", // TODO
    focus: "Web fundamentals · CTF rooms",
    stats: [
      { label: "Global rank", value: "—" }, // TODO
      { label: "Rooms", value: "0" }, // TODO
      { label: "Streak", value: "0 days" }, // TODO
    ],
    badges: [], // TODO: contoh ["Web Fundamentals", "OWASP Top 10"]
    lastUpdated: "—", // TODO: contoh "Dec 2026"
    accentText: "text-[#ff5c5c]",
    accentBg: "bg-[#ff5c5c]/10",
    accentBorder: "border-[#ff5c5c]/25",
    accentGlow: "bg-[#ff5c5c]/10",
  },
];
