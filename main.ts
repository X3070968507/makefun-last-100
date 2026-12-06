import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'd buy a $48 train ticket to my brother's couch, $37 of groceries to earn my keep, and a $15 haircut, because the last thing I can afford to look like is someone who needs rescuing.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
