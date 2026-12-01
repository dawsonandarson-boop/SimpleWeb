---
title: "Unpacking a license check in a dropped binary"
description: "A sample reverse engineering writeup: triaging a packed binary, recovering the main logic, and finding the branch that decided success."
category: "Reverse Engineering"
difficulty: "Medium"
date: 2026-08-03
tags: ["Unpacking", "Static analysis", "License check"]
tools: ["Detect It Easy", "Ghidra", "x64dbg"]
ctf: "Practice challenge"
draft: false
---

_Sample writeup. Replace this file with your own notes, screenshots, and payloads._

## Summary

The sample binary asked for a license key and printed a success message when the
key was valid. It was packed, so the first task was identifying the packer and
getting to the real code. The actual validation was a short string comparison
hidden behind an obfuscated call.

## Triage

Detect It Easy flagged a common packer and a Windows PE executable. `strings`
showed almost nothing useful, which confirmed the packer was doing its job. I
loaded the binary in x64dbg, set a breakpoint on the unpacking stub, and dumped
the image after the tail jump.

## Static analysis

The unpacked binary in Ghidra had a much smaller call graph. One function
handled the license input and called a second function that built a candidate
string in a loop:

```c
for (i = 0; i < 16; i++) {
    candidate[i] = input[i] ^ key[i % key_len];
}
```

The result was compared against a constant buffer. That was the whole check.
No network call, no cryptographic signature, just a reversible transform.

## Recovering the key

I extracted the constant buffer from Ghidra and reversed the XOR with the same
key bytes. The resulting key was a readable string, which matched the success
message seen at runtime.

## Lessons

- Identify the packer before spending time on static analysis.
- Break on the unpacking stub and dump after the tail jump.
- Small loops around input are worth reading line by line.
- If the check is reversible, reimplement it instead of patching the binary.

## Next steps

A cleaner solution would script the extraction from the Ghidra database and
verify it against the binary in a harness. That is the version worth keeping for
future challenges.
