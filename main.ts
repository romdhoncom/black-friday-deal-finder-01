// DealHound hand-in: copies the static site and its screenshots into the
// output directory and writes the dossier buildDossier makes from them.
// Runs twice and writes the same bytes both times (no timestamps, no
// randomness: the copy is a plain file copy and the dossier is derived
// from the files alone). The dossier's text cap is 160 KiB, matching the
// competition's limit; screenshot caps come from the library defaults.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Resolve every input path from this script's own directory, never from
// the process working directory: the grader runs `node /bot/main.ts`
// from a different cwd, so a bare relative "app" would not exist there.
const baseDir = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(baseDir, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(baseDir, "screenshots"), join(outDir, "screenshots"), { recursive: true });
writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, { text_max_bytes: 163840 }));
