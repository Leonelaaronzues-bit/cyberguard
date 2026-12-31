# CyberGuard Admin Worker

Private, same-origin administrator entry point hosted on Cloudflare Workers. It does not depend on Cloudflare Zero Trust or a payment card.

## Required Worker bindings

- KV namespace binding: `AUTH_KV` (used for login-attempt counters).
- Secret: `ADMIN_PASSWORD` (a unique password used only for this admin).
- Secret: `SESSION_SECRET` (at least 32 random bytes, base64 or hex text).
- Variable: `ADMIN_EMAIL` (the single allowed administrator email).

## Security behavior

- The login and dashboard are served from the same Worker origin.
- The server checks the administrator email and password.
- Successful login creates an HMAC-SHA-256 signed, eight-hour session in a Secure, HttpOnly, SameSite=Strict cookie.
- Login attempts are limited to five per IP per 15-minute window using KV.
- Dashboard HTML is returned only after server-side session verification.
- Responses are marked no-store; framing is denied; basic CSP and browser security headers are set.

## Important deployment note

Do not deploy until all bindings and secrets are configured. The Worker intentionally returns a configuration error rather than accepting logins when a required secret or KV binding is missing. Keep the password and session secret out of Git, chat messages, and client-side code.

This is the authenticated dashboard shell. Administrative data operations must be added as separately authenticated server routes before the dashboard can manage anything.
