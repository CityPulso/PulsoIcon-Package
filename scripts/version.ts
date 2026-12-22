/**
 * One version for every package, written in one place: the root package.json's "version".
 *
 *   npm run set-version -- 5.3.0       set it there and in every package
 *   npx tsx scripts/version.ts         copy the root version into every package (CI runs this before testing and publishing)
 *
 * So changing only the root version is enough to release. npm packages get it in their package.json (and depend on
 * exactly that pulsoicon-core). The Kotlin build reads the root package.json itself; SwiftPM takes it from the git tag
 * the release workflow pushes.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PACKAGES = ["core", "react", "vue", "svelte", "solid", "preact", "angular", "astro"];

type Manifest = { name: string; version: string; dependencies?: Record<string, string> };
const read = (file: string) => JSON.parse(readFileSync(path.join(root, file), "utf8")) as Manifest;
const write = (file: string, json: Manifest) => writeFileSync(path.join(root, file), `${JSON.stringify(json, null, 2)}\n`);

const next = process.argv[2];
if (next && !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(next)) throw new Error(`not a version: ${next}`);

const top = read("package.json");
if (next) {
  top.version = next;
  write("package.json", top);
}
for (const pkg of PACKAGES) {
  const file = `packages/${pkg}/package.json`;
  const json = read(file);
  const core = json.dependencies?.["pulsoicon-core"];
  if (json.version === top.version && (core === undefined || core === top.version)) continue;
  json.version = top.version;
  if (core !== undefined) json.dependencies!["pulsoicon-core"] = top.version;
  write(file, json);
}
console.log(`version ${top.version}`);
