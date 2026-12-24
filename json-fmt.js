#!/usr/bin/env node
"use strict";

const fs = require("node:fs");

function usage() {
  console.log(`Usage: node json-fmt.js [--minify] [--indent 2] [file|-]

Minify, prettify, and validate JSON files or stdin streams.`);
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  usage();
  process.exit(0);
}

let minify = false, indent = 2, file = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--minify" || args[i] === "-m") minify = true;
  else if (args[i] === "--indent" && args[i + 1]) indent = parseInt(args[++i], 10);
  else file = args[i];
}

const raw = file && file !== "-" ? fs.readFileSync(file, "utf8") : fs.readFileSync(0, "utf8");
const parsed = JSON.parse(raw);
console.log(minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indent));
