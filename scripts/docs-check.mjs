#!/usr/bin/env node
/**
 * Documentation gate for the agent-facing document set.
 *
 * The set is deliberately small and has one rule per file: a fact lives in
 * exactly one place and the file stays inside its line budget. This script
 * enforces the mechanical half of that — budgets, link and anchor resolution,
 * register completeness and ADR supersession. It checks the files it names and
 * nothing else: a full-tree link scan would report the historical migration
 * guides, which are not part of this contract.
 *
 * Run it from Docker only: `docker compose run --rm duely-dev npm run docs:check`.
 * Exit code 0 means every check passed; 1 lists every failure it found.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Repository root, from this file's location (`scripts/`). */
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Line budgets. A file may be shorter, never longer. */
const budgets = [
  ['AGENTS.md', 120],
  ['docs/architecture/OVERVIEW.md', 250],
  ['docs/architecture/DATE-TIME-EXPORT.md', 200],
  ['docs/architecture/UI-I18N-STORAGE.md', 150],
  ['docs/LIMITATIONS.md', 250],
];

/** Files whose relative links must resolve. */
const linkedFiles = [
  'AGENTS.md',
  'README.md',
  'INSTALL.md',
  'docs/LIMITATIONS.md',
  'docs/AI_TASKBOARD.md',
];

const limitations = 'docs/LIMITATIONS.md';
const adrDir = 'docs/adr';
const maxAdrLines = 60;
const maxLimitationRows = 60;

const failures = [];

/** Read a repository file as text, or throw with its path. */
function read(relative) {
  return readFileSync(join(root, relative), 'utf8');
}

/** Count lines without counting a trailing newline as an extra one. */
function lineCount(text) {
  const lines = text.split(/\r?\n/);
  return lines.length > 0 && lines.at(-1) === '' ? lines.length - 1 : lines.length;
}

/** GitHub-style heading slug, loose enough to accept a dropped dash. */
function slug(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[`*_]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

/** Every anchor a document offers: explicit ids and heading slugs. */
function anchorsOf(text) {
  const found = new Set();
  for (const match of text.matchAll(/\bid="([^"]+)"/g)) {
    found.add(match[1]);
  }
  for (const match of text.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const base = slug(match[1]);
    found.add(base);
    found.add(base.replace(/-+/g, '-'));
  }
  return found;
}

/** The ADR files, newest numbering last. */
function adrFiles() {
  return readdirSync(join(root, adrDir))
    .filter((name) => /^\d{4}-.+\.md$/.test(name))
    .sort();
}

// 1. Line budgets.
for (const [file, budget] of budgets) {
  const lines = lineCount(read(file));
  if (lines > budget) {
    failures.push(`${file}: ${lines} lines, budget ${budget}`);
  }
}

// 2. Every limitation row carries all seven fields, and the register stays small.
{
  const rows = read(limitations)
    .split(/\r?\n/)
    .filter((line) => line.startsWith('| L-'));
  if (rows.length > maxLimitationRows) {
    failures.push(`${limitations}: ${rows.length} rows, maximum ${maxLimitationRows}`);
  }
  for (const row of rows) {
    const cells = row.split('|').map((cell) => cell.trim());
    if (cells.length !== 9) {
      failures.push(`${limitations}: row has ${cells.length - 2} fields, expected 7: ${row}`);
      continue;
    }
    const empty = cells.slice(1, -1).findIndex((cell) => cell === '');
    if (empty !== -1) {
      failures.push(`${limitations}: empty field ${empty + 1}: ${row}`);
    }
  }
}

// 3. ADRs: budget, a status line, and a named successor when superseded.
{
  const files = adrFiles();
  if (files.length === 0) {
    failures.push(`${adrDir}: no ADR files found`);
  }
  for (const name of files) {
    const relative = `${adrDir}/${name}`;
    const text = read(relative);
    const lines = lineCount(text);
    if (lines > maxAdrLines) {
      failures.push(`${relative}: ${lines} lines, budget ${maxAdrLines}`);
    }
    const status = text.match(/^\*\*Status:\*\*\s*(.+)$/m);
    if (!status) {
      failures.push(`${relative}: no "**Status:**" line`);
      continue;
    }
    if (/\bsuperseded\b/i.test(status[1])) {
      const successor = status[1].match(/ADR-(\d{4})/);
      if (!successor) {
        failures.push(`${relative}: superseded without naming a successor`);
      } else if (!files.some((other) => other.startsWith(successor[1]))) {
        failures.push(`${relative}: successor ADR-${successor[1]} does not exist`);
      }
    }
  }
}

// 4. Relative links resolve, and file anchors exist.
for (const relative of linkedFiles) {
  const text = read(relative);
  for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim();
    if (/^(?:[a-z]+:|#)/i.test(target)) {
      const anchor = target.startsWith('#') ? target.slice(1) : '';
      if (anchor && !anchorsOf(text).has(anchor)) {
        failures.push(`${relative}: missing anchor #${anchor}`);
      }
      continue;
    }
    const [path, anchor = ''] = target.split('#');
    const resolved = resolve(dirname(join(root, relative)), path);
    if (!existsSync(resolved)) {
      failures.push(`${relative}: dead link ${target}`);
      continue;
    }
    if (!anchor) {
      continue;
    }
    if (!statSync(resolved).isFile()) {
      failures.push(`${relative}: anchor #${anchor} on a directory ${target}`);
      continue;
    }
    if (!anchorsOf(readFileSync(resolved, 'utf8')).has(anchor)) {
      failures.push(`${relative}: missing anchor #${anchor} in ${path}`);
    }
  }
}

if (failures.length > 0) {
  console.error(`docs-check: ${failures.length} failure(s)`);
  for (const failure of failures) {
    console.error(`  ${failure}`);
  }
  process.exit(1);
}

const adrCount = adrFiles().length;
console.log(
  `docs-check: ok — ${budgets.length} budgeted files, ${adrCount} ADRs, ` +
    `${linkedFiles.length} link-checked files`,
);
