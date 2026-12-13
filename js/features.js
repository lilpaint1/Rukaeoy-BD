/* features.js — open-when letters, flip cards, draggable notes, memory jar, gift box, scratch card, universe, bucket list. */
(function () {
  var A = window.App, C = A.C, h = A.h, txt = A.txt, $ = A.$, $$ = A.$$, esc = A.esc;
  var head = function (w, t, s) { w.innerHTML = '<h2 data-split>' + txt(t) + '</h2>' + (s ? '<p class="hand rv" style="--i:4">' + txt(s) + '</p>' : ''); };
  var deco = function (sec, list) { list.forEach(function (d) { var s = h('span', 'dec', A.ic(d[0])); s.style.cssText = d[1]; if (d[2]) s.dataset.par = d[2]; sec.appendChild(s); }); };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ================= OPEN WHEN LETTERS ================= */
  A.section('openwhen', {
    band: 'gingham',
    render: function (w, sec) {
      var O = C.openWhen; head(w, O.title, O.subtitle); var g = h('div', 'owgrid'); w.appendChild(g);
      var seals = ['heart', 'flower', 'bow', 'sparkle', 'butterfly'];
      O.letters.forEach(function (l, i) {
        var b = h('button', 'ow rv d' + (i % 5), '<span class="ow-env"><i class="ow-paper"></i><i class="ow-flap"></i><i class="ow-body"></i><span class="ow-seal">' + A.ic(seals[i % 5], '', i % 5 === 4 ? '--c1:#CE93D8' : '') + '</span></span><span class="ow-lab"><em>' + esc(l.icon || '💌') + '</em> ' + txt(l.label) + '</span>');
        b.type = 'button'; b.style.setProperty('--i', i); b.style.setProperty('--r', ((i % 2 ? 1 : -1) * (2 + i % 3)) + 'deg'); g.appendChild(b);
        b.onclick = function () {
          b.classList.add('opened'); A.sfx('tear'); A.burstEl(b, 6);
          var d = h('div', 'owletter', '<i class="fold f1"></i><i class="fold f2"></i><span class="cr c1">' + A.ic('flower', '', '--c1:#F48FB1') + '</span><span class="cr c2">' + A.ic('bow') + '</span><h3>' + esc(l.icon || '💌') + ' ' + txt(l.label) + '</h3><p>' + txt(l.text) + '</p><button class="btn" type="button" data-autofocus>' + txt(O.closeButton) + '</button>');
          setTimeout(function () { var M = A.modal(d, { cls: 'owov', boxCls: 'owdlg', label: l.label, onClose: function () { b.classList.remove('opened'); } }); $('.btn', d).onclick = M.close; A.sfx('chime'); }, A.reduce ? 0 : 520);
        };
      });
      deco(sec, [['flower', 'left:3%;top:8%;--z:54px;--c1:#F48FB1', '.05'], ['strawberry', 'right:3%;bottom:6%;--z:48px', '-.05'], ['bow', 'left:5%;bottom:8%;--z:50px;--c1:#EC6D9A', '-.04']]);
    }
  });

  /* ================= LOVE REASONS (3D flip cards) ================= */
  A.section('reasons', {
    band: 'lined',
    render: function (w, sec) {
      var R = C.reasons; head(w, R.title, R.subtitle); var g = h('div', 'rgrid'); w.appendChild(g);
      R.list.forEach(function (t, i) {
        var c = h('button', 'flip rv v' + (i % 3), '<div class="flip-in"><div class="face fr"><i class="tape tp' + (i % 3) + '"></i><span class="no">#' + (i + 1) + '</span>' + A.ic('heart', 'beat') + '<small>tap to read</small></div><div class="face bk"><p>' + txt(t) + '</p>' + A.ic('heart', 'mini') + '</div></div>');
        c.type = 'button'; c.setAttribute('aria-pressed', 'false'); c.setAttribute('aria-label', 'Love note ' + (i + 1)); c.style.setProperty('--i', i % 6); c.style.setProperty('--r', ((i % 2 ? 1 : -1) * (1 + i % 3)) + 'deg');
        c.onclick = function () { var on = c.classList.toggle('on'); c.setAttribute('aria-pressed', on); A.sfx('flip'); if (on) A.burstEl(c, 5); };
        g.appendChild(c);
      });
      deco(sec, [['butterfly', 'right:4%;top:6%;--z:44px;--c1:#F48FB1', '.05'], ['flower', 'left:3%;bottom:6%;--z:56px;--c1:#F8BBD0', '-.05']]);
    }
  });

  /* ================= DRAGGABLE LOVE NOTES ================= */
  A.section('notes', {
    band: 'cork',
    render: function (w, sec) {
      var N = C.notes; head(w, N.title, N.subtitle); var bd = h('div', 'nboard rv'), z = 10, sel = null, ns = [], tints = ['#FFF3B8', '#FFD9E6', '#FFFDF9', '#E6F4FF', '#FFE2D0', '#EADCF8']; w.appendChild(bd);
      var sb = h('button', 'btn ghost rv', txt(N.shuffleButton)); sb.type = 'button'; w.appendChild(sb);
      N.list.forEach(function (t, i) {
        var n = h('div', 'pnote', '<i class="tape tp' + (i % 3) + '"></i><span>' + txt(t) + '</span>'); n.tabIndex = 0; n.setAttribute('role', 'button'); n.setAttribute('aria-label', A.fill(t)); n.style.background = tints[i % 6]; n._r = (i % 2 ? 1 : -1) * (2 + i % 4); n._x = n._y = 0; bd.appendChild(n); ns.push(n);
        n.addEventListener('pointerdown', function (e) {
          n.style.zIndex = ++z; if (e.pointerType === 'touch') return;   // touch keeps normal scrolling: tap to open / reposition
          var sx = e.clientX, sy = e.clientY, ox = n._x, oy = n._y, moved = false; n.setPointerCapture(e.pointerId);
          function mv(ev) { var dx = ev.clientX - sx, dy = ev.clientY - sy; if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return; moved = true; n.classList.add('drag'); n.classList.remove('moving'); put(n, ox + dx, oy + dy, n._r + Math.max(-9, Math.min(9, dx * .06))); }
          function up() { n.removeEventListener('pointermove', mv); n.removeEventListener('pointerup', up); n.removeEventListener('pointercancel', up); n.classList.remove('drag'); if (moved) { n._drag = 1; put(n, n._x, n._y, n._r); setTimeout(function () { n._drag = 0; }, 30); } }
          n.addEventListener('pointermove', mv); n.addEventListener('pointerup', up); n.addEventListener('pointercancel', up);
        });
        n.addEventListener('click', function (e) { if (n._drag) return; e.stopPropagation(); if (sel && sel !== n) sel.classList.remove('open'); var o = n.classList.toggle('open'); sel = o ? n : null; n.style.zIndex = ++z; A.sfx('pop'); if (o) A.burstEl(n, 4); });
        n.addEventListener('keydown', function (e) { var k = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]; if (k) { e.preventDefault(); put(n, n._x + k[0], n._y + k[1], n._r); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); n.click(); } });
      });
      function put(n, x, y, r) { var W = bd.clientWidth - n.offsetWidth, H = bd.clientHeight - n.offsetHeight; n._x = Math.max(0, Math.min(W, x)); n._y = Math.max(0, Math.min(H, y)); n.style.transform = 'translate(' + n._x + 'px,' + n._y + 'px) rotate(' + r + 'deg)'; }
      function layout(animate) {
        var W = bd.clientWidth, cols = W > 640 ? 3 : 2, rows = Math.ceil(ns.length / cols), nw = ns[0].offsetWidth, nh = ns[0].offsetHeight, cw = W / cols, ch = nh + 30;
        bd.style.height = rows * ch + 24 + 'px'; var order = shuffle(ns.map(function (_, i) { return i; }));
        ns.forEach(function (n, k) { var s = order[k], c = s % cols, r = Math.floor(s / cols); n.classList.toggle('moving', !!animate && !A.reduce); n.classList.remove('open'); n._r = (Math.random() > .5 ? 1 : -1) * A.rnd(1.5, 6); put(n, c * cw + A.rnd(0, Math.max(0, cw - nw)), r * ch + A.rnd(0, 18), n._r); });
        sel = null;
      }
      sb.onclick = function () { layout(true); A.sfx('flip'); };
      bd.addEventListener('click', function (e) { if (e.target === bd && sel) { var n = sel; sel = null; n.classList.remove('open'); var r = bd.getBoundingClientRect(); n.classList.add('moving'); put(n, e.clientX - r.left - n.offsetWidth / 2, e.clientY - r.top - n.offsetHeight / 2, n._r); A.sfx('pop'); } });
      w._layout = layout; var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { layout(false); }, 250); });
      deco(sec, [['strawberry', 'left:3%;top:7%;--z:48px', '.05'], ['heart', 'right:5%;bottom:7%;--z:36px;--c1:#EC6D9A', '-.05']]);
    },
    enter: function (w) { w._layout(false); }
  });

  /* ================= MEMORY JAR ================= */
  A.section('jar', {
    band: 'stripe',
    render: function (w, sec) {
      var J = C.jar; head(w, J.title, J.subtitle); var queue = [], papers = '', i;
      for (i = 0; i < 9; i++) papers += '<i class="jp" style="left:' + (14 + (i * 23) % 62) + '%;bottom:' + (4 + (i * 11) % 34) + '%;--r:' + ((i * 47) % 70 - 35) + 'deg;background:' + ['#FFF3B8', '#FFD9E6', '#FFFDF9', '#E6F4FF', '#FFE2D0'][i % 5] + '"></i>';
      var jb = h('button', 'jarbtn rv', '<span class="jlid"><i></i></span><span class="jbody">' + papers + '<b class="jh h1">' + A.ic('heart') + '</b><b class="jh h2">' + A.ic('heart') + '</b><u class="jshine"></u></span><span class="jlabel">memories</span>'); jb.type = 'button'; jb.setAttribute('aria-label', 'Draw a memory note');
      var slot = h('div', 'jslot', ''), row = h('div', 'row'), again = h('button', 'btn rv', txt(J.againButton)); again.type = 'button'; again.hidden = true; row.appendChild(again);
      w.appendChild(h('div', 'jarwrap')); $('.jarwrap', w).appendChild(jb); $('.jarwrap', w).appendChild(slot); w.appendChild(row);
      function draw() {
        if (!queue.length) queue = shuffle(J.notes); var t = queue.pop(); jb.classList.remove('wig'); void jb.offsetWidth; jb.classList.add('wig'); A.sfx('pop'); A.burstEl(jb, 6);
        var fl = h('i', 'flynote'); $('.jarwrap', w).appendChild(fl); setTimeout(function () { fl.remove(); }, 1300);
        setTimeout(function () { slot.replaceChildren(h('div', 'jcard', '<i class="tape tp1"></i><p>' + txt(t) + '</p>' + A.ic('heart', 'beat'))); A.sfx('chime'); again.hidden = false; again.classList.add('in'); }, A.reduce ? 0 : 900);
      }
      jb.onclick = draw; again.onclick = draw;
      deco(sec, [['flower', 'left:4%;bottom:8%;--z:54px;--c1:#F48FB1', '.05'], ['butterfly', 'right:6%;top:10%;--z:42px;--c1:#CE93D8', '-.04']]);
    }
  });

  /* ================= GIFT BOX ================= */
  A.section('gift', {
    band: 'paper',
    render: function (w, sec) {
      var G = C.gift; head(w, G.title, G.hint);
      var g = h('button', 'gift rv', '<span class="gbox"></span><span class="glid"></span><span class="gbow">' + A.ic('bow') + '</span><span class="gglow"></span>'); g.type = 'button'; g.setAttribute('aria-label', 'Open the gift'); w.appendChild(g); var slot = h('div', 'gslot'); w.appendChild(slot);
      g.onclick = function () {
        if (g.classList.contains('open')) return; g.classList.add('open'); A.sfx('tear'); A.burstEl(g, 16);
        setTimeout(function () { A.sfx('chime'); A.burstEl(g, 22); A.confetti(80); }, A.reduce ? 0 : 700);
        setTimeout(function () {
          var c = h('div', 'gcard', '<i class="tape tp0"></i><h3>' + txt(G.cardTitle) + '</h3><p>' + txt(G.message) + '</p>');
          if (G.photo) { var im = new Image(); im.src = G.photo; im.alt = ''; im.onerror = function () { im.remove(); }; c.appendChild(im); } slot.appendChild(c);
        }, A.reduce ? 0 : 1100);
      };
      deco(sec, [['bow', 'right:6%;top:10%;--z:50px;--c1:#EC6D9A', '.05'], ['sparkle', 'left:8%;top:16%;--z:30px;--c1:#FFC107', '-.04'], ['flower', 'left:5%;bottom:8%;--z:50px;--c1:#F8BBD0', '.04']]);
    }
  });

  /* ================= SCRATCH CARD ================= */
  A.section('scratch', {
    band: 'stripe',
    render: function (w, sec) {
      var S = C.scratch; head(w, S.title, S.hint);
      w.appendChild(h('div', 'ticket rv', '<div class="scratch"><div class="secret">' + txt(S.secret) + '</div><canvas aria-label="Scratch surface"></canvas></div>'));
      deco(sec, [['sparkle', 'left:10%;top:20%;--z:32px;--c1:#FFC107', '.05'], ['heart', 'right:9%;bottom:18%;--z:40px;--c1:#EC6D9A', '-.05']]);
    },
    enter: function (w) {
      var S = C.scratch, box = $('.scratch', w), cv = $('canvas', w); if (w._ready) return; w._ready = 1;
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = box.clientWidth, H = box.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
      var x = cv.getContext('2d'); x.scale(dpr, dpr); var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#F8BBD0'); g.addColorStop(.5, '#F4A9C4'); g.addColorStop(1, '#EC6D9A'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(255,255,255,.4)'; for (var i = 0; i < 46; i++) { x.font = (12 + Math.random() * 14) + 'px sans-serif'; x.fillText(i % 2 ? '♡' : '✦', Math.random() * W, Math.random() * H); }
      x.fillStyle = '#fff'; x.font = '600 26px Mali, Itim, Tahoma, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(A.fill(S.coverText), W / 2, H / 2); x.globalCompositeOperation = 'destination-out';
      var down = false, last = null, done = false, mv = 0;
      function pt(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
      function draw(p) { x.lineWidth = 36; x.lineCap = 'round'; x.beginPath(); x.moveTo(last.x, last.y); x.lineTo(p.x, p.y); x.stroke(); last = p; if (++mv % 8 === 0) check(); }
      function check() { if (done) return; var d = x.getImageData(0, 0, cv.width, cv.height).data, c = 0, n = 0; for (var i = 3; i < d.length; i += 64) { n++; if (d[i] < 40) c++; } if (c / n > .5) { done = true; cv.style.opacity = '0'; cv.style.pointerEvents = 'none'; A.confetti(120); A.burstEl(box, 18); A.sfx('wish'); } }
      cv.addEventListener('pointerdown', function (e) { down = true; last = pt(e); cv.setPointerCapture(e.pointerId); draw({ x: last.x + .1, y: last.y }); });
      cv.addEventListener('pointermove', function (e) { if (down) draw(pt(e)); });
      ['pointerup', 'pointercancel'].forEach(function (ev) { cv.addEventListener(ev, function () { down = false; check(); }); });
    }
  });

  /* ================= OUR LITTLE UNIVERSE ================= */
  var STARPOS = [[14, 30], [32, 62], [50, 24], [64, 68], [80, 32], [90, 66], [42, 86], [20, 84], [72, 88], [56, 50], [92, 88], [7, 58]];
  A.section('universe', {
    band: 'night',
    render: function (w, sec) {
      var U = C.universe; head(w, U.title, U.subtitle); var u = h('div', 'uni rv'), i, dots = '', stars = U.stars.slice(0, 12), poly = [];
      for (i = 0; i < A.n(46) + (A.reduce ? 30 : 0); i++) dots += '<i style="left:' + A.rnd(0, 100) + '%;top:' + A.rnd(0, 100) + '%;--d:' + A.rnd(2, 6) + 's;--dl:-' + A.rnd(0, 6) + 's;--s:' + A.rnd(1.5, 3.2) + 'px"></i>';
      u.innerHTML = '<div class="tiny" aria-hidden="true">' + dots + '</div><span class="moon" aria-hidden="true"></span><span class="shoot" aria-hidden="true"></span><svg class="const" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline class="draw" pathLength="1" points=""/></svg><div class="upop" hidden></div>';
      var pop = $('.upop', u); w.appendChild(u);
      stars.forEach(function (s, k) {
        var p = STARPOS[k], b = h('button', 'ustar', A.ic('sparkle')); b.type = 'button'; b.style.left = p[0] + '%'; b.style.top = p[1] + '%'; b.style.setProperty('--dl', (k * .37) + 's'); b.setAttribute('aria-label', s.title); poly.push(p[0] + ',' + p[1]); u.appendChild(b);
        b.onclick = function (e) {
          e.stopPropagation(); $$('.ustar.glow', u).forEach(function (x) { x.classList.remove('glow'); }); b.classList.add('glow'); A.sfx('chime'); A.burstEl(b, 5);
          pop.innerHTML = '<b>' + txt(s.title) + '</b><p>' + txt(s.text) + '</p>'; pop.hidden = false; pop.style.left = '0'; pop.style.top = '0';
          var r = u.getBoundingClientRect(), br = b.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight, x = br.left - r.left + br.width / 2 - pw / 2, y = br.top - r.top - ph - 12;
          if (y < 4) y = br.top - r.top + br.height + 10; x = Math.max(6, Math.min(r.width - pw - 6, x)); pop.style.left = x + 'px'; pop.style.top = y + 'px'; pop.classList.remove('pop'); void pop.offsetWidth; pop.classList.add('pop');
        };
      });
      $('polyline', u).setAttribute('points', poly.join(' ')); u.addEventListener('click', function () { pop.hidden = true; $$('.ustar.glow', u).forEach(function (x) { x.classList.remove('glow'); }); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pop.hidden = true; });
    }
  });

  /* ================= BUCKET LIST ================= */
  A.section('bucket', {
    band: 'grid',
    render: function (w, sec) {
      var B = C.bucket, saved = {}; try { saved = JSON.parse(localStorage.getItem('lbol-bucket') || '{}'); } catch (e) {}
      head(w, B.title, B.subtitle); var pg = h('div', 'bpage rv', '<i class="tape tp0"></i><i class="tape tb tp2"></i><div class="bar"><div></div></div><p class="bcount"></p><div class="bl"></div>'); w.appendChild(pg);
      var list = $('.bl', pg), bar = $('.bar div', pg), cnt = $('.bcount', pg);
      function upd() { var n = $$('.done', list).length; bar.style.transform = 'scaleX(' + (B.items.length ? n / B.items.length : 0) + ')'; cnt.textContent = n + ' / ' + B.items.length + ' ♡'; }
      B.items.forEach(function (it, i) {
        var b = h('button', 'bi' + (saved[i] ? ' done' : ''), '<span class="ck">' + A.ic('heart') + '</span><i class="ico">' + esc(it.icon || '💗') + '</i><span class="tx">' + txt(it.text) + '</span>'); b.type = 'button'; b.setAttribute('aria-pressed', !!saved[i]);
        b.onclick = function () { var d = b.classList.toggle('done'); b.setAttribute('aria-pressed', d); saved[i] = d; try { localStorage.setItem('lbol-bucket', JSON.stringify(saved)); } catch (e) {} if (d) { A.burstEl($('.ck', b), 6); A.sfx('pop'); } upd(); };
        list.appendChild(b);
      });
      upd(); deco(sec, [['flower', 'right:4%;top:8%;--z:50px;--c1:#F48FB1', '.05'], ['bow', 'left:4%;bottom:8%;--z:46px;--c1:#EC6D9A', '-.05']]);
    }
  });
})();
