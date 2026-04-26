import * as THREE from 'three';

// ── THREE.JS HERO CANVAS ─────────────────────────────────
const initThree = () => {
  const canvas = document.createElement('canvas');
  canvas.id = 'hero-canvas';
  canvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;opacity:0.35;pointer-events:none;';
  const hero = document.querySelector('.hero');
  if (!hero) return;
  hero.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const ambLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambLight);
  const ptLight = new THREE.PointLight(0xd4af37, 3);
  ptLight.position.set(4, 4, 4);
  scene.add(ptLight);

  const geo = new THREE.OctahedronGeometry(1, 0);
  const mat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.1, transparent: true, opacity: 0.7 });
  const particles = [];
  for (let i = 0; i < 30; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 8);
    const s = Math.random() * 0.6 + 0.2;
    m.scale.set(s, s, s);
    m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    scene.add(m);
    particles.push(m);
  }
  camera.position.z = 8;

  let mx = 0, my = 0;
  window.addEventListener('mousemove', e => {
    mx = (e.clientX / innerWidth - 0.5);
    my = (e.clientY / innerHeight - 0.5);
  });

  const animate = () => {
    requestAnimationFrame(animate);
    const t = Date.now() * 0.001;
    particles.forEach((p, i) => {
      p.rotation.x += 0.003;
      p.rotation.y += 0.004;
      p.position.y += Math.sin(t + i) * 0.003;
    });
    camera.position.x += (mx * 4 - camera.position.x) * 0.05;
    camera.position.y += (-my * 4 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  };
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });
};

// ── PARALLAX HERO ────────────────────────────────────────
const initParallax = () => {
  const bg = document.getElementById('heroBg');
  if (!bg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    bg.style.transform = `translateY(${y * 0.4}px) scale(1.1)`;
  }, { passive: true });
};

// ── NAVBAR ───────────────────────────────────────────────
const initNav = () => {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
};

// ── MOBILE DRAWER ────────────────────────────────────────
const initDrawer = () => {
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const closeBtn = document.getElementById('drawerClose');
  const open = () => { drawer.classList.add('open'); overlay.classList.add('open'); };
  const close = () => { drawer.classList.remove('open'); overlay.classList.remove('open'); };
  hamburger?.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', close);
  drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
};

// ── SCROLL REVEAL ────────────────────────────────────────
const initReveal = () => {
  const els = document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
};

// ── ANIMATED COUNTERS ────────────────────────────────────
const initCounters = () => {
  const nums = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      let current = 0;
      const step = target / 60;
      const update = () => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current);
        if (current < target) requestAnimationFrame(update);
      };
      update();
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => obs.observe(n));
};

// ── PROPERTY CARD TILT ───────────────────────────────────
const initTilt = () => {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rx = (y - r.height / 2) / 9;
      const ry = (r.width / 2 - x) / 9;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.04,1.04,1.04) translateZ(10px)`;
      card.style.boxShadow = `${-ry * 1.5}px ${rx * 1.5}px 40px rgba(0,0,0,0.2), 0 0 0 1px rgba(212,175,55,0.2)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });

  // 3D tilt for feature cards too
  document.querySelectorAll('.feat-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rx = (y - r.height / 2) / 14;
      const ry = (r.width / 2 - x) / 14;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-12px) translateZ(8px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
};

// ── FEATURED CAROUSEL ────────────────────────────────────
const initCarousel = () => {
  const track = document.getElementById('carouselTrack');
  const dotsEl = document.getElementById('carouselDots');
  if (!track) return;
  const slides = track.children.length;
  let cur = 0;
  const dots = [];

  for (let i = 0; i < slides; i++) {
    const d = document.createElement('div');
    d.className = 'c-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => go(i));
    dotsEl.appendChild(d);
    dots.push(d);
  }

  const go = (n) => {
    cur = (n + slides) % slides;
    track.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === cur));
  };

  document.getElementById('prevBtn')?.addEventListener('click', () => go(cur - 1));
  document.getElementById('nextBtn')?.addEventListener('click', () => go(cur + 1));
  setInterval(() => go(cur + 1), 5000);
};

// ── TESTIMONIAL SLIDER ───────────────────────────────────
const initTestimonials = () => {
  const track = document.getElementById('testiTrack');
  const dotsEl = document.getElementById('testiDots');
  if (!track) return;
  const cards = track.querySelectorAll('.testi-card');
  const perView = window.innerWidth > 768 ? (window.innerWidth > 1024 ? 3 : 2) : 1;
  const total = cards.length;
  let cur = 0;
  const dots = [];

  for (let i = 0; i < total - perView + 1; i++) {
    const d = document.createElement('div');
    d.className = 't-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => go(i));
    dotsEl.appendChild(d);
    dots.push(d);
  }

  const go = (n) => {
    cur = Math.max(0, Math.min(n, total - perView));
    const w = cards[0].offsetWidth + 16;
    track.style.transform = `translateX(-${cur * w}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === cur));
  };

  document.getElementById('tPrev')?.addEventListener('click', () => go(cur - 1));
  document.getElementById('tNext')?.addEventListener('click', () => go(cur + 1));
  setInterval(() => go(cur + 1 > total - perView ? 0 : cur + 1), 4500);
};

// ── STAR RATING ──────────────────────────────────────────
const initStars = () => {
  const stars = document.querySelectorAll('#starRating i');
  let selected = 0;
  stars.forEach(s => {
    s.addEventListener('mouseover', () => {
      const v = +s.dataset.val;
      stars.forEach(st => st.classList.toggle('lit', +st.dataset.val <= v));
    });
    s.addEventListener('mouseleave', () => {
      stars.forEach(st => st.classList.toggle('lit', +st.dataset.val <= selected));
    });
    s.addEventListener('click', () => {
      selected = +s.dataset.val;
      stars.forEach(st => st.classList.toggle('lit', +st.dataset.val <= selected));
    });
  });
};

// ── LIGHTBOX ─────────────────────────────────────────────
window.openLightbox = (el) => {
  const src = el.querySelector('img').src;
  document.getElementById('lbImg').src = src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
};
window.closeLightbox = () => {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
};

// ── TOAST ────────────────────────────────────────────────
const showToast = (msg) => {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
};

// ── FORMS ────────────────────────────────────────────────
const initForms = () => {
  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      showToast('✓ Message sent! We\'ll contact you shortly.');
      e.target.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }, 1500);
  });

  document.getElementById('feedbackForm')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('✓ Thank you for your review!');
    e.target.reset();
    document.querySelectorAll('#starRating i').forEach(s => s.classList.remove('lit'));
  });
};

// ── SMOOTH SCROLL ────────────────────────────────────────
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
      }
    });
  });
};

// ── INIT ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initThree();
  initParallax();
  initNav();
  initDrawer();
  initReveal();
  initCounters();
  initTilt();
  initCarousel();
  initTestimonials();
  initStars();
  initForms();
  initSmoothScroll();
});
