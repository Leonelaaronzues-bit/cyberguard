# CyberGuard

CyberGuard is a small educational cybersecurity-awareness website. It provides introductory guidance and browser-local utilities.

## Features

- Overview of the project and its learning goals.
- Basic password-strength estimate performed in the browser.
- Password generator using the browser cryptographic random-number API.
- Basic website-address format check.
- Security tips and a short personal security checklist.

## Run locally

This is a static website. Open `index.html` in a browser or serve the repository root with any static HTTP server. No package installation or backend is required.

## Privacy and security

- The password checker does not send or store the entered password.
- The password generator requires browser support for `crypto.getRandomValues()`.
- The URL checker validates only basic URL structure. It cannot identify phishing, malware, impersonation or malicious websites.
- Do not enter a password that you currently use for an important account into any unfamiliar website.
- Personal phone numbers, birth dates and private contact details are intentionally not published in the public pages.

## Project structure

- `index.html` — home page
- `about.html` — project information
- `password.html` — local password estimate
- `tools.html` — browser utilities
- `tips.html` — cybersecurity awareness tips
- `admin.html` — creator information
- `contact.html` — contact page
- `matrix-prank.html` — Matrix-themed visual prank (local simulation)
- `css/style.css` — responsive styles
- `js/script.js` — browser-side behavior
- `css/matrix-prank.css` and `js/matrix-prank.js` — isolated Matrix prank presentation and behavior

## Verification status

The JavaScript syntax check passed in the available local runtime. Full browser testing, automated page/link tests and public deployment verification remain outstanding. The current environment could not resolve GitHub's host for a repository clone, so no claim of full build or end-to-end verification is made.
