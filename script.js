/* ============================================================
   SWASTIKA GUPTA — PORTFOLIO JAVASCRIPT
   ============================================================ */

'use strict';

/* ── Navbar scroll effect ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  // back-to-top
  document.querySelector('.back-top').classList.toggle('show', window.scrollY > 400);
  // Active nav link
  highlightNavLink();
});

/* ── Hamburger Menu ── */
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── Active nav link on scroll ── */
function highlightNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (!link) return;
    const top = sec.offsetTop, bottom = top + sec.offsetHeight;
    link.classList.toggle('active', scrollPos >= top && scrollPos < bottom);
  });
}

/* ── Typing effect ── */
const phrases = [
  'Full-Stack Developer',
  'React & Spring Boot Engineer',
  'Java & JavaScript Enthusiast',
  'Problem Solver & Builder',
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  if (!typedEl) return;
  const current = phrases[phraseIdx];
  if (isDeleting) {
    typedEl.textContent = current.slice(0, --charIdx);
  } else {
    typedEl.textContent = current.slice(0, ++charIdx);
  }
  let speed = isDeleting ? 40 : 80;
  if (!isDeleting && charIdx === current.length) {
    speed = 1800; isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    speed = 300;
  }
  setTimeout(type, speed);
}
window.addEventListener('DOMContentLoaded', () => setTimeout(type, 1200));

/* ── Reveal on scroll (IntersectionObserver) ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Skill bars animation ── */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(fill => {
        fill.style.width = fill.dataset.width;
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const barsSection = document.querySelector('.skills-bars');
if (barsSection) barObserver.observe(barsSection);

/* ── Back to top ── */
document.querySelector('.back-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Contact form with Web3Forms ── */
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  let valid = true;

  // Validate fields
  ['name', 'email', 'message'].forEach(field => {
    const input = document.getElementById(field);
    const err   = document.getElementById(field + 'Err');
    input.classList.remove('error');
    err.classList.remove('show');

    if (!input.value.trim()) {
      input.classList.add('error');
      err.textContent = 'This field is required.';
      err.classList.add('show');
      valid = false;
    } else if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      input.classList.add('error');
      err.textContent = 'Please enter a valid email address.';
      err.classList.add('show');
      valid = false;
    }
  });

  if (!valid) return;

  const btn = contactForm.querySelector('.form-submit');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner">⟳</span> Sending…';

  const formData = new FormData(contactForm);
  try {
    const res  = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    if (data.success) {
      contactForm.style.display = 'none';
      document.getElementById('formSuccess').classList.add('show');
    } else {
      alert('Something went wrong. Please try again later.');
      btn.disabled = false;
      btn.innerHTML = 'Send Message <span>→</span>';
    }
  } catch {
    alert('Network error. Please check your connection and try again.');
    btn.disabled = false;
    btn.innerHTML = 'Send Message <span>→</span>';
  }
});

/* ── Parallax hero visual (subtle) ── */
document.addEventListener('mousemove', (e) => {
  const heroVisual = document.querySelector('.hero-visual');
  if (!heroVisual) return;
  const { clientX, clientY } = e;
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  const dx = (clientX - cx) / cx * 8;
  const dy = (clientY - cy) / cy * 8;
  heroVisual.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
});

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Cursor glow effect (desktop only) ── */
if (window.matchMedia('(hover: hover)').matches) {
  const cursor = document.createElement('div');
  cursor.className = 'cursor-glow';
  cursor.style.cssText = `
    position: fixed; width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%);
    pointer-events: none; z-index: 0; transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(cursor);
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
}
