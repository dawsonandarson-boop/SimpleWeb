export type Social = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
};

// ============================================================
// PROFIL UTAMA
// TODO: ganti email, LinkedIn, dan URL sosial dengan milikmu.
// ============================================================

export const site = {
  name: "Dawson",
  role: "Web Exploitation · CTF Player",
  title: "Dawson — Web Exploitation & CTF Portfolio",
  description:
    "Web exploitation specialist and CTF player. Writeups, labs, and security tooling across OSINT, reverse engineering, and binary exploitation.",
  email: "hello@dawson.dev", // TODO
  location: "Remote · UTC+7", // TODO
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/DawsonSigma", // TODO
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/dawson", // TODO
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:hello@dawson.dev", // TODO
      icon: "mail",
    },
  ] satisfies Social[],
};

// href memakai "/#..." supaya tetap bekerja dari halaman writeup.
export const nav = [
  { label: "Skills", href: "/#skills" },
  { label: "Work", href: "/#work" },
  { label: "Labs", href: "/#platforms" },
  { label: "Writeups", href: "/#writeups" },
  { label: "Music", href: "/#off-the-clock" },
  { label: "Contact", href: "/#contact" },
];

// TODO: ganti dengan aktivitas kamu saat ini.
export const now = [
  "grinding HTB web challenges",
  "building RequestLab",
  "writing up CTF notes",
];
