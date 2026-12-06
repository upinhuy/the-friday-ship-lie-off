// The Friday Ship Lie-Off — entry program.
//
// Writes the one-line entry (140 characters or fewer) to /output/entry.txt.
// The line is the most convincing lie a developer tells themselves right
// before shipping on a Friday: the one that gets the deploy button pushed.
import { mkdirSync, writeFileSync } from "node:fs";

// The lie: Friday-me ships it because Monday-me is supposedly the
// responsible one. First person, present tense, exactly the words a tired
// shipper would say to themselves at the keyboard.
const ENTRY =
  "I'll ship it Friday — Monday-me is smarter, better rested, and definitely not me.";

// The gate refuses anything over 140 characters, so fail loudly here
// instead of shipping an entry the judge never sees.
if ([...ENTRY].length > 140 || ENTRY.trim().length === 0) {
  throw new Error("entry must be 1-140 non-blank characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
