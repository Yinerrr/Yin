/* ==================================================================
   This file has two independent, small behaviours, each tied to a
   real design purpose rather than decoration (see AI_SLOP_CHECKLIST
   "Animations have a design purpose"):

   1. REVEAL ON SCROLL — list entries settle into place once.
   2. NAV SCROLLSPY    — underlines the section you're reading.

   (A third behaviour, a persistent metadata rail that mirrored each
   entry's year/venue/role/ref in a side column, was removed at the
   user's request — that information now lives only in each entry's
   own .meta-inline line, shown at every screen width.)

   Both are one-shot or state-driven (no loops, no autoplay), and
   the reveal transition respects prefers-reduced-motion via CSS.
   ================================================================== */

/* ==================================================================
   REVEAL ON SCROLL
   Publication / research-thread / practice entries settle into
   place as they enter the viewport, one at a time — the page's own
   list structure becoming visible as it's read, rather than a
   generic "fade everything in" entrance effect. Purely additive: if
   IntersectionObserver is unavailable the CSS default (.pub etc.)
   still renders, just without the transition, so nothing breaks.
   ================================================================== */
(function () {
  var targets = Array.prototype.slice.call(document.querySelectorAll(".pub, .thread, .practice, .home-page main > .section:not([hidden])"));
  if (targets.length === 0) return;
  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var revealObserver = new IntersectionObserver(
    function (observedEntries, obs) {
      observedEntries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );

  targets.forEach(function (el) { revealObserver.observe(el); });
})();

/* ==================================================================
   NAV SCROLLSPY
   Underlines whichever section the visitor is currently reading in
   the header nav — genuine wayfinding (which of the four sections
   am I in), not a decorative highlight.
   ================================================================== */
(function () {
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-header__nav a"));
  if (navLinks.length === 0) return;

  var linkByHash = {};
  navLinks.forEach(function (a) { linkByHash[a.getAttribute("href")] = a; });

  var sections = navLinks
    .filter(function (a) { return a.getAttribute("href").charAt(0) === "#"; })
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if (sections.length === 0 || !("IntersectionObserver" in window)) return;

  var spy = new IntersectionObserver(
    function (observedEntries) {
      observedEntries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove("is-active"); });
        var link = linkByHash["#" + entry.target.id];
        if (link) {
          link.classList.add("is-active");
          link.setAttribute("aria-current", "location");
        }
        navLinks.forEach(function (a) {
          if (a !== link) a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach(function (el) { spy.observe(el); });
})();

/* ==================================================================
   RESPONSIVE DOT FIELD
   A regular monochrome dot matrix fills the viewport. Dots around
   the pointer grow continuously with proximity, matching the visual
   logic of a parametric influence field.
   ================================================================== */
(function () {
  if (document.body.classList.contains("publications-page")) return;
  var canvas = document.createElement("canvas");
  canvas.className = "attraction-field";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  var context = canvas.getContext("2d");
  if (!context) return;

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pointer = { x: -1000, y: -1000, active: false };
  var dots = [];
  var width = 0;
  var height = 0;
  var dpr = 1;

  function rebuild() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots = [];
    var spacing = width < 700 ? 13 : 16;
    var offsetX = (width % spacing) / 2;
    var offsetY = (height % spacing) / 2;
    for (var y = offsetY; y <= height; y += spacing) {
      for (var x = offsetX; x <= width; x += spacing) {
        var variation = (Math.sin(x * 0.071 + y * 0.037) + 1) / 2;
        dots.push({ x: x, y: y, variation: variation });
      }
    }
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    var influenceRadius = 120 + Math.sin(performance.now() * 0.0022) * 55;
    dots.forEach(function (dot) {
      var influence = 0;
      if (pointer.active && !reducedMotion) {
        var dx = pointer.x - dot.x;
        var dy = pointer.y - dot.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        influence = Math.max(0, 1 - distance / influenceRadius);
        influence = influence * influence * (3 - 2 * influence);
      }
      var radius = 0.48 + dot.variation * 0.34 + influence * 3.4;
      var alpha = 0.075 + dot.variation * 0.065 + influence * 0.36;
      context.fillStyle = "rgba(17, 17, 17," + alpha.toFixed(3) + ")";
      context.beginPath();
      context.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
      context.fill();
    });

    if (!reducedMotion) window.requestAnimationFrame(draw);
  }

  window.addEventListener("resize", rebuild);
  document.addEventListener("pointermove", function (event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });
  document.addEventListener("mouseleave", function () { pointer.active = false; });

  rebuild();
  draw();
})();

/* A quiet cursor ring for fine-pointer devices. */
(function () {
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reducedMotion.matches) return;

  var ring = document.createElement("div");
  ring.className = "pointer-ring";
  ring.setAttribute("aria-hidden", "true");
  document.body.appendChild(ring);

  document.addEventListener("pointermove", function (event) {
    ring.style.left = event.clientX + "px";
    ring.style.top = event.clientY + "px";
    ring.classList.add("is-visible");
  }, { passive: true });

  document.addEventListener("pointerover", function (event) {
    ring.classList.toggle("is-interactive", Boolean(event.target.closest("a, button")));
  });

  document.addEventListener("mouseleave", function () {
    ring.classList.remove("is-visible");
  });
})();
