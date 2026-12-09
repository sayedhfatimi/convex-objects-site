// No names are left over from the copy of the model site (S1 of the docs-site plan): every
// tracked file outside the vendored theme (themes/) and bun.lock is scanned for the old
// repo/package/domain name, the old env names (the `_REF` and `_REPO` variables), the old CSS
// class prefix and the old custom-property prefix (the renamed forms are `ca-` and `--ca-`). A hit
// fails, named `file:line`. The old names are spelled in pieces here so this file doesn't match
// itself.
import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");

const OLD = ["convex", "email"].join("-");
const PREFIX = ["c", "e"].join("");

/** what is looked for, and how a hit is described */
const PATTERNS: [string, RegExp][] = [
  [OLD, new RegExp(OLD, "i")],
  [
    `${PREFIX.toUpperCase()}_REF or _REPO`,
    new RegExp(`\\b${PREFIX.toUpperCase()}_(REF|REPO)\\b`),
  ],
  [`a ${PREFIX}- class`, new RegExp(`\\b${PREFIX}-[a-z]`)],
  // after a regex escape (`\b` then the prefix) there is no word boundary before the prefix
  [`a ${PREFIX}- class after \\b`, new RegExp(`\\\\b${PREFIX}-`)],
  [`--${PREFIX}- property`, new RegExp(`--${PREFIX}-`)],
];

/** hits that are meant to stay: [file, a substring of the line]. Keep it short and explicit. */
const ALLOWED: [string, string][] = [
  // the README says which commit of the model site this one mirrors
  [
    "README.md",
    `This site mirrors [${OLD}-site](https://github.com/sayedhfatimi/${OLD}-site) at \`a987cc9\``,
  ],
];

function trackedFiles(): string[] {
  const out = Bun.spawnSync(["git", "ls-files", "-z"], { cwd: root });
  expect(out.exitCode).toBe(0);
  return out.stdout
    .toString()
    .split("\0")
    .filter((f) => f && !f.startsWith("themes/") && f !== "bun.lock");
}

test("no tracked file outside themes/ carries an old name", () => {
  const files = trackedFiles();
  expect(files.length).toBeGreaterThan(0);
  const hits: string[] = [];
  for (const file of files) {
    const text = readFileSync(join(root, file), "utf8");
    if (text.includes("\0")) continue; // binary
    text.split("\n").forEach((line, i) => {
      for (const [what, re] of PATTERNS) {
        if (!re.test(line)) continue;
        if (ALLOWED.some(([f, s]) => f === file && line.includes(s))) continue;
        hits.push(`${file}:${i + 1}: ${what}: ${line.trim().slice(0, 120)}`);
      }
    });
  }
  expect(hits).toEqual([]);
});
