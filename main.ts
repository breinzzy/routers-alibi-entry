// The Router's Alibi — make.fun entry (u-adzinsyariif-the-router-s-alibi-28df300e)
//
// One comedic line, spoken in the voice of a WiFi router explaining why it
// dropped the connection at exactly the wrong moment. The program writes the
// line to /output/entry.txt (gate: UTF-8 text, 1 to 140 characters).
//
// The line: a mid-presentation freeze, reframed as a deliberate mercy
// blackout by a router that counted 87 slides and decided to intervene.
// First-person router, flimsy excuse, concrete worst moment, one swerve.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You froze mid-presentation because I counted 87 slides and staged a small mercy blackout.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
