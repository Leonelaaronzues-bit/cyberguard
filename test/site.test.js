"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const pages = [
  "index.html",
  "about.html",
  "admin.html",
  "contact.html",
  "password.html",
  "tips.html",
  "tools.html"
];

test("all public pages include a main landmark, navigation and shared stylesheet", () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.match(html, /<main\b[^>]*id=["']main["']/i, `${page}: missing main landmark`);
    assert.match(html, /<nav\b/i, `${page}: missing navigation`);
    assert.match(html, /css\/style\.css/i, `${page}: missing shared stylesheet`);
    assert.match(html, /js\/script\.js/i, `${page}: missing shared script`);
  }
});

test("all local HTML, CSS and script references resolve", () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    const refs = [...html.matchAll(/(?:href|src)=["']([^"'#]+)["']/gi)].map(match => match[1]);
    for (const ref of refs) {
      if (/^(?:[a-z]+:)?\/\//i.test(ref) || /^(?:mailto:|tel:|data:)/i.test(ref)) continue;
      const localPath = path.resolve(root, decodeURIComponent(ref.split("?")[0]));
      assert.ok(localPath.startsWith(root + path.sep), `${page}: reference escapes project root: ${ref}`);
      assert.ok(fs.existsSync(localPath), `${page}: missing local reference: ${ref}`);
    }
  }
});

test("pages do not use inline JavaScript event handlers", () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.doesNotMatch(html, /\son[a-z]+\s*=/i, `${page}: inline event handler found`);
  }
});

test("Matrix prank files and documentation references are absent", () => {
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.doesNotMatch(readme, /matrix-prank|matrix prank/i);
  for (const forbidden of ["matrix-prank.html", "css/matrix-prank.css", "js/matrix-prank.js"]) {
    assert.equal(fs.existsSync(path.join(root, forbidden)), false, `${forbidden} should not exist`);
  }
});
