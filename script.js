/* ===== A Day in My Future Life — Script ===== */

(function () {
  'use strict';

  // ---- Reveal on Scroll ----
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  // ---- Active Nav Dot ----
  const sections = document.querySelectorAll('.section');
  const navDots = document.querySelectorAll('.nav-dot');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navDots.forEach((dot) => {
            dot.classList.toggle('active', dot.dataset.target === id);
          });
        }
      });
    },
    { threshold: 0.4 }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // Nav dot click
  navDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = document.getElementById(dot.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ---- Hide scroll hint after first scroll ----
  const scrollHint = document.getElementById('scroll-hint');
  let hintHidden = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!hintHidden && window.scrollY > 80) {
        scrollHint.classList.add('hidden');
        hintHidden = true;
      }
    },
    { passive: true }
  );

  // ---- Particle Generator (Hero) ----
  const particleContainer = document.querySelector('.particles');
  if (particleContainer) {
    const count = 50;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      const size = Math.random() * 3 + 1;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const delay = Math.random() * 6;
      const duration = Math.random() * 4 + 4;
      const hue = Math.random() > 0.5 ? '240' : '190'; // purple or cyan

      Object.assign(p.style, {
        position: 'absolute',
        width: size + 'px',
        height: size + 'px',
        borderRadius: '50%',
        background: `hsl(${hue}, 80%, 65%)`,
        left: x + '%',
        top: y + '%',
        opacity: '0',
        animation: `particleDrift ${duration}s ${delay}s ease-in-out infinite`,
        pointerEvents: 'none',
      });
      particleContainer.appendChild(p);
    }

    // Inject particle keyframes
    const style = document.createElement('style');
    style.textContent = `
      @keyframes particleDrift {
        0%   { opacity: 0; transform: translateY(0) scale(1); }
        25%  { opacity: .6; }
        50%  { opacity: .3; transform: translateY(-30px) scale(1.2); }
        75%  { opacity: .5; }
        100% { opacity: 0; transform: translateY(-60px) scale(.8); }
      }
    `;
    document.head.appendChild(style);
  }

  // ---- Parallax-lite on section backgrounds ----
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          document.querySelectorAll('.section-bg').forEach((bg) => {
            const rect = bg.parentElement.getBoundingClientRect();
            const offset = rect.top * 0.08;
            bg.style.transform = `translateY(${offset}px)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  // ---- Smooth anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
