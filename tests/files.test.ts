import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { RESUME } from "@/lib/utils";

const root = path.resolve(import.meta.dirname, "..");
const html = readFileSync(path.join(root, "index.html"), "utf8");

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? sources(path.join(dir, e.name)) : [path.join(dir, e.name)]);
}

describe("static files", () => {
  it("ships every asset the site refers to", () => {
    const code = [html, ...sources(path.join(root, "src")).map((f) => readFileSync(f, "utf8"))].join("\n");
    const used = new Set([...code.matchAll(/["'](assets\/[^"']+)["']/g)].map((m) => m[1]));
    expect(used).toContain(RESUME);
    for (const file of used) expect(existsSync(path.join(root, "public", file)), file).toBe(true);
  });

  it("serves a real PDF as the résumé", () => {
    expect(readFileSync(path.join(root, "public", RESUME)).subarray(0, 5).toString()).toBe("%PDF-");
  });

  it("has the title and descriptions that search and link previews use", () => {
    expect(html).toMatch(/<title>Shubh Wade[^<]*<\/title>/);
    for (const name of ['name="description"', 'property="og:title"', 'property="og:description"', 'property="og:image"']) {
      expect(html).toMatch(new RegExp(`<meta ${name} content="[^"]+"`));
    }
  });
});
