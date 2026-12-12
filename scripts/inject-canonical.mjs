#!/usr/bin/env node
// Idempotent: point every mirror's built HTML at the one canonical URL.
import { readFileSync, writeFileSync } from "node:fs";
const cfg = JSON.parse(readFileSync(".github/pages-sites.json", "utf8"));
const file = process.argv[2] ?? "docs/index.html";
let html = readFileSync(file, "utf8");
html = html
  .replace(/\s*<link rel="canonical"[^>]*>/g, "")
  .replace(/\s*<meta property="og:url"[^>]*>/g, "");
const tags = `    <link rel="canonical" href="${cfg.canonical}" />\n    <meta property="og:url" content="${cfg.canonical}" />\n  </head>`;
if (!html.includes("</head>")) throw new Error(`${file}: no </head>`);
writeFileSync(file, html.replace("</head>", tags));
console.log(`canonical -> ${cfg.canonical} (${file})`);
