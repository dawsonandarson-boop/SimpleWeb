import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

import { CATEGORIES, DIFFICULTIES } from "./data/categories";

// ============================================================
// WRITEUP COLLECTION
// Setiap file Markdown di src/content/writeups/ otomatis menjadi:
// - entri di daftar writeup + filter kategori
// - halaman detail di /writeups/<nama-file>
//
// Untuk menambah writeup baru: buat file .md baru dengan frontmatter
// sesuai schema di bawah. Tidak perlu mengubah kode halaman.
// ============================================================

const writeups = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writeups" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(CATEGORIES),
    difficulty: z.enum(DIFFICULTIES),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]),
    ctf: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writeups };
