const screens = [...document.querySelectorAll(".screen")];
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");
const totalSteps = 9;

const labels = {
  inicio: "Inicio",
  mes1: "Nivel 1",
  mes2: "Nivel 2",
  mes3: "Nivel 3",
  mes4: "Nivel 4",
  despues: "Capítulo secreto",
  carta: "Carta final",
  pregunta: "La pregunta",
  teaser: "Aparición especial",
  recompensa: "Recompensa"
};

function showScreen(id) {
  const target = document.getElementById(id);
  if (!target) return;

  screens.forEach((screen) => screen.classList.remove("active"));
  target.classList.add("active");

  const step = Number(target.dataset.step || 0);
  const percentage = Math.max(4, ((step + 1) / (totalSteps + 1)) * 100);
  progressFill.style.width = `${percentage}%`;
  progressText.textContent = labels[id] || "Avanzando";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  toastText.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2100);
}

document.querySelectorAll(".next-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const achievement = button.dataset.achievement;
    if (achievement) showToast(achievement);

    button.classList.add("pressed");
    setTimeout(() => showScreen(button.dataset.next), 260);
  });
});

let teaserTimer = null;
let teaserProgressTimer = null;
let teaserFinished = false;

document.querySelectorAll(".accept-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".accept-btn").forEach((item) => {
      item.disabled = true;
    });

    launchConfetti();
    showToast("Respuesta aceptada: aparición especial desbloqueada");

    setTimeout(() => {
      showScreen("teaser");
      startTeaserSequence();
    }, 1100);
  });
});

function startTeaserSequence() {
  const fill = document.getElementById("teaserFill");
  const percent = document.getElementById("teaserPercent");
  const message = document.getElementById("teaserMessage");

  if (!fill || !percent || !message) return;

  clearTimeout(teaserTimer);
  clearInterval(teaserProgressTimer);
  teaserFinished = false;

  let value = 0;
  fill.style.width = "0%";
  percent.textContent = "0%";
  message.textContent = "Sincronizando recuerdos...";

  const messages = [
    { at: 0, text: "Sincronizando recuerdos..." },
    { at: 24, text: "Preparando aparición especial..." },
    { at: 51, text: "Cargando una última sorpresa..." },
    { at: 76, text: "La recompensa está casi lista..." },
    { at: 94, text: "Desbloqueando..." }
  ];

  teaserProgressTimer = setInterval(() => {
    value += 1;
    fill.style.width = `${value}%`;
    percent.textContent = `${value}%`;

    const current = [...messages].reverse().find((item) => value >= item.at);
    if (current) message.textContent = current.text;

    if (value >= 100) {
      clearInterval(teaserProgressTimer);
    }
  }, 62);

  teaserTimer = setTimeout(() => {
    finishTeaser();
  }, 6500);
}

function finishTeaser() {
  if (teaserFinished) return;
  teaserFinished = true;

  clearTimeout(teaserTimer);
  clearInterval(teaserProgressTimer);

  const fill = document.getElementById("teaserFill");
  const percent = document.getElementById("teaserPercent");
  const message = document.getElementById("teaserMessage");

  if (fill) fill.style.width = "100%";
  if (percent) percent.textContent = "100%";
  if (message) message.textContent = "Recompensa desbloqueada.";

  showToast("Seraphine T1 desbloqueada");

  setTimeout(() => {
    showScreen("recompensa");
    launchConfetti();
  }, 650);
}

const teaserSkip = document.getElementById("teaserSkip");
if (teaserSkip) {
  teaserSkip.addEventListener("click", finishTeaser);
}

function createFloaters() {
  const layer = document.getElementById("floatingLayer");
  const symbols = ["♥", "✦", "•", "◇"];

  for (let i = 0; i < 20; i++) {
    const el = document.createElement("span");
    el.className = "floater";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${10 + Math.random() * 18}px`;
    el.style.animationDuration = `${14 + Math.random() * 18}s`;
    el.style.animationDelay = `${-Math.random() * 25}s`;

    const colors = ["#55c993", "#ef9fb8", "#edc66f", "#b9a7e6", "#9fd6eb"];
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    layer.appendChild(el);
  }
}

function launchConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  const particles = [];
  const count = window.innerWidth < 700 ? 110 : 190;
  const palette = ["#55c993", "#ef9fb8", "#edc66f", "#b9a7e6", "#9fd6eb", "#fffaf0"];

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -30 - Math.random() * canvas.height * 0.4,
      size: 4 + Math.random() * 8,
      speedY: 2.5 + Math.random() * 4.5,
      speedX: -2.5 + Math.random() * 5,
      rotation: Math.random() * Math.PI,
      rotationSpeed: -0.12 + Math.random() * 0.24,
      alpha: 1,
      color: palette[Math.floor(Math.random() * palette.length)],
      shape: Math.random() > 0.75 ? "circle" : "rect"
    });
  }

  let frame = 0;

  function animate() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      particle.rotation += particle.rotationSpeed;
      particle.alpha -= 0.0038;

      ctx.save();
      ctx.globalAlpha = Math.max(particle.alpha, 0);
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.fillStyle = particle.color;

      if (particle.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(
          -particle.size / 2,
          -particle.size / 2,
          particle.size,
          particle.size * 0.58
        );
      }

      ctx.restore();
    });

    if (frame < 300) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}

window.addEventListener("resize", () => {
  const canvas = document.getElementById("confetti");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

createFloaters();
