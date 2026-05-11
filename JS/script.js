/* ── Stars Canvas ── */
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');
let stars = [];

function initCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];
  const count = Math.floor((window.innerWidth * window.innerHeight) / 5000);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + .3,
      o: Math.random() * .6 + .2,
      speed: Math.random() * .3 + .1,
      phase: Math.random() * Math.PI * 2
    });
  }
}

let animFrame;
function drawStars(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    const alpha = s.o * (.6 + .4 * Math.sin(t * .001 * s.speed + s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200,200,255,${alpha})`;
    ctx.fill();
  });
  animFrame = requestAnimationFrame(drawStars);
}

initCanvas();
requestAnimationFrame(drawStars);
window.addEventListener('resize', initCanvas);

/* ── Floating Particles ── */
const particleWrap = document.getElementById('particles');
const COLORS = ['#6C63FF','#00D4FF','#C850C0','#FFD700','#9B59FF'];

function spawnParticle() {
  const el = document.createElement('div');
  el.className = 'particle';
  const size  = Math.random() * 6 + 3;
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  const dur   = Math.random() * 2 + 1.5;
  const x     = Math.random() * 280 + 30;
  const y     = Math.random() * 80 + 200;
  Object.assign(el.style, {
    width:             size + 'px',
    height:            size + 'px',
    background:        color,
    left:              x + 'px',
    top:               y + 'px',
    animationDuration: dur + 's',
    animationDelay:    '0s',
    opacity:           Math.random() * .7 + .3
  });
  particleWrap.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000);
}

setInterval(spawnParticle, 400);

/* ── Header scroll ── */
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

/* ── Hamburger ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

function closeMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

/* ── Reveal on Scroll ── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: .12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

/* ── Smooth scroll for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Trigger hero reveals immediately ── */
setTimeout(() => {
  document.querySelectorAll('.reveal-left, .reveal-right').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add('visible');
    }
  });
}, 100);
