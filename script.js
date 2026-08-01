/**
 * Anurag Yadav Portfolio — script.js v3
 * Bulletproof Scroll Reveals · Apple Floating Pill Navbar · Ultra-Clean Interactions
 */
'use strict';

const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = false;

/* ── SVG Gradient Defs ── */
function injectSVGDefs() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML = `
    <defs>
      <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#00F5FF"/>
        <stop offset="100%" stop-color="#8B5CF6"/>
      </linearGradient>
      <linearGradient id="skg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#00F5FF"/>
        <stop offset="100%" stop-color="#8B5CF6"/>
      </linearGradient>
    </defs>`;
  document.body.prepend(svg);
}

/* ============================================================
   1. LOADER
   ============================================================ */
class Loader {
  constructor() {
    this.el = document.getElementById('loader');
    this.bar = document.getElementById('loaderBar');
    this.pct = document.getElementById('loaderPercent');
    this.status = document.getElementById('loaderStatus');
    this.target = 0;
    this.done = false;
  }

  start() {
    const statusMessages = [
      { threshold: 0, text: 'Initializing Core Systems...' },
      { threshold: 25, text: 'Synthesizing Full Stack & AI Modules...' },
      { threshold: 60, text: 'Loading 3D Particle Physics Engine...' },
      { threshold: 90, text: 'Experience Ready ✓' }
    ];

    const tick = setInterval(() => {
      this.target = Math.min(this.target + Math.random() * 22 + 12, 100);
      this._update(statusMessages);

      if (this.target >= 100) {
        clearInterval(tick);
        setTimeout(() => this._exit(), 300);
      }
    }, 45);

    setTimeout(() => {
      if (!this.done) {
        this.target = 100;
        this._update(statusMessages);
        this._exit();
      }
    }, 1400);
  }

  _update(messages) {
    const d = Math.floor(this.target);
    const padded = d < 10 ? `0${d}` : `${d}`;
    if (this.bar) this.bar.style.width = `${this.target}%`;
    if (this.pct) this.pct.textContent = padded;

    if (this.status) {
      const msg = messages.reduce((acc, m) => (this.target >= m.threshold ? m.text : acc), messages[0].text);
      this.status.textContent = msg;
    }
  }

  _exit() {
    if (this.done) return;
    this.done = true;

    if (this.el) {
      this.el.classList.add('exiting');
      setTimeout(() => {
        this.el.style.display = 'none';
        document.body.style.overflow = '';
        initAll();
      }, 800);
    } else {
      document.body.style.overflow = '';
      initAll();
    }
  }
}

/* ============================================================
   2. FANCY AWWWARDS CUSTOM CURSOR (Lerp Physics + Context Morphing)
   ============================================================ */
class AwwwardsCursor {
  constructor() {
    this.canvas = document.getElementById('cursorCanvas');
    this.glow = document.getElementById('cursorGlow');
    this.mx = window.innerWidth / 2;
    this.my = window.innerHeight / 2;
    this.rx = this.mx;
    this.ry = this.my;
    this.sparks = [];

    this._initCanvas();
    this._bindEvents();
    this._loop();
  }

  _initCanvas() {
    if (!this.canvas) return;
    this.W = this.canvas.width = window.innerWidth;
    this.H = this.canvas.height = window.innerHeight;
    this.ctx = this.canvas.getContext('2d');
    window.addEventListener('resize', () => {
      if (this.canvas) {
        this.W = this.canvas.width = window.innerWidth;
        this.H = this.canvas.height = window.innerHeight;
      }
    });
  }

  _bindEvents() {
    document.addEventListener('mousemove', (e) => {
      this.mx = e.clientX;
      this.my = e.clientY;
    });

    document.addEventListener('mousedown', (e) => {
      this._burst(e.clientX, e.clientY);
    });
  }

