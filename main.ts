// SPDX-License-Identifier: MIT
// crypto-last-day-headline — make.fun entry for
// u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// Writes one newspaper headline from crypto's last day to
// /output/entry.txt. Deterministic: no input, no network, no clock,
// no randomness — the same headline on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The headline, written as a newspaper obituary notice. Crypto was
// born with the Bitcoin genesis block in January 2009, so it dies
// aged 17 — in the week Bitcoin actually crashed ~12% to ~$50,819
// (3 Dec 2026) on an NSA post-quantum warning and ~$1.8B of
// liquidations, most of them longs. "Just a correction" is what the
// family always says; the dip-buyer at the funeral is the last
// believer left.
const HEADLINE =
  "CRYPTO, 17, DIES OF A CORRECTION; SURVIVED BY 40,000 OBITUARIES AND ONE MAN STILL BUYING THE DIP";

// The headline as a function, so the hand-in reads it from one place.
function headlineText(): string {
  return HEADLINE;
}

// Write the headline to the grader's output file.
function handIn(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", headlineText(), "utf8");
}

handIn();
