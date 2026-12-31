"use strict";

function setResult(element, message, state = "info") {
  if (!element) return;
  element.textContent = message;
  element.dataset.state = state;
}

function checkPassword() {
  const field = document.getElementById("password");
  const result = document.getElementById("result");
  if (!field || !result) return;

  const password = field.value;
  if (!password) {
    setResult(result, "Enter a password to see the local estimate.", "warning");
    return;
  }

  let score = 0;
  if (password.length >= 12) score++;
  if (password.length >= 16) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = [
    ["Needs improvement", "error"],
    ["Needs improvement", "error"],
    ["Fair", "warning"],
    ["Good", "warning"],
    ["Strong by these basic checks", "success"],
    ["Strong by these basic checks", "success"]
  ];
  const [label, state] = labels[score];
  setResult(result, `${label}. This is a simple on-device estimate, not a security audit. Your password is not sent or stored by this page.`, state);
}

function secureRandomIndex(max) {
  const range = 0x100000000;
  const limit = Math.floor(range / max) * max;
  const values = new Uint32Array(1);
  do {
    crypto.getRandomValues(values);
  } while (values[0] >= limit);
  return values[0] % max;
}

function generatePassword() {
  const output = document.getElementById("generated");
  if (!output) return;
  if (!globalThis.crypto || typeof crypto.getRandomValues !== "function") {
    setResult(output, "Secure password generation is unavailable in this browser.", "error");
    return;
  }

  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*+-_?";
  let password = "";
  for (let i = 0; i < 20; i++) password += alphabet[secureRandomIndex(alphabet.length)];
  setResult(output, password, "success");
}

function checkURL() {
  const field = document.getElementById("url");
  const result = document.getElementById("urlResult");
  if (!field || !result) return;

  const raw = field.value.trim();
  if (!raw) {
    setResult(result, "Enter a website address first.", "warning");
    return;
  }

  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    setResult(result, "This is not a valid absolute URL. Include https:// or http://.", "error");
    return;
  }

  if (!["https:", "http:"].includes(parsed.protocol) || !parsed.hostname) {
    setResult(result, "Only standard web addresses using HTTP or HTTPS are accepted.", "error");
    return;
  }

  if (parsed.username || parsed.password) {
    setResult(result, "Warning: this address contains embedded login information. Do not open it unless you fully trust its source.", "warning");
    return;
  }

  if (parsed.protocol !== "https:") {
    setResult(result, "The address uses HTTP, which does not encrypt the connection. This check cannot determine whether a site is trustworthy.", "warning");
    return;
  }

  setResult(result, "The address has a valid HTTPS format. This does not prove that the website is safe or legitimate.", "success");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("nav a").forEach(link => {
    if (link.href === window.location.href) link.setAttribute("aria-current", "page");
  });
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-nav");
  if (toggle && navigation) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      navigation.classList.toggle("open", open);
    });
    navigation.addEventListener("click", event => {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("open");
      }
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("open");
        toggle.focus();
      }
    });
  }
});
