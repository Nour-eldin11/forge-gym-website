import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

const root = new URL("../", import.meta.url).pathname;
const html = readFileSync(join(root, "index.html"), "utf8");
const css = readFileSync(join(root, "css/tailwind.css"), "utf8");

assert.match(html, /<title>FORGE/);
assert.match(html, /id="home"/);
assert.match(html, /id="trial"/);
assert.doesNotMatch(html, /cdn\.tailwindcss\.com/);

for (const asset of ["./css/tailwind.css", "./css/styles.css", "./js/script.js"]) {
  assert.ok(html.includes(asset), `HTML does not reference ${asset}`);
  assert.ok(existsSync(join(root, asset)), `Missing ${asset}`);
}

for (const className of [".bg-acid", ".font-display", ".text-bone"]) {
  assert.ok(css.includes(className), `Compiled CSS missing ${className}`);
}

console.log("Static site smoke checks passed.");
