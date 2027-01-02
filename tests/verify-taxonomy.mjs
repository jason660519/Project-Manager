#!/usr/bin/env node
/**
 * Verify the Project Manager 42-category test taxonomy against the company registry.
 *
 * Checks:
 *   1. tests/TEST_CATEGORIES.json has exactly 42 sequential categories (01..42).
 *   2. tests/ has exactly those 42 category folders (no extras, no 43-48).
 *   3. Every folder has a CATEGORY marker equal to its folder name.
 *   4. tests/TEST_REGISTRY.md lists every category.
 *   5. When --company-registry <path> is supplied, TEST_CATEGORIES.json deep-equals it.
 *
 * Usage:
 *   node tests/verify-taxonomy.mjs
 *   node tests/verify-taxonomy.mjs --company-registry /path/to/company-governance/registries/test_categories.json
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TESTS_DIR = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_REGISTRY_PATH = path.join(TESTS_DIR, 'TEST_CATEGORIES.json');
const REGISTRY_DOC_PATH = path.join(TESTS_DIR, 'TEST_REGISTRY.md');

const EXPECTED_COUNT = 42;
const EXPECTED_FIRST = '01_UNIT_TESTS';
const EXPECTED_LAST = '42_ONCALL_EXPERIENCE';
const CATEGORY_PATTERN = /^(\d{2})_[A-Z0-9_]+$/;

function parseArgs(argv) {
  const args = { companyRegistry: null };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--company-registry') {
      args.companyRegistry = argv[index + 1] ?? null;
      index += 1;
    } else if (arg.startsWith('--company-registry=')) {
      args.companyRegistry = arg.slice('--company-registry='.length);
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        'Usage: node tests/verify-taxonomy.mjs [--company-registry <path>]',
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return args;
}

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function fail(errors) {
  console.error('Test taxonomy verification: FAIL');
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const errors = [];

  if (!existsSync(LOCAL_REGISTRY_PATH)) {
    fail([`Missing local registry: ${LOCAL_REGISTRY_PATH}`]);
  }
  const localRaw = readFileSync(LOCAL_REGISTRY_PATH, 'utf8');
  let categories;
  try {
    categories = JSON.parse(localRaw);
  } catch (error) {
    fail([`tests/TEST_CATEGORIES.json is not valid JSON: ${error.message}`]);
  }

  if (!Array.isArray(categories)) {
    fail(['tests/TEST_CATEGORIES.json must be a JSON array of category names.']);
  }
  if (categories.length !== EXPECTED_COUNT) {
    errors.push(`Expected ${EXPECTED_COUNT} categories, found ${categories.length}.`);
  }
  if (new Set(categories).size !== categories.length) {
    errors.push('tests/TEST_CATEGORIES.json contains duplicate category names.');
  }
  categories.forEach((name, index) => {
    const match = typeof name === 'string' ? CATEGORY_PATTERN.exec(name) : null;
    if (!match) {
      errors.push(`Invalid category name at index ${index}: ${JSON.stringify(name)}`);
      return;
    }
    const expectedPrefix = String(index + 1).padStart(2, '0');
    if (match[1] !== expectedPrefix) {
      errors.push(`Category ${name} should use prefix ${expectedPrefix}.`);
    }
  });
  if (categories[0] !== EXPECTED_FIRST) {
    errors.push(`First category must be ${EXPECTED_FIRST}, found ${categories[0]}.`);
  }
  if (categories[categories.length - 1] !== EXPECTED_LAST) {
    errors.push(
      `Last category must be ${EXPECTED_LAST}, found ${categories[categories.length - 1]}.`,
    );
  }

  let companyRaw = null;
  let companyEqualsLocal = null;
  if (args.companyRegistry) {
    const companyPath = path.resolve(args.companyRegistry);
    if (!existsSync(companyPath)) {
      errors.push(`Company registry not found: ${companyPath}`);
    } else {
      companyRaw = readFileSync(companyPath, 'utf8');
      let company;
      try {
        company = JSON.parse(companyRaw);
      } catch (error) {
        errors.push(`Company registry is not valid JSON: ${error.message}`);
      }
      if (Array.isArray(company)) {
        companyEqualsLocal = JSON.stringify(company) === JSON.stringify(categories);
        if (!companyEqualsLocal) {
          errors.push(
            `tests/TEST_CATEGORIES.json does not deep-equal company registry ${companyPath}.`,
          );
        }
        if (company.length !== EXPECTED_COUNT) {
          errors.push(
            `Company registry has ${company.length} entries; expected ${EXPECTED_COUNT}.`,
          );
        }
      } else {
        errors.push('Company registry must be a JSON array of category names.');
      }
    }
  }

  const directoryNames = readdirSync(TESTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const expectedSorted = [...categories].sort();
  const missingDirs = expectedSorted.filter((name) => !directoryNames.includes(name));
  const extraDirs = directoryNames.filter((name) => !expectedSorted.includes(name));
  if (missingDirs.length > 0) {
    errors.push(`Missing category folders: ${missingDirs.join(', ')}`);
  }
  if (extraDirs.length > 0) {
    errors.push(`Unexpected folders under tests/: ${extraDirs.join(', ')}`);
  }

  const badMarkers = [];
  for (const name of categories) {
    if (typeof name !== 'string') continue;
    const dir = path.join(TESTS_DIR, name);
    if (!existsSync(dir) || !statSync(dir).isDirectory()) continue;
    const markerPath = path.join(dir, 'CATEGORY');
    if (!existsSync(markerPath)) {
      badMarkers.push(`${name} (missing CATEGORY)`);
      continue;
    }
    const marker = readFileSync(markerPath, 'utf8').trim();
    if (marker !== name) {
      badMarkers.push(`${name} (CATEGORY content is ${JSON.stringify(marker)})`);
    }
  }
  if (badMarkers.length > 0) {
    errors.push(`CATEGORY markers do not match folder names: ${badMarkers.join(', ')}`);
  }

  let registryDocListed = 0;
  if (!existsSync(REGISTRY_DOC_PATH)) {
    errors.push('Missing tests/TEST_REGISTRY.md.');
  } else {
    const registryDoc = readFileSync(REGISTRY_DOC_PATH, 'utf8');
    const unlisted = categories.filter(
      (name) => typeof name === 'string' && !registryDoc.includes(`\`${name}\``),
    );
    registryDocListed = categories.length - unlisted.length;
    if (unlisted.length > 0) {
      errors.push(`Categories missing from tests/TEST_REGISTRY.md: ${unlisted.join(', ')}`);
    }
  }

  const validMarkerCount = categories.length - badMarkers.length;

  console.log('Test taxonomy verification');
  console.log(`- Local registry: tests/TEST_CATEGORIES.json (${categories.length} entries, sha256 ${sha256(localRaw)})`);
  if (companyRaw !== null) {
    console.log(`- Company registry: ${path.resolve(args.companyRegistry)} (sha256 ${sha256(companyRaw)})`);
    console.log(`- Deep-equal to company registry: ${companyEqualsLocal ? 'true' : 'false'}`);
  } else {
    console.log('- Company registry comparison: skipped (pass --company-registry <path>)');
  }
  console.log(`- Category folders: ${directoryNames.length} (expected ${EXPECTED_COUNT})`);
  console.log(`- CATEGORY markers valid: ${validMarkerCount}/${categories.length}`);
  console.log(`- Categories listed in TEST_REGISTRY.md: ${registryDocListed}/${categories.length}`);

  if (errors.length > 0 || directoryNames.length !== EXPECTED_COUNT) {
    if (errors.length === 0) {
      errors.push(`Expected ${EXPECTED_COUNT} category folders, found ${directoryNames.length}.`);
    }
    fail(errors);
  }

  console.log(
    `PASS: ${EXPECTED_COUNT} folders (${EXPECTED_FIRST}..${EXPECTED_LAST}) match the registry, markers match, and TEST_REGISTRY.md lists every category.`,
  );
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
