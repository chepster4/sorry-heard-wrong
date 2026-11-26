import { mkdirSync, writeFileSync } from "node:fs";

// Entry for "Sorry, I Heard That Wrong" — one line, max 140 characters:
// the apology a smart speaker gives its owner after mishearing them.
//
// Judge criteria, in order (RULES.txt, "The judge"):
//   1. On-subject: a smart speaker apologising to its owner after mishearing.
//   2. Funny: a sharp twist / perfectly timed undercut, not a strained pun.
//   3. Fresh: NOT a misheard song title or a misheard name.
//   4. Sounds like the device: the voice and phrasing fit a speaker that
//      has just misheard its owner.
//   5. Tight: one line, well inside the limit, every word earning its place.
//
// The line: the mishearing ("dim the lights" -> "delete your contacts")
// has a real consequence, and the apology undercuts itself — the speaker
// offers to finish the original request in the worst possible way
// ("Shall I make it darker?"). No song title, no name, no forced pun.
const LINE =
  "Sorry — I heard 'dim the lights' as 'delete your contacts'. Your mother is gone. So is everyone else. Shall I make it darker?";

// Guard the gate: /output/entry.txt must be 1–140 characters, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} is outside the 1–140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
