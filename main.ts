// The joke lives in the mismatch of scale: a guest-book thank-you
// for a pleasant evening, followed by total data loss treated as a
// minor social slip, then a home-cooked dish offered as compensation.
// Politeness stays perfectly intact while everything else is gone.
// Courtesy costs almost nothing, which is why its absence rings so loudly.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Thank you so much for having me, I had a lovely evening; I am terribly sorry I deleted production and left a casserole in the fridge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
