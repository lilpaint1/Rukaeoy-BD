/* music.js — vintage pink player (vinyl + cassette), playlist, volume. Never autoplays before a tap. Keeps playing across pages. */
(function () {
  var A = window.App, C = A.C, h = A.h, $ = A.$, esc = A.esc;
  A.initMusic = function () {
    if (!A.on('music')) return;
    var M = C.music, list = (M.playlist && M.playlist.length) ? M.playlist : [{ src: M.src, title: M.title, artist: M.artist }], idx = 0, missing = false, playing = false;
    var au = new Audio(); au.preload = 'none'; au.loop = list.length === 1; au.volume = M.volume == null ? .7 : M.volume;
    var p = h('div', 'player', '<button class="pdisc" type="button" aria-label="Open music player" aria-expanded="false"><span class="vinyl"><i class="vlabel">' + A.ic('heart') + '</i></span><span class="pn n1">♪</span><span class="pn n2">♫</span><span class="pn n3">♪</span></button>' +
      '<div class="ppanel" hidden><div class="cassette"><i class="reel"></i><div class="cwin"><b class="pt"></b><small class="pa"></small></div><i class="reel"></i></div>' +
      '<div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
      '<div class="pctl"><button class="pprev" type="button" aria-label="Previous song">⏮</button><button class="pplay" type="button" aria-label="Play or pause">▶</button><button class="pnext" type="button" aria-label="Next song">⏭</button></div>' +
      '<label class="pvol"><span aria-hidden="true">🔈</span><input type="range" min="0" max="1" step="0.05" aria-label="Volume"></label>' +
      '<button class="psfx" type="button" aria-pressed="true" aria-label="Sound effects on/off">🔔</button></div>');
    p.hidden = true; var disc = $('.pdisc', p), panel = $('.ppanel', p), play = $('.pplay', p), vol = $('input', p);
    vol.value = au.volume; if (list.length < 2) { $('.pprev', p).hidden = true; $('.pnext', p).hidden = true; }
    function info() { var t = list[idx]; $('.pt', p).textContent = A.fill(t.title || 'Our Song'); $('.pa', p).textContent = A.fill(t.artist || ''); }
    function ui(on) { playing = on; p.classList.toggle('play', on); play.textContent = on ? '❚❚' : '▶'; }
    function warn() { missing = true; ui(false); A.toast(M.missingMessage || 'Music file not found'); }
    function load(i, go) { idx = (i + list.length) % list.length; missing = false; au.src = list[idx].src; info(); if (go) start(); }
    function start() { var r; try { r = au.play(); } catch (e) {} if (r && r.then) r.then(function () { ui(true); }).catch(function (e) { if (!(e && e.name === 'NotAllowedError')) { /* missing file: handled by the error event */ } ui(false); }); }
    au.addEventListener('error', function () { if (au.src) warn(); }); au.addEventListener('ended', function () { if (list.length > 1) load(idx + 1, true); else ui(false); });
    au.addEventListener('pause', function () { ui(false); }); au.addEventListener('playing', function () { ui(true); });
    A.music = { play: function () { if (!au.src || missing) load(idx, false); start(); }, pause: function () { au.pause(); ui(false); } };
    play.onclick = function () { if (playing) A.music.pause(); else { A.music.play(); } };
    $('.pnext', p).onclick = function () { load(idx + 1, playing || true); }; $('.pprev', p).onclick = function () { load(idx - 1, true); };
    vol.oninput = function () { au.volume = +vol.value; };
    $('.psfx', p).onclick = function (e) { A.sfxOn = !A.sfxOn; e.currentTarget.setAttribute('aria-pressed', A.sfxOn); e.currentTarget.textContent = A.sfxOn ? '🔔' : '🔕'; };
    disc.onclick = function () { var o = panel.hidden; panel.hidden = !o; p.classList.toggle('openp', o); disc.setAttribute('aria-expanded', o); if (o) play.focus({ preventScroll: true }); };
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; p.classList.remove('openp'); disc.setAttribute('aria-expanded', 'false'); disc.focus(); } });
    info(); $('#music-root').appendChild(p); A.showMusic = function () { p.hidden = false; p.classList.add('enter'); };
  };
})();
