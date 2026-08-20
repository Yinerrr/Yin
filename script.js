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
  var targets = Array.prototype.slice.call(document.querySelectorAll(".pub, .thread, .practice"));
  if (targets.length === 0 || !("IntersectionObserver" in window)) return;

  var revealObserver = new IntersectionObserver(
    function (observedEntries, obs) {
      observedEntries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target); // one-shot: settle once, then leave it alone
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
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if (sections.length === 0 || !("IntersectionObserver" in window)) return;

  var spy = new IntersectionObserver(
    function (observedEntries) {
      observedEntries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove("is-active"); });
        var link = linkByHash["#" + entry.target.id];
        if (link) link.classList.add("is-active");
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach(function (el) { spy.observe(el); });
})();
