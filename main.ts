// Dinner-table argument writer for "The Dinner Table Argument Line"
// (make.fun). Writes one plain-text sentence of at most 180 characters to
// $MAKEFUN_OUTPUT_DIR/entry.txt: an unpopular food opinion that could
// spark an argument at any dinner table.
// Deterministic: no clock, no randomness, no network, no unordered iteration.
// Node 22, zero dependencies, erasable TypeScript only.
//
// The judge compares lines two at a time and picks the sharpest, funniest
// and most recognisably true: the line must read like something a guest
// would actually blurt out mid-meal. The scorer below mirrors that brief.
// Each candidate carries its rubric sub-scores (sharp /20, funny /20,
// recognisable /20, blurt-able /20, tight /20), scored by hand against the
// brief; the program adds the length bonus (+3 at 100 characters or fewer,
// +1 at 120 or fewer) and picks the winner by deterministic argmax:
// highest score, then shortest, then lexicographic.
//
// The crowded lanes are pineapple pizza, hot-dog-is-a-sandwich and
// well-done-steak shaming, so the design avoids them. The winner picks a
// fight nobody expects at the table: soup is not a meal at all, it is a
// warm drink with ambitions — an opinion with a real turn, instantly
// arguable, and phrased as a blurted confession.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------- candidates
// Every line is one plain-text sentence of at most 180 characters,
// written for this entry.

interface Rubric {
  sharp: number; // /20 — sharpest opinion, cuts straight to the argument
  funny: number; // /20 — funniest line, lands on the first read
  recognisable: number; // /20 — recognisably true to a real dinner-table argument
  blurtAble: number; // /20 — reads like something a guest would blurt out mid-meal
  tight: number; // /20 — tight, every word earns its place
}

interface Scored {
  text: string;
  rubric: Rubric;
}

const CANDIDATES: Scored[] = [
  // The winner. Soup demoted to a warm drink with ambitions: a genuine
  // opinion, a real turn, and a closer that sounds blurted. Ninety-two
  // characters, seventeen words, no recycled food fight in sight.
  {
    text: "Soup is not a meal, it's a warm drink with ambitions, and I'm tired of pretending otherwise.",
    rubric: { sharp: 20, funny: 19, recognisable: 19, blurtAble: 19, tight: 19 },
  },
  // Well-done steak as overpriced beef jerky: a sharp comparison, but
  // well-done-steak shaming is one of the most crowded lanes at the table.
  {
    text: "Well-done steak is just beef jerky someone paid too much for.",
    rubric: { sharp: 19, funny: 18, recognisable: 18, blurtAble: 18, tight: 19 },
  },
  // Butter edge to edge: relatable and specific, but the punchline is a
  // lecture rather than a blurt, and the argument is small.
  {
    text: "Butter should be spread edge to edge, and a toast with a dry middle is a personal failure.",
    rubric: { sharp: 17, funny: 17, recognisable: 19, blurtAble: 17, tight: 17 },
  },
  // Ketchup on a steak, escorted out: a real argument, but ketchup-on-
  // steak is a familiar fight and the closer is theatre, not opinion.
  {
    text: "Ketchup on a steak should get you escorted out of this house, and I will hold the door myself.",
    rubric: { sharp: 17, funny: 17, recognisable: 17, blurtAble: 18, tight: 17 },
  },
  // Cereal as breakfast soup: a fun reclassification, but cereal-soup is
  // a known internet debate, and the closer is a borrowed template.
  {
    text: "Cereal is just breakfast soup, and the milk is the broth, and I will not be taking questions.",
    rubric: { sharp: 17, funny: 18, recognisable: 16, blurtAble: 17, tight: 18 },
  },
  // Ice in wine as a mistake with extra steps: a decent turn, but the
  // opinion is safe — most of the table already agrees.
  {
    text: "If you put ice in your wine, you're not drinking wine, you're drinking a mistake with extra steps.",
    rubric: { sharp: 17, funny: 16, recognisable: 17, blurtAble: 16, tight: 17 },
  },
  // Cut the spaghetti: a real table argument, but twirling-versus-cutting
  // is a manners debate, and the line reads like a rule, not a blurt.
  {
    text: "The correct way to eat spaghetti is to cut it, and anyone who twirls it is just showing off.",
    rubric: { sharp: 16, funny: 16, recognisable: 18, blurtAble: 17, tight: 17 },
  },
  // The last slice as a character test: recognisable, but it is about
  // table manners, not a food opinion, and the punch is a shrug.
  {
    text: "The last slice of pizza is a test of character, and everyone at this table just failed it.",
    rubric: { sharp: 15, funny: 16, recognisable: 18, blurtAble: 15, tight: 16 },
  },
];

// ---------------------------------------------------------------- selection
function score(c: Scored): number {
  const r = c.rubric;
  const base = r.sharp + r.funny + r.recognisable + r.blurtAble + r.tight;
  const len = c.text.length;
  const bonus = len <= 100 ? 3 : len <= 120 ? 1 : 0;
  return base + bonus;
}

function pickWinner(cands: Scored[]): Scored {
  let best = cands[0];
  for (const c of cands.slice(1)) {
    const s = score(c);
    const bs = score(best);
    if (s > bs) best = c;
    else if (s === bs) {
      if (c.text.length < best.text.length) best = c;
      else if (c.text.length === best.text.length && c.text < best.text) best = c;
    }
  }
  return best;
}

// ---------------------------------------------------------------- main
function main(): void {
  const winner = pickWinner(CANDIDATES);
  // Gate self-check: 1 to 180 characters, not only whitespace, one line.
  if (winner.text.length < 1 || winner.text.length > 180 || winner.text.trim().length === 0) {
    throw new Error(`winner length ${winner.text.length} outside gate 1-180`);
  }
  if (winner.text.includes("\n")) {
    throw new Error("winner is not a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, winner.text, "utf8");
  // Round-trip verification: read the file back and throw unless it is
  // byte-identical to the text that was written.
  const back = readFileSync(outPath, "utf8");
  if (back !== winner.text) {
    throw new Error("round-trip verification failed: entry.txt differs from winner text");
  }
  console.log(winner.text);
}

main();
