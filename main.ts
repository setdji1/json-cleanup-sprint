import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON cleanup: keep the first record for each id, then sort by id.
// One pass with a Map indexes the survivors, so duplicates are
// dropped in linear time and every field is preserved untouched.
// An empty array naturally yields an empty array.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();

for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record); // later duplicates are dropped
  }
}

// Compare ids numerically, never as strings, so negative and
// large safe-integer ids order correctly.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
