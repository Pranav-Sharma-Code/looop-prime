// Looop Prime System — site interactions

document.addEventListener('DOMContentLoaded', () => {

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ---- Navbar scroll state + scroll progress ---- */
  const navbar = document.querySelector('.navbar');
  const backToTop = document.querySelector('.back-to-top');
  const scrollProgress = document.querySelector('.scroll-progress');

  const onScroll = () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    if (window.scrollY > 500) backToTop.classList.add('show');
    else backToTop.classList.remove('show');

    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = pct + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- Mobile menu ---- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.menu-overlay');

  const closeMenu = () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger?.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active');
    overlay.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  overlay?.addEventListener('click', closeMenu);
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---- Animated counters ---- */
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = el.dataset.count.includes('.') ? 1 : 0;
    const duration = 1400;
    const start = performance.now();
    const numSpan = el.querySelector('.num-value') || el;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      numSpan.textContent = decimals ? value.toFixed(1) : Math.round(value);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const counterIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => counterIo.observe(c));

  /* ---- Contact form (no backend — local confirmation only) ---- */
  const form = document.querySelector('#contact-form');
  const successMsg = document.querySelector('.form-success');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    successMsg.classList.add('show');
    form.reset();
    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => successMsg.classList.remove('show'), 6000);
  });

  /* ---- Footer year ---- */
  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     Interactive effects
     ========================================================= */

  /* ---- Custom cursor (dot + lagging ring) ---- */
  if (!isTouch) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (dot && ring) {
      document.body.classList.add('cc-active');
      let mx = window.innerWidth / 2, my = window.innerHeight / 2;
      let rx = mx, ry = my;

      window.addEventListener('mousemove', (e) => {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      });

      const loop = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);

      document.querySelectorAll('a, button, .tilt, input, textarea, select').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
      });

      document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
      document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
    }
  }

  /* ---- Magnetic buttons ---- */
  if (!isTouch && !reducedMotion) {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const relX = e.clientX - r.left - r.width / 2;
        const relY = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${relX * 0.25}px, ${relY * 0.3}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---- Ripple on buttons ---- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const r = btn.getBoundingClientRect();
      const span = document.createElement('span');
      span.className = 'ripple';
      const size = Math.max(r.width, r.height) * 1.6;
      span.style.width = span.style.height = size + 'px';
      span.style.left = (e.clientX - r.left) + 'px';
      span.style.top = (e.clientY - r.top) + 'px';
      btn.appendChild(span);
      setTimeout(() => span.remove(), 650);
    });
  });

  /* ---- 3D tilt ---- */
  if (!isTouch && !reducedMotion) {
    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ---- Hero headline scramble-reveal ---- */
  const heroTitle = document.querySelector('#heroTitle');
  if (heroTitle && !reducedMotion) {
    const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!<>-_/[]{}=+*^#';
    const walker = document.createTreeWalker(heroTitle, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) nodes.push(n);

    const chars = [];
    nodes.forEach(node => {
      const original = node.textContent;
      for (let i = 0; i < original.length; i++) {
        chars.push({ node, index: i, original: original[i] });
      }
      node._original = original;
    });

    const startTime = performance.now();
    const perCharDelay = 14;
    const scrambleDur = 260;

    const render = () => {
      const now = performance.now();
      const elapsed = now - startTime;
      let allDone = true;
      // group chars by node to rebuild text efficiently
      const byNode = new Map();
      chars.forEach((c, globalIndex) => {
        const charStart = globalIndex * perCharDelay;
        const localElapsed = elapsed - charStart;
        let ch;
        if (c.original === ' ') {
          ch = ' ';
        } else if (localElapsed < 0) {
          ch = ' ';
          allDone = false;
        } else if (localElapsed < scrambleDur) {
          ch = CHARS[Math.floor(Math.random() * CHARS.length)];
          allDone = false;
        } else {
          ch = c.original;
        }
        if (!byNode.has(c.node)) byNode.set(c.node, []);
        byNode.get(c.node).push(ch);
      });
      byNode.forEach((arr, node) => { node.textContent = arr.join(''); });
      if (!allDone) requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  }

  /* ---- Panel LED "live check" cycling ---- */
  if (!reducedMotion) {
    const rows = document.querySelectorAll('.panel-row');
    if (rows.length) {
      setInterval(() => {
        const row = rows[Math.floor(Math.random() * rows.length)];
        row.classList.add('checking');
        const statusEl = row.querySelector('.zone-status');
        const original = statusEl.textContent;
        statusEl.textContent = 'Checking';
        setTimeout(() => {
          row.classList.remove('checking');
          statusEl.textContent = original;
        }, 700);
      }, 2200);
    }
  }

  /* ---- Ember particle canvases (fire-themed rising sparks) ---- */
  const createEmberField = (canvas, opts = {}) => {
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    const container = canvas.closest('section');
    const count = opts.count || 28;
    const hues = opts.hues || ['243,182,19', '210,49,31'];
    let particles = [];
    let running = false;
    let raf;

    const resize = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = () => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      r: Math.random() * 2 + 1,
      speed: Math.random() * 0.6 + 0.3,
      drift: (Math.random() - 0.5) * 0.4,
      life: 0,
      maxLife: Math.random() * 300 + 200,
      hue: hues[Math.floor(Math.random() * hues.length)]
    });

    for (let i = 0; i < count; i++) {
      const p = spawn();
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y -= p.speed;
        p.x += p.drift;
        p.life++;
        const fade = 1 - p.life / p.maxLife;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${Math.max(fade, 0) * (opts.alpha || 0.65)})`;
        ctx.fill();
      });
      particles = particles.filter(p => p.life < p.maxLife && p.y > -10);
      while (particles.length < count) particles.push(spawn());
      if (running) raf = requestAnimationFrame(draw);
    };

    const fieldIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        running = entry.isIntersecting;
        if (running && !raf) draw();
        if (!running && raf) { cancelAnimationFrame(raf); raf = null; }
      });
    }, { threshold: 0.05 });
    fieldIo.observe(container);
  };

  createEmberField(document.querySelector('#emberCanvas'));
  createEmberField(document.querySelector('#emberCanvasDevice'), { count: 20, hues: ['243,182,19', '243,241,234'], alpha: 0.5 });
  createEmberField(document.querySelector('#emberCanvasCta'), { count: 22, hues: ['17,17,16'], alpha: 0.5 });

});
