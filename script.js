// Oisín O'Dowd Portfolio — Interactive Enhancements (Zero Dependencies)
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    root.classList.add("js");
  }

  // =========================================================================
  // 1. Theme Switcher (Dark Lab Mode default + Light Editorial toggle)
  // =========================================================================
  var themeBtn = document.getElementById("themeToggle");
  function applyTheme(theme) {
    if (theme === "light") {
      root.removeAttribute("data-theme");
      if (themeBtn) {
        themeBtn.setAttribute("aria-pressed", "false");
        themeBtn.setAttribute("aria-label", "Toggle dark mode");
      }
    } else {
      root.setAttribute("data-theme", "dark");
      if (themeBtn) {
        themeBtn.setAttribute("aria-pressed", "true");
        themeBtn.setAttribute("aria-label", "Toggle light mode");
      }
    }
  }
  try {
    var savedTheme = localStorage.getItem("portfolio-theme");
    applyTheme(savedTheme === "light" ? "light" : "dark");
  } catch (e) {
    applyTheme("dark");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {}
    });
  }

  // =========================================================================
  // 2. Mobile Nav Drawer
  // =========================================================================
  var navToggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("navList");
  function closeNav() {
    if (!navToggle || !navList) return;
    navList.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
  if (navToggle && navList) {
    navToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = navList.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navList.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeNav();
    });
    document.addEventListener("click", function (e) {
      if (navList.classList.contains("open") && !navList.contains(e.target) && e.target !== navToggle) {
        closeNav();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navList.classList.contains("open")) closeNav();
    });
  }

  // =========================================================================
  // 3. Scroll Progress & Active Section Spy
  // =========================================================================
  var progressEl = document.getElementById("scrollProgress");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var trackedIds = ["about", "values", "learning-from-others", "industry", "beyond", "development", "future"];
  var scrollTicking = false;

  var heroAuroraEl = document.querySelector(".hero-aurora");

  function updateScrollState() {
    scrollTicking = false;
    var max = root.scrollHeight - root.clientHeight;
    if (progressEl) {
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      progressEl.style.width = pct.toFixed(2) + "%";
    }
    if (heroAuroraEl && !reduceMotion && window.scrollY < 800) {
      heroAuroraEl.style.setProperty("--py", (window.scrollY * 0.14).toFixed(1) + "px");
    }
    var current = null;
    for (var i = 0; i < trackedIds.length; i++) {
      var el = document.getElementById(trackedIds[i]);
      if (el && el.getBoundingClientRect().top <= 160) {
        current = trackedIds[i];
      }
    }
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
    if (revealNodes && revealNodes.length) {
      revealNodes.forEach(function (node) {
        if (!node.classList.contains("in") && node.getBoundingClientRect().top <= window.innerHeight + 120) {
          node.classList.add("in");
        }
      });
    }
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollState);
      }
    },
    { passive: true }
  );
  updateScrollState();

  // =========================================================================
  // 4. Scroll Reveal + Count-Up Stats (Once-Only, Safe Fallback)
  // =========================================================================
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );
    revealNodes.forEach(function (node) {
      if (node.getBoundingClientRect().top <= window.innerHeight + 120) {
        node.classList.add("in");
      } else {
        revealIO.observe(node);
      }
    });
    window.addEventListener("hashchange", updateScrollState);
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add("in");
    });
  }

  var countEls = Array.prototype.slice.call(document.querySelectorAll("[data-countup]"));
  if (!reduceMotion && "IntersectionObserver" in window && countEls.length) {
    var countIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          countIO.unobserve(el);
          var target = parseInt(el.getAttribute("data-countup"), 10);
          if (!target) return;
          var start = performance.now();
          var dur = 650;
          function step(now) {
            var t = Math.min(1, (now - start) / dur);
            var eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.round(eased * target);
            if (t < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.2 }
    );
    countEls.forEach(function (el) {
      countIO.observe(el);
    });
  }

  // =========================================================================
  // 5. Hero Spotlight & Subtle Constellation Field (Desktop pointer:fine only)
  // =========================================================================
  var heroEl = document.querySelector(".hero");
  var canvas = document.getElementById("field-canvas");
  var isFinePointer = window.matchMedia("(pointer: fine)").matches;

  if (heroEl && isFinePointer && !reduceMotion) {
    heroEl.addEventListener("pointermove", function (e) {
      var r = heroEl.getBoundingClientRect();
      heroEl.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
      heroEl.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
    });

    // Interactive cursor spotlight sheen on cards
    document.querySelectorAll(".build-card, .value-card, .talk-card, .dev-card, .beyond-card, .stat-tile").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var cr = card.getBoundingClientRect();
        card.style.setProperty("--cx", (e.clientX - cr.left).toFixed(0) + "px");
        card.style.setProperty("--cy", (e.clientY - cr.top).toFixed(0) + "px");
      });
    });

    // Smooth magnetic pull on primary hero & contact CTAs via CSS vars (no :hover clash)
    document.querySelectorAll(".hero-actions .btn, .contact-actions .btn").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var br = btn.getBoundingClientRect();
        var dx = ((e.clientX - br.left) / br.width - 0.5) * 8;
        var dy = ((e.clientY - br.top) / br.height - 0.5) * 6;
        btn.style.setProperty("--tx", dx.toFixed(1) + "px");
        btn.style.setProperty("--ty", dy.toFixed(1) + "px");
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.removeProperty("--tx");
        btn.style.removeProperty("--ty");
      });
    });
  }

  if (canvas && isFinePointer && !reduceMotion) {
    try {
      var ctx = canvas.getContext("2d");
      var W = 0;
      var H = 0;
      var pts = [];
      var mx = -9999;
      var my = -9999;
      var running = true;

      function sizeCanvas() {
        var r = heroEl.getBoundingClientRect();
        W = canvas.width = Math.max(1, Math.floor(r.width));
        H = canvas.height = Math.max(1, Math.floor(r.height));
        pts = [];
        var n = Math.min(54, Math.max(20, Math.floor(W / 24)));
        for (var i = 0; i < n; i++) {
          pts.push({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28
          });
        }
      }

      sizeCanvas();
      window.addEventListener("resize", sizeCanvas);
      heroEl.addEventListener("pointermove", function (e) {
        var r = canvas.getBoundingClientRect();
        mx = e.clientX - r.left;
        my = e.clientY - r.top;
      });
      heroEl.addEventListener("pointerleave", function () {
        mx = -9999;
        my = -9999;
      });

      function tick() {
        if (!running) return;
        if (document.hidden) {
          requestAnimationFrame(tick);
          return;
        }
        ctx.clearRect(0, 0, W, H);
        var dark = root.getAttribute("data-theme") === "dark";
        var dotColor = dark ? "rgba(45, 212, 191, 0.34)" : "rgba(13, 115, 119, 0.28)";
        var lineColor = dark ? "rgba(45, 212, 191, 0.12)" : "rgba(13, 115, 119, 0.1)";

        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          var dx = p.x - mx;
          var dy = p.y - my;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110 && dist > 1) {
            p.x += (dx / dist) * 0.45;
            p.y += (dy / dist) * 0.45;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.fill();
        }

        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1;
        for (var a = 0; a < pts.length; a++) {
          for (var b = a + 1; b < pts.length; b++) {
            var ax = pts[a].x - pts[b].x;
            var ay = pts[a].y - pts[b].y;
            if (ax * ax + ay * ay < 115 * 115) {
              ctx.beginPath();
              ctx.moveTo(pts[a].x, pts[a].y);
              ctx.lineTo(pts[b].x, pts[b].y);
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(tick);
      }

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          var was = running;
          running = entries[0].isIntersecting;
          if (running && !was) requestAnimationFrame(tick);
        }).observe(canvas);
      }
      requestAnimationFrame(tick);
      window.addEventListener("beforeprint", function () {
        running = false;
      });
    } catch (e) {}
  }

  // =========================================================================
  // 6. Interactive Career Connect Gallery
  // =========================================================================
  var galleryRoot = document.querySelector("[data-gallery]");
  var galleryItems = [];
  var galleryIdx = 0;

  if (galleryRoot) {
    var stageImg = document.getElementById("galleryStageImg");
    var stageCap = document.getElementById("galleryStageCaption");
    var stageCounter = document.getElementById("galleryCounter");
    var prevBtn = document.getElementById("galleryPrev");
    var nextBtn = document.getElementById("galleryNext");
    var thumbBtns = Array.prototype.slice.call(galleryRoot.querySelectorAll(".gallery-thumb"));
    var sourceFigs = Array.prototype.slice.call(document.querySelectorAll("#galleryData figure"));

    galleryItems = sourceFigs.map(function (fig) {
      var im = fig.querySelector("img");
      var cap = fig.querySelector("figcaption");
      return {
        src: im ? im.getAttribute("src") : "",
        alt: im ? im.getAttribute("alt") : "",
        captionHTML: cap ? cap.innerHTML : "",
        captionText: cap ? cap.textContent : ""
      };
    });

    function setGallerySlide(idx) {
      if (!galleryItems.length) return;
      galleryIdx = (idx + galleryItems.length) % galleryItems.length;
      var item = galleryItems[galleryIdx];
      if (stageImg) {
        if (!reduceMotion && stageImg.getAttribute("src") !== item.src) {
          stageImg.classList.add("switching");
          setTimeout(function () {
            stageImg.src = item.src;
            stageImg.alt = item.alt;
            stageImg.classList.remove("switching");
          }, 120);
        } else {
          stageImg.src = item.src;
          stageImg.alt = item.alt;
        }
      }
      if (stageCap) stageCap.innerHTML = item.captionHTML;
      if (stageCounter) stageCounter.textContent = galleryIdx + 1 + " / " + galleryItems.length;
      thumbBtns.forEach(function (btn, i) {
        btn.classList.toggle("active", i === galleryIdx);
      });
    }

    thumbBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-index"), 10);
        if (!isNaN(idx)) setGallerySlide(idx);
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", function () { setGallerySlide(galleryIdx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { setGallerySlide(galleryIdx + 1); });
  }

  // =========================================================================
  // 7. Upgraded Lightbox (Prev/Next + Caption + Focus Restore)
  // =========================================================================
  var box = document.getElementById("lightbox");
  var boxImg = document.getElementById("lightboxImg");
  var boxCap = document.getElementById("lightboxCaption");
  var boxIdx = document.getElementById("lightboxIndex");
  var boxPrev = document.getElementById("lightboxPrev");
  var boxNext = document.getElementById("lightboxNext");
  var boxClose = document.getElementById("lightboxClose");

  if (box && boxImg) {
    var mediaItems = [];
    var currentMedia = 0;
    var lastFocused = null;

    // Collect standalone evidence figures (excluding hidden galleryData + thumbs)
    document.querySelectorAll("figure").forEach(function (fig) {
      if (fig.closest("#galleryData") || fig.classList.contains("empty")) return;
      var im = fig.querySelector("img");
      if (!im) return;
      var cap = fig.querySelector("figcaption");
      mediaItems.push({
        el: im,
        src: im.getAttribute("src"),
        alt: im.getAttribute("alt") || "",
        caption: cap ? cap.textContent.trim() : ""
      });
    });

    // Append all 6 Tines gallery items so stage click cycles through the full set
    var galleryStartIdx = mediaItems.length;
    galleryItems.forEach(function (g) {
      mediaItems.push({
        el: document.getElementById("galleryStageImg"),
        src: g.src,
        alt: g.alt,
        caption: g.captionText
      });
    });

    function showLightboxAt(idx) {
      if (!mediaItems.length) return;
      currentMedia = (idx + mediaItems.length) % mediaItems.length;
      var item = mediaItems[currentMedia];
      boxImg.src = item.src;
      boxImg.alt = item.alt;
      if (boxCap) boxCap.textContent = item.caption;
      if (boxIdx) boxIdx.textContent = currentMedia + 1 + " / " + mediaItems.length;
    }

    function openLightbox(idx) {
      lastFocused = document.activeElement;
      showLightboxAt(idx);
      box.classList.add("open");
      document.body.style.overflow = "hidden";
      if (boxClose) boxClose.focus();
    }

    function closeLightbox() {
      if (!box.classList.contains("open")) return;
      box.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    mediaItems.forEach(function (item, idx) {
      if (idx >= galleryStartIdx || !item.el) return;
      item.el.addEventListener("click", function () {
        openLightbox(idx);
      });
    });

    var stageClickEl = document.getElementById("galleryStageImg");
    if (stageClickEl) {
      stageClickEl.addEventListener("click", function () {
        openLightbox(galleryStartIdx + galleryIdx);
      });
    }

    if (boxPrev) boxPrev.addEventListener("click", function (e) { e.stopPropagation(); showLightboxAt(currentMedia - 1); });
    if (boxNext) boxNext.addEventListener("click", function (e) { e.stopPropagation(); showLightboxAt(currentMedia + 1); });
    if (boxClose) boxClose.addEventListener("click", closeLightbox);
    box.addEventListener("click", function (e) {
      if (e.target === box) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showLightboxAt(currentMedia - 1);
      else if (e.key === "ArrowRight") showLightboxAt(currentMedia + 1);
    });
  }

  // =========================================================================
  // 8. Copy Email + Toast Notification
  // =========================================================================
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2400);
  }

  var copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "oisinodowd22@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { showToast("Copied " + email + " to clipboard"); },
          function () { showToast("Email: " + email); }
        );
      } else {
        showToast("Email: " + email);
      }
    });
  }

  // =========================================================================
  // 9. On-Demand Rubric & Submission Checklist Drawer (?review=1 or Alt+R)
  // =========================================================================
  var drawer = document.getElementById("rubricDrawer");
  var openDrawerBtn = document.getElementById("rubricOpenBtn");
  var closeDrawerBtn = document.getElementById("rubricCloseBtn");
  var totalEl = document.getElementById("totalWords");
  var statusEl = document.getElementById("tickerStatus");
  var rubricListEl = document.getElementById("rubricSections");

  function countWords(el) {
    var text = el.innerText || el.textContent || "";
    var words = text.trim().split(/\s+/).filter(Boolean);
    return text.trim() ? words.length : 0;
  }

  function recount() {
    var targets = {
      about: { label: "1 · About me (20%)", range: [150, 250] },
      values: { label: "2 · Values (10%)", range: [250, 350] },
      "learning-from-others": { label: "3 · Learned from others (20%)", range: [450, 600] },
      industry: { label: "4 · Industry (10%)", range: [200, 300] },
      beyond: { label: "5 · Beyond classroom (15%)", range: [250, 350] },
      development: { label: "6 · Developed (15%)", range: [250, 350] },
      future: { label: "7 · Where next (10%)", range: [200, 300] }
    };
    var total = 0;
    if (rubricListEl) rubricListEl.innerHTML = "";

    Object.keys(targets).forEach(function (id) {
      var sec = document.getElementById(id);
      if (!sec) return;
      var sum = 0;
      sec.querySelectorAll(".reflect").forEach(function (p) {
        sum += countWords(p);
      });
      total += sum;

      if (rubricListEl) {
        var li = document.createElement("li");
        var meta = targets[id];
        var pill = document.createElement("span");
        pill.className = "rubric-pill";
        if (sum >= meta.range[0] && sum <= meta.range[1]) pill.classList.add("ok");
        else if (sum > meta.range[1]) pill.classList.add("over");
        pill.textContent = sum + " / " + meta.range[0] + "–" + meta.range[1];
        var nameSpan = document.createElement("span");
        nameSpan.textContent = meta.label;
        li.appendChild(nameSpan);
        li.appendChild(pill);
        rubricListEl.appendChild(li);
      }
    });

    if (totalEl) totalEl.textContent = total.toLocaleString();
    if (statusEl) {
      if (total < 1500) statusEl.textContent = (1500 - total) + " words below 1,500 target.";
      else if (total <= 2000) statusEl.textContent = "Within 1,500–2,000 word guideline.";
      else statusEl.textContent = total - 2000 + " words above 2,000 guideline (hidden from visitor UI).";
    }
  }

  var boxes = Array.prototype.slice.call(document.querySelectorAll("[data-check]"));
  var countEl = document.getElementById("checkCount");
  function updateCheck() {
    var done = boxes.filter(function (b) { return b.checked; }).length;
    if (countEl) countEl.textContent = done;
    try {
      localStorage.setItem("careerslab-checklist", JSON.stringify(boxes.map(function (b) { return b.checked; })));
    } catch (e) {}
  }
  try {
    var savedChecks = JSON.parse(localStorage.getItem("careerslab-checklist") || "[]");
    boxes.forEach(function (b, i) { if (savedChecks[i]) b.checked = true; });
  } catch (e) {}
  boxes.forEach(function (b) { b.addEventListener("change", updateCheck); });
  updateCheck();

  function toggleDrawer(force) {
    if (!drawer) return;
    var open = typeof force === "boolean" ? force : !drawer.classList.contains("open");
    if (open) recount();
    drawer.classList.toggle("open", open);
  }

  if (openDrawerBtn) openDrawerBtn.addEventListener("click", function () { toggleDrawer(); });
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", function () { toggleDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (e.altKey && (e.key === "r" || e.key === "R")) {
      e.preventDefault();
      toggleDrawer();
    }
  });
  if (window.location.search.indexOf("review=1") !== -1) {
    toggleDrawer(true);
  }
})();
