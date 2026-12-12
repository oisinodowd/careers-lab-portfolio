// Careers Lab template interactivity — no dependencies.
(function () {
  "use strict";

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("navList");
  if (toggle && navList) {
    toggle.addEventListener("click", function () {
      var open = navList.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navList.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navList.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Scroll progress + active section highlight
  var progress = document.getElementById("scrollProgress");
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (progress) progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    var current = null;
    ["about", "values", "learning-from-others", "industry", "beyond", "development", "future"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 160) current = id;
    });
    links.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Live word counters per .reflect block + per section + total
  function countWords(el) {
    var text = el.innerText || el.textContent || "";
    // Ignore TODO-only? No — count everything so student sees real total; TODOs inflate count intentionally to push replacement.
    var words = text.trim().split(/\s+/).filter(Boolean);
    return text.trim() ? words.length : 0;
  }
  var totalEl = document.getElementById("totalWords");
  var statusEl = document.getElementById("tickerStatus");

  function recount() {
    var total = 0;
    document.querySelectorAll("section.card").forEach(function (sec) {
      var parts = sec.querySelectorAll(".reflect");
      var sum = 0;
      parts.forEach(function (p) { sum += countWords(p); });
      // Goals table + resources are evidence, not counted — note in UI.
      var badge = sec.querySelector(".wordcount");
      if (badge) {
        badge.textContent = sum + " words";
        var range = null;
        var first = sec.querySelector(".reflect[data-count]");
        if (first) range = first.getAttribute("data-count");
        // Section-level target check (sum of data-counts is complex; simple heuristic per section id)
        var targets = {
          about: [150, 250], values: [250, 350],
          "learning-from-others": [450, 600], industry: [200, 300],
          beyond: [250, 350], development: [250, 350], future: [200, 300]
        };
        var t = targets[sec.id];
        badge.classList.remove("ok", "over");
        if (t && sum >= t[0] && sum <= t[1]) badge.classList.add("ok");
        if (t && sum > t[1]) badge.classList.add("over");
      }
      // Only count the 7 graded sections toward total
      if (["about", "values", "learning-from-others", "industry", "beyond", "development", "future"].indexOf(sec.id) >= 0) {
        total += sum;
      }
    });
    if (totalEl) totalEl.textContent = total.toLocaleString();
    if (statusEl) {
      if (total === 0) statusEl.textContent = "Add reflection text to each section — counters update live.";
      else if (total < 1500) statusEl.textContent = (1500 - total) + " more words to reach 1,500 minimum.";
      else if (total <= 2000) statusEl.textContent = "✓ In range (1,500–2,000). Now cut filler, add evidence.";
      else statusEl.textContent = "Over by " + (total - 2000) + " words — tighten reflections (evidence/CV excluded).";
    }
  }
  // Recount on edit (template is contenteditable-friendly: student can edit in place if they add contenteditable, but default: recount on input)
  document.addEventListener("input", recount);
  recount();

  // Submission checklist persistence
  var boxes = Array.prototype.slice.call(document.querySelectorAll("[data-check]"));
  var countEl = document.getElementById("checkCount");
  function updateCheck() {
    var done = boxes.filter(function (b) { return b.checked; }).length;
    if (countEl) countEl.textContent = done;
    try { localStorage.setItem("careerslab-checklist", JSON.stringify(boxes.map(function (b) { return b.checked; }))); } catch (e) {}
  }
  try {
    var saved = JSON.parse(localStorage.getItem("careerslab-checklist") || "[]");
    boxes.forEach(function (b, i) { if (saved[i]) b.checked = true; });
  } catch (e) {}
  boxes.forEach(function (b) { b.addEventListener("change", updateCheck); });
  updateCheck();

  // Atlantic Lab reveals — JS adds .reveal so no-JS stays fully visible
  try {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var revealTargets = document.querySelectorAll('.card, .value, .speaker, .beyond-item, .dev-item, .gallery figure, .toc, .hero-photo figure, .quick-facts div, .hero-meta li');
      revealTargets.forEach(function (el, idx) {
        el.classList.add('reveal');
        el.style.setProperty('--i', Math.min(idx % 6, 5));
      });
      var figTargets = document.querySelectorAll('figure');
      figTargets.forEach(function (el, idx) {
        if (!el.classList.contains('reveal')) { el.classList.add('reveal-figure'); el.style.setProperty('--i', Math.min(idx % 4, 3)); }
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
      document.querySelectorAll('.reveal, .reveal-figure').forEach(function (el) { io.observe(el); });
    }
  } catch (e) {}

  // Hero vector-field canvas (pgvector nod) — pointer:fine only, off when reduced motion
  try {
    var canvas = document.getElementById('field-canvas');
    if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(pointer: fine)').matches) {
      var ctx = canvas.getContext('2d');
      var W, H, pts = [], mx = -9999, my = -9999;
      function sizeCanvas() {
        var r = canvas.parentElement.getBoundingClientRect();
        W = canvas.width = r.width; H = canvas.height = r.height;
        pts = [];
        var n = Math.min(70, Math.floor(W / 18));
        for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
      }
      sizeCanvas(); window.addEventListener('resize', sizeCanvas);
      canvas.parentElement.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
      canvas.parentElement.addEventListener('pointerleave', function () { mx = -9999; my = -9999; });
      var running = true;
      function tick() {
        if (!running) return;
        if (document.hidden) { requestAnimationFrame(tick); return; }
        ctx.clearRect(0, 0, W, H);
        pts.forEach(function (p) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          var dx = p.x - mx, dy = p.y - my, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120 && d > 1) { p.x += (dx / d) * .6; p.y += (dy / d) * .6; }
          ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(14,124,123,.35)'; ctx.fill();
        });
        ctx.strokeStyle = 'rgba(14,124,123,.12)'; ctx.lineWidth = 1;
        for (var a = 0; a < pts.length; a++) for (var b = a + 1; b < pts.length; b++) {
          var ax = pts[a].x - pts[b].x, ay = pts[a].y - pts[b].y, ad = ax * ax + ay * ay;
          if (ad < 110 * 110) { ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke(); }
        }
        requestAnimationFrame(tick);
      }
      // Pause offscreen + print
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { running = en[0].isIntersecting; if (running) requestAnimationFrame(tick); }).observe(canvas);
      }
      requestAnimationFrame(tick);
      window.addEventListener('beforeprint', function () { running = false; });
    }
  } catch (e) {}

  // Magnetic buttons (subtle, pointer:fine only)
  try {
    if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.btn').forEach(function (btn) {
        btn.addEventListener('pointermove', function (e) {
          var r = btn.getBoundingClientRect();
          var x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height;
          btn.style.transform = 'translate(' + (x * 6).toFixed(1) + 'px,' + (y * 6).toFixed(1) + 'px)';
        });
        btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
      });
    }
  } catch (e) {}

  // Click-to-zoom lightbox for evidence photos
  var box = document.getElementById("lightbox");
  var boxImg = box ? box.querySelector("img") : null;
  if (box && boxImg) {
    document.querySelectorAll("figure img").forEach(function (img) {
      img.addEventListener("click", function () {
        if (!img.currentSrc && !img.src) return;
        boxImg.src = img.currentSrc || img.src;
        boxImg.alt = img.alt || "Evidence photo enlarged";
        box.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });
    box.addEventListener("click", function () {
      box.classList.remove("open");
      document.body.style.overflow = "";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        box.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }
})();
