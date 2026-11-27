// DealHound hand-in: copies the static site and its screenshots into the
// output directory and writes the dossier buildDossier makes from them.
// Runs twice and writes the same bytes both times (no timestamps, no
// randomness: the copy is a plain file copy and the dossier is derived
// from the files alone). The dossier's text cap is 160 KiB, matching the
// competition's limit; screenshot caps come from the library defaults.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
cpSync("app", join(outDir, "app"), { recursive: true });
cpSync("screenshots", join(outDir, "screenshots"), { recursive: true });
writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, { text_max_bytes: 163840 }));
