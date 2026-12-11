(function () {
  document.documentElement.classList.add("js");

  /* Footer year */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* Nav: solid background after scrolling past the top */
  var nav = document.getElementById("nav");
  function onScroll() { nav.classList.toggle("is-solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  /* Scroll reveal */
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    shots.forEach(function (s) { io.observe(s); });
  } else {
    shots.forEach(function (s) { s.classList.add("is-in"); });
  }

  /* Lightbox */
  var lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML =
    '<button class="lb__close" aria-label="Close">&times;</button>' +
    '<button class="lb__prev" aria-label="Previous">&#8249;</button>' +
    '<img class="lb__img" alt="">' +
    '<button class="lb__next" aria-label="Next">&#8250;</button>' +
    '<span class="lb__count"></span>';
  document.body.appendChild(lb);

  var lbImg = lb.querySelector(".lb__img");
  var lbCount = lb.querySelector(".lb__count");
  var current = 0;

  function show(i) {
    current = (i + shots.length) % shots.length;
    var img = shots[current].querySelector("img");
    lbImg.src = shots[current].getAttribute("href");
    lbImg.alt = img ? img.alt : "";
    lbCount.textContent = (current + 1) + " / " + shots.length;
  }
  function open(i) { show(i); lb.classList.add("is-open"); document.body.style.overflow = "hidden"; }
  function close() { lb.classList.remove("is-open"); document.body.style.overflow = ""; }

  shots.forEach(function (s, i) {
    s.addEventListener("click", function (e) { e.preventDefault(); open(i); });
  });

  lb.querySelector(".lb__close").addEventListener("click", close);
  lb.querySelector(".lb__prev").addEventListener("click", function () { show(current - 1); });
  lb.querySelector(".lb__next").addEventListener("click", function () { show(current + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  /* Swipe on touch devices */
  var startX = null;
  lb.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
