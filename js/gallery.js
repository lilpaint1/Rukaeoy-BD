/* gallery.js — Polaroid scrapbook (wall / stack / memory board / swipe), timeline, lightbox, photo booth. Content comes from config.js. */
(function () {
  var A = window.App, C = A.C, h = A.h, txt = A.txt, $ = A.$, $$ = A.$$, esc = A.esc;
  var P = C.memories.photos, fbIc = ['heart', 'flower', 'strawberry', 'bow', 'butterfly', 'sparkle'];
  var ROT = [-5, 3, -2, 6, -4, 2, -6, 4], DY = [0, 38, -8, 46, 10, 34, -12, 26], SP = [4, 4, 3, 4, 3, 4, 4, 3];

  /* photo element (never distorted; falls back to a cute placeholder when the file is missing) */
  function fb(i) { return h('div', 'fb', A.ic(fbIc[i % 6], '', '--c1:' + ['#F48FB1', '#EC6D9A', '#E8486E', '#CE93D8'][i % 4])); }
  function photo(p, i) {
    if (!p || !p.src) return fb(i);
    var img = new Image(); img.alt = A.fill(p.caption || ''); img.loading = 'lazy'; img.decoding = 'async'; img.draggable = false;
    img.style.objectPosition = p.pos || '50% 50%'; img.onerror = function () { img.replaceWith(fb(i)); }; img.src = p.src; return img;
  }
  var cap = function (p) { return '<figcaption><span>' + txt(p.caption || '') + '</span>' + (p.date ? '<small>' + txt(p.date) + '</small>' : '') + '</figcaption>'; };

  /* one Polaroid: ivory frame, washi tape or pin, sticker, handwritten caption */
  function polaroid(i, o) {
    o = o || {}; var p = P[i], f = h('figure', 'polaroid ' + (o.cls || '') + ' s' + (SP[i % 8]));
    f.tabIndex = 0; f.setAttribute('role', 'button'); f.setAttribute('aria-label', A.fill(p.caption || 'photo ' + (i + 1)));
    f.style.setProperty('--r', (o.rot != null ? o.rot : ROT[i % 8]) + 'deg'); f.style.setProperty('--dy', DY[i % 8] + 'px'); f.style.setProperty('--i', o.stag != null ? o.stag : i);
    f.innerHTML = (o.pin ? '<i class="pin"></i>' : '<i class="tape tp' + (i % 3) + '"></i>' + (i % 2 ? '<i class="tape tb tp' + ((i + 1) % 3) + '"></i>' : '')) + '<div class="ph"></div>' + cap(p) +
      '<span class="stk">' + A.ic(['heart', 'sparkle', 'flower', 'strawberry'][i % 4], '', '--c1:#EC6D9A') + '</span><span class="spk">' + A.ic('sparkle', '', '--c1:#FFC107') + '</span>';
    $('.ph', f).appendChild(photo(p, i));
    if (!o.noOpen) { var go = function () { lightbox(i, f); }; f.onclick = go; f.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; }
    return f;
  }

  /* ---------- lightbox: Polaroid expands to the centre (FLIP), swipe + arrows + Esc ---------- */
  function lightbox(i, src) {
    var wrap = h('div', 'lb', '<button class="lb-x" aria-label="Close">✕</button><button class="lb-nav p" aria-label="Previous">‹</button><button class="lb-nav n" aria-label="Next">›</button><figure class="lbfig polaroid"><i class="tape tp0"></i><div class="ph"></div><figcaption></figcaption></figure><div class="lb-count" aria-live="polite"></div>');
    var fig = $('.lbfig', wrap), M = A.modal(wrap, { cls: 'lbov', boxCls: 'lbdlg', label: 'Photo viewer', onClose: function () { document.removeEventListener('keydown', key); } });
    function show(d, first) {
      var p = P[i]; $('.ph', fig).replaceChildren(photo(p, i)); $('figcaption', fig).innerHTML = '<span>' + txt(p.caption || '') + '</span>' + (p.date ? '<small>' + txt(p.date) + '</small>' : '');
      $('.lb-count', wrap).textContent = (i + 1) + ' / ' + P.length;
      if (!first) { fig.classList.remove('sl', 'sr'); void fig.offsetWidth; fig.classList.add(d > 0 ? 'sr' : 'sl'); A.sfx('flip'); }
      var nx = new Image(); nx.src = (P[(i + 1) % P.length] || {}).src || '';
    }
    function step(d) { i = (i + d + P.length) % P.length; show(d); }
    function key(e) { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); }
    show(0, true); document.addEventListener('keydown', key);
    $('.p', wrap).onclick = function () { step(-1); }; $('.n', wrap).onclick = function () { step(1); }; $('.lb-x', wrap).onclick = M.close;
    var sx = 0, sy = 0; wrap.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    wrap.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1); else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) M.close(); }, { passive: true });
    if (src && !A.reduce) requestAnimationFrame(function () {   // FLIP: grow from the tapped Polaroid
      var a = src.getBoundingClientRect(), b = fig.getBoundingClientRect(); if (!b.width) return;
      fig.style.transition = 'none'; fig.style.transform = 'translate(' + (a.left + a.width / 2 - b.left - b.width / 2) + 'px,' + (a.top + a.height / 2 - b.top - b.height / 2) + 'px) scale(' + a.width / b.width + ') rotate(4deg)';
      void fig.offsetWidth; fig.style.transition = 'transform .6s cubic-bezier(.2,.9,.3,1.08)'; fig.style.transform = '';
    });
  }

  /* ---------- views ---------- */
  function noteEl(t, i, board) {
    var n = h('div', 'wnote rv' + (board ? ' sticky' : ''), '<i class="' + (board ? 'pin' : 'tape tp1') + '"></i><span>' + txt(t) + '</span>');
    n.style.setProperty('--r', ((i % 2 ? 1 : -1) * (3 + i * 2)) + 'deg'); n.style.setProperty('--i', i + 2); return n;
  }
  function gridView(board) {
    var v = h('div', board ? 'board view' : 'wall view'), notes = C.memories.wallNotes || [], ni = 0;
    P.forEach(function (p, i) {
      v.appendChild(polaroid(i, { cls: 'rv', pin: board, rot: board ? ROT[(i + 3) % 8] : null }));
      if (i % 2 === 1 && notes[ni] != null) v.appendChild(noteEl(notes[ni], ni++, board));
    });
    while (ni < notes.length) v.appendChild(noteEl(notes[ni], ni++, board));
    [['flower', 'left:2%;top:-18px;--z:46px;--c1:#F48FB1'], ['bow', 'right:3%;bottom:-10px;--z:52px;--c1:#EC6D9A'], ['butterfly', 'right:5%;top:-14px;--z:40px;--c1:#CE93D8']].forEach(function (d) {
      var s = h('span', 'dec bob', A.ic(d[0])); s.style.cssText = d[1]; v.appendChild(s);
    });
    return v;
  }
  function stackView() {
    var v = h('div', 'stackview view', '<div class="stack"></div><div class="row"></div><p class="hand">' + txt(C.memories.stackHint) + '</p>'), st = $('.stack', v), M = C.memories, ord = P.map(function (_, i) { return i; }), cards = [], scattered = false, busy = false;
    ord.forEach(function (i) { var c = polaroid(i, { cls: 'sc', noOpen: true, stag: 0 }); c.dataset.i = i; cards[i] = c; st.appendChild(c); });
    function lay() {
      ord.forEach(function (i, pos) { var c = cards[i], d = ord.length - 1 - pos; c.classList.remove('fly'); c.style.zIndex = pos + 1;
        if (scattered) { var W = st.clientWidth, H = st.clientHeight, a = (pos / ord.length) * 6.283 + .5, rx = Math.min(W * .34, 330), ry = Math.min(H * .3, 170); c.style.setProperty('--tx', Math.cos(a) * rx + 'px'); c.style.setProperty('--ty', Math.sin(a) * ry + 'px'); c.style.setProperty('--sr', ((pos % 2 ? 1 : -1) * (4 + pos * 2)) + 'deg'); c.style.setProperty('--ss', .78); }
        else { c.style.setProperty('--tx', (d % 2 ? 1 : -1) * Math.min(d, 3) * 4 + 'px'); c.style.setProperty('--ty', Math.min(d, 4) * -3 + 'px'); c.style.setProperty('--sr', ((d % 2 ? 1 : -1) * Math.min(d, 4) * 2.2) + 'deg'); c.style.setProperty('--ss', 1 - Math.min(d, 4) * .015); } });
    }
    function deal(dir) { if (busy || scattered) return; busy = true; var top = cards[ord[ord.length - 1]]; top.style.setProperty('--fx', (dir || 1) * 120 + '%'); top.classList.add('fly'); A.sfx('flip'); setTimeout(function () { ord.unshift(ord.pop()); lay(); busy = false; }, A.reduce ? 0 : 420); }
    lay(); st.onclick = function (e) { var c = e.target.closest('.sc'); if (!c) return; if (scattered) lightbox(+c.dataset.i, c); else deal(1); };
    var x0 = null; st.addEventListener('pointerdown', function (e) { x0 = e.clientX; }); st.addEventListener('pointerup', function (e) { if (x0 != null && !scattered && Math.abs(e.clientX - x0) > 60) { st.dataset.sw = 1; deal(e.clientX > x0 ? 1 : -1); setTimeout(function () { delete st.dataset.sw; }, 50); } x0 = null; });
    st.addEventListener('click', function (e) { if (st.dataset.sw) e.stopImmediatePropagation(); }, true);
    st.setAttribute('tabindex', '0'); st.setAttribute('aria-label', 'Polaroid stack'); st.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); deal(1); } };
    var sb = h('button', 'btn', txt(M.scatterButton)), ob = h('button', 'btn ghost', 'View ⤢'); sb.type = ob.type = 'button'; $('.row', v).appendChild(sb); $('.row', v).appendChild(ob);
    sb.onclick = function () { scattered = !scattered; st.classList.toggle('scattered', scattered); sb.textContent = A.fill(scattered ? M.gatherButton : M.scatterButton); lay(); A.sfx('pop'); if (scattered) A.burstEl(st, 8); };
    ob.onclick = function () { lightbox(ord[ord.length - 1], cards[ord[ord.length - 1]]); };
    window.addEventListener('resize', function () { if (scattered) lay(); });
    return v;
  }
  function swipeView() {
    var v = h('div', 'swipeview view', '<div class="swipe" tabindex="0" aria-label="Photo carousel"></div><div class="dots"></div><div class="row"><button class="btn ghost" type="button" aria-label="Previous">‹</button><button class="btn ghost" type="button" aria-label="Next">›</button></div>'), sw = $('.swipe', v), dots = $('.dots', v);
    P.forEach(function (p, i) { sw.appendChild(polaroid(i, { cls: 'sl', rot: (i % 2 ? 1 : -1) * 2, stag: 0 })); dots.appendChild(h('i', i ? '' : 'on')); });
    function cur() { var c = sw.firstChild; return Math.max(0, Math.min(P.length - 1, Math.round(sw.scrollLeft / ((c ? c.offsetWidth : 1) + 18)))); }
    var t; sw.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(function () { var k = cur(); $$('i', dots).forEach(function (d, j) { d.classList.toggle('on', j === k); }); }, 60); }, { passive: true });
    function go(d) { var k = Math.max(0, Math.min(P.length - 1, cur() + d)), c = sw.children[k]; sw.scrollTo({ left: c.offsetLeft - (sw.clientWidth - c.offsetWidth) / 2, behavior: A.reduce ? 'auto' : 'smooth' }); }
    var b = $$('.row button', v); b[0].onclick = function () { go(-1); }; b[1].onclick = function () { go(1); }; sw.onkeydown = function (e) { if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); };
    return v;
  }
  var builders = { wall: function () { return gridView(false); }, stack: stackView, board: function () { return gridView(true); }, swipe: swipeView };

  A.section('memories', {
    band: 'dots',
    render: function (w, sec) {
      var M = C.memories, modes = (M.modes || ['wall']).filter(function (m) { return builders[m]; });
      w.innerHTML = '<h2 data-split>' + txt(M.title) + '</h2><p class="hand rv">' + txt(M.subtitle) + '</p><div class="tabs rv" role="tablist"></div><div class="views"></div><h3 class="tl-title rv">' + txt(M.timelineTitle) + '</h3><div class="tl"></div>';
      var tabs = $('.tabs', w), vs = $('.views', w), cur = null, curBtn = null, views = {};
      modes.forEach(function (m, k) {
        var b = h('button', 'tab', txt((M.modeLabels || {})[m] || m)); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', 'false'); tabs.appendChild(b);
        b.onclick = function () { setMode(m, b); A.sfx('pop'); }; if (!k) setTimeout(function () { setMode(m, b, true); }, 0);
      });
      function setMode(m, b, first) {
        if (cur === m) return; var old = cur && views[cur]; cur = m; if (curBtn) { curBtn.classList.remove('on'); curBtn.setAttribute('aria-selected', 'false'); } curBtn = b; b.classList.add('on'); b.setAttribute('aria-selected', 'true');
        function mount() { if (old) old.hidden = true; if (!views[m]) { views[m] = builders[m](); vs.appendChild(views[m]); A.watch(views[m]); } var nv = views[m]; nv.hidden = false; nv.classList.remove('leave'); nv.classList.add('enter'); $$('.rv', nv).forEach(function (e) { e.classList.add('in'); }); setTimeout(function () { nv.classList.remove('enter'); }, 700); }
        if (old && !A.reduce) { old.classList.add('leave'); setTimeout(mount, 260); } else mount();
      }
      var tl = $('.tl', w); M.timeline.forEach(function (t, i) { tl.appendChild(h('div', 'tl-item rv', '<span class="nd">' + A.ic('heart') + '</span><b>' + txt(t.date) + '</b><p>' + txt(t.text) + '</p>')); });
      [['flower', 'left:2%;top:6%;--z:60px;--c1:#F48FB1', '.05'], ['butterfly', 'right:5%;top:12%;--z:44px;--c1:#CE93D8', '-.04'], ['strawberry', 'left:4%;bottom:9%;--z:50px', '.06'], ['bow', 'right:3%;bottom:14%;--z:56px;--c1:#EC6D9A', '-.05']].forEach(function (d) { var s = h('span', 'dec', A.ic(d[0])); s.style.cssText = d[1]; s.dataset.par = d[2]; sec.appendChild(s); });
      if (A.on('openWhen')) w.appendChild(A.nextBtn(M.nextButton));
    }
  });

  /* ================= PHOTO BOOTH ================= */
  function shot(s) { if (typeof s === 'number') return { p: P[s - 1], idx: s - 1 }; return { p: { src: s, caption: '' }, idx: -1 }; }
  A.section('booth', {
    band: 'curtain',
    render: function (w) {
      var B = C.booth, cols = B.collections || [], k = 0;
      w.innerHTML = '<h2 data-split>' + txt(B.title) + '</h2><p class="hand rv">' + txt(B.subtitle) + '</p><div class="booth rv"><button class="btn ghost bn" type="button" aria-label="Previous frame">‹</button><div class="bstage" aria-live="polite"></div><button class="btn ghost bn" type="button" aria-label="Next frame">›</button></div><div class="dots"></div>';
      var st = $('.bstage', w), dots = $('.dots', w), bs = $$('.bn', w);
      cols.forEach(function (c, i) { var d = h('button', 'dot', ''); d.type = 'button'; d.setAttribute('aria-label', c.name); d.onclick = function () { draw(i); }; dots.appendChild(d); });
      function draw(n, dir) {
        k = (n + cols.length) % cols.length; var c = cols[k], f = h('div', 'frame f-' + c.frame + (dir ? (dir > 0 ? ' sr' : ' sl') : ''));
        var shots = c.shots.map(shot), cells = shots.map(function (s, j) { var d = h('div', 'cell'); d.appendChild(photo(s.p, s.idx < 0 ? j : s.idx)); if (s.idx >= 0) { d.tabIndex = 0; d.setAttribute('role', 'button'); d.onclick = function () { lightbox(s.idx, d); }; d.onkeydown = function (e) { if (e.key === 'Enter') lightbox(s.idx, d); }; } return d; });
        if (c.frame === 'polaroid') { var s0 = shots[0]; var pf = polaroid(s0.idx >= 0 ? s0.idx : 0, { cls: 'big', rot: -3, stag: 0 }); $('figcaption', pf).innerHTML = '<span>' + txt(c.caption || '') + '</span>'; f.appendChild(pf); }
        else { var inner = h('div', 'cells'); cells.forEach(function (x) { inner.appendChild(x); }); f.appendChild(h('span', 'ftop', A.ic('bow'))); f.appendChild(inner); f.appendChild(h('p', 'fcap', txt(c.caption || '') + '<small>' + txt(c.name) + '</small>')); }
        st.replaceChildren(f); $$('i,.dot', dots).forEach(function (d, j) { d.classList.toggle('on', j === k); }); if (dir) A.sfx('flip');
      }
      bs[0].onclick = function () { draw(k - 1, -1); }; bs[1].onclick = function () { draw(k + 1, 1); };
      var sx = 0; st.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true }); st.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) draw(k + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); }, { passive: true });
      if (cols.length) draw(0); if (cols.length < 2) { bs.forEach(function (b) { b.hidden = true; }); dots.hidden = true; }
    }
  });
})();
