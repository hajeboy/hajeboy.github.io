(function () {
  "use strict";

  // ----- Cursor glow effect -----
  var cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow) {
    document.body.addEventListener("mousemove", function (e) {
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
      cursorGlow.style.opacity = "1";
    });
    document.body.addEventListener("mouseleave", function () {
      cursorGlow.style.opacity = "0";
    });
  }

  // ----- Scroll-triggered section animation -----
  var sections = document.querySelectorAll(".section");
  var observerOptions = {
    root: null,
    rootMargin: "0px 0px -80px 0px",
    threshold: 0.15
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
      }
    });
  }, observerOptions);

  sections.forEach(function (section) {
    observer.observe(section);
  });

  // ----- Active nav link on scroll -----
  var navLinks = document.querySelectorAll(".nav-link");
  var sectionIds = ["intro", "skills", "experience", "growth"];

  function updateActiveNav() {
    var scrollY = window.scrollY;
    var viewportHeight = window.innerHeight * 0.4;

    var current = "intro";
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        var top = el.getBoundingClientRect().top + scrollY;
        if (scrollY >= top - viewportHeight) {
          current = id;
        }
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === "#" + current) {
        link.style.color = "var(--accent)";
      } else {
        link.style.color = "";
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav();

  // ----- Hero CTA smooth scroll -----
  var heroCta = document.querySelector('.hero-cta');
  if (heroCta) {
    heroCta.addEventListener("click", function (e) {
      var target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // ----- Nav link smooth scroll -----
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (href && href.startsWith("#")) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
})();
