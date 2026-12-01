import type { Category } from "./categories";

export type Tool = {
  name: string;
  description: string;
};

export type ToolkitGroup = {
  category: Category;
  focus?: boolean;
  blurb: string;
  tools: Tool[];
};

// ============================================================
// TOOLKIT — 01
// TODO: tambah/hapus tool sesuai pengalamanmu.
// Deskripsi dibuat singkat: "buat apa", bukan sekadar daftar nama.
// Web Exploitation sengaja jadi kartu utama (focus: true).
// ============================================================

export const toolkit: ToolkitGroup[] = [
  {
    category: "Web Exploitation",
    focus: true,
    blurb:
      "Daily drivers for mapping requests, breaking auth, and turning one finding into a repeatable test.",
    tools: [
      {
        name: "Burp Suite",
        description: "Intercepting proxy for manual testing, fuzzing, and mapping auth flows.",
      },
      {
        name: "Caido",
        description: "Lightweight proxy for request replay and sifting through large HTTP histories.",
      },
      {
        name: "ffuf",
        description: "Fast content, vhost, and parameter discovery with precise filters.",
      },
      {
        name: "sqlmap",
        description: "Automating SQL injection discovery and extraction after manual confirmation.",
      },
      {
        name: "Nuclei",
        description: "Template-driven checks for known web CVEs and common misconfigurations.",
      },
      {
        name: "JWT Tool",
        description: "Probing weak secrets, algorithm confusion, and claim tampering in tokens.",
      },
    ],
  },
  {
    category: "OSINT",
    blurb: "Turning public traces into a clear picture of the target and its infrastructure.",
    tools: [
      {
        name: "theHarvester",
        description: "Collecting emails, subdomains, and hosts from public sources.",
      },
      {
        name: "Maltego",
        description: "Mapping relationships between domains, people, and infrastructure.",
      },
      {
        name: "Shodan",
        description: "Fingerprinting exposed services and internet-facing assets.",
      },
      {
        name: "Sherlock",
        description: "Checking username reuse across social and developer platforms.",
      },
    ],
  },
  {
    category: "Reverse Engineering",
    blurb: "Reading binaries until the logic gives up its secrets.",
    tools: [
      {
        name: "Ghidra",
        description: "Static decompilation and analysis for unfamiliar binaries.",
      },
      {
        name: "IDA Free",
        description: "Disassembly and cross-reference work when I need a second view.",
      },
      {
        name: "x64dbg",
        description: "Dynamic debugging for Windows targets, packers, and runtime checks.",
      },
      {
        name: "Detect It Easy",
        description: "Quick triage of file type, compiler, and packer signatures.",
      },
    ],
  },
  {
    category: "Binary Exploitation",
    blurb: "From crash to control - memory corruption tested in a controlled lab.",
    tools: [
      {
        name: "pwntools",
        description: "Python toolkit for exploit scaffolding, ELF inspection, and remote I/O.",
      },
      {
        name: "GDB + pwndbg",
        description: "Inspecting memory state and stepping through exploit primitives.",
      },
      {
        name: "ROPgadget",
        description: "Finding gadgets when NX forces a ROP chain.",
      },
      {
        name: "checksec",
        description: "First-pass mitigation audit before choosing an exploit path.",
      },
    ],
  },
];
