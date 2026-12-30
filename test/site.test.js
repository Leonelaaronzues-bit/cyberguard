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


function createBrowserHarness() {
  const vm = require("node:vm");
  const script = fs.readFileSync(path.join(root, "js/script.js"), "utf8");
  const ids = ["password", "result", "generated", "url", "urlResult", "check-password", "generate-password", "check-url"];
  const elements = new Map(ids.map(id => [id, {
    value: "",
    textContent: "",
    dataset: {},
    listeners: {},
    addEventListener(type, callback) { this.listeners[type] = callback; },
    setAttribute(name, value) { this[name] = value; }
  }]));
  const links = [
    { href: "https://example.test/index.html", setAttribute(name, value) { this[name] = value; } },
    { href: "https://example.test/password.html", setAttribute(name, value) { this[name] = value; } }
  ];
  let ready;
  const document = {
    addEventListener(type, callback) { if (type === "DOMContentLoaded") ready = callback; },
    getElementById(id) { return elements.get(id) || null; },
    querySelectorAll(selector) { return selector === "nav a" ? links : []; }
  };
  const crypto = { getRandomValues(array) { array[0] = 0; return array; } };
  vm.runInNewContext(script, {
    document,
    window: { location: { href: "https://example.test/password.html", pathname: "/password.html" } },
    crypto,
    URL
  });
  assert.equal(typeof ready, "function");
  ready();
  return { elements, links };
}

test("navigation marks the active page", () => {
  const { links } = createBrowserHarness();
  assert.equal(links[1]["aria-current"], "page");
  assert.equal(links[0]["aria-current"], undefined);
});

test("password checker handles empty and strong sample inputs", () => {
  const { elements } = createBrowserHarness();
  elements.get("check-password").listeners.click();
  assert.equal(elements.get("result").dataset.state, "warning");
  elements.get("password").value = "CorrectHorseBatteryStaple!9";
  elements.get("check-password").listeners.click();
  assert.match(elements.get("result").textContent, /Strong by these basic checks/);
  assert.equal(elements.get("result").dataset.state, "success");
});

test("password generator creates a 20-character output using the crypto API", () => {
  const { elements } = createBrowserHarness();
  elements.get("generate-password").listeners.click();
  assert.equal(elements.get("generated").textContent.length, 20);
  assert.equal(elements.get("generated").dataset.state, "success");
});

test("URL checker distinguishes invalid, HTTP and HTTPS addresses", () => {
  const { elements } = createBrowserHarness();
  const url = elements.get("url");
  const result = elements.get("urlResult");
  url.value = "not a URL";
  elements.get("check-url").listeners.click();
  assert.equal(result.dataset.state, "error");
  url.value = "http://example.com";
  elements.get("check-url").listeners.click();
  assert.equal(result.dataset.state, "warning");
  url.value = "https://example.com";
  elements.get("check-url").listeners.click();
  assert.equal(result.dataset.state, "success");
  assert.match(result.textContent, /does not prove that the website is safe/);
});


test("all pages expose language, one primary heading and a skip link", () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.match(html, /<html\b[^>]*lang=["']en["']/i, `${page}: missing English document language`);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${page}: expected one primary heading`);
    assert.match(html, /class=["']skip-link["'][^>]*href=["']#main["']/i, `${page}: missing skip link`);
  }
});

test("interactive controls have labels and announced result regions", () => {
  const password = fs.readFileSync(path.join(root, "password.html"), "utf8");
  const tools = fs.readFileSync(path.join(root, "tools.html"), "utf8");
  assert.match(password, /<label[^>]+for=["']password["']/i);
  assert.match(password, /id=["']result["'][^>]+aria-live=["']polite["']/i);
  assert.match(tools, /<label[^>]+for=["']url["']/i);
  assert.match(tools, /id=["']urlResult["'][^>]+aria-live=["']polite["']/i);
});

test("shared styles include responsive and reduced-motion support", () => {
  const css = fs.readFileSync(path.join(root, "css/style.css"), "utf8");
  assert.ok(css.includes("@media (max-width: 900px)"));
  assert.ok(css.includes("@media (max-width: 600px)"));
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /:focus-visible/);
});


test("all pages declare a restrictive content security policy", () => {
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    assert.match(html, /http-equiv=["']Content-Security-Policy["']/i, `${page}: missing Content Security Policy`);
    assert.match(html, /name=["']referrer["']/i, `${page}: missing referrer policy`);
  }
});
