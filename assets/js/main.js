/* =====================================================================
   YUNA MATSUBARA — Portfolio interactions
   ===================================================================== */
(function () {
  "use strict";
  var root = document.getElementById("yuna-site");
  if (!root) return;

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = !window.matchMedia || window.matchMedia("(hover: hover)").matches;

  /* ---------- scroll reveal ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.style.opacity = "1";
        e.target.style.transform = "none";
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  root.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });

  // safety fallback: never leave the page blank if IO doesn't fire
  setTimeout(function () {
    root.querySelectorAll("[data-reveal]").forEach(function (el) {
      if (getComputedStyle(el).opacity !== "1") {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
    });
  }, 1600);

  /* ---------- nav active state ---------- */
  var navMap = {};
  root.querySelectorAll("#nav a[data-nav]").forEach(function (a) {
    navMap[a.getAttribute("data-nav")] = a;
  });
  var current = null;
  function setActive(id) {
    if (id === current || !navMap[id]) return;
    current = id;
    Object.keys(navMap).forEach(function (k) { navMap[k].removeAttribute("data-active"); });
    navMap[id].setAttribute("data-active", "true");
  }
  var so = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) setActive(e.target.getAttribute("data-section"));
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  root.querySelectorAll("section[data-section]").forEach(function (s) { so.observe(s); });

  /* ---------- scroll progress + parallax ---------- */
  var bar = document.getElementById("scroll-progress");
  var blobs = Array.prototype.slice.call(document.querySelectorAll(".blob"));
  var heroPhoto = root.querySelector("#hero .hero-photo");
  var ticking = false;
  function onScroll() {
    var st = window.pageYOffset || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? (st / h) * 100 : 0) + "%";
    if (!reduceMotion) {
      blobs.forEach(function (b, i) {
        var f = (i + 1) * 0.04;
        b.style.transform = "translate3d(0," + (st * f) + "px,0)";
      });
      if (heroPhoto) heroPhoto.style.transform = "translate3d(0," + (st * 0.12) + "px,0)";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- count-up stats ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix")
      ? '<span style="font-size:.4em;color:#cf6f9c;">' + el.getAttribute("data-suffix") + "</span>"
      : "";
    if (reduceMotion) { el.innerHTML = target + suffix; return; }
    var dur = 1500, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = Math.round(target * eased) + suffix;
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  var statObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { countUp(e.target); statObs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  root.querySelectorAll(".stat").forEach(function (el) { statObs.observe(el); });

  /* ---------- card tilt + spotlight ---------- */
  if (canHover && !reduceMotion) {
    var cards = root.querySelectorAll(
      "#strengths div[data-reveal], #activities div[data-reveal], .sns-card"
    );
    cards.forEach(function (card) {
      card.addEventListener("mousemove", function (ev) {
        var r = card.getBoundingClientRect();
        var x = ev.clientX - r.left, y = ev.clientY - r.top;
        card.style.setProperty("--mx", x + "px");
        card.style.setProperty("--my", y + "px");
        var rx = ((y / r.height) - 0.5) * -6;
        var ry = ((x / r.width) - 0.5) * 6;
        card.style.transform =
          "perspective(800px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-6px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });

    /* ---------- magnetic LINE button ---------- */
    var magnet = root.querySelector(".line-btn");
    if (magnet) {
      magnet.addEventListener("mousemove", function (ev) {
        var r = magnet.getBoundingClientRect();
        var mx = ev.clientX - r.left - r.width / 2;
        var my = ev.clientY - r.top - r.height / 2;
        magnet.style.transform =
          "translate(" + mx * 0.25 + "px," + (my * 0.25 - 2) + "px) scale(1.04)";
      });
      magnet.addEventListener("mouseleave", function () { magnet.style.transform = ""; });
    }

    /* ---------- cursor glow ---------- */
    var glow = document.createElement("div");
    glow.id = "cursor-glow";
    document.body.appendChild(glow);
    var gx = 0, gy = 0, cx = 0, cy = 0, raf;
    function loop() {
      cx += (gx - cx) * 0.15;
      cy += (gy - cy) * 0.15;
      glow.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      raf = window.requestAnimationFrame(loop);
    }
    window.addEventListener("mousemove", function (ev) {
      gx = ev.clientX; gy = ev.clientY;
      glow.style.opacity = "1";
      if (!raf) loop();
    }, { passive: true });
    window.addEventListener("mouseout", function (e) {
      if (!e.relatedTarget) glow.style.opacity = "0";
    });
  }
})();
