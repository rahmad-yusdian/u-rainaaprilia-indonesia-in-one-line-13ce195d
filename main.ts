// Indonesia in One Line — one vivid sentence selling Indonesia to the world,
// concrete enough that a reader can already see the trip.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Stand barefoot on Komodo's pink sand as the sun rises over the savanna, eat rendang still warm from the wok in Padang, and fall asleep to gamelan drifting across Ubud's rice terraces — Indonesia is the trip every other trip gets measured against.";
const maxChars = 280;

const problems = [];
if (line.length === 0 || line.length > maxChars) problems.push(`length ${line.length}, want 1-${maxChars}`);
if (line.trim() !== line || line.includes("\n")) problems.push("must be one unbroken line, no leading or trailing space");
if (!line.endsWith(".")) problems.push("must end with a full stop");
if (problems.length) throw new Error(problems.join("; "));

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`entry.txt written (${line.length} chars)`);
