/* main.js — core engine: helpers, motion system, effects, modal, page (section) manager.
   You rarely need to edit this file; personal content lives in config.js. */
(function () {
  var C = window.CONFIG, A = {}; window.App = A; A.C = C;
  var mq = function (q) { return !!(window.matchMedia && matchMedia(q).matches); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var h = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fill = function (s) { return String(s == null ? '' : s).replace(/\{name\}/g, C.recipient.name); };
  A.$ = $; A.$$ = $$; A.h = h; A.esc = esc; A.fill = fill; A.txt = function (s) { return esc(fill(s)); };
  A.on = function (k) { return C.features[k] !== false; };
  A.rnd = function (a, b) { return a + Math.random() * (b - a); };
  A.ic = function (n, cls, st) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 48 48" aria-hidden="true"' + (st ? ' style="' + st + '"' : '') + '><use href="#i-' + n + '"/></svg>'; };

  /* ---------- animation intensity (auto-lightens on weak devices) ---------- */
  var anim = C.animation || {}, inten = anim.intensity || 'auto';
  if (inten === 'auto') {
    var weak = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || (navigator.connection && navigator.connection.saveData);
    inten = weak ? 'low' : 'normal';
  }
  var reduce = mq('(prefers-reduced-motion: reduce)') || inten === 'off';
  var Q = { high: 1.4, normal: 1, low: .5, off: 0 }[inten]; if (Q == null) Q = 1;
  A.reduce = reduce; A.Q = Q;
  A.n = function (x) { return reduce ? 0 : Math.max(1, Math.round(x * Q)); };
  document.documentElement.classList.toggle('nomo', reduce);
  document.documentElement.classList.toggle('lowfx', Q < 1);
  var coarse = mq('(pointer: coarse)'); A.coarse = coarse;

  /* ---------- tiny synthesized sound effects (silent until the first tap) ---------- */
  var ac, acted = false; A.sfxOn = A.on('sfx');
  ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { acted = true; }, { once: true, capture: true }); });
  var tones = { pop: [[660, 0, .09], [990, .06, .1]], chime: [[784, 0, .3], [988, .1, .3], [1319, .2, .45]], tear: [[300, 0, .08], [180, .05, .12]], flip: [[540, 0, .07]], wish: [[523, 0, .3], [659, .12, .3], [784, .24, .3], [1047, .36, .55]], soft: [[880, 0, .2]] };
  A.sfx = function (n) {
    if (!A.sfxOn || !acted) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = ac || new AC(); if (ac.state === 'suspended') ac.resume();
      (tones[n] || tones.pop).forEach(function (t) {
        var o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t[1];
        o.type = n === 'tear' ? 'triangle' : 'sine'; o.frequency.value = t[0];
        g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.07, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + t[2]);
        o.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + t[2] + .05);
      });
    } catch (e) {}
  };

  /* ---------- split text into letters (Thai-safe) and reveal on scroll ---------- */
  A.split = function (el) {
    var t = el.textContent; el._sp = 1; el.setAttribute('aria-label', t); el.textContent = ''; var i = 0;
    t.split(/(\s+)/).forEach(function (w) {
      if (!w) return; if (/^\s+$/.test(w)) { el.appendChild(document.createTextNode(' ')); return; }
      var ws = h('span', 'w'); ws.setAttribute('aria-hidden', 'true');
      (w.match(/[^\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\uFE0F\u200D][\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\uFE0F\u200D]*/gu) || [w]).forEach(function (c) { var s = h('span', 'ch', c); s.style.setProperty('--c', i++); ws.appendChild(s); });
      el.appendChild(ws);
    });
  };
  var io;
  A.watch = function (root) {
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15, rootMargin: '0px 0px -5% 0px' });
    $$('.rv,[data-split],.draw', root).forEach(function (el) { if (el.hasAttribute('data-split') && !el._sp) A.split(el); io.observe(el); });
  };
  A.reveal = function (el) { el.classList.add('in'); };

  /* ---------- hearts burst, confetti ---------- */
  A.burst = function (x, y, n) {
    if (reduce) return; n = A.n(n || 14);
    for (var i = 0; i < n; i++) {
      var s = h('span', 'fx', ['💗', '💖', '✨', '🌸', '💕', '🎀'][i % 6]), a = Math.random() * 6.283, d = 50 + Math.random() * 90;
      s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d - 30 + 'px');
      document.body.appendChild(s); setTimeout(function (el) { el.remove(); }.bind(null, s), 1200);
    }
  };
  A.burstEl = function (el, n) { var r = el.getBoundingClientRect(); A.burst(r.left + r.width / 2, r.top + r.height / 2, n); };
  var cv, cx, parts = [], raf;
  A.confetti = function (n, top) {
    if (reduce || !A.on('confetti')) return; cv = cv || $('#confetti'); cx = cx || cv.getContext('2d');
    if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight; }
    var cols = ['#F8BBD0', '#EC6D9A', '#D94F85', '#FFE082', '#FFFFFF', '#FCE4EC'];
    for (var i = 0; i < A.n(n || 120); i++) parts.push(top ? { x: Math.random() * innerWidth, y: -10, vx: (Math.random() - .5) * 3, vy: Math.random() * 3 + 1, g: .06, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .25, c: cols[i % 6] } :
      { x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .55, vx: (Math.random() - .5) * 14, vy: -Math.random() * 15 - 4, g: .28, w: 6 + Math.random() * 6, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % 6] });
    if (!raf) tick();
  };
  function tick() {
    cx.clearRect(0, 0, cv.width, cv.height); parts = parts.filter(function (p) { return p.y < cv.height + 20; });
    parts.forEach(function (p) { p.vy += p.g; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore(); });
    raf = parts.length ? requestAnimationFrame(tick) : (cx.clearRect(0, 0, cv.width, cv.height), null);
  }
  A.rain = function (ms) { if (reduce) return; var t = setInterval(function () { A.confetti(14, true); }, 380); setTimeout(function () { clearInterval(t); }, ms || 5000); };
  A.toast = function (m) { var t = h('div', 'toast', esc(m)); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200); };

  /* ---------- accessible modal (focus trap, Esc, tap outside) ---------- */
  A.modal = function (node, opt) {
    opt = opt || {}; var root = $('#modal-root'), ov = h('div', 'overlay ' + (opt.cls || '')), box = h('div', 'dlg ' + (opt.boxCls || ''));
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); if (opt.label) box.setAttribute('aria-label', opt.label); box.tabIndex = -1;
    box.appendChild(node); ov.appendChild(box); root.appendChild(ov); var prev = document.activeElement, closed = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { ov.classList.add('in'); }); });
    function key(e) {
      if (e.key === 'Escape' && opt.dismiss !== false) { e.stopPropagation(); close(); }
      else if (e.key === 'Tab') {
        var f = $$('button,[href],input,[tabindex]:not([tabindex="-1"])', box).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
        if (!f.length) { e.preventDefault(); return; } var a = f[0], b = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
      }
    }
    document.addEventListener('keydown', key, true); document.body.classList.add('modal-open');
    ov.addEventListener('pointerdown', function (e) { if (e.target === ov && opt.dismiss !== false) close(); });
    function close() {
      if (closed) return; closed = true; document.removeEventListener('keydown', key, true); ov.classList.remove('in'); ov.classList.add('out');
      if (!$('#modal-root .overlay:not(.out)')) document.body.classList.remove('modal-open');
      setTimeout(function () { ov.remove(); if (opt.onClose) opt.onClose(); if (prev && prev.focus && document.contains(prev)) prev.focus({ preventScroll: true }); }, reduce ? 0 : 320);
    }
    setTimeout(function () { var f = $('[data-autofocus]', box) || $('button,input', box); (f || box).focus({ preventScroll: true }); }, 80);
    return { close: close, box: box, ov: ov };
  };

  /* ---------- background: soft particles, petals, butterflies ---------- */
  function spawn() {
    var L = $('#bg .layer'); if (!L || document.hidden || reduce || L.children.length > A.n(14)) return;
    var pool = []; if (A.on('floatingHearts')) pool.push('heart', 'heart', 'sparkle'); if (A.on('petals')) pool.push('petal', 'petal'); if (!pool.length) return;
    var k = pool[Math.floor(Math.random() * pool.length)], e = h('span', 'f ' + k, k === 'petal' ? '' : A.ic(k));
    var s = k === 'petal' ? A.rnd(10, 18) : A.rnd(12, 26); e.style.setProperty('--s', s + 'px'); e.style.left = A.rnd(2, 96) + '%';
    e.style.setProperty('--d', (k === 'sparkle' ? A.rnd(3.5, 6) : A.rnd(11, 22)) + 's'); e.style.setProperty('--sw', A.rnd(-40, 40) + 'px'); e.style.setProperty('--rot', A.rnd(-120, 120) + 'deg');
    if (k === 'sparkle') e.style.top = A.rnd(5, 90) + '%'; e.style.color = ['#EC6D9A', '#F48FB1', '#F8BBD0', '#D94F85', '#FFC107'][Math.floor(Math.random() * 5)];
    e.addEventListener('animationend', function () { e.remove(); }); L.appendChild(e);
  }
  function butterfly() {
    var L = $('#bg .layer'); if (!L || document.hidden || reduce || !A.on('butterflies')) return;
    var b = h('span', 'bf', A.ic('butterfly')); b.style.setProperty('--c1', ['#F48FB1', '#CE93D8', '#FFAB91', '#EC6D9A'][Math.floor(Math.random() * 4)]);
    var l2r = Math.random() > .5, w = innerWidth, hh = innerHeight;
    b.style.setProperty('--x0', (l2r ? -60 : w + 60) + 'px'); b.style.setProperty('--x1', A.rnd(w * .3, w * .7) + 'px'); b.style.setProperty('--x2', (l2r ? w + 60 : -60) + 'px');
    b.style.setProperty('--y0', A.rnd(hh * .5, hh * .9) + 'px'); b.style.setProperty('--y1', A.rnd(hh * .1, hh * .5) + 'px'); b.style.setProperty('--y2', A.rnd(hh * .05, hh * .6) + 'px');
    b.style.animationDuration = A.rnd(11, 16) + 's'; b.addEventListener('animationend', function () { b.remove(); }); L.appendChild(b);
  }

  /* ---------- pages (sections) ---------- */
  var defs = {}, bandColors = { dots: '#FFF8F0', gingham: '#FFE9F1', lined: '#FFFBF5', cork: '#F6D9D3', stripe: '#FFEFF4', night: '#4B2A5E', curtain: '#F7C5D8', grid: '#FFF9FB', paper: '#FFF6EE', glow: '#FFD6E5', none: '#FCE4EC' };
  A.section = function (id, def) { defs[id] = def; };
  var order = [], enterIO;
  A.sectionOf = function (el) { return el.closest ? el.closest('.sec') : null; };
  A.scrollNext = function (from) {
    var s = A.sectionOf(from), n = s && s.nextElementSibling; if (n) n.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };
  A.nextBtn = function (label) { var b = h('button', 'btn cue rv', A.txt(label || '↓')); b.type = 'button'; b.onclick = function () { A.sfx('pop'); A.scrollNext(b); }; return b; };
  A.build = function () {
    var book = $('#book'), prev = null; order = C.flow.filter(function (id) { return defs[id] && A.on(id); });
    enterIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !e.target._entered) { e.target._entered = 1; var d = defs[e.target.id.slice(2)]; if (d && d.enter) d.enter(e.target.firstChild, e.target); } }); }, { threshold: .3 });
    order.forEach(function (id) {
      var d = defs[id], sec = h('section', 'sec band-' + (d.band || 'none') + ' s-' + id), wrap = h('div', 'wrap'); sec.id = 's-' + id;
      sec.style.setProperty('--edge', prev || '#FCE4EC'); sec.appendChild(wrap); d.render(wrap, sec); book.appendChild(sec); A.watch(sec); enterIO.observe(sec); prev = bandColors[d.band || 'none'];
    });
  };
  A.unlock = function () {
    A.build(); var intro = $('#intro'), book = $('#book'); book.hidden = false; intro.classList.add('leaving'); document.body.classList.add('booked');
    setTimeout(function () { intro.hidden = true; scrollTo(0, 0); }, reduce ? 0 : 1000);
    if (A.showMusic) A.showMusic();
  };
  A.restart = function () { var intro = $('#intro'); intro.hidden = false; intro.classList.remove('leaving'); if (intro._reset) intro._reset(); $('#book').innerHTML = ''; $('#book').hidden = true; document.body.classList.remove('booked'); scrollTo(0, 0); };

  /* ---------- scroll: progress bar + gentle parallax (one rAF-throttled listener) ---------- */
  var tk = false;
  function onScroll() {
    if (tk) return; tk = true;
    requestAnimationFrame(function () {
      tk = false; var y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      document.documentElement.style.setProperty('--p', Math.min(1, y / max).toFixed(4)); document.documentElement.style.setProperty('--sy', y);
      if (anim.parallax !== false && !reduce && Q >= 1) $$('[data-par]').forEach(function (el) { var r = el.parentNode.getBoundingClientRect(); if (r.bottom < -100 || r.top > innerHeight + 100) return; el.style.translate = '0 ' + ((r.top + r.height / 2 - innerHeight / 2) * parseFloat(el.dataset.par)).toFixed(1) + 'px'; });
    });
  }

  A.start = function () {
    addEventListener('scroll', onScroll, { passive: true });
    if (!reduce) { setInterval(spawn, 1300 / Math.max(.4, Q)); for (var i = 0; i < 5; i++) setTimeout(spawn, i * 300); setTimeout(butterfly, 5000); setInterval(butterfly, Q < 1 ? 38000 : 21000); }
    if (A.initMusic) A.initMusic(); if (!A.on('progressBar')) $('#progress').hidden = true;
    A.initIntro ? A.initIntro() : A.unlock();
  };
  document.addEventListener('DOMContentLoaded', function () { A.start(); });
})();
