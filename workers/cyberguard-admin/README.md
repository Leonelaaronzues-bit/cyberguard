# CyberGuard Admin Worker

Private administrator dashboard hosted on Cloudflare Workers. It does not depend on Cloudflare Zero Trust or a payment card.

## Live address

https://cyberguard-admin.leonelaaronzues.workers.dev/

## Required bindings

- KV namespace binding: `AUTH_KV` (login attempt counters, announcement, tips and audit log).
- Secret: `ADMIN_PASSWORD`.
- Secret: `SESSION_SECRET` (generated and stored in Cloudflare).
- Variable: `ADMIN_EMAIL` (single allowed administrator email).

## Dashboard features

- Overview of the authenticated session and real stored content counts.
- Create and update a site announcement in KV.
- Create and delete cybersecurity awareness tips in KV.
- View the audit events recorded by dashboard operations.
- Security configuration overview and logout.

## Security behavior

- Dashboard HTML and private API routes require a valid server-verified session.
- Successful login creates an HMAC-SHA-256 signed, eight-hour session in a Secure, HttpOnly, SameSite=Strict cookie.
- Login attempts are limited to five per IP per 15-minute window using KV.
- Mutating API routes enforce same-origin requests.
- Responses are marked no-store; framing is denied; basic CSP and browser security headers are set.
- Password and session secret are not stored in this repository.

## Current integration boundary

Announcements and tips are stored persistently in Cloudflare KV and can be managed from this dashboard. The existing static public website does not yet read these records, so changes are not automatically visible to visitors until the public pages are connected to a public, read-only content endpoint.

The dashboard does not yet manage users, traffic analytics, contact submissions, or deployment settings. Those functions should only be added when their data sources and server-side permissions are implemented.
