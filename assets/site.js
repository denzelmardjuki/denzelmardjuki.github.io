/* Denzel Mardjuki portfolio: small helpers shared by every page.
   1. Atlanta clock in the footer   2. Click-to-copy email
   3. Flip-through project covers   4. Scroll-driven hero (home page only) */
(function () {
  'use strict';

  /* 1. Atlanta clock */
  function atlantaTime() {
    try {
      return new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).toUpperCase();
    } catch (e) { return ''; }
  }
  function updateClock() {
    var t = atlantaTime();
    document.querySelectorAll('[data-clock]').forEach(function (el) { el.textContent = t; });
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* 2. Click-to-copy email, with a small "Email copied" tag by the cursor */
  var toast = null, toastTimer = null;
  function showCopied(ok, text, e, a) {
    if (!toast) {
      toast = document.createElement('div');
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.style.cssText = "position:fixed;z-index:1000;pointer-events:none;display:flex;align-items:center;gap:7px;padding:7px 11px;background:#EEEBE5;color:#0D0D0C;font:500 11px/1 'IBM Plex Mono',monospace;letter-spacing:0.08em;text-transform:uppercase;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,0.4);opacity:0;transform:translate(-50%,-100%) translateY(6px);transition:opacity .2s ease,transform .2s ease";
      document.body.appendChild(toast);
    }
    toast.textContent = '';
    if (ok) {
      var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), pl = document.createElementNS(ns, 'polyline');
      svg.setAttribute('width', '10'); svg.setAttribute('height', '10'); svg.setAttribute('viewBox', '0 0 10 10');
      pl.setAttribute('points', '1.5,5.5 4,8 8.5,2'); pl.setAttribute('fill', 'none'); pl.setAttribute('stroke', 'currentColor'); pl.setAttribute('stroke-width', '1.6');
      svg.appendChild(pl); toast.appendChild(svg);
    }
    toast.appendChild(document.createTextNode(ok ? 'Email copied' : text));
    var x = e.clientX, y = e.clientY;
    if (!x && !y) { var r = a.getBoundingClientRect(); x = r.left + 160; y = r.top; }
    x = Math.max(90, Math.min(window.innerWidth - 90, x));
    toast.style.left = x + 'px'; toast.style.top = (y - 14) + 'px';
    toast.style.transition = 'none'; toast.style.opacity = '0'; toast.style.transform = 'translate(-50%,-100%) translateY(6px)';
    void toast.offsetWidth;
    toast.style.transition = 'opacity .2s ease,transform .2s ease'; toast.style.opacity = '1'; toast.style.transform = 'translate(-50%,-100%)';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.style.opacity = '0'; toast.style.transform = 'translate(-50%,-100%) translateY(-4px)'; }, 1600);
  }
  window.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('[data-copy]') : null;
    if (!a) return;
    e.preventDefault();
    var text = a.getAttribute('data-copy'), shown = false;
    function done(ok) { if (shown) return; shown = true; showCopied(ok, text, e, a); }
    function legacyCopy() {
      try {
        var t = document.createElement('textarea');
        t.value = text; t.setAttribute('readonly', '');
        t.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
        document.body.appendChild(t); t.select();
        var ok = document.execCommand('copy'); t.remove();
        try { a.focus({ preventScroll: true }); } catch (err) {}
        return ok;
      } catch (err) { return false; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy()); });
      setTimeout(function () { if (!shown) done(legacyCopy()); }, 900);
    } else {
      done(legacyCopy());
    }
  }, true);

  /* 3. Flip-through covers on the Work page */
  function pad(n) { return String(n).padStart(2, '0'); }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-step]') : null;
    if (!b) return;
    e.preventDefault();
    var box = b.closest('.sw'); if (!box) return;
    var imgs = box.querySelectorAll('img'), n = imgs.length; if (!n) return;
    var i = +(box.getAttribute('data-i') || 0);
    i = ((i + (+b.getAttribute('data-step') || 1)) % n + n) % n;
    box.setAttribute('data-i', i);
    imgs.forEach(function (im, j) { im.style.opacity = j === i ? 1 : 0; });
    var c = box.querySelector('[data-count]');
    if (c) c.textContent = pad(i + 1) + ' / ' + pad(n);
  });

  /* 4. Scroll-driven hero: plays 150 frames packed into 15 sprite sheets */
  var hero = document.querySelector('[data-scroll-hero]');
  if (hero) startHero(hero);

  function startHero(hero) {
    var pin = hero.firstElementChild, cv = hero.querySelector('canvas');
    if (!cv) return;
    var cx = cv.getContext('2d', { alpha: false });
    var N = 150, G = 15, glide = 8;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var phone = window.innerWidth < 700 && window.innerWidth / window.innerHeight < 0.75;
    var urls = [];
    for (var s = 0; s < G; s++) urls.push('assets/hero/' + (phone ? 'tall-' : 'wide-') + pad(s) + '.webp');
    var S = phone ? { w: 648, h: 1080, c: 5, urls: urls } : { w: 1600, h: 900, c: 2, urls: urls };
    var FOCUS = [0.67,0.67,0.67,0.67,0.669,0.669,0.669,0.668,0.667,0.667,0.666,0.665,0.665,0.664,0.663,0.662,0.661,0.66,0.659,0.658,0.657,0.656,0.655,0.654,0.653,0.652,0.651,0.65,0.649,0.648,0.647,0.646,0.645,0.644,0.643,0.642,0.641,0.64,0.639,0.639,0.638,0.638,0.637,0.637,0.636,0.636,0.636,0.635,0.635,0.635,0.635,0.634,0.634,0.634,0.634,0.634,0.633,0.633,0.633,0.633,0.633,0.633,0.632,0.632,0.632,0.632,0.632,0.632,0.632,0.631,0.631,0.631,0.631,0.631,0.631,0.631,0.631,0.63,0.63,0.63,0.63,0.63,0.63,0.629,0.629,0.629,0.629,0.629,0.629,0.628,0.628,0.628,0.628,0.627,0.627,0.627,0.626,0.626,0.626,0.625,0.625,0.624,0.624,0.623,0.623,0.622,0.622,0.621,0.621,0.62,0.619,0.619,0.618,0.618,0.617,0.616,0.616,0.615,0.615,0.614,0.613,0.613,0.612,0.612,0.611,0.61,0.61,0.609,0.609,0.608,0.608,0.607,0.607,0.606,0.606,0.605,0.605,0.604,0.604,0.604,0.603,0.603,0.603,0.603,0.602,0.602,0.602,0.602,0.602,0.602];
    var sheets = new Array(G), shownFrame = -1, u = 0, last = 0;
    function has(f) { return f >= 0 && f < N && !!sheets[f % G]; }
    function draw(i) {
      var k = i;
      for (var d = 0; d < N && !has(k); d++) { if (has(i - d)) k = i - d; else if (has(i + d)) k = i + d; }
      if (!has(k)) return;
      var m = sheets[k % G], j = Math.floor(k / G), sx = (j % S.c) * S.w, sy = Math.floor(j / S.c) * S.h;
      var w = cv.width, h = cv.height, sc = Math.max(w / S.w, h / S.h), W = S.w * sc, H = S.h * sc, f = FOCUS[k];
      var x = Math.min(0, Math.max(w - W, S.w < S.h ? (w - W) / 2 : (w / h < 1.3 ? w / 2 - f * W : (w - W) * 0.6))), y = (h - H) / 2;
      cx.drawImage(m, sx, sy, S.w, S.h, x, y, W, H);
      shownFrame = k === i ? i : -1;
    }
    function size() {
      var r = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(pin.clientWidth * r), h = Math.round(pin.clientHeight * r);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; cx.imageSmoothingQuality = 'high'; shownFrame = -1; }
    }
    function goal() {
      return still ? 0 : Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / Math.max(1, hero.offsetHeight - pin.clientHeight)));
    }
    function tick(t) {
      var dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t;
      var g = goal(); u += (g - u) * (1 - Math.exp(-dt * (26 - glide * 2.3)));
      if (Math.abs(g - u) < 0.0004) u = g;
      var i = Math.round(u * (N - 1));
      if (i !== shownFrame) draw(i);
      requestAnimationFrame(tick);
    }
    function load(k) {
      return new Promise(function (res) {
        var m = new Image();
        m.onload = function () {
          function ok() { sheets[k] = m; shownFrame = -1; res(); }
          if (m.decode) m.decode().then(ok, ok); else ok();
        };
        m.onerror = function () { res(); };
        m.src = S.urls[k];
      });
    }
    size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(pin); else window.addEventListener('resize', size);
    u = goal();
    var order = [0, 7, 3, 11, 1, 5, 9, 13, 2, 4, 6, 8, 10, 12, 14];
    load(0).then(function () {
      requestAnimationFrame(tick);
      if (still) return;
      var n = 1;
      function work() { return n < order.length ? load(order[n++]).then(work) : null; }
      work(); work(); work();
    });
  }
})();
