#!/usr/bin/env node
// Local: every relative src/href in docs/index.html exists under docs/.
// --live: every URL in .github/pages-sites.json answers 200.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
const cfg = JSON.parse(readFileSync(".github/pages-sites.json", "utf8"));
const html = readFileSync("docs/index.html", "utf8");
let bad = 0;
for (const [, ref] of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)) {
  if (!existsSync(join("docs", ref))) { console.error(`missing local: ${ref}`); bad++; }
}
if (!html.includes(`rel="canonical" href="${cfg.canonical}"`)) {
  console.error("canonical link missing/wrong"); bad++;
}
if (process.argv.includes("--live")) {
  for (const s of cfg.sites) {
    const r = await fetch(s.url, { redirect: "follow" }).catch((e) => ({ status: String(e) }));
    console.log(`${r.status} ${s.url} (${s.repo})`);
    if (r.status !== 200) bad++;
  }
}
if (bad) process.exit(1);
console.log("links ok");
