/* =========================================
   1. ANIMATED PARTICLE NETWORK CANVAS
   ========================================= */
const canvas = document.getElementById("particle-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initParticles() {
  if (!canvas) return;
  const count = Math.min(55, Math.floor(window.innerWidth / 24));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 1.8 + 0.8
  }));
}

function animateParticles() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(34, 211, 238, 0.45)";
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dist = Math.hypot(p.x - q.x, p.y - q.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(99, 102, 241, ${0.16 * (1 - dist / 130)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateParticles);
}

resizeCanvas();
initParticles();
animateParticles();
window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});

/* =========================================
   2. DARK / LIGHT THEME TOGGLE
   ========================================= */
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

function setTheme(mode) {
  if (mode === "light") {
    htmlEl.classList.remove("dark");
    htmlEl.classList.add("light");
    if (themeIcon) themeIcon.className = "fa-solid fa-moon";
  } else {
    htmlEl.classList.remove("light");
    htmlEl.classList.add("dark");
    if (themeIcon) themeIcon.className = "fa-solid fa-sun";
  }
  localStorage.setItem("umar_theme", mode);
}

setTheme(localStorage.getItem("umar_theme") || "dark");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setTheme(htmlEl.classList.contains("light") ? "dark" : "light");
  });
}

/* =========================================
   3. MOBILE NAV & ACTIVE SCROLL LINK
   ========================================= */
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinksContainer = document.getElementById("nav-links");

if (mobileMenuBtn && navLinksContainer) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinksContainer.classList.toggle("open");
  });
  navLinksContainer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinksContainer.classList.remove("open"));
  });
}

/* =========================================
   4. TYPEWRITER EFFECT
   ========================================= */
const typewriterEl = document.getElementById("typewriter");
const roles = [
  "Full-Stack Web Apps",
  "AI Automation Workflows",
  "WhatsApp Business AI Bots",
  "Shopify & WooCommerce Stores"
];
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
  if (!typewriterEl) return;
  const word = roles[roleIdx];
  charIdx += deleting ? -1 : 1;
  typewriterEl.textContent = word.slice(0, charIdx);

  let speed = deleting ? 40 : 80;
  if (!deleting && charIdx === word.length) {
    speed = 1600;
    deleting = true;
  } else if (deleting && charIdx === 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    speed = 320;
  }
  setTimeout(typeLoop, speed);
}
typeLoop();

/* =========================================
   5. 3D INTERACTIVE TILT ON HERO PORTRAIT
   ========================================= */
const tiltCard = document.getElementById("hero-tilt-card");
if (tiltCard) {
  tiltCard.addEventListener("mousemove", (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

/* =========================================
   6. SCROLL REVEAL OBSERVER
   ========================================= */
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => observer.observe(el));

/* =========================================
   7. PROJECT FILTERING
   ========================================= */
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

/* =========================================
   8. PRICING PLAN -> CONTACT PREFILL & TOAST
   ========================================= */
const toastEl = document.getElementById("toast");
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 3600);
}

const subjectField = document.getElementById("subject");
document.querySelectorAll(".select-plan").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan || "";
    if (subjectField) subjectField.value = plan;
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    showToast(`Selected: ${plan}`);
  });
});

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userName = document.getElementById("name")?.value.trim() || "Friend";
    showToast(`Thanks ${userName}! Your project inquiry is ready.`);
    contactForm.reset();
  });
}

/* =========================================
   9. RESUME MODAL & FOOTER YEAR
   ========================================= */
const resumeModal = document.getElementById("resume-modal");
const resumeBtn = document.getElementById("resume-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const closeModalBg = document.getElementById("close-modal-bg");

if (resumeBtn && resumeModal) {
  resumeBtn.addEventListener("click", () => resumeModal.classList.add("open"));
}
[closeModalBtn, closeModalBg].forEach((el) => {
  if (el && resumeModal) {
    el.addEventListener("click", () => resumeModal.classList.remove("open"));
  }
});

const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());
/* =========================================
   IMAGE PATH VERIFIER & FALLBACK GUARD
   ========================================= */
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => {
    console.warn("Could not load local image:", img.getAttribute("src"));
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = "true";
      // Fallback to the portrait images generated in this session if local path differs
      img.src = img.classList.contains("about-photo")
        ? "image_generation_content/14402981614569302338"
        : "image_generation_content/7607046792613760817";
    }
  });
});