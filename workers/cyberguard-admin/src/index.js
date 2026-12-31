const SESSION_TTL_SECONDS = 8 * 60 * 60;
const MAX_ATTEMPTS = 5;
const WINDOW_SECONDS = 15 * 60;

const LOGIN_HTML = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Connexion administrateur — CyberGuard</title>
<style>
:root{color-scheme:dark;font-family:Inter,system-ui,sans-serif;background:#07111f;color:#eaf2ff}*{box-sizing:border-box}body{min-height:100vh;margin:0;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 20% 10%,#123052 0,transparent 35%),#07111f}.panel{width:min(100%,420px);padding:32px;border:1px solid #29435e;border-radius:20px;background:#0c1b2d;box-shadow:0 24px 70px #0006}h1{margin:0 0 8px;font-size:1.55rem}p{color:#a9bbcf;line-height:1.6}label{display:block;margin:22px 0 8px}input{width:100%;padding:14px;border:1px solid #38516b;border-radius:10px;background:#07111f;color:#fff;font:inherit}button{width:100%;margin-top:18px;padding:14px;border:0;border-radius:10px;background:#39a5ff;color:#04111e;font-weight:700;font:inherit;cursor:pointer}#status{min-height:24px;color:#ffb6b6;font-size:.92rem}.mark{color:#54b6ff;font-weight:800}
</style></head><body><main class="panel"><p class="mark">◈ CYBERGUARD / ADMIN</p><h1>Connexion sécurisée</h1><p>Accès réservé à l’administrateur autorisé.</p><form id="login"><label for="email">Adresse e-mail</label><input id="email" name="email" type="email" autocomplete="username" required><label for="password">Mot de passe</label><input id="password" name="password" type="password" autocomplete="current-password" required><button>Se connecter</button><p id="status" role="status" aria-live="polite"></p></form></main><script>
document.querySelector('#login').addEventListener('submit',async e=>{e.preventDefault();const b=e.currentTarget.querySelector('button'),s=document.querySelector('#status');b.disabled=true;s.textContent='Vérification…';try{const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:document.querySelector('#email').value,password:document.querySelector('#password').value})});const d=await r.json();if(!r.ok)throw new Error(d.error||'Connexion refusée');location.href='/dashboard'}catch(err){s.textContent=err.message;b.disabled=false}});
</script></body></html>`;

const DASHBOARD_HTML = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Dashboard — CyberGuard</title>
<style>
:root{color-scheme:dark;font-family:Inter,system-ui,sans-serif;background:#07111f;color:#eaf2ff}*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;grid-template-columns:250px 1fr}.side{padding:28px 20px;background:#0b192a;border-right:1px solid #20364e}.brand{font-weight:800;color:#59b7ff}.side p{color:#9db1c7;line-height:1.5}.side button{margin-top:20px;padding:11px 14px;border:1px solid #3c5874;border-radius:9px;background:#132941;color:#fff;cursor:pointer}.main{padding:42px;max-width:1000px}h1{margin-top:0}.muted{color:#9db1c7}.card{margin-top:24px;padding:22px;border:1px solid #29435e;border-radius:16px;background:#0c1b2d}@media(max-width:650px){body{grid-template-columns:1fr}.side{border-right:0;border-bottom:1px solid #20364e}.main{padding:24px}}
</style></head><body><aside class="side"><div class="brand">◈ CYBERGUARD</div><p>Espace administrateur privé</p><button id="logout">Se déconnecter</button></aside><main class="main"><p class="muted">ADMINISTRATION / OVERVIEW</p><h1>Tableau de bord</h1><p class="muted">Session authentifiée côté serveur.</p><section class="card"><h2>Protection active</h2><p>Cette interface est servie par Cloudflare Workers. Les routes privées doivent vérifier la session côté serveur avant toute opération.</p></section><section class="card"><h2>État de configuration</h2><p id="health">Vérification de la session…</p></section></main><script>
(async()=>{const r=await fetch('/api/me');if(!r.ok){location.href='/';return}const d=await r.json();document.querySelector('#health').textContent='Connecté en tant que '+d.email})().catch(()=>location.href='/');
document.querySelector('#logout').addEventListener('click',async()=>{await fetch('/api/logout',{method:'POST'});location.href='/'});
</script></body></html>`;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
}
function cookieValue(request, name) {
  const raw = request.headers.get("Cookie") || "";
  for (const item of raw.split(";")) {
    const index = item.indexOf("=");
    if (index < 0) continue;
    if (item.slice(0, index).trim() === name) return item.slice(index + 1).trim();
  }
  return "";
}
function b64url(bytes) {
  let binary = "";
  for (const byte of new Uint8Array(bytes)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function fromB64url(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4);
  const binary = atob(base64);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}
async function sign(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
}
async function verifySession(request, env) {
  const token = cookieValue(request, "__Host-cg_session");
  if (!token || !env.SESSION_SECRET) return null;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return null;
  const expected = await sign(payload, env.SESSION_SECRET);
  if (signature.length !== expected.length) return null;
  let mismatch = 0;
  for (let i = 0; i < signature.length; i++) mismatch |= signature.charCodeAt(i) ^ expected.charCodeAt(i);
  if (mismatch) return null;
  try {
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    if (data.exp < Math.floor(Date.now() / 1000) || data.email !== env.ADMIN_EMAIL) return null;
    return data;
  } catch { return null; }
}
function sameOrigin(request) {
  return request.headers.get("Origin") === new URL(request.url).origin;
}
async function handleLogin(request, env) {
  if (!sameOrigin(request)) return json({ error: "Origine refusée." }, 403);
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || !env.SESSION_SECRET || !env.AUTH_KV) return json({ error: "Authentification non configurée. Contacte l’administrateur du déploiement." }, 503);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const key = "login:" + await sign(ip, env.SESSION_SECRET);
  const now = Math.floor(Date.now() / 1000);
  const record = await env.AUTH_KV.get(key, "json") || { count: 0, start: now };
  if (now - record.start >= WINDOW_SECONDS) { record.count = 0; record.start = now; }
  if (record.count >= MAX_ATTEMPTS) return json({ error: "Trop de tentatives. Réessaie dans 15 minutes." }, 429, { "retry-after": String(Math.max(1, WINDOW_SECONDS - (now - record.start))) });
  let body;
  try { body = await request.json(); } catch { return json({ error: "Requête invalide." }, 400); }
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (email !== env.ADMIN_EMAIL.toLowerCase() || password.length < 1 || password.length > 1024) {
    record.count += 1; await env.AUTH_KV.put(key, JSON.stringify(record), { expirationTtl: WINDOW_SECONDS });
    return json({ error: "Identifiants incorrects." }, 401);
  }
  const supplied = await sign(password, env.SESSION_SECRET);
  const expected = await sign(env.ADMIN_PASSWORD, env.SESSION_SECRET);
  let passwordMismatch = supplied.length ^ expected.length;\n  for (let i = 0; i < Math.min(supplied.length, expected.length); i++) passwordMismatch |= supplied.charCodeAt(i) ^ expected.charCodeAt(i);\n  if (passwordMismatch) {
    record.count += 1; await env.AUTH_KV.put(key, JSON.stringify(record), { expirationTtl: WINDOW_SECONDS });
    return json({ error: "Identifiants incorrects." }, 401);
  }
  await env.AUTH_KV.delete(key);
  const payload = b64url(new TextEncoder().encode(JSON.stringify({ email: env.ADMIN_EMAIL.toLowerCase(), exp: now + SESSION_TTL_SECONDS })));
  const token = payload + "." + await sign(payload, env.SESSION_SECRET);
  return json({ ok: true }, 200, { "set-cookie": `__Host-cg_session=${token}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}` });
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/") {
      const session = await verifySession(request, env);
      return new Response(session ? DASHBOARD_HTML : LOGIN_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "no-referrer", "x-frame-options": "DENY", "content-security-policy": "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'" } });
    }
    if (request.method === "GET" && url.pathname === "/dashboard") {
      const session = await verifySession(request, env);
      if (!session) return Response.redirect(new URL("/", request.url), 302);
      return new Response(DASHBOARD_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "no-referrer", "x-frame-options": "DENY", "content-security-policy": "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'" } });
    }
    if (request.method === "POST" && url.pathname === "/api/login") return handleLogin(request, env);
    if (request.method === "GET" && url.pathname === "/api/me") {
      const session = await verifySession(request, env);
      return session ? json({ email: session.email }) : json({ error: "Non authentifié." }, 401);
    }
    if (request.method === "POST" && url.pathname === "/api/logout") {
      if (!sameOrigin(request)) return json({ error: "Origine refusée." }, 403);
      return json({ ok: true }, 200, { "set-cookie": "__Host-cg_session=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0" });
    }
    return new Response("Not found", { status: 404, headers: { "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  }
};