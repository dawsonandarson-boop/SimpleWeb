import type { Category } from "./categories";

export type ProjectStatus = "Planned" | "In Progress" | "Shipped";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  category: Category;
  summary: string;
  details: string;
  features: string[];
  stack: string[];
  year: string;
  href?: string;
};

// ============================================================
// PROYEK — 02
// TODO: ganti 3 proyek placeholder ini dengan proyekmu.
// - id      : unik, dipakai untuk modal detail
// - status  : "Planned" | "In Progress" | "Shipped"
// - href    : opsional, isi URL repo kalau sudah publik
// ============================================================

export const projects: Project[] = [
  {
    id: "requestlab",
    name: "RequestLab",
    tagline: "Web request triage workbench",
    status: "In Progress",
    category: "Web Exploitation",
    summary:
      "A focused workspace for turning raw HTTP traffic into a clean, testable map of an application.",
    details:
      "During CTFs and practice assessments I kept bouncing between proxy history, notes, and ad-hoc scripts. RequestLab is a small local app that ingests proxy exports, groups requests by endpoint, and makes response diffs across roles obvious. It is not another scanner - it is a readable surface map that ends with an exportable finding note.",
    features: [
      "Import Burp and Caido history exports",
      "Group and tag endpoints by feature or auth state",
      "Diff responses between user roles",
      "Export a Markdown findings skeleton",
    ],
    stack: ["Python", "FastAPI", "SQLite", "HTMX"],
    year: "2026",
  },
  {
    id: "ctf-recon-kit",
    name: "CTF Recon Kit",
    tagline: "First-15-minutes automation",
    status: "Planned",
    category: "OSINT",
    summary:
      "A repeatable recon flow for CTF web challenges and small, clearly scoped targets.",
    details:
      "A collection of small scripts and a container image that handle the boring first pass: DNS, headers, paths, technology fingerprints, and public asset discovery. Every run writes a dated folder with raw output and a short summary, so a writeup can be assembled from evidence instead of memory.",
    features: [
      "One command for DNS, headers, paths, and fingerprints",
      "Scope-safe defaults and rate limits",
      "Raw output saved into a dated folder",
      "Generates a writeup outline from findings",
    ],
    stack: ["Bash", "Nuclei", "ffuf", "Docker"],
    year: "2026",
  },
  {
    id: "poc-harness",
    name: "PoC Harness",
    tagline: "Reproducible web CVE labs",
    status: "Planned",
    category: "Web Exploitation",
    summary:
      "Reproducible vulnerable environments for studying web CVEs without rebuilding a VM every time.",
    details:
      "A set of version-pinned Docker Compose stacks for selected web CVEs, each seeded with enough data to demonstrate the bug and capture a clean request/response pair. The point is to make vulnerability research repeatable, documentable, and safe to reset.",
    features: [
      "One-command stacks for selected web CVEs",
      "Version-pinned containers and seeded data",
      "Request/response capture for notes",
      "Reset-to-clean between experiments",
    ],
    stack: ["Docker Compose", "Python", "Playwright"],
    year: "2026",
  },
];

export const projectStatusStyles: Record<ProjectStatus, string> = {
  Planned: "border-line bg-white/5 text-muted",
  "In Progress": "border-web/30 bg-web/10 text-web",
  Shipped: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
};
