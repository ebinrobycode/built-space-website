/* =========================================================
   BUILT SPACE — motion layer (no dependencies)
   ========================================================= */
(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. preloader ---------- */
  const loader = $('#loader'), bar = $('#loaderBar'), num = $('#loaderNum');
  function runLoader(done) {
    if (reduce) { loader.classList.add('is-hidden'); done(); return; }
    let p = 0;
    const tick = () => {
      p = Math.min(100, p + Math.random() * 9 + 2);
      num.textContent = String(Math.floor(p)).padStart(2, '0');
      bar.style.width = p + '%';
      if (p < 100) return setTimeout(tick, 70);
      setTimeout(() => {
        loader.classList.add('is-done');
        setTimeout(() => { loader.classList.add('is-hidden'); done(); }, 700);
      }, 260);
    };
    setTimeout(tick, 420);
  }

  /* ---------- 2. split text ---------- */
  function split(el) {
    const text = el.textContent;
    el.textContent = '';
    [...text].forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'char';
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      s.style.transitionDelay = (i * 0.035) + 's';
      el.appendChild(s);
    });
  }
  $$('[data-split]').forEach(split);

  function playChars(scope) {
    $$('.char', scope).forEach(c => {
      c.style.transition = 'transform 1.05s cubic-bezier(.19,1,.22,1)';
      c.style.transform = 'translateY(0)';
    });
  }

  /* ---------- 3. reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      if (e.target.matches('.cta__title')) playChars(e.target);
      if (e.target.dataset.count !== undefined) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

  $$('.reveal, .hero__media, .cta__title, [data-count]').forEach((el, i) => {
    if (el.classList.contains('reveal')) el.style.transitionDelay = ((i % 4) * 0.07) + 's';
    io.observe(el);
  });

  /* ---------- 4. counters ---------- */
  function countUp(el) {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '';
    const dur = 1500, t0 = performance.now();
    const step = (t) => {
      const k = clamp((t - t0) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased) + (k === 1 ? suffix : '');
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- 5. word-by-word statement ---------- */
  const stmt = $('[data-words]');
  let words = [];
  if (stmt) {
    const parts = stmt.textContent.trim().split(/\s+/);
    stmt.textContent = '';
    parts.forEach(w => {
      const s = document.createElement('span');
      s.className = 'w'; s.textContent = w + ' ';
      stmt.appendChild(s); words.push(s);
    });
  }

  /* ---------- 6. marquee ---------- */
  const mq = $('#marquee');
  let mqX = 0, mqW = 0;
  if (mq) {
    mq.innerHTML += mq.innerHTML;             // duplicate for seamless loop
    requestAnimationFrame(() => { mqW = mq.scrollWidth / 2; });
  }

  /* ---------- 7. horizontal work section ---------- */
  const work = $('.work'), track = $('#workTrack');
  let workDist = 0;
  function sizeWork() {
    if (!work || !track) return;
    if (innerWidth <= 860) { work.style.height = ''; track.style.transform = ''; workDist = 0; return; }
    workDist = Math.max(0, track.scrollWidth - innerWidth + 40);
    work.style.height = (innerHeight + workDist) + 'px';
  }

  /* ---------- 8. cursor ---------- */
  const cur = $('#cursor'), dot = $('#cursorDot'), label = $('.cursor__label');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, dx = mx, dy = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  $$('[data-cursor], a, button').forEach(el => {
    el.addEventListener('pointerenter', () => {
      const t = el.dataset.cursor;
      if (t) { label.textContent = t; cur.classList.add('is-active'); }
      else cur.style.borderColor = 'var(--ink)';
    });
    el.addEventListener('pointerleave', () => {
      cur.classList.remove('is-active');
      cur.style.borderColor = '';
    });
  });

  /* ---------- 9. magnetic buttons ---------- */
  $$('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.28}px, ${y * 0.4}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .6s cubic-bezier(.19,1,.22,1)';
      el.style.transform = '';
      setTimeout(() => el.style.transition = '', 600);
    });
    el.addEventListener('pointerenter', () => el.style.transition = '');
  });

  /* ---------- 10. card tilt ---------- */
  $$('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateX(${-py * 5}deg) rotateY(${px * 6}deg) translateZ(0)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* ---------- 11. nav + menu ---------- */
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  let lastY = 0;
  burger?.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    nav.classList.toggle('is-inverted', open);
    document.body.classList.toggle('is-locked', open);
  });
  $$('[data-menu-link]').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('is-open');
    burger.classList.remove('is-open');
    nav.classList.remove('is-inverted');
    document.body.classList.remove('is-locked');
  }));

  /* smooth anchor scroll */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    const y = t.getBoundingClientRect().top + scrollY - 70;
    scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- 12. main rAF loop ---------- */
  const parallaxItems = $$('[data-parallax]');
  const progressBar = $('#progressBar');

  function frame() {
    // cursor
    cx = lerp(cx, mx, 0.14); cy = lerp(cy, my, 0.14);
    dx = lerp(dx, mx, 0.45); dy = lerp(dy, my, 0.45);
    if (cur) cur.style.transform = `translate(${cx}px, ${cy}px)`;
    if (dot) dot.style.transform = `translate(${dx}px, ${dy}px)`;

    const y = scrollY;
    const docH = document.documentElement.scrollHeight - innerHeight;

    // progress
    if (progressBar) progressBar.style.width = clamp(y / (docH || 1), 0, 1) * 100 + '%';

    // nav hide/show
    if (nav) {
      nav.classList.toggle('is-stuck', y > 40);
      nav.classList.toggle('is-hidden', y > lastY + 4 && y > 400 && !menu.classList.contains('is-open'));
      if (Math.abs(y - lastY) > 3) lastY = y;
    }

    // marquee
    if (mq && mqW) {
      mqX = (mqX - 0.6) % mqW;
      mq.style.transform = `translateX(${mqX}px)`;
    }

    // parallax images
    parallaxItems.forEach(img => {
      const wrap = img.closest('[data-parallax-wrap]') || img.parentElement;
      const r = wrap.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1
      const amt = parseFloat(img.dataset.parallax || -10);
      img.style.transform = `scale(1.16) translate3d(0, ${k * amt}%, 0)`;
    });

    // statement words
    if (words.length) {
      const r = stmt.getBoundingClientRect();
      const start = innerHeight * 0.85, end = innerHeight * 0.25;
      const k = clamp((start - r.top) / (start - end + r.height * 0.5), 0, 1);
      const n = Math.round(k * words.length);
      words.forEach((w, i) => w.classList.toggle('is-on', i < n));
    }

    // horizontal work
    if (workDist && track) {
      const r = work.getBoundingClientRect();
      const k = clamp(-r.top / workDist, 0, 1);
      track.style.transform = `translate3d(${-k * workDist}px,0,0)`;
    }

    requestAnimationFrame(frame);
  }

  /* ---------- 13. boot ---------- */
  function boot() {
    sizeWork();
    playChars($('.hero__title'));
    $$('.hero__badge, .hero__lede, .hero__stats .reveal').forEach(el => el.classList.add('is-in'));
    $('.hero__media')?.classList.add('is-in');
    $$('[data-count]').forEach(countUp);
  }

  $('#year').textContent = new Date().getFullYear();
  addEventListener('resize', sizeWork);
  addEventListener('load', sizeWork);
  requestAnimationFrame(frame);
  runLoader(boot);

  /* ---------- 14. form ---------- */
  $('#form')?.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, note = $('#formNote');
    const nm = f.elements.name.value.trim(), em = f.elements.email.value.trim();
    if (!nm || !/^\S+@\S+\.\S+$/.test(em)) {
      note.textContent = 'Please add your name and a valid email.';
      return;
    }
    note.textContent = 'Thanks — we’ll be in touch within one working day.';
    f.reset();
  });
})();
