#!/usr/bin/env node
/**
 * Lightweight resource budget gate for launch.
 * Counts source modules under src/ and fails if budgets are exceeded.
 */
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("../src", import.meta.url).pathname;
const MAX_SRC_FILES = 250;
const MAX_SINGLE_FILE_KB = 120;

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else if (/\.(tsx?|jsx?|css)$/.test(entry)) acc.push({ full, size: st.size });
  }
  return acc;
}

const files = walk(ROOT);
const oversized = files.filter((f) => f.size > MAX_SINGLE_FILE_KB * 1024);

if (files.length > MAX_SRC_FILES) {
  console.error(`perf:budgets FAIL — ${files.length} src files > ${MAX_SRC_FILES}`);
  process.exit(1);
}

if (oversized.length) {
  console.error("perf:budgets FAIL — oversized files:");
  for (const f of oversized) {
    console.error(`  ${f.full} (${Math.round(f.size / 1024)} KB)`);
  }
  process.exit(1);
}

console.log(
  `perf:budgets OK — ${files.length} src files, max ${Math.max(...files.map((f) => f.size), 0)} bytes`,
);
