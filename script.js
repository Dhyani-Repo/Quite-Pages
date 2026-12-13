/* =========================================================
   Small helper script. You normally don't need to edit this.
   - Video IDs:      edit data-video-id in index.html
   - Reading progress: edit data-read / data-total in index.html
   ========================================================= */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  /* ---- Light / dark toggle ---- */
  var btn = document.getElementById('themeToggle');
  function setTheme(t) {
    root.dataset.theme = t;
    localStorage.setItem('theme', t);
    btn.firstElementChild.textContent = t === 'dark' ? '☀' : '☾';
    btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  btn.addEventListener('click', function () {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  /* ---- Fade-in on scroll ---- */
  var fades = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    fades.forEach(function (el) { io.observe(el); });
  } else {
    fades.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- YouTube embeds (loaded lazily, privacy-friendly domain) ---- */
  document.querySelectorAll('.frame[data-video-id]').forEach(function (box) {
    var id = box.dataset.videoId;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) {          // still a placeholder
      box.classList.add('empty');
      box.textContent = 'Video coming soon';
      return;
    }
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id;
    f.title = box.dataset.title || 'YouTube video';
    f.loading = 'lazy';
    f.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    box.appendChild(f);
  });

  /* ---- Reading progress ---- */
  var cur = document.querySelector('.current');
  if (cur) {
    var read = Math.max(0, Number(cur.dataset.read) || 0);
    var total = Math.max(1, Number(cur.dataset.total) || 1);
    var pct = Math.min(100, Math.round(read / total * 100));
    cur.querySelector('.read').textContent = read;
    cur.querySelector('.total').textContent = total;
    cur.querySelector('.pct').textContent = pct;
    var bar = cur.querySelector('.progress');
    bar.setAttribute('aria-valuenow', pct);
    var fill = cur.querySelector('.progress-fill');
    requestAnimationFrame(function () { setTimeout(function () { fill.style.width = pct + '%'; }, 200); });
  }

  /* ---- Footer year ---- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