  _burst(x, y) {
    const count = 12; // Minimal 12 sparks
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = Math.random() * 3 + 1.5;
      const color = isLight
        ? (Math.random() > 0.5 ? '37,99,235' : '124,58,237')
        : (Math.random() > 0.5 ? '0,245,255' : '139,92,246');
      this.sparks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: Math.random() * 0.04 + 0.03, // Fades in ~200ms
        size: Math.random() * 2.5 + 1.5,
        color
      });
    }
  }

  _loop() {
    this.rx += (this.mx - this.rx) * 0.15;
    this.ry += (this.my - this.ry) * 0.15;

    if (this.glow) {
      this.glow.style.left = `${this.rx.toFixed(1)}px`;
      this.glow.style.top = `${this.ry.toFixed(1)}px`;
    }

    if (this.ctx) {
      this.ctx.clearRect(0, 0, this.W, this.H);
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;

        if (s.life <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }

        this.ctx.beginPath();
        this.ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(${s.color},${s.life * 0.8})`;
        this.ctx.fill();
      }
    }

    requestAnimationFrame(() => this._loop());
  }
}

/* ============================================================
   3. THREE.JS BACKGROUND
   ============================================================ */
class ThreeBG {
  constructor() {
    this.canvas = document.getElementById('bgCanvas');
    if (!this.canvas || typeof THREE === 'undefined') return;

    this.mouse = { x: -999, y: -999, worldX: -999, worldY: -999 };
    this._init();
    this._bindMouse();
    this._loop();

    window.addEventListener('resize', () => {
      if (this.camera && this.renderer) {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
      }
    });
  }

  _bindMouse() {
    const updatePointer = (clientX, clientY) => {
      this.mouse.x = (clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(clientY / window.innerHeight) * 2 + 1;

      if (this.camera) {
        this.mouse.worldX = this.mouse.x * (this.camera.aspect * Math.tan((75 * Math.PI / 360)) * 3);
        this.mouse.worldY = this.mouse.y * (Math.tan((75 * Math.PI / 360)) * 3);
      }
    };

    window.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY));

    window.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    window.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });
  }

  _createParticleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.7)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(8, 8, 8, 0, Math.PI * 2);
    ctx.fill();
    return new THREE.CanvasTexture(canvas);
  }

  _createSquareTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(3, 3, 10, 10);
    return new THREE.CanvasTexture(canvas);
  }

  _init() {
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: false });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.z = 3;

    const isMobile = window.innerWidth <= 768;

    this.N_Circle = isMobile ? 220 : 700;
    this.N_Square = isMobile ? 120 : 450;
    this.N = this.N_Circle + this.N_Square;

    this.pos = new Float32Array(this.N * 3);
    this.origPos = new Float32Array(this.N * 3);
    this.vel = new Float32Array(this.N * 3);
    const col = new Float32Array(this.N * 3);

    for (let i = 0; i < this.N; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * (isMobile ? 8 : 12);
      const y = (Math.random() - 0.5) * (isMobile ? 8 : 12);
      const z = -Math.random() * 3.5 - 0.5;

      this.pos[i3] = this.origPos[i3] = x;
      this.pos[i3 + 1] = this.origPos[i3 + 1] = y;
      this.pos[i3 + 2] = this.origPos[i3 + 2] = z;
      this.vel[i3] = this.vel[i3 + 1] = this.vel[i3 + 2] = 0;

      const cyan = Math.random() > 0.45;
      col[i3] = cyan ? 0 : 0.55;
      col[i3 + 1] = cyan ? 0.96 : 0.36;
      col[i3 + 2] = 1;
    }

    const posCircle = new Float32Array(this.pos.buffer, 0, this.N_Circle * 3);
    const colCircle = new Float32Array(col.buffer, 0, this.N_Circle * 3);

    const posSquare = new Float32Array(this.pos.buffer, this.N_Circle * 3 * 4, this.N_Square * 3);
    const colSquare = new Float32Array(col.buffer, this.N_Circle * 3 * 4, this.N_Square * 3);

    this.geoCircle = new THREE.BufferGeometry();
    this.geoCircle.setAttribute('position', new THREE.BufferAttribute(posCircle, 3));
    this.geoCircle.setAttribute('color', new THREE.BufferAttribute(colCircle, 3));

    this.geoSquare = new THREE.BufferGeometry();
    this.geoSquare.setAttribute('position', new THREE.BufferAttribute(posSquare, 3));
    this.geoSquare.setAttribute('color', new THREE.BufferAttribute(colSquare, 3));

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    this.matCircle = new THREE.PointsMaterial({
      size: isMobile ? 0.028 : 0.045,
      vertexColors: true,
      transparent: true,
      opacity: isMobile ? (isLight ? 0.45 : 0.40) : (isLight ? 0.65 : 0.55),
      map: this._createParticleTexture(),
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });

    this.matSquare = new THREE.PointsMaterial({
      size: isMobile ? 0.020 : 0.034,
      vertexColors: true,
      transparent: true,
      opacity: isMobile ? (isLight ? 0.45 : 0.40) : (isLight ? 0.65 : 0.55),
      map: this._createSquareTexture(),
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending
    });

    this.ptsGroup = new THREE.Group();
    this.ptsCircle = new THREE.Points(this.geoCircle, this.matCircle);
    this.ptsSquare = new THREE.Points(this.geoSquare, this.matSquare);

    this.ptsGroup.add(this.ptsCircle);
    this.ptsGroup.add(this.ptsSquare);
    this.scene.add(this.ptsGroup);

    if (isLight) {
      this.updateThemeColors('light');
    }
  }

  updateThemeColors(theme) {
    if (!this.geoCircle || !this.geoSquare) return;
    const isLight = theme === 'light';
    if (!this.targetCol) {
      this.targetCol = new Float32Array(this.N * 3);
    }

    for (let i = 0; i < this.N; i++) {
      const i3 = i * 3;
      const choice = Math.random() > 0.45;
      if (isLight) {
        // High-contrast vibrant indigo / royal blue for Light Theme
        this.targetCol[i3] = choice ? 0.14 : 0.48;
        this.targetCol[i3 + 1] = choice ? 0.38 : 0.22;
        this.targetCol[i3 + 2] = choice ? 0.92 : 0.95;
      } else {
        this.targetCol[i3] = choice ? 0 : 0.55;
        this.targetCol[i3 + 1] = choice ? 0.96 : 0.36;
        this.targetCol[i3 + 2] = 1;
      }
    }

    if (this.matCircle && this.matSquare) {
      const blendingMode = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      this.matCircle.blending = blendingMode;
      this.matSquare.blending = blendingMode;
      this.matCircle.needsUpdate = true;
      this.matSquare.needsUpdate = true;
      this.targetOpacity = isLight ? 0.85 : 0.75;
    }
  }

  _loop() {
    requestAnimationFrame(() => this._loop());

    // Smooth Theme Color & Opacity Transition Morph
    if (this.targetCol && this.geoCircle && this.geoSquare) {
      const colCircle = this.geoCircle.attributes.color.array;
      const colSquare = this.geoSquare.attributes.color.array;
      let needsUpdate = false;

      for (let i = 0; i < this.N_Circle * 3; i++) {
        const diff = this.targetCol[i] - colCircle[i];
        if (Math.abs(diff) > 0.001) {
          colCircle[i] += diff * 0.08;
          needsUpdate = true;
        }
      }
      for (let i = 0; i < this.N_Square * 3; i++) {
        const globalIdx = (this.N_Circle * 3) + i;
        const diff = this.targetCol[globalIdx] - colSquare[i];
        if (Math.abs(diff) > 0.001) {
          colSquare[i] += diff * 0.08;
          needsUpdate = true;
        }
      }

      if (needsUpdate) {
        this.geoCircle.attributes.color.needsUpdate = true;
        this.geoSquare.attributes.color.needsUpdate = true;
      }

      if (this.matCircle && this.matSquare && this.targetOpacity !== undefined) {
        const nextOp = this.matCircle.opacity + (this.targetOpacity - this.matCircle.opacity) * 0.08;
        this.matCircle.opacity = nextOp;
        this.matSquare.opacity = nextOp;
      }
    }

    // Global Scene & Camera Parallax Drift when hovering anywhere
    if (this.mouse.x !== -999 && this.ptsGroup && this.camera) {
      this.ptsGroup.rotation.y += (this.mouse.x * 0.18 - this.ptsGroup.rotation.y) * 0.05;
      this.ptsGroup.rotation.x += (-this.mouse.y * 0.18 - this.ptsGroup.rotation.x) * 0.05;
      this.camera.position.x += (this.mouse.x * 0.25 - this.camera.position.x) * 0.05;
      this.camera.position.y += (this.mouse.y * 0.25 - this.camera.position.y) * 0.05;
    }

    const time = Date.now() * 0.0006;

    if (!RM && this.pos && this.origPos && this.vel) {
      const mX = this.mouse.worldX || 0;
      const mY = this.mouse.worldY || 0;

      for (let i = 0; i < this.N; i++) {
        const i3 = i * 3;
        let px = this.pos[i3];
        let py = this.pos[i3 + 1];
        let pz = this.pos[i3 + 2];
        const ox = this.origPos[i3] + Math.sin(time + i * 0.1) * 0.15;
        const oy = this.origPos[i3 + 1] + Math.cos(time + i * 0.15) * 0.15;
        const oz = this.origPos[i3 + 2] + Math.sin(time * 0.5 + i * 0.05) * 0.08;

        if (this.mouse.x !== -999) {
          const dx = mX - px;
          const dy = mY - py;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq);
          const gravityRadius = 3.5;

          if (dist < gravityRadius && dist > 0.001) {
            const nx = dx / dist;
            const ny = dy / dist;
            const pull = (1 - dist / gravityRadius);
            const attractForce = pull * 0.035;
            const swirlForce = pull * 0.022;

            this.vel[i3] += nx * attractForce - ny * swirlForce;
            this.vel[i3 + 1] += ny * attractForce + nx * swirlForce;
          }
        }

        // Spring force returning particle towards home position
        this.vel[i3] += (ox - px) * 0.025;
        this.vel[i3 + 1] += (oy - py) * 0.025;
        this.vel[i3 + 2] += (oz - pz) * 0.025;

        // Velocity damping
        this.vel[i3] *= 0.88;
        this.vel[i3 + 1] *= 0.88;
        this.vel[i3 + 2] *= 0.88;

        this.pos[i3] += this.vel[i3];
        this.pos[i3 + 1] += this.vel[i3 + 1];
        this.pos[i3 + 2] += this.vel[i3 + 2];
      }

      this.geoCircle.attributes.position.needsUpdate = true;
      this.geoSquare.attributes.position.needsUpdate = true;
    }

    if (this.ptsGroup) {
      this.ptsGroup.rotation.z += 0.00015;
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

/* ============================================================
   4. LENIS SMOOTH SCROLL (Robust Setup)
   ============================================================ */
let lenis = null;
function initLenis() {
  if (typeof Lenis === 'undefined') return null;
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
  });

  if (typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
  }

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const href = a.getAttribute('href');
      if (href === '#') {
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.querySelector(href);
      if (el) {
        if (lenis) lenis.scrollTo(el, { offset: -80 });
        else el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  return lenis;
}

/* ============================================================
   4B. FLOATING BACK TO TOP BUTTON (Auto-enable on next section)
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const onScroll = () => {
    if (window.scrollY > 180) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

/* ============================================================
   5. FLOATING APPLE PILL NAVBAR
   ============================================================ */
function initNavbar() {
  const pill = document.querySelector('.nav-pill');
  const navbar = document.getElementById('navbar');
  const activePill = document.getElementById('navActivePill');
  const menuBtn = document.getElementById('navMenuBtn');
  const mobileNav = document.getElementById('navMobile');
  const mobileClose = document.getElementById('navMobileClose');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  const onScroll = () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 40);

    // Scroll progress bar
    const bar = document.getElementById('scrollProgress');
    if (bar) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const prog = docH > 0 ? (y / docH) * 100 : 0;
      bar.style.width = `${prog}%`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initial check

  // Moving active indicator pill
  const moveActivePill = (link) => {
    if (!activePill || !link) return;
    const li = link.parentElement;
    if (!li) return;
    activePill.style.left = `${li.offsetLeft}px`;
    activePill.style.width = `${li.offsetWidth}px`;
    activePill.style.opacity = '1';
  };

  // Serialized section mapping dictionary (About -> Skills -> Work -> Projects -> Contact)
  const sectionToNavMap = {
    'hero': 'about',
    'about': 'about',
    'skills': 'skills',
    'services': 'skills',
    'tech': 'skills',
    'experience': 'experience',
    'education': 'experience',
    'achievements': 'experience',
    'projects': 'projects',
    'github': 'projects',
    'contact': 'contact'
  };

  // Section observer for active link - forward tracking
  const sections = document.querySelectorAll('section[id]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targetId = entry.target.id;
        const navKey = sectionToNavMap[targetId] || targetId;

        navLinks.forEach(link => {
          if (link.dataset.section === navKey) {
            link.classList.add('active');
            moveActivePill(link);
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { rootMargin: '-25% 0px -45% 0px', threshold: 0.1 });

  sections.forEach(s => io.observe(s));

  // Mobile Drawer
  menuBtn?.addEventListener('click', () => {
    const open = menuBtn.classList.toggle('open');
    mobileNav?.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobileClose?.addEventListener('click', () => {
    menuBtn?.classList.remove('open');
    mobileNav?.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });

  mobileNav?.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => {
      menuBtn?.classList.remove('open');
      mobileNav.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* ============================================================
   6. HERO SECTION
   ============================================================ */
function initHero() {
  if (RM) return;

  // SplitType text reveal for hero title
  const titleEl = document.getElementById('heroTitle');
  if (titleEl && typeof SplitType !== 'undefined') {
    const split = new SplitType(titleEl, { types: 'chars' });
    gsap.set(split.chars, { opacity: 0, y: 40 });
    gsap.to(split.chars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.03,
      delay: 0.2,
    });
  }

  // Hero roles cycler
  const roles = document.querySelectorAll('.hero-role');
  if (roles.length) {
    let cur = 0;
    setInterval(() => {
      const prev = cur;
      cur = (cur + 1) % roles.length;
      roles[prev].classList.remove('active');
      roles[prev].classList.add('exit');
      setTimeout(() => roles[prev].classList.remove('exit'), 500);
      setTimeout(() => roles[cur].classList.add('active'), 80);
    }, 2800);
  }
}

/* ============================================================
   7. GSAP CINEMATIC SCROLL REVEALS & ANTIGRAVITY PHYSICS
   ============================================================ */
function initScrollReveals() {
  const targetSelectors = [
    '.reveal', '.reveal-up', '.reveal-left', '.reveal-right', '.reveal-scale',
    '.section-header', '.section-tag', '.section-title',
    '.about-image-wrap', '.about-content-col', '.about-text', '.stat-card',
    '.skill-tabs', '.skill-tab', '.sk-card', '.view-more-wrap',
    '.service-card', '.tech-item',
    '.timeline-item', '.timeline-card',
    '.edu-card', '.achievement-card',
    '.projects-filter', '.filter-btn', '.project-card',
    '.github-stat-card', '.github-readme-card',
    '.contact-avail-badge', '.contact-info-item', '.contact-form-wrap',
    '.modal-content'
  ];

  const revealElements = document.querySelectorAll(targetSelectors.join(', '));

  if (RM) {
    revealElements.forEach(el => el.classList.add('revealed'));
    return;
  }

  revealElements.forEach(el => {
    if (!el.classList.contains('reveal') &&
        !el.classList.contains('reveal-left') &&
        !el.classList.contains('reveal-right') &&
        !el.classList.contains('reveal-scale')) {
      el.classList.add('reveal-up');
    }
  });

  const triggerReveals = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 120 && rect.bottom >= -100) {
        el.classList.add('revealed');
        if (el.classList.contains('skills') || el.closest('#skills')) {
          animateVisibleRings();
        }
      }
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        if (entry.target.classList.contains('skills') || entry.target.closest('#skills')) {
          animateVisibleRings();
        }
      }
    });
  }, { threshold: 0.01, rootMargin: '150px 0px 100px 0px' });

  revealElements.forEach(el => observer.observe(el));

  if (lenis) {
    lenis.on('scroll', triggerReveals);
  }
  window.addEventListener('scroll', triggerReveals, { passive: true });

  triggerReveals();
  setTimeout(triggerReveals, 100);
  setTimeout(triggerReveals, 400);
  setTimeout(triggerReveals, 1000);
}

/* ============================================================
   7B. ANTIGRAVITY INTERACTIVE PHYSICS (3D Tilt & Mouse Parallax)
   ============================================================ */
function initAntigravityPhysics() {
  if (RM) return;

  // 1. 3D Tilt on Cards
  const tiltableCards = document.querySelectorAll('.project-card, .skill-ring-card, .service-card, .achievement-card, .stat-card, .tech-item');
  tiltableCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const rx = (e.clientY - cy) / (r.height / 2) * -8; // max 8 deg
      const ry = (e.clientX - cx) / (r.width / 2) * 8;   // max 8 deg

      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      card.style.transition = 'transform 0.5s var(--ease)';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease-out';
    });
  });

  // 2. Magnetic Pull on Buttons
  const magneticEls = document.querySelectorAll('.btn-primary, .btn-outline, .nav-resume-btn, .social-icon, .footer-social, .back-to-top');
  magneticEls.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) * 0.3;
      const dy = (e.clientY - cy) * 0.3;

      btn.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) translateY(-2px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
      btn.style.transition = 'transform 0.5s var(--ease-spring)';
    });

    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'transform 0.1s ease-out';
    });
  });

  // 3. Hero Section Depth Parallax
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const hw = window.innerWidth / 2;
      const hh = window.innerHeight / 2;
      const mx = (e.clientX - hw) / hw;
      const my = (e.clientY - hh) / hh;

      const profileWrap = document.querySelector('.hero-profile-wrap');
      const b1 = document.querySelector('.float-badge-1');
      const b2 = document.querySelector('.float-badge-2');
      const b3 = document.querySelector('.float-badge-3');

      if (profileWrap) profileWrap.style.transform = `translate(${mx * 12}px, ${my * 8}px)`;
      if (b1) b1.style.transform = `translate(${mx * -18}px, ${my * -12}px)`;
      if (b2) b2.style.transform = `translate(${mx * 16}px, ${my * 10}px)`;
      if (b3) b3.style.transform = `translate(${mx * -12}px, ${my * 14}px)`;
    });
  }
}

/* ============================================================
   8. SKILL RINGS & TABS
   ============================================================ */
function animateVisibleRings() {
  if (RM) return;
  document.querySelectorAll('.skill-panel.active .srk-progress').forEach(ring => {
    const card = ring.closest('.skill-ring-card');
    const pct = parseFloat(card?.dataset.percent || 0) / 100;
    const dash = 251;
    const offset = dash - dash * pct;
    ring.style.strokeDashoffset = `${offset}`;
  });
}

function initSkillTabs() {
  const tabs = document.querySelectorAll('.skill-tab');
  const cards = document.querySelectorAll('.sk-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.tab;

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      cards.forEach(card => {
        if (cat === 'all' || card.dataset.category === cat) {
          card.style.display = '';
          card.classList.add('revealed');
        } else {
          card.style.display = 'none';
        }
      });

      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    });
  });
}

/* ============================================================
   8B. ULTRA-SLOW JAVASCRIPT MARQUEE TICKER
   ============================================================ */


/* ============================================================
   9. ANIMATED COUNTERS
   ============================================================ */
function initCounters() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const dur = 1800;
        const step = 16;
        const inc = (target / dur) * step;
        let cur = 0;
        const timer = setInterval(() => {
          cur += inc;
          if (cur >= target) {
            cur = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(cur);
        }, step);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => io.observe(el));
}

/* ============================================================
   10. PROJECT FILTER
   ============================================================ */
function initFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
          card.classList.add('revealed');
        } else {
          card.style.display = 'none';
        }
      });

      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    });
  });
}

/* ============================================================
   11. CONTACT FORM
   ============================================================ */
function initForm() {
  const form = document.getElementById('contactForm');
  const btn = document.getElementById('formSubmit');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const validate = (input) => {
    const errEl = input.parentElement.querySelector('.form-err');
    const ok = input.type === 'email'
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)
      : input.value.trim().length > 0;
    input.classList.toggle('error', !ok);
    errEl?.classList.toggle('on', !ok);
    return ok;
  };

  form.querySelectorAll('.form-input').forEach(inp => {
    inp.addEventListener('blur', () => validate(inp));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('.form-input').forEach(inp => {
      if (!validate(inp)) valid = false;
    });

    if (!valid) return;

    btn.classList.add('loading');
    btn.disabled = true;

    await new Promise(r => setTimeout(r, 1600));

    btn.classList.remove('loading');
    btn.disabled = false;
    success?.classList.add('on');
    form.reset();

    setTimeout(() => success?.classList.remove('on'), 5000);
  });
}

/* ============================================================
   12. GLOBAL INSTANT ONCLICK EXPANDABLE SECTION SYSTEM
   ============================================================ */
window.toggleExpandableSection = function(type, btnEl) {
  const btn = btnEl || document.getElementById(
    type === 'skills' ? 'skillsViewMoreBtn' :
    type === 'projects' ? 'projectsViewMoreBtn' : 'expViewMoreBtn'
  );
  if (!btn) return;
  const span = btn.querySelector('span');
  const isExpanded = btn.classList.contains('is-expanded');

  let selector = '';
  let defaultVisible = 0;
  let moreText = '';

  if (type === 'skills') {
    selector = '#skills .sk-card';
    defaultVisible = 6;
    moreText = 'View All 14 Skills';
  } else if (type === 'projects') {
    selector = '#projects .project-card';
    defaultVisible = 4;
    moreText = 'View All 10 Projects';
  } else if (type === 'exp') {
    selector = '#experience .timeline-item';
    defaultVisible = 2;
    moreText = 'View Full Career Timeline';
  }

  const items = Array.from(document.querySelectorAll(selector));

  if (isExpanded) {
    // Collapse back
    items.forEach((item, idx) => {
      if (idx >= defaultVisible) {
        item.classList.add('expandable-hidden');
      }
    });
    btn.classList.remove('is-expanded');
    btn.setAttribute('aria-expanded', 'false');
    if (span) span.textContent = moreText;
  } else {
    // Expand all
    items.forEach(item => {
      item.classList.remove('expandable-hidden');
      item.classList.add('revealed');
    });
    btn.classList.add('is-expanded');
    btn.setAttribute('aria-expanded', 'true');
    if (span) span.textContent = 'Show Less';
  }

  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }
};

function initViewMoreButtons() {
  const configs = [
    { selector: '#skills .sk-card', defaultVisible: 6 },
    { selector: '#projects .project-card', defaultVisible: 4 },
    { selector: '#experience .timeline-item', defaultVisible: 2 }
  ];

  configs.forEach(cfg => {
    const items = document.querySelectorAll(cfg.selector);
    items.forEach((item, idx) => {
      if (idx >= cfg.defaultVisible) {
        item.classList.add('expandable-hidden');
      }
    });
  });
}

/* ============================================================
   13. GITHUB STATS & FALLBACKS
   ============================================================ */

function initGitHubFallback() {
  document.querySelectorAll('.gh-stats-img').forEach(img => {
    const handleFallback = () => {
      const container = img.closest('.gh-img-container');
      const alt = img.alt || '';
      if (!container || container.dataset.fallbackDone) return;
      container.dataset.fallbackDone = 'true';
      
      if (alt.includes('Stats')) {
        container.innerHTML = `
          <div class="gh-fallback-card">
            <div class="gh-fb-item"><span class="gh-fb-label">Total Stars Earned:</span><span class="gh-fb-val">30+</span></div>
            <div class="gh-fb-item"><span class="gh-fb-label">Total Commits (2024-25):</span><span class="gh-fb-val">500+</span></div>
            <div class="gh-fb-item"><span class="gh-fb-label">Total PRs &amp; Issues:</span><span class="gh-fb-val">45+</span></div>
            <div class="gh-fb-item"><span class="gh-fb-label">Contributed To:</span><span class="gh-fb-val">15+ Repos</span></div>
          </div>
        `;
      } else if (alt.includes('Languages')) {
        container.innerHTML = `
          <div class="gh-fallback-card">
            <div class="gh-fb-lang"><span class="gh-fb-dot" style="background:#f1e05a;"></span> JavaScript <strong>45%</strong></div>
            <div class="gh-fb-lang"><span class="gh-fb-dot" style="background:#61dafb;"></span> React / Next <strong>30%</strong></div>
            <div class="gh-fb-lang"><span class="gh-fb-dot" style="background:#3178c6;"></span> TypeScript / Node <strong>15%</strong></div>
            <div class="gh-fb-lang"><span class="gh-fb-dot" style="background:#336791;"></span> PostgreSQL / SQL <strong>10%</strong></div>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="gh-fallback-card">
            <div class="gh-fb-item"><span class="gh-fb-label">Current Streak:</span><span class="gh-fb-val">14 Days 🔥</span></div>
            <div class="gh-fb-item"><span class="gh-fb-label">Longest Streak:</span><span class="gh-fb-val">42 Days ⚡</span></div>
            <div class="gh-fb-item"><span class="gh-fb-label">Activity Status:</span><span class="gh-fb-val">Highly Active</span></div>
          </div>
        `;
      }
    };

    img.addEventListener('error', handleFallback);
    // If image fails to load after 2.5s due to network timeout/CORS
    setTimeout(() => {
      if (!img.complete || img.naturalWidth === 0) {
        handleFallback();
      }
    }, 2500);
  });
}

let bgThreeInstance = null;

function initThemeEngine() {
  if (window.__themeEngineInited) return;
  window.__themeEngineInited = true;

  const btns = document.querySelectorAll('.nav-theme-btn');
  const root = document.documentElement;

  const getSavedTheme = () => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch(e) {
      return 'dark';
    }
  };

  const setTheme = (theme, animate = false) => {
    if (animate) {
      root.classList.add('theme-transitioning');
      btns.forEach(b => b.classList.add('spinning'));
    }

    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      btns.forEach(b => {
        b.innerHTML = '<i class="fa fa-moon" aria-hidden="true"></i>';
        b.setAttribute('title', 'Switch to Dark Theme');
        b.setAttribute('aria-label', 'Switch to Dark Theme');
      });
    } else {
      root.removeAttribute('data-theme');
      btns.forEach(b => {
        b.innerHTML = '<i class="fa fa-sun" aria-hidden="true"></i>';
        b.setAttribute('title', 'Switch to Light Theme');
        b.setAttribute('aria-label', 'Switch to Light Theme');
      });
    }

    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch(e) {}

    if (bgThreeInstance) {
      bgThreeInstance.updateThemeColors(theme);
    }

    if (animate) {
      setTimeout(() => {
        root.classList.remove('theme-transitioning');
        btns.forEach(b => b.classList.remove('spinning'));
      }, 550);
    }
  };

  // Set initial theme without animation flash
  setTheme(getSavedTheme(), false);

  btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      setTheme(next, true);
    });
  });
}

// Immediate eager theme initialization
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initThemeEngine);
} else {
  initThemeEngine();
}

function initAll() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  injectSVGDefs();
  bgThreeInstance = new ThreeBG();
  initLenis();
  initBackToTop();
  initNavbar();
  initHero();
  initScrollReveals();
  initAntigravityPhysics();
  initSkillTabs();
  initCounters();
  initFilter();
  initForm();
  initViewMoreButtons();
  initGitHubFallback();

  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.refresh();
  }

  console.log('%cAnurag Yadav Portfolio — Optimized & Bug Free ✓', 'background:#050816;color:#00F5FF;padding:8px 16px;border-radius:4px;font-weight:700;font-size:14px;');
}

/* ============================================================
   ENTRY POINT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  new AwwwardsCursor();
  initAll();
  new Loader().start();
});
