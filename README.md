# CyberGuard

CyberGuard is an educational cybersecurity-awareness website. It combines introductory learning content with small browser-based utilities.

## Features

- Responsive pages explaining the project's purpose and everyday security habits.
- A basic password-strength estimate that runs in the browser.
- A password generator powered by the Web Crypto API.
- A basic HTTP/HTTPS URL-format check.
- A practical security checklist.

## Run locally

No build step or third-party runtime dependency is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser, or serve the repository root with a static HTTP server.
3. For local automated checks, use Node.js 20 or later and run:

```bash
npm test
```

## Privacy and security notes

- The password estimate is calculated in the browser. This static site does not send the entered value to a server or save it in browser storage.
- The estimate is educational only. It does not check breached-password databases, common-password lists or password reuse, and it must not be treated as a security audit.
- The password generator uses `crypto.getRandomValues()`. If the Web Crypto API is unavailable, it reports that secure generation cannot be performed.
- The URL tool checks URL structure and protocol only. HTTPS does not prove that a website is genuine or safe, and this tool does not detect phishing or malware.
- Each page declares a restrictive Content Security Policy and a strict-origin-when-cross-origin referrer policy. Hosting-level response headers should still be configured where the platform supports them.
- Avoid entering a password you currently use for an important account into unfamiliar websites.

## Project structure

- `index.html` — home page
- `about.html` — project information
- `password.html` — local password estimate
- `tools.html` — browser utilities and checklist
- `tips.html` — cybersecurity awareness tips
- `admin.html` — creator information
- `contact.html` — contact information
- `css/style.css` — responsive visual styles
- `js/script.js` — browser-side interactions
- `test/site.test.js` — dependency-free structural checks

## Verification

The automated tests validate all seven pages, local asset references, required page landmarks, the absence of inline JavaScript event handlers, active navigation, password-checker behavior, password generation, URL-format feedback, accessibility landmarks and labels, responsive breakpoints, reduced-motion support, and declared security policies. They are designed to run with Node.js 20 or later using `npm test` and are also configured in GitHub Actions. They do not replace real-browser testing, a full WCAG audit, a professional security assessment, or Lighthouse/Web Vitals measurements. The current source has no third-party runtime script dependencies; deployment status must be verified separately.
