// ============================================================
// KATEGORI KEAMANAN
// Ubah label/turunan warna di sini kalau mau menambah kategori baru.
// Urutan array ini juga dipakai oleh filter di section writeups.
// ============================================================

export const CATEGORIES = [
  "Web Exploitation",
  "OSINT",
  "Reverse Engineering",
  "Binary Exploitation",
] as const;

export type Category = (typeof CATEGORIES)[number];

type CategoryMeta = {
  short: string;
  description: string;
  badge: string;
  dot: string;
};

export const categoryMeta: Record<Category, CategoryMeta> = {
  "Web Exploitation": {
    short: "Web",
    description: "Auth flows, injection, access control, and the bugs between features.",
    badge: "border-web/30 bg-web/10 text-web",
    dot: "bg-web",
  },
  OSINT: {
    short: "OSINT",
    description: "Public traces, exposed assets, and the stories they tell together.",
    badge: "border-osint/30 bg-osint/10 text-osint",
    dot: "bg-osint",
  },
  "Reverse Engineering": {
    short: "RE",
    description: "Reading binaries, unpacking logic, and finding the check that matters.",
    badge: "border-re/30 bg-re/10 text-re",
    dot: "bg-re",
  },
  "Binary Exploitation": {
    short: "Binary",
    description: "Memory corruption, mitigations, and turning a crash into control.",
    badge: "border-binary/30 bg-binary/10 text-binary",
    dot: "bg-binary",
  },
};

export const DIFFICULTIES = ["Easy", "Medium", "Hard", "Insane"] as const;

export type Difficulty = (typeof DIFFICULTIES)[number];

export const difficultyMeta: Record<Difficulty, string> = {
  Easy: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  Medium: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  Hard: "border-orange-400/30 bg-orange-400/10 text-orange-300",
  Insane: "border-rose-400/30 bg-rose-400/10 text-rose-300",
};
