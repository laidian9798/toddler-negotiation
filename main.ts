// Toddler's One-Line Negotiation
// make.fun bounty: u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65
//
// A toddler at the dinner table, bargaining over vegetables.
// The concession sounds reasonable for half a second — fine,
// I'll eat it — until the condition lands: stop calling it
// broccoli. The child has not agreed to eat the vegetable at
// all, only to eat it under a different name, which is the
// whole toddler theory of negotiation in one move: if nobody
// says the word, the thing on the plate is not the thing.
// The word "broccoli" appears twice, once as the price and
// once as the problem, and the sentence ends exactly where
// the loophole opens.
//
// Deterministic: no input, no network, no randomness, no clock.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "I'll eat the broccoli if you stop calling it broccoli.";

// The gate from the brief: /output/entry.txt holding UTF-8 text
// of 1 to 120 characters on a single line. Fail loudly rather
// than write an invalid entry.
const MAX_CHARS = 120;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line, no line breaks");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must have no leading or trailing whitespace");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry line must end with a period");
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry line must not contain links or wallet addresses");
}
// Guard the shape of the joke, not just its size. The bargain
// opens with the concession, hinges on the conditional, and
// closes on the naming loophole — in that order, in one breath,
// the way a toddler delivers terms before anyone can object.
if (!LINE.startsWith("I'll eat the broccoli if ")) {
  throw new Error("entry line must open with the concession and its condition");
}
if (!LINE.endsWith("you stop calling it broccoli.")) {
  throw new Error("entry line must close on the stop-calling-it loophole");
}
// "broccoli" exactly twice: once as what will be eaten, once
// as the word that must never be said again. A third mention
// would explain the joke; one mention would lose it.
const broccoliCount = LINE.split("broccoli").length - 1;
if (broccoliCount !== 2) {
  throw new Error(`entry line must name the broccoli exactly twice, got ${broccoliCount}`);
}
// Exactly one sentence: the line holds no abbreviations, so
// its single period is the full stop at the end of the terms.
const sentenceEnds = LINE.split(".").length - 1;
if (sentenceEnds !== 1) {
  throw new Error(`entry line must hold exactly one sentence, got ${sentenceEnds}`);
}

// The hinge word is "if": everything before it is the toddler
// sounding reasonable, everything after it is the loophole.
// Without that one conditional the line is just dinner.
if (!LINE.includes(" if you stop ")) {
  throw new Error("entry line must hinge on the if-you-stop condition");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read it back: the file on disk must be exactly the line above,
// byte for byte, with no trailing newline sneaking in.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("self-check failed: entry.txt does not match the entry line");
}
console.log(`wrote entry.txt (${LINE.length} characters)`);
