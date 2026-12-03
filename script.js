/* ==========================================================
   PERSONALIZA AQUÍ ✏️
   Cambia estos textos por los nombres reales.
   ========================================================== */
const CONFIG = {
  saludo: "Querida Lore:",            // saludo de la carta
  firma: "Su hija del corazón",        // ej: "Tu Yesenia" o "Su hijo del corazón"
};

document.getElementById("greeting").textContent = CONFIG.saludo;
document.getElementById("signature").textContent = CONFIG.firma;

const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const hugBtn = document.getElementById("hugBtn");
const replayBtn = document.getElementById("replayBtn");
const petalsBox = document.querySelector(".petals");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Pétalos ---------- */
let petalTimer = null;

function spawnPetal() {
  const p = document.createElement("span");
  p.className = "petal";
  const size = 8 + Math.random() * 10;
  p.style.left = Math.random() * 100 + "vw";
  p.style.width = size + "px";
  p.style.height = size * 0.85 + "px";
  p.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
  p.style.animationDuration = 7 + Math.random() * 6 + "s";
  petalsBox.appendChild(p);
  p.addEventListener("animationend", () => p.remove());
}

function startPetals(interval) {
  if (reduceMotion) return;
  clearInterval(petalTimer);
  petalTimer = setInterval(spawnPetal, interval);
}

startPetals(700);

/* ---------- Abrir el sobre ---------- */
let opened = false;

envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("is-open");
  if (navigator.vibrate) navigator.vibrate(30);

  setTimeout(() => intro.classList.add("is-leaving"), 1500);
  setTimeout(showLetter, 2200);
});

function showLetter() {
  intro.hidden = true;
  letter.hidden = false;
  letter.classList.add("is-visible");
  window.scrollTo({ top: 0 });
  startPetals(1400);
  setupReveal();
}

/* ---------- Párrafos que aparecen al hacer scroll ---------- */
function setupReveal() {
  const items = letter.querySelectorAll(".paper__body > *, .paper__footer > *");
  items.forEach((el) => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el, i) => {
    el.style.transitionDelay = i < 2 ? i * 0.25 + 0.6 + "s" : "0s";
    io.observe(el);
  });
}

/* ---------- Abrazo: lluvia de corazones ---------- */
const HEARTS = ["❤️", "💕", "💗", "🌸", "💖", "🤍"];

hugBtn.addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate([40, 60, 40]);
  for (let i = 0; i < 24; i++) {
    setTimeout(() => {
      const h = document.createElement("span");
      h.className = "heart";
      h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
      h.style.left = 10 + Math.random() * 80 + "vw";
      h.style.bottom = "-20px";
      h.style.fontSize = 1.2 + Math.random() * 1.4 + "rem";
      h.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
      document.body.appendChild(h);
      h.addEventListener("animationend", () => h.remove());
    }, i * 90);
  }
  hugBtn.textContent = "¡Abrazo enviado! 💞";
  setTimeout(() => (hugBtn.textContent = "Enviar otro abrazo 🤗"), 2500);
});

/* ---------- Volver a empezar ---------- */
replayBtn.addEventListener("click", () => {
  opened = false;
  letter.hidden = true;
  letter.classList.remove("is-visible");
  letter.querySelectorAll(".reveal").forEach((el) => el.classList.remove("in", "reveal"));
  envelope.classList.remove("is-open");
  intro.classList.remove("is-leaving");
  intro.hidden = false;
  window.scrollTo({ top: 0 });
  startPetals(700);
});
