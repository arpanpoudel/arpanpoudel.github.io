(function () {
  "use strict";
  var root = document.documentElement;

  // Theme toggle: an explicit choice is stored; otherwise follow the OS.
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Mobile navigation
  var navBtn = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navBtn && nav) {
    navBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navBtn.setAttribute("aria-expanded", String(open));
      navBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  // Header shadow once the page scrolls
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Reveal-on-scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Generic filter bar: buttons toggle visibility of items
  function setupFilter(buttons, items, match, emptyNote, groups) {
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        var shown = 0;
        items.forEach(function (item) {
          var ok = match(btn, item);
          item.hidden = !ok;
          if (ok) shown++;
        });
        if (groups) groups.forEach(function (g) { g.hidden = !g.querySelector(".pub:not([hidden])"); });
        if (emptyNote) emptyNote.hidden = shown > 0;
      });
    });
  }

  var projButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  if (projButtons.length) {
    setupFilter(
      projButtons,
      Array.prototype.slice.call(document.querySelectorAll("#project-grid .project-card")),
      function (btn, item) {
        var f = btn.getAttribute("data-filter");
        return f === "*" || (item.getAttribute("data-tags") || "").split("|").indexOf(f) !== -1;
      },
      document.querySelector(".empty-note")
    );
  }

  var pubButtons = Array.prototype.slice.call(document.querySelectorAll("[data-pub-filter]"));
  if (pubButtons.length) {
    setupFilter(
      pubButtons,
      Array.prototype.slice.call(document.querySelectorAll(".pub")),
      function (btn, item) {
        var f = btn.getAttribute("data-pub-filter");
        return f === "*" || item.getAttribute("data-type") === f;
      },
      null,
      Array.prototype.slice.call(document.querySelectorAll(".pub-group"))
    );
  }

  // Copy BibTeX
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.parentNode.querySelector("code");
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent).then(function () {
        var html = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
        setTimeout(function () { btn.innerHTML = html; }, 1600);
      });
    });
  });
})();
