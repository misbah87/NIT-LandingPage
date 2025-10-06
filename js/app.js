// ================== HERO CANVAS PARTICLE ANIMATION ==================
const heroCanvas = document.getElementById('hero-canvas');
const heroCtx = heroCanvas.getContext('2d');

function resizeHero() {
  heroCanvas.width = heroCanvas.offsetWidth;
  heroCanvas.height = heroCanvas.offsetHeight;
}
resizeHero();
window.addEventListener('resize', resizeHero);

let particles = [];
function initParticles() {
  particles = [];
  const particleCount = window.innerWidth >= 768 ? 80 : 0;
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * heroCanvas.width,
      y: Math.random() * heroCanvas.height,
      dx: (Math.random() - 0.5) * 1.2,
      dy: (Math.random() - 0.5) * 1.2,
      r: Math.random() * 2 + 1
    });
  }
}
initParticles();

function animateHero() {
  heroCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
  particles.forEach(p => {
    heroCtx.beginPath();
    heroCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    heroCtx.fillStyle = 'rgba(6,190,182,0.7)';
    heroCtx.fill();

    particles.forEach(p2 => {
      const dx = p.x - p2.x;
      const dy = p.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        heroCtx.beginPath();
        heroCtx.strokeStyle = `rgba(6,190,182,${0.7 - dist / 150})`;
        heroCtx.moveTo(p.x, p.y);
        heroCtx.lineTo(p2.x, p2.y);
        heroCtx.stroke();
      }
    });

    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > heroCanvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > heroCanvas.height) p.dy *= -1;
  });
  requestAnimationFrame(animateHero);
}
if (window.innerWidth >= 768) animateHero();


// ================== ABOUT SECTION TYPING EFFECT ==================
const features = [
  "Great infrastructure",
  "Center Of Excellence",
  "World-class facilities",
  "Advanced labs",
  "Innovative environment",
  "Courses",
  "Coding club",
  "Library",
  "Vibrant campus life"
];
const dynamicText = document.getElementById('dynamic-text');
let featureIndex = 0, charIndex = 0, deleting = false;

function typeCarousel() {
  const currentFeature = features[featureIndex];
  if (!deleting) {
    dynamicText.textContent = currentFeature.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentFeature.length) {
      deleting = true;
      setTimeout(typeCarousel, 1000);
      return;
    }
  } else {
    dynamicText.textContent = currentFeature.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      featureIndex = (featureIndex + 1) % features.length;
    }
  }
  setTimeout(typeCarousel, deleting ? 50 : 100);
}
typeCarousel();


// ================== DEPARTMENT CANVAS + MODAL ==================
const canvas = document.getElementById('dept-canvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

const center = { x: canvas.width / 2, y: canvas.height / 2 };

// Example nodes (replace with your real data)
const nodes = [
  { x: center.x + 150, y: center.y, name: "CSE", icon: "icons/cse.png" },
  { x: center.x - 150, y: center.y, name: "ECE", icon: "icons/ece.png" },
  { x: center.x, y: center.y + 150, name: "ME", icon: "icons/me.png" },
  { x: center.x, y: center.y - 150, name: "Civil", icon: "icons/civil.png" }
];

const modal = document.getElementById('dept-modal');
const modalTitle = document.getElementById('dept-title');
const modalDesc = document.getElementById('dept-description');
const modalClose = document.querySelector('.close');

function drawDept() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Lines to nodes
  nodes.forEach(node => {
    ctx.strokeStyle = "rgba(6,190,182,0.4)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(node.x, node.y);
    ctx.stroke();
  });

  // Nodes with icons
  nodes.forEach(node => {
    ctx.fillStyle = "#131313";
    ctx.shadowColor = "#48b1bf";
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(node.x, node.y, 35, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    const img = new Image();
    img.src = node.icon;
    img.onload = () => {
      ctx.drawImage(img, node.x - 20, node.y - 20, 40, 40);
    };

    ctx.fillStyle = "#fff";
    ctx.font = "12px Inter";
    ctx.textAlign = "center";
    ctx.fillText(node.name, node.x, node.y + 50);
  });

  requestAnimationFrame(drawDept);
}
drawDept();

// Hover detection
canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  let hovering = false;

  nodes.forEach(node => {
    const dx = mx - node.x;
    const dy = my - node.y;
    node.hover = dx * dx + dy * dy < 35 * 35;
    if (node.hover) hovering = true;
  });
  canvas.style.cursor = hovering ? "pointer" : "default";
});

// Click modal
canvas.addEventListener("click", () => {
  nodes.forEach(node => {
    if (node.hover) {
      modalTitle.textContent = node.name;
      modalDesc.textContent = `${node.name} department description goes here.`;
      modal.style.display = 'flex';
    }
  });
});
modalClose.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', e => { if (e.target == modal) modal.style.display = 'none'; });


// ================== DEPT SLIDESHOW ==================
let slideIndex = 0;
const slides = document.querySelectorAll("#dept-slideshow img");

function showSlides() {
  slides.forEach(slide => slide.classList.remove("active"));
  if (slides.length > 0) {
    slides[slideIndex].classList.add("active");
    slideIndex = (slideIndex + 1) % slides.length;
  }
}
setInterval(showSlides, 4000);
showSlides();
