/* scenes.js — intro envelope, password lock, birthday party, love letter, finale. Content comes from config.js. */
(function () {
  var A = window.App, C = A.C, h = A.h, txt = A.txt, $ = A.$, esc = A.esc;
  var digits = function (v) { return String(v).replace(/\D/g, ''); };

  /* ================= 01 · INTRO: ENVELOPE ================= */
  A.initIntro = function () {
    var E = C.envelope, s = $('#intro');
    if (!A.on('envelope')) return A.unlock();
    var deco = '';
    [['flower', 3, 3, 46, '--c1:#F48FB1'], ['butterfly', 84, 20, 44, '--c1:#CE93D8'], ['sparkle', 18, 34, 26, '--c1:#FFC107'], ['bow', 88, 62, 56, '--c1:#EC6D9A'], ['strawberry', 10, 74, 48, ''], ['heart', 78, 82, 30, '--c1:#F48FB1'], ['flower', 90, 40, 40, '--c1:#F8BBD0'], ['sparkle', 70, 10, 22, '--c1:#FFC107'], ['heart', 30, 88, 24, '--c1:#EC6D9A']].forEach(function (d, i) {
      deco += '<span class="dc" style="left:' + d[1] + '%;top:' + d[2] + '%;--i:' + i + ';--z:' + d[3] + 'px;' + d[4] + '">' + A.ic(d[0]) + '</span>';
    });
    s.innerHTML = '<div class="intro-in"><div class="decos" aria-hidden="true">' + deco + '</div>' +
      '<p class="hand rv" style="--i:0">' + txt(E.label) + '</p><h1 data-split>' + txt(E.title) + '</h1><p class="sub rv" style="--i:8">' + txt(E.subtitle) + '</p>' +
      '<div class="env3d rv" style="--i:10" role="button" tabindex="0" aria-label="' + txt(E.button) + '"><div class="e-back"></div>' +
      '<div class="e-paper"><div class="secret">' + txt(E.secret).replace(/\n/g, '<br>') + '</div><span class="e-heart">' + A.ic('heart') + '</span></div>' +
      '<div class="e-front"></div><div class="e-flap"></div>' +
      '<div class="e-seal"><svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="wx" cx=".35" cy=".3"><stop offset="0" stop-color="#F48FB1"/><stop offset="1" stop-color="#C2185B"/></radialGradient></defs><path d="M32 58C10 42 4 32 4 22a14 14 0 0 1 28-5 14 14 0 0 1 28 5c0 10-6 20-28 36z" fill="url(#wx)"/><path d="M32 46C19 37 15 31 15 25a8 8 0 0 1 17-3 8 8 0 0 1 17 3c0 6-4 12-17 21z" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2"/></svg></div>' +
      '<div class="e-bow">' + A.ic('bow') + '</div></div>' +
      '<button class="btn rv" type="button" style="--i:12">' + txt(E.button) + '</button></div>';
    var env = $('.env3d', s), busy = false;
    function open() {
      if (busy) return; busy = true; env.classList.add('broke'); A.sfx('tear');
      var seal = $('.e-seal', env); A.burstEl(seal, 18);
      setTimeout(function () { env.classList.add('open'); A.sfx('pop'); }, 520);
      setTimeout(function () { env.classList.add('out'); A.sfx('soft'); A.burstEl(env, 10); }, 1350);
      setTimeout(showPassword, A.reduce ? 300 : 3300);
    }
    env.onclick = open; $('.btn', s).onclick = open;
    env.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    s._reset = function () { busy = false; env.classList.remove('broke', 'open', 'out'); };
    A.watch(s);
  };

  /* ================= 02 · PASSWORD ================= */
  function showPassword() {
    var P = C.password, target = digits(P.value).length, box = h('div', 'lockbox');
    box.innerHTML = '<svg class="lock" viewBox="0 0 100 100" aria-hidden="true"><path d="M30 44V34a20 20 0 0 1 40 0v10" fill="none" stroke="#D94F85" stroke-width="7" stroke-linecap="round"/><path d="M50 90C20 68 14 56 14 48a15 15 0 0 1 28-7l8 8 8-8a15 15 0 0 1 28 7c0 8-6 20-36 42z" fill="#EC6D9A"/><circle cx="50" cy="50" r="5" fill="#fff"/><rect x="48" y="50" width="4" height="12" rx="2" fill="#fff"/></svg>' +
      '<h2>Only someone special can open this ♡</h2>' +
      '<form class="pwform" autocomplete="off"><div class="pw"><input id="pwin" type="password" inputmode="numeric" enterkeyhint="go" placeholder="' + esc(P.placeholder) + '" aria-label="Password" data-autofocus><button type="button" class="eye" aria-label="Show or hide password">👁️</button></div>' +
      '<div class="err" role="alert" aria-live="polite"></div><div class="hintbox"></div><div class="row"><button class="btn" type="submit">Unlock ♡</button><button class="btn ghost hintbtn" type="button">Hint 💡</button></div></form>';
    var M = A.modal(box, { dismiss: false, cls: 'pwov', boxCls: 'lockdlg', label: 'Password' }), inp = $('#pwin', box), err = $('.err', box), done = false;
    $('.eye', box).onclick = function () { inp.type = inp.type === 'password' ? 'text' : 'password'; };
    $('.hintbtn', box).onclick = function () { $('.hintbox', box).textContent = P.hint; };
    function submit() {
      if (done) return; var v = digits(inp.value);
      var ok = v && [P.value].concat(P.alsoAccept || []).some(function (x) { return digits(x) === v; });
      if (!ok) { err.textContent = P.errorMessage; M.box.classList.remove('shake'); void M.box.offsetWidth; M.box.classList.add('shake'); A.sfx('tear'); inp.select(); return; }
      done = true; err.textContent = ''; A.burstEl(M.box, 30); A.confetti(90); A.sfx('chime');
      if (A.music && C.music.startAfterUnlock) A.music.play();      // this tap counts as the user's interaction
      M.box.classList.add('unlocked'); setTimeout(function () { M.close(); A.unlock(); }, A.reduce ? 0 : 750);
    }
    $('.pwform', box).onsubmit = function (e) { e.preventDefault(); submit(); };
    inp.addEventListener('input', function () { err.textContent = ''; if (P.autoSubmit !== false && digits(inp.value).length === target) setTimeout(submit, 160); });
  }

  /* ================= 03 · BIRTHDAY ================= */
  function cakeSVG() {
    var i, s = '<svg viewBox="0 0 320 300" aria-hidden="true"><defs><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAC9DC"/><stop offset="1" stop-color="#F29BBB"/></linearGradient><linearGradient id="ct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3EE"/><stop offset="1" stop-color="#F8BBD0"/></linearGradient></defs>' +
      '<ellipse cx="160" cy="274" rx="152" ry="18" fill="#fff"/><ellipse cx="160" cy="270" rx="138" ry="11" fill="#FCE4EC"/><rect x="28" y="170" width="264" height="98" rx="20" fill="url(#cb)"/><rect x="72" y="104" width="176" height="70" rx="16" fill="url(#ct)"/><rect x="28" y="226" width="264" height="16" fill="#EC6D9A" opacity=".8"/>';
    s += '<g fill="#FFFDF9"><rect x="28" y="170" width="264" height="14" rx="7"/>'; for (i = 0; i < 12; i++) s += '<circle cx="' + (40 + i * 22) + '" cy="184" r="' + (i % 2 ? 11 : 8) + '"/>';
    s += '<rect x="72" y="104" width="176" height="12" rx="6"/>'; for (i = 0; i < 8; i++) s += '<circle cx="' + (84 + i * 22) + '" cy="116" r="' + (i % 2 ? 9 : 6) + '"/>'; s += '</g><g>';
    for (i = 0; i < 16; i++) s += '<circle cx="' + (44 + (i * 53) % 232) + '" cy="' + (200 + (i * 37) % 22) + '" r="2.6" fill="' + ['#FFE082', '#fff', '#EC6D9A', '#CE93D8'][i % 4] + '"/>';
    for (i = 0; i < 9; i++) s += '<circle cx="' + (86 + (i * 47) % 150) + '" cy="' + (134 + (i * 29) % 28) + '" r="2.4" fill="' + ['#fff', '#EC6D9A', '#FFE082'][i % 3] + '"/>';
    s += '</g><use href="#i-strawberry" x="30" y="146" width="36" height="36"/><use href="#i-strawberry" x="254" y="146" width="36" height="36"/><use href="#i-bow" x="136" y="212" width="48" height="48"/><use href="#i-heart" x="148" y="130" width="24" height="24" style="--c1:#fff"/></svg>';
    return s;
  }
  A.section('birthday', {
    band: 'none',
    render: function (w, sec) {
      var B = C.birth, n = Math.max(1, Math.min(7, B.candles | 0)), i, flags = '', cols = ['#F8BBD0', '#EC6D9A', '#FFE0B2', '#F48FB1', '#FCE4EC', '#CE93D8'], k = 0;
      String(B.banner || '').toUpperCase().split('').forEach(function (c) { flags += c === ' ' ? '<span class="gap"></span>' : '<span class="flag" style="--bg:' + cols[k++ % 6] + '"><b>' + esc(c) + '</b></span>'; });
      var cs = ''; for (i = 0; i < n; i++) cs += '<button class="candle" type="button" aria-label="Blow out candle ' + (i + 1) + '" style="left:' + (50 + (i - (n - 1) / 2) * (n > 5 ? 9 : 12)) + '%"><i class="fl"></i></button>';
      w.innerHTML = '<div class="bunting" aria-hidden="true">' + flags + '</div><h1 data-split>' + txt(B.title) + '</h1><p class="sub rv" style="--i:6">' + txt(B.message) + '</p>' +
        '<div class="cake rv" style="--i:3"><div class="cakeglow"></div>' + cakeSVG() + cs + '</div>' +
        '<p class="hand tap rv" style="--i:5">' + txt(B.tapHint) + '</p><div class="wishbox" aria-live="polite"></div><div class="row act rv" style="--i:6"></div>';
      var dec = h('div', 'decs', '<div class="balloons" aria-hidden="true"></div><span class="dec" data-par=".05" style="left:3%;bottom:8%;--z:64px;--c1:#F48FB1">' + A.ic('flower') + '</span><span class="dec" data-par="-.04" style="right:4%;bottom:12%;--z:56px;--c1:#F8BBD0">' + A.ic('flower') + '</span><span class="dec" data-par=".06" style="right:8%;top:22%;--z:46px;--c1:#EC6D9A">' + A.ic('bow') + '</span><span class="dec bob" style="left:7%;top:30%;--z:34px;--c1:#FFC107">' + A.ic('sparkle') + '</span>');
      sec.appendChild(dec); w._dec = dec;
      var out = 0, cd = $$c(w, '.candle'), party = false;
      function balloons(nn, rise) {
        var L = $('.balloons', dec), c2 = ['#F8BBD0', '#EC6D9A', '#FFE0B2', '#F48FB1', '#FCE4EC', '#CE93D8'];
        for (var j = 0; j < A.n(nn); j++) {
          var b = h('span', 'bln' + (rise ? ' rise' : ''), '<i></i>'); b.style.setProperty('--c', c2[j % 6]); b.style.left = A.rnd(2, 92) + '%'; b.style.setProperty('--dl', (j * .18) + 's'); b.style.setProperty('--dur', A.rnd(5, 8) + 's'); b.style.setProperty('--sc', A.rnd(.8, 1.15));
          if (rise) b.addEventListener('animationend', function (e) { if (e.animationName === 'rise') e.target.remove(); }); L.appendChild(b);
        }
      }
      w._balloons = balloons;
      cd.forEach(function (c) { c.onclick = function () { if (!c.classList.contains('out')) { c.classList.add('out'); c.classList.remove('lit'); A.burstEl(c, 5); A.sfx('soft'); if (++out === cd.length) allOut(); } }; });
      function allOut() {
        $('.tap', w).classList.add('gone'); $('.wishbox', w).innerHTML = '<h2 class="pop">' + txt(B.allBlownTitle) + '</h2><p class="pop" style="animation-delay:.2s">' + txt(B.allBlownText) + '</p>';
        A.confetti(200); A.burstEl($('.cake', w), 24); balloons(8, true); A.sfx('wish');
      }
      var act = $('.act', w), wb = h('button', 'btn', txt(B.wishButton)), pb = h('button', 'btn ghost', txt(B.partyButton)); wb.type = pb.type = 'button'; act.appendChild(wb); act.appendChild(pb);
      wb.onclick = function () {
        var t = B.wishes[Math.floor(Math.random() * B.wishes.length)] || '', n2 = h('div', 'wishcard'), st = '';
        for (var j = 0; j < A.n(16); j++) st += '<span class="star" style="left:' + A.rnd(0, 100) + '%;top:' + A.rnd(0, 100) + '%;font-size:' + A.rnd(10, 26) + 'px;animation-delay:' + A.rnd(0, 2) + 's">✦</span>';
        n2.innerHTML = st + '<div class="orb">' + A.ic('sparkle') + '</div><h2>Make a Wish ✨</h2><p>' + txt(t) + '</p><button class="btn" type="button" data-autofocus>♡</button>';
        var M = A.modal(n2, { cls: 'wishov', boxCls: 'wishdlg', label: 'Wish' }); $('.btn', n2).onclick = M.close; A.sfx('wish'); A.confetti(90); setTimeout(function () { A.burstEl(n2, 16); }, 300);
      };
      pb.onclick = function () { if (party) return; party = true; pb.disabled = true; A.rain(6500); balloons(10, true); A.burstEl(pb, 24); A.sfx('chime'); sec.classList.add('party'); setTimeout(function () { party = false; pb.disabled = false; sec.classList.remove('party'); }, 7000); };
      if (A.on('memories')) w.appendChild(A.nextBtn(B.nextButton));
    },
    enter: function (w) {
      var c = $$c(w, '.candle'); c.forEach(function (x, i) { setTimeout(function () { if (!x.classList.contains('out')) x.classList.add('lit'); }, A.reduce ? 0 : 1100 + i * 450); });
      setTimeout(function () { A.confetti(110); w._balloons(5, false); A.sfx('chime'); }, A.reduce ? 0 : 700);
    }
  });
  function $$c(r, s) { return A.$$(s, r); }

  /* ================= 12 · LOVE LETTER ================= */
  A.section('letter', {
    band: 'paper',
    render: function (w, sec) {
      var L = C.letter;
      w.innerHTML = '<h2 data-split>' + txt(L.title) + '</h2><button class="btn open rv" type="button" style="--i:3">' + txt(L.openButton) + '</button><div class="letterwrap"></div>';
      sec.appendChild(h('div', 'decs', '<span class="dec" data-par=".05" style="left:5%;top:12%;--z:54px;--c1:#F48FB1">' + A.ic('flower') + '</span><span class="dec bob" style="right:7%;top:20%;--z:44px;--c1:#CE93D8">' + A.ic('butterfly') + '</span><span class="dec" data-par="-.05" style="left:8%;bottom:10%;--z:50px;--c1:#EC6D9A">' + A.ic('bow') + '</span><span class="dec" style="right:6%;bottom:12%;--z:46px">' + A.ic('strawberry') + '</span>'));
      $('.open', w).onclick = function () {
        this.classList.add('gone'); var lw = $('.letterwrap', w); A.sfx('tear');
        var p = h('div', 'stationery unfold', '<i class="fold f1"></i><i class="fold f2"></i><span class="cr c1">' + A.ic('flower', '', '--c1:#F48FB1') + '</span><span class="cr c2">' + A.ic('bow') + '</span><span class="cr c3">' + A.ic('butterfly', '', '--c1:#CE93D8') + '</span><span class="cr c4">' + A.ic('heart') + '</span><div class="lt typing" aria-live="polite"></div><div class="sig" hidden>' + txt(C.signature) + '</div>');
        lw.appendChild(p); A.burstEl(p, 14);
        var el = $('.lt', p), full = A.fill(L.text), k = 0, timer, finished = false;
        function end() {
          if (finished) return; finished = true; clearInterval(timer); el.textContent = full; el.classList.remove('typing'); $('.sig', p).hidden = false; $('.sig', p).classList.add('write');
          lw.appendChild(h('p', 'hand pop closing', txt(L.closing))); A.confetti(160); A.burstEl(p, 22); A.sfx('wish');
        }
        if (A.reduce) return end();
        setTimeout(function () { timer = setInterval(function () { k++; el.textContent = full.slice(0, k); if (k >= full.length) end(); }, Math.max(8, L.typingSpeed | 0)); }, 1100);
        p.onclick = function () { end(); };
      };
    }
  });

  /* ================= 13 · FINALE ================= */
  A.section('finale', {
    band: 'glow',
    render: function (w, sec) {
      var F = C.finale;
      w.innerHTML = '<p class="hand rv">' + txt(F.kicker) + '</p><h1 data-split>' + txt(F.title) + '</h1><p class="sub rv" style="--i:6">' + txt(F.text).replace(/\n/g, '<br>') + '</p><div class="sig big draw" style="--i:8">' + txt(C.signature) + '</div><div class="row rv" style="--i:9"></div>';
      var row = $('.row', w), b = h('button', 'btn', txt(F.button)), r = h('button', 'btn ghost', txt(F.replayButton)); b.type = r.type = 'button'; row.appendChild(b); row.appendChild(r);
      function boom() { var rc = b.getBoundingClientRect(); A.burst(innerWidth / 2, Math.max(120, rc.top - 60), 44); A.confetti(240); A.rain(4500); A.sfx('wish'); setTimeout(function () { A.burst(innerWidth * .25, innerHeight * .4, 20); A.burst(innerWidth * .75, innerHeight * .4, 20); A.sfx('chime'); }, 450); }
      b.onclick = boom; r.onclick = function () { A.restart(); };
      sec.appendChild(h('div', 'decs', '<span class="dec bob" style="left:6%;top:14%;--z:50px;--c1:#F48FB1">' + A.ic('heart') + '</span><span class="dec bob" style="right:8%;top:18%;--z:40px;--c1:#EC6D9A">' + A.ic('heart') + '</span><span class="dec" data-par=".05" style="left:10%;bottom:10%;--z:60px;--c1:#F8BBD0">' + A.ic('flower') + '</span><span class="dec" data-par="-.05" style="right:9%;bottom:12%;--z:52px">' + A.ic('strawberry') + '</span>'));
      w._boom = boom;
    },
    enter: function (w) { setTimeout(w._boom, A.reduce ? 0 : 900); }
  });
})();
