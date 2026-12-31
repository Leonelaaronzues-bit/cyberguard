const SESSION_TTL_SECONDS = 8 * 60 * 60;
const MAX_ATTEMPTS = 5;
const WINDOW_SECONDS = 15 * 60;

const LOGIN_HTML = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Connexion administrateur — CyberGuard</title>
<style>
:root{color-scheme:dark;font-family:Inter,"Segoe UI",system-ui,sans-serif;background:#070d18;color:#eef5ff;font-synthesis:none}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 65% -20%,#173c60 0,transparent 40%),#070d18}.shell{display:grid;grid-template-columns:264px minmax(0,1fr);min-height:100vh}.sidebar{position:sticky;top:0;height:100vh;background:rgba(8,17,30,.94);border-right:1px solid #1a2b40;padding:25px 16px;display:flex;flex-direction:column;backdrop-filter:blur(18px)}.brand{display:flex;align-items:center;gap:12px;padding:2px 10px 30px;font-size:14px;font-weight:850;letter-spacing:.14em}.logo{width:39px;height:39px;display:grid;place-items:center;border-radius:13px;background:linear-gradient(145deg,#1b78bd,#153b60);box-shadow:0 8px 28px #0878c344;color:#e8f7ff;font-size:23px}.eyebrow{padding:14px 12px 10px;color:#607891;font-size:9px;letter-spacing:.2em;font-weight:850}.nav{display:grid;gap:6px}.nav button{position:relative;display:flex;align-items:center;gap:13px;text-align:left;width:100%;border:1px solid transparent;border-radius:11px;padding:12px 13px;color:#8ea4bc;background:transparent;font:inherit;font-size:12px;font-weight:600;cursor:pointer;transition:.18s}.nav button:hover{background:#102238;color:#eaf5ff}.nav button.active{background:linear-gradient(90deg,#123657,#10263d);border-color:#21496b;color:#f4faff;box-shadow:inset 3px 0 #43b4ff}.nav .ico{width:19px;text-align:center;color:#67baff;font-size:16px}.nav button.active .ico{color:#a6dcff}.side-bottom{margin-top:auto;border-top:1px solid #1a2b40;padding-top:17px}.profile{display:flex;align-items:center;gap:10px;padding:9px}.avatar{width:36px;height:36px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(135deg,#174d78,#172d48);color:#b9e3ff;font-weight:850}.profile small{display:block;color:#71869d;margin-top:4px;font-size:10px}.logout{margin-top:12px;width:100%;padding:11px;border:1px solid #293d54;border-radius:10px;background:#0d1a2a;color:#b8c9da;font:inherit;font-size:11px;font-weight:650;cursor:pointer}.logout:hover{border-color:#a04a5a;color:#ffc2ca}.main{min-width:0;padding:28px clamp(20px,4vw,58px) 55px;max-width:1600px;width:100%;margin:auto}.top{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:31px;padding-bottom:17px;border-bottom:1px solid #1b2c40}.crumb{font-size:10px;color:#7189a2;letter-spacing:.15em;font-weight:850}.topright{display:flex;align-items:center;gap:10px;color:#8fa5bd;font-size:11px}.dot{width:7px;height:7px;border-radius:50%;background:#48d6a0;box-shadow:0 0 13px #48d6a0}.page{display:none}.page.active{display:block}h1{font-size:clamp(29px,3vw,39px);letter-spacing:-.055em;margin:0 0 9px;font-weight:780}.sub{color:#8ba1b9;margin:0 0 26px;font-size:13px;line-height:1.7}.hero{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:25px;padding:27px 30px;margin-bottom:19px;border:1px solid #245174;border-radius:19px;background:linear-gradient(112deg,#102c48 0%,#102238 55%,#0c1a2b 100%);box-shadow:0 18px 50px #0002}.hero:after{content:"";position:absolute;width:240px;height:240px;border:1px solid #3c83b344;border-radius:50%;right:7%;top:-150px;box-shadow:0 0 0 28px #3c83b311,0 0 0 58px #3c83b30a}.hero-copy{position:relative;z-index:1}.hero-kicker{font-size:9px;letter-spacing:.2em;font-weight:850;color:#75c8ff;margin-bottom:12px}.hero h1{font-size:clamp(24px,2.5vw,33px);margin-bottom:7px}.hero p{color:#a5bad0;font-size:12px;margin:0;line-height:1.6}.hero-state{position:relative;z-index:1;flex:0 0 auto;padding:12px 15px;border:1px solid #2b6279;border-radius:12px;background:#0b2635;color:#9be8cf;font-size:11px;font-weight:700}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}.card{background:linear-gradient(145deg,rgba(17,34,54,.96),rgba(10,22,37,.98));border:1px solid #20364d;border-radius:15px;padding:19px;min-width:0;box-shadow:0 10px 35px #00000012}.statcard{position:relative;overflow:hidden;padding:18px}.stathead{display:flex;justify-content:space-between;align-items:center;gap:10px}.statlabel{font-size:10px;color:#8fa5bc;font-weight:650}.staticon{width:31px;height:31px;display:grid;place-items:center;border-radius:10px;background:#153552;color:#78caff;font-size:15px}.stat{font-size:27px;font-weight:780;letter-spacing:-.05em;margin:14px 0 4px}.statnote{font-size:10px;color:#6f879f}.sectionhead{display:flex;justify-content:space-between;align-items:center;gap:15px;margin:27px 0 13px}.sectionhead h2{font-size:14px;margin:0;letter-spacing:-.01em}.muted{color:#8298b0;font-size:11px;line-height:1.7}.status{display:flex;align-items:center;gap:8px;color:#8ce0bf;font-size:11px;margin:13px 0}.status:before{content:'';width:7px;height:7px;background:#42ce96;border-radius:50%;box-shadow:0 0 10px #42ce9666}.two{display:grid;grid-template-columns:1.35fr .85fr;gap:14px}.activity{display:grid;gap:0}.event{padding:13px 0;border-bottom:1px solid #1d3045;display:flex;justify-content:space-between;gap:15px;font-size:11px}.event:last-child{border:0}.event span:last-child{color:#7189a2;white-space:nowrap;font-size:10px}.tag{display:inline-block;border:1px solid #28516e;color:#8fd0ff;background:#0d2538;border-radius:20px;padding:5px 9px;font-size:9px;letter-spacing:.06em;font-weight:750}.formrow{display:grid;gap:8px;margin:15px 0}.formrow label{font-size:11px;color:#a9bbcf;font-weight:650}.field{width:100%;padding:12px 13px;border-radius:10px;border:1px solid #304861;background:#081523;color:#edf4ff;font:inherit;font-size:12px}.field:focus{outline:2px solid #2c83c7;outline-offset:1px}textarea.field{min-height:120px;resize:vertical}.btn{border:1px solid #3478a7;border-radius:10px;padding:11px 15px;background:linear-gradient(135deg,#1683c7,#17619a);color:#fff;font:inherit;font-size:11px;font-weight:750;cursor:pointer;box-shadow:0 5px 16px #0867a522}.btn.secondary{background:#14283d;border-color:#314960;color:#d8e8f8;box-shadow:none}.btn.danger{background:#321c25;border-color:#693344;color:#ffb9c4;box-shadow:none}.btn:disabled{opacity:.5;cursor:not-allowed}.row{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.tip{display:flex;align-items:flex-start;justify-content:space-between;gap:15px;padding:16px 0;border-bottom:1px solid #203247}.tip:last-child{border:0}.tip strong{font-size:12px}.tip p{font-size:11px;color:#8fa3ba;margin:5px 0 0;line-height:1.6}.empty{padding:25px;text-align:center;color:#8297ae;font-size:11px}.panel-title{font-size:13px;font-weight:750;margin:0 0 7px}.panel-sub{font-size:10px;color:#738aa2;margin:0 0 15px}.quick{display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid #1d3045;font-size:11px;color:#b7c8d9}.quick:last-child{border:0}.quick b{color:#e7f3ff;font-size:11px}.chartwrap{height:140px;display:flex;align-items:end;gap:9px;padding:12px 2px 0}.chartcol{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:end;height:100%;gap:8px}.chartbar{width:100%;max-width:34px;min-height:3px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,#54c0ff,#17669d);box-shadow:0 0 15px #2597d322}.chartday{font-size:9px;color:#6f879f}.notice{padding:12px 14px;border-radius:10px;background:#102c27;border:1px solid #225548;color:#9be7ca;font-size:11px;margin:14px 0}
@media(max-width:1100px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.two{grid-template-columns:1fr}}@media(max-width:700px){.shell{grid-template-columns:1fr}.sidebar{position:sticky;top:0;z-index:5;height:auto;padding:11px 13px;border-right:0;border-bottom:1px solid #1e3045}.brand{padding:0 5px 10px}.nav{display:flex;overflow:auto;gap:5px}.nav button{white-space:nowrap;width:auto;padding:9px 11px;font-size:10px}.nav .ico{display:none}.eyebrow,.side-bottom{display:none}.main{padding:19px 14px 40px}.top{margin-bottom:22px}.grid{gap:9px}.card{padding:14px}.stat{font-size:23px}.topright{display:none}.sectionhead{margin-top:22px}.hero{padding:21px;align-items:flex-start;flex-direction:column}.hero-state{padding:9px 11px}}
</style></head><body><main class="panel"><p class="mark">◈ CYBERGUARD / ADMIN</p><h1>Connexion sécurisée</h1><p>Accès réservé à l’administrateur autorisé.</p><form id="login"><label for="email">Adresse e-mail</label><input id="email" name="email" type="email" autocomplete="username" required><label for="password">Mot de passe</label><input id="password" name="password" type="password" autocomplete="current-password" required><button>Se connecter</button><p id="status" role="status" aria-live="polite"></p></form></main><script>
document.querySelector('#login').addEventListener('submit',async e=>{e.preventDefault();const b=e.currentTarget.querySelector('button'),s=document.querySelector('#status');b.disabled=true;s.textContent='Vérification…';try{const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:document.querySelector('#email').value,password:document.querySelector('#password').value})});const d=await r.json();if(!r.ok)throw new Error(d.error||'Connexion refusée');location.href='/dashboard'}catch(err){s.textContent=err.message;b.disabled=false}});
</script></body></html>`;

const DASHBOARD_HTML = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Administration — CyberGuard</title>
<style>
:root{color-scheme:dark;font-family:Inter,ui-sans-serif,system-ui,sans-serif;background:#08111e;color:#edf4ff}*{box-sizing:border-box}body{margin:0;min-height:100vh}.shell{display:grid;grid-template-columns:252px minmax(0,1fr);min-height:100vh}.sidebar{background:#0b1726;border-right:1px solid #1e3045;padding:25px 17px;display:flex;flex-direction:column}.brand{display:flex;align-items:center;gap:11px;padding:0 10px 27px;font-weight:800;letter-spacing:.08em}.logo{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;background:#12375a;color:#6dc4ff;font-size:20px}.eyebrow{font-size:10px;color:#72869e;letter-spacing:.16em;font-weight:800;padding:15px 11px 8px}.nav{display:grid;gap:5px}.nav button{display:flex;align-items:center;gap:12px;text-align:left;width:100%;border:1px solid transparent;border-radius:10px;padding:12px 13px;color:#9db0c6;background:transparent;font:inherit;font-size:13px;cursor:pointer}.nav button:hover,.nav button.active{background:#12263b;border-color:#1d3c58;color:#fff}.nav button.active{box-shadow:inset 3px 0 #48adff}.nav .ico{width:18px;text-align:center;color:#71bfff}.side-bottom{margin-top:auto;border-top:1px solid #1e3045;padding-top:17px}.profile{display:flex;align-items:center;gap:10px;padding:8px}.avatar{width:34px;height:34px;display:grid;place-items:center;border-radius:50%;background:#173b5c;color:#a7d9ff;font-weight:800}.profile small{display:block;color:#8296ac;margin-top:3px;font-size:10px}.logout{margin-top:12px;width:100%;padding:10px;border:1px solid #31465d;border-radius:9px;background:#101f30;color:#d9e7f5;cursor:pointer}.main{min-width:0;padding:34px clamp(18px,4vw,54px);max-width:1500px;width:100%;margin:auto}.top{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:30px}.crumb{font-size:11px;color:#7f94ab;letter-spacing:.13em;font-weight:800}.topright{display:flex;align-items:center;gap:10px;color:#9eb1c6;font-size:12px}.dot{width:8px;height:8px;border-radius:50%;background:#43d49a;box-shadow:0 0 12px #43d49a}.page{display:none}.page.active{display:block}h1{font-size:clamp(26px,3vw,36px);letter-spacing:-.04em;margin:9px 0 8px}.sub{color:#8fa3ba;margin:0 0 25px;font-size:14px;line-height:1.6}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{background:linear-gradient(145deg,#102137,#0c1929);border:1px solid #20364d;border-radius:15px;padding:19px;min-width:0}.statlabel{font-size:12px;color:#91a5bb}.stat{font-size:27px;font-weight:750;letter-spacing:-.04em;margin:12px 0 5px}.statnote{font-size:11px;color:#6f879f}.sectionhead{display:flex;justify-content:space-between;align-items:center;gap:15px;margin:29px 0 13px}.sectionhead h2{font-size:16px;margin:0}.muted{color:#8ea2b8;font-size:12px;line-height:1.6}.status{display:inline-flex;align-items:center;gap:7px;color:#78e1b6;font-size:12px}.status:before{content:'';width:7px;height:7px;background:#42ce96;border-radius:50%}.two{display:grid;grid-template-columns:1.25fr .75fr;gap:15px}.activity{display:grid;gap:0}.event{padding:13px 0;border-bottom:1px solid #1e3045;display:flex;justify-content:space-between;gap:15px;font-size:12px}.event:last-child{border:0}.event span:last-child{color:#7d93aa;white-space:nowrap}.formrow{display:grid;gap:8px;margin:15px 0}.formrow label{font-size:12px;color:#a9bbcf}.field{width:100%;padding:12px 13px;border-radius:9px;border:1px solid #304861;background:#081523;color:#edf4ff;font:inherit;font-size:13px}.field:focus{outline:2px solid #2c83c7;outline-offset:1px}textarea.field{min-height:120px;resize:vertical}.btn{border:1px solid #2d5d84;border-radius:9px;padding:11px 15px;background:#17609a;color:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer}.btn.secondary{background:#14283d;border-color:#314960;color:#d8e8f8}.btn.danger{background:#321c25;border-color:#693344;color:#ffb9c4}.btn:disabled{opacity:.5;cursor:not-allowed}.row{display:flex;align-items:center;gap:9px;flex-wrap:wrap}.tip{display:flex;align-items:flex-start;justify-content:space-between;gap:15px;padding:15px 0;border-bottom:1px solid #203247}.tip:last-child{border:0}.tip strong{font-size:13px}.tip p{font-size:12px;color:#8fa3ba;margin:5px 0 0;line-height:1.5}.tag{display:inline-block;border:1px solid #28516e;color:#8fd0ff;border-radius:20px;padding:4px 8px;font-size:10px}.notice{padding:12px 14px;border-radius:10px;background:#102c27;border:1px solid #225548;color:#9be7ca;font-size:12px;margin:14px 0}.empty{padding:25px;text-align:center;color:#8297ae;font-size:12px}.hamb{display:none;border:1px solid #304861;background:#102137;color:white;border-radius:9px;padding:8px 11px}
@media(max-width:1000px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.two{grid-template-columns:1fr}}@media(max-width:680px){.shell{grid-template-columns:1fr}.sidebar{position:sticky;top:0;z-index:5;padding:12px 14px;border-right:0;border-bottom:1px solid #1e3045}.brand{padding:0 5px 10px}.nav{display:flex;overflow:auto;gap:5px}.nav button{white-space:nowrap;width:auto;padding:9px 11px;font-size:11px}.nav .ico{display:none}.eyebrow,.side-bottom{display:none}.main{padding:22px 16px}.top{margin-bottom:23px}.grid{gap:9px}.card{padding:14px}.stat{font-size:23px}.topright{display:none}.sectionhead{margin-top:23px}}
</style></head><body><div class="shell"><aside class="sidebar"><div class="brand"><span class="logo">◈</span> CYBERGUARD</div><div class="eyebrow">MENU PRINCIPAL</div><nav class="nav" aria-label="Administration">
<button class="active" data-page="overview"><span class="ico">▦</span>Vue générale</button>
<button data-page="content"><span class="ico">▤</span>Contenu du site</button>
<button data-page="tips"><span class="ico">✧</span>Conseils sécurité</button>
<button data-page="security"><span class="ico">⬡</span>Sécurité & accès</button>
<button data-page="activity"><span class="ico">◷</span>Journal d’activité</button></nav>
<div class="side-bottom"><div class="profile"><div class="avatar">L</div><div><strong style="font-size:12px">Administrateur</strong><small id="admin-email">Chargement…</small></div></div><button class="logout" id="logout">↪ Déconnexion</button></div></aside>
<main class="main"><header class="top"><div class="crumb">CYBERGUARD <span style="color:#435a72">/</span> ADMINISTRATION <span style="color:#435a72">/</span> <span id="crumb-page">VUE GÉNÉRALE</span></div><div class="topright"><span class="dot"></span> Session sécurisée <span id="clock"></span></div></header>
<section class="page active" id="page-overview"><div class="hero"><div class="hero-copy"><div class="hero-kicker">SECURITY OPERATIONS CENTER / PRIVATE ACCESS</div><h1>Bonjour, administrateur.</h1><p>Surveille et pilote les contenus et la sécurité de ta plateforme CyberGuard.</p></div><div class="hero-state">● SYSTÈME PROTÉGÉ</div></div>
<div class="grid"><article class="card statcard"><div class="stathead"><div class="statlabel">SESSION ADMINISTRATEUR</div><span class="staticon">◉</span></div><div class="stat" style="font-size:21px">Active</div><div class="statnote">Authentification serveur</div></article><article class="card statcard"><div class="stathead"><div class="statlabel">PROTECTION DE SESSION</div><span class="staticon">⌑</span></div><div class="stat" style="font-size:21px">HTTP-only</div><div class="statnote">Cookie sécurisé · 8 heures</div></article><article class="card statcard"><div class="stathead"><div class="statlabel">CONSEILS ENREGISTRÉS</div><span class="staticon">✧</span></div><div class="stat" id="tips-count">—</div><div class="statnote">Stockage Cloudflare KV</div></article><article class="card statcard"><div class="stathead"><div class="statlabel">DERNIÈRE SAUVEGARDE</div><span class="staticon">▣</span></div><div class="stat" style="font-size:19px" id="saved-at">—</div><div class="statnote">Contenu administrable</div></article></div>
<div class="sectionhead"><h2>Activité récente</h2><span class="tag">DONNÉES SERVEUR</span></div><div class="two"><article class="card"><div class="sectionhead" style="margin:0 0 5px"><h2>Activité récente</h2><span class="tag">JOURNAL SYSTÈME</span></div><p class="panel-sub">Opérations réellement enregistrées dans le journal sécurisé.</p><div class="activity" id="overview-activity"><div class="empty">Chargement de l’activité…</div></div></article><article class="card"><h2 class="panel-title">État de la plateforme</h2><p class="panel-sub">Composants de l’espace administrateur</p><p class="status">Authentification serveur opérationnelle</p><p class="status">Stockage Cloudflare KV connecté</p><p class="status">Accès administrateur restreint</p><div class="quick"><span>Durée de session</span><b>08 heures</b></div><div class="quick"><span>Limite de connexion</span><b>5 / 15 min</b></div><div class="quick"><span>Journal conservé</span><b>50 événements max.</b></div></article></div></section>
<section class="page" id="page-content"><h1>Contenu du site</h1><p class="sub">Gère un message d’annonce qui pourra être affiché sur le site public une fois son affichage connecté.</p><article class="card"><div class="sectionhead" style="margin-top:0"><h2>Annonce du site</h2><span class="tag">ENREGISTRÉE SUR KV</span></div><div class="formrow"><label for="announcement-title">Titre</label><input class="field" id="announcement-title" maxlength="100" placeholder="Ex. Bienvenue sur CyberGuard"></div><div class="formrow"><label for="announcement-body">Message</label><textarea class="field" id="announcement-body" maxlength="1200" placeholder="Écris ton annonce…"></textarea></div><div class="row"><button class="btn" id="save-announcement">Enregistrer l’annonce</button><span class="muted" id="announcement-status" role="status"></span></div></article><article class="card" style="margin-top:15px"><h2 style="font-size:15px">À propos de la publication</h2><p class="muted">Les annonces sont sauvegardées dans Cloudflare KV. Elles ne sont pas encore injectées dans les pages publiques existantes : cette liaison devra être ajoutée au site public avant qu’un visiteur puisse les voir.</p></article></section>
<section class="page" id="page-tips"><h1>Conseils de sécurité</h1><p class="sub">Crée et organise les conseils de sensibilisation de CyberGuard.</p><article class="card"><div class="formrow"><label for="tip-title">Titre du conseil</label><input class="field" id="tip-title" maxlength="100" placeholder="Ex. Active la double authentification"></div><div class="formrow"><label for="tip-body">Explication</label><textarea class="field" id="tip-body" maxlength="1200" placeholder="Explique le conseil…"></textarea></div><div class="row"><button class="btn" id="add-tip">Ajouter le conseil</button><span class="muted" id="tip-status" role="status"></span></div></article><div class="sectionhead"><h2>Conseils enregistrés</h2><span class="tag" id="tips-total">0 CONSEIL</span></div><article class="card" id="tips-list"><div class="empty">Chargement…</div></article></section>
<section class="page" id="page-security"><h1>Sécurité & accès</h1><p class="sub">Informations sur les mécanismes qui protègent ton espace administrateur.</p><div class="grid"><article class="card"><div class="statlabel">Méthode d’authentification</div><div class="stat" style="font-size:18px">Mot de passe</div><div class="statnote">Vérifié côté Worker</div></article><article class="card"><div class="statlabel">Session</div><div class="stat" style="font-size:18px">8 heures</div><div class="statnote">Expiration automatique</div></article><article class="card"><div class="statlabel">Limitation de tentatives</div><div class="stat" style="font-size:18px">5 / 15 min</div><div class="statnote">Par adresse IP</div></article><article class="card"><div class="statlabel">Cookies</div><div class="stat" style="font-size:18px">HttpOnly</div><div class="statnote">Secure · SameSite Strict</div></article></div><article class="card" style="margin-top:15px"><h2 style="font-size:15px">Recommandations</h2><p class="muted">Utilise un mot de passe unique, conserve les secrets dans les paramètres Cloudflare et ne les place jamais dans le dépôt GitHub. L’authentification protège actuellement ce Worker ; elle ne protège pas automatiquement les autres pages publiques du domaine.</p></article></section>
<section class="page" id="page-activity"><h1>Journal d’activité</h1><p class="sub">Historique des opérations effectuées depuis cet espace administrateur.</p><article class="card" id="full-activity"><div class="empty">Chargement…</div></article></section>
</main></div><script>
const $=s=>document.querySelector(s);let state={tips:[],announcement:{},activity:[]};
const names={overview:'VUE GÉNÉRALE',content:'CONTENU DU SITE',tips:'CONSEILS SÉCURITÉ',security:'SÉCURITÉ & ACCÈS',activity:'JOURNAL D’ACTIVITÉ'};
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function eventHTML(items){return items.length?items.map(x=>'<div class="event"><span>'+esc(x.action)+'</span><span>'+esc(new Date(x.at).toLocaleString('fr-FR'))+'</span></div>').join(''):'<div class="empty">Aucune activité enregistrée.</div>'}
async function api(path,options={}){const r=await fetch(path,{...options,headers:{'content-type':'application/json',...(options.headers||{})}});if(r.status===401){location.href='/';throw new Error('Session expirée')}const d=await r.json();if(!r.ok)throw new Error(d.error||'Erreur serveur');return d}
function render(){ $('#tips-count').textContent=state.tips.length;$('#tips-total').textContent=state.tips.length+' CONSEIL(S)';$('#saved-at').textContent=state.announcement.updatedAt?new Date(state.announcement.updatedAt).toLocaleDateString('fr-FR'):'Aucune';$('#announcement-title').value=state.announcement.title||'';$('#announcement-body').value=state.announcement.body||'';$('#tips-list').innerHTML=state.tips.length?state.tips.map(t=>'<div class="tip"><div><strong>'+esc(t.title)+'</strong><p>'+esc(t.body)+'</p><span class="tag">'+esc(new Date(t.createdAt).toLocaleDateString('fr-FR'))+'</span></div><button class="btn danger" data-delete="'+esc(t.id)+'">Supprimer</button></div>').join(''):'<div class="empty">Aucun conseil. Ajoute ton premier conseil ci-dessus.</div>';$('#overview-activity').innerHTML=eventHTML(state.activity.slice(0,6));$('#full-activity').innerHTML=eventHTML(state.activity)}
async function refresh(){const d=await api('/api/admin/data');state=d;render()}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-page]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id==='page-'+b.dataset.page));$('#crumb-page').textContent=names[b.dataset.page]}));
$('#save-announcement').addEventListener('click',async()=>{const b=$('#save-announcement'),s=$('#announcement-status');b.disabled=true;s.textContent='Enregistrement…';try{const d=await api('/api/admin/announcement',{method:'PUT',body:JSON.stringify({title:$('#announcement-title').value,body:$('#announcement-body').value})});state.announcement=d.announcement;render();s.textContent='Annonce sauvegardée.'}catch(e){s.textContent=e.message}finally{b.disabled=false}});
$('#add-tip').addEventListener('click',async()=>{const b=$('#add-tip'),s=$('#tip-status'),title=$('#tip-title').value.trim(),body=$('#tip-body').value.trim();if(!title||!body){s.textContent='Renseigne le titre et le texte.';return}b.disabled=true;s.textContent='Enregistrement…';try{await api('/api/admin/tips',{method:'POST',body:JSON.stringify({title,body})});$('#tip-title').value='';$('#tip-body').value='';await refresh();s.textContent='Conseil ajouté.'}catch(e){s.textContent=e.message}finally{b.disabled=false}});
$('#tips-list').addEventListener('click',async e=>{const b=e.target.closest('[data-delete]');if(!b)return;b.disabled=true;try{await api('/api/admin/tips/'+encodeURIComponent(b.dataset.delete),{method:'DELETE'});await refresh()}catch(err){alert(err.message)}});
$('#logout').addEventListener('click',async()=>{await api('/api/logout',{method:'POST'});location.href='/'});
(async()=>{try{const me=await api('/api/me');$('#admin-email').textContent=me.email;$('#clock').textContent=new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});await refresh()}catch(e){$('#overview-activity').textContent=e.message}})();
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
  let passwordMismatch = supplied.length ^ expected.length;
  for (let i = 0; i < Math.min(supplied.length, expected.length); i++) passwordMismatch |= supplied.charCodeAt(i) ^ expected.charCodeAt(i);
  if (passwordMismatch) {
    record.count += 1; await env.AUTH_KV.put(key, JSON.stringify(record), { expirationTtl: WINDOW_SECONDS });
    return json({ error: "Identifiants incorrects." }, 401);
  }
  await env.AUTH_KV.delete(key);
  await audit(env, "Connexion administrateur réussie");
  const payload = b64url(new TextEncoder().encode(JSON.stringify({ email: env.ADMIN_EMAIL.toLowerCase(), exp: now + SESSION_TTL_SECONDS })));
  const token = payload + "." + await sign(payload, env.SESSION_SECRET);
  return json({ ok: true }, 200, { "set-cookie": `__Host-cg_session=${token}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}` });
}

async function audit(env, action) {
  const list = await env.AUTH_KV.get("audit:events", "json") || [];
  list.unshift({ action, at: new Date().toISOString() });
  await env.AUTH_KV.put("audit:events", JSON.stringify(list.slice(0, 50)));
}
async function adminData(env) {
  const [announcement, tips, activity] = await Promise.all([
    env.AUTH_KV.get("content:announcement", "json"),
    env.AUTH_KV.get("content:tips", "json"),
    env.AUTH_KV.get("audit:events", "json")
  ]);
  return { announcement: announcement || {}, tips: tips || [], activity: activity || [] };
}
async function handleAdminApi(request, env, url) {
  if (!await verifySession(request, env)) return json({ error: "Non authentifié." }, 401);
  if (request.method === "GET" && url.pathname === "/api/admin/data") return json(await adminData(env));
  if (request.method === "PUT" && url.pathname === "/api/admin/announcement") {
    if (!sameOrigin(request)) return json({ error: "Origine refusée." }, 403);
    let body; try { body = await request.json(); } catch { return json({ error: "Requête invalide." }, 400); }
    const title = String(body.title || "").trim().slice(0, 100);
    const text = String(body.body || "").trim().slice(0, 1200);
    if (!title || !text) return json({ error: "Le titre et le message sont obligatoires." }, 400);
    const announcement = { title, body: text, updatedAt: new Date().toISOString() };
    await env.AUTH_KV.put("content:announcement", JSON.stringify(announcement));
    await audit(env, "Mise à jour de l’annonce du site");
    return json({ announcement });
  }
  if (request.method === "POST" && url.pathname === "/api/admin/tips") {
    if (!sameOrigin(request)) return json({ error: "Origine refusée." }, 403);
    let body; try { body = await request.json(); } catch { return json({ error: "Requête invalide." }, 400); }
    const title = String(body.title || "").trim().slice(0, 100);
    const text = String(body.body || "").trim().slice(0, 1200);
    if (!title || !text) return json({ error: "Le titre et le texte sont obligatoires." }, 400);
    const tips = await env.AUTH_KV.get("content:tips", "json") || [];
    if (tips.length >= 100) return json({ error: "Limite de 100 conseils atteinte." }, 409);
    const tip = { id: crypto.randomUUID(), title, body: text, createdAt: new Date().toISOString() };
    tips.unshift(tip);
    await env.AUTH_KV.put("content:tips", JSON.stringify(tips));
    await audit(env, "Ajout d’un conseil : " + title);
    return json({ tip }, 201);
  }
  if (request.method === "DELETE" && url.pathname.startsWith("/api/admin/tips/")) {
    if (!sameOrigin(request)) return json({ error: "Origine refusée." }, 403);
    const id = decodeURIComponent(url.pathname.slice("/api/admin/tips/".length));
    const tips = await env.AUTH_KV.get("content:tips", "json") || [];
    const next = tips.filter(t => t.id !== id);
    if (next.length === tips.length) return json({ error: "Conseil introuvable." }, 404);
    await env.AUTH_KV.put("content:tips", JSON.stringify(next));
    await audit(env, "Suppression d’un conseil");
    return json({ ok: true });
  }
  return json({ error: "Route introuvable." }, 404);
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
    if (url.pathname.startsWith("/api/admin/")) return handleAdminApi(request, env, url);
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