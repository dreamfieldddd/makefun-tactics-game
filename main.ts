// Bannerfall Tactics hand-in (Node 22, standard library only).
// Stages game/ and screenshots/ into the output directory and writes
// dossier.json using the vendored make.fun game library. When the
// screenshots folder is absent (text-only transports), the JPEGs are
// restored from the base64 copies kept in shots-src/.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });

const shotsOut = join(out, "screenshots");
mkdirSync(shotsOut, { recursive: true });
const shotsIn = join(root, "screenshots");
if (existsSync(shotsIn) && readdirSync(shotsIn).length > 0) {
  cpSync(shotsIn, shotsOut, { recursive: true });
} else if (existsSync(join(root, "shots-src"))) {
  for (const name of readdirSync(join(root, "shots-src")).sort()) {
    if (!name.endsWith(".b64")) continue;
    const encoded = readFileSync(join(root, "shots-src", name), "utf8").replace(/\s+/g, "");
    writeFileSync(join(shotsOut, name.slice(0, -4)), Buffer.from(encoded, "base64"));
  }
}

const shotCount = readdirSync(shotsOut).filter((n) => !n.startsWith(".")).length;
console.log(`screenshots staged: ${shotCount}`);
if (shotCount === 0) {
  console.error("main.ts: no screenshots staged; dossier would be rejected");
  process.exitCode = 1;
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`dossier.json written to ${out} (${Buffer.byteLength(dossier)} bytes)`);
} catch (err) {
  console.error("main.ts: no dossier.json written: " + (err instanceof Error ? err.message : String(err)));
  process.exitCode = 1;
}
