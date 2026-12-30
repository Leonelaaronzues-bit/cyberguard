"use strict";

const params = new URLSearchParams(window.location.search);
const ownerMode = params.get("mode") === "owner";
const friendPanel = document.getElementById("friend");
const ownerPanel = document.getElementById("owner");
const reveal = document.getElementById("reveal");
const ownerReveal = document.getElementById("owner-reveal");
const status = document.getElementById("status");

friendPanel.hidden = ownerMode;
ownerPanel.hidden = !ownerMode;

function revealFriendPrank() {
  reveal.hidden = false;
}

document.getElementById("reveal-prank")?.addEventListener("click", revealFriendPrank);
document.getElementById("reveal-prank-secondary")?.addEventListener("click", revealFriendPrank);
document.getElementById("reveal-owner")?.addEventListener("click", () => {
  ownerReveal.hidden = false;
});

const canvas = document.getElementById("matrix");
const context = canvas?.getContext("2d");
const fontSize = 16;
let drops = [];
let animationFrame = 0;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function resizeCanvas() {
  if (!canvas || !context) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  drops = Array(Math.ceil(window.innerWidth / fontSize)).fill(1);
}

function drawMatrix() {
  if (!context || document.hidden || reducedMotion.matches) return;
  context.fillStyle = "rgba(0,0,0,0.12)";
  context.fillRect(0, 0, window.innerWidth, window.innerHeight);
  context.fillStyle = "#00ff66";
  context.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    context.fillText(Math.random() > 0.5 ? "1" : "0", i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > window.innerHeight && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
  animationFrame = window.requestAnimationFrame(drawMatrix);
}

function stopMatrix() {
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
}

function startMatrix() {
  stopMatrix();
  if (reducedMotion.matches || document.hidden) {
    if (status) status.textContent = "Animation en pause selon les réglages de mouvement ou de visibilité.";
    return;
  }
  if (status) status.textContent = "Simulation Matrix en cours — aucun accès à l'appareil.";
  drawMatrix();
}

window.addEventListener("resize", () => {
  resizeCanvas();
  startMatrix();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopMatrix();
  else startMatrix();
});
reducedMotion.addEventListener?.("change", startMatrix);
document.getElementById("start-matrix")?.addEventListener("click", startMatrix);

resizeCanvas();
startMatrix();
