import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const purchases = [
  "a $48 train ticket to my brother's couch",
  "$37 of groceries to earn my keep",
  "a $15 haircut",
];
const reason =
  "because the last thing I can afford to look like is someone who needs rescuing";
const sentence = `I'd buy ${purchases[0]}, ${purchases[1]}, and ${purchases[2]}, ${reason}.`;
const destination = "/output/entry.txt";

if (sentence.includes("\n") || sentence.length > 280) {
  throw new Error("entry must be one line of at most 280 characters");
}

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, `${sentence}\n`, "utf8");
