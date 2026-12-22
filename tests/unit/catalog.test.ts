import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const json = <T>(file: string): T => JSON.parse(readFileSync(join(ROOT, file), "utf8")) as T;

/**
 * The galleries (preview/, and the website, which copies these two files) group icons by category and by the release that added
 * them. An icon missing from either file would land in "other" and in the wrong release group, so every icon is listed.
 */
describe("preview/shared", () => {
  const icons = readdirSync(join(ROOT, "packages/core/src/icons"))
    .filter((f) => f.endsWith(".ts"))
    .map((f) => f.replace(/\.ts$/, ""));
  const categories = json<Record<string, string[]>>("preview/shared/categories.json");
  const versions = json<Record<string, string>>("preview/shared/versions.json");
  const review = json<Record<string, string>>("preview/shared/solid-review.json");
  const current = json<{ version: string }>("package.json").version;

  it("gives every icon at least one category", () => {
    expect(icons.filter((key) => !categories[key]?.length)).toEqual([]);
  });

  it("records the release that added every icon, none of them later than the current version", () => {
    const major = (v: string) => Number.parseInt(v);
    expect(icons.filter((key) => !/^\d+\.\d+\.\d+$/.test(versions[key] ?? ""))).toEqual([]);
    expect(icons.filter((key) => major(versions[key]) > major(current))).toEqual([]);
  });

  it("lists no icon that does not exist", () => {
    const known = new Set(icons);
    const unknown = (list: object) => Object.keys(list).filter((key) => !known.has(key));
    expect({ categories: unknown(categories), versions: unknown(versions), review: unknown(review) }).toEqual({ categories: [], versions: [], review: [] });
  });
});
