// The Router's Alibi — make.fun entry (u-adzinsyariif-the-router-s-alibi-28df300e)
// v2: new line, new angle. v1 ("Mercy Blackout", rank #448/2404, win rate
// 0.586 in round 1) lost because its punchline was abstract and needed the
// 87-slide setup. v2 names the worst moment in four words everyone dreads
// ("we need to talk") and swerves at once: the drop is reframed as a
// premium silence, delivered in full HD. No numbers, no coined phrase to
// decode, no confession tone — the router is a mischievous concierge.
// Verified locally: the line is 98 characters / 100 bytes, inside the gate.
//
// One comedic line, spoken in the voice of a WiFi router explaining why it
// dropped the connection at exactly the wrong moment. The program writes the
// line to /output/entry.txt (gate: UTF-8 text, 1 to 140 characters).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't drop the call — I just wanted you to hear the silence after 'we need to talk' in full HD.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
