const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
const yearEl = document.getElementById("year");
const greetingText = document.getElementById("greetingText");
const replayBtn = document.getElementById("replayBtn");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];
let animation;

/* =========================
   USER NAME PROMPT (EVERY LOAD)
========================= */

let userName = prompt("What is your name?");
if (!userName || userName.trim() === "") {
  userName = "Friend";
}
greetingText.textContent = `Wishing you a successful year ahead, ${userName}.`;

/* =========================
   YEAR + CONFETTI SEQUENCE
========================= */

function startSequence() {
  // Reset confetti
  clearInterval(animation);
  confetti = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Reset year display
  yearEl.textContent = "2025";
  yearEl.classList.remove("new");
  yearEl.style.opacity = "1";
  yearEl.style.transform = "translateY(0)";

  // Step 1: Fade out 2025 after 1.5s
  setTimeout(() => {
    yearEl.style.opacity = "0";
    yearEl.style.transform = "translateY(12px)";
  }, 3500);

  // Step 2: Switch to 2026 + trigger confetti at 3s
  setTimeout(() => {
    yearEl.textContent = "2026";
    yearEl.style.opacity = "1";
    yearEl.style.transform = "translateY(0)";
    yearEl.classList.add("new");

    startConfetti();
  }, 4000);
}

startSequence();

/* =========================
   CONFETTI LOGIC
========================= */

function startConfetti() {
  createConfetti();
  animation = setInterval(drawConfetti, 20);
}

function createConfetti() {
  confetti = [];
  const count = window.innerWidth < 600 ? 90 : 150;

  for (let i = 0; i < count; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 40 + 10,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      tilt: Math.random() * 10 - 10,
      tiltAngle: 0,
      tiltSpeed: Math.random() * 0.06 + 0.03
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach(c => {
    ctx.beginPath();
    ctx.lineWidth = c.r;
    ctx.strokeStyle = c.color;
    ctx.moveTo(c.x + c.tilt, c.y);
    ctx.lineTo(c.x + c.tilt + c.r, c.y + c.r);
    ctx.stroke();

    c.y += Math.cos(c.d) + 3;
    c.x += Math.sin(c.d);
    c.tiltAngle += c.tiltSpeed;
    c.tilt = Math.sin(c.tiltAngle) * 12;

    if (c.y > canvas.height) {
      c.y = -20;
      c.x = Math.random() * canvas.width;
    }
  });
}

/* =========================
   REPLAY BUTTON
========================= */

replayBtn.addEventListener("click", startSequence);

/* =========================
   RESPONSIVE CANVAS
========================= */

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
