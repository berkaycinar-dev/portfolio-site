/* Fade-in on scroll for cards and sections. Loaded last, after the content is rendered. */
(function () {
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (e) {
    e.forEach(function (x) {
      if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); }
    });
  }, { threshold: .06 });
  document.querySelectorAll(".block,.proj,.exp,.post,.col").forEach(function (el) {
    el.classList.add("rv");
    io.observe(el);
  });
})();
