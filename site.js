// Small helpers for the whole site. No dependencies.
(function () {
  // Looping clips play only while they are on screen.
  function videos(root) {
    var list = Array.prototype.slice.call((root || document).querySelectorAll("video[data-auto]"));
    if (!list.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      list.forEach(function (v) { v.controls = true; });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { var p = en.target.play(); if (p && p.catch) p.catch(function () {}); }
        else en.target.pause();
      });
    }, { threshold: 0.25 });
    list.forEach(function (v) { io.observe(v); });
  }
  videos();

  // Only when the site is shown inside another page's frame (a preview):
  // open the site's own pages in place instead of navigating the frame.
  var framed = false;
  try { framed = window.self !== window.top; } catch (err) { framed = true; }
  if (!framed || !window.fetch || !window.DOMParser) return;
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a || ev.defaultPrevented) return;
    var href = a.getAttribute("href");
    if (!/^[a-z0-9-]+\.html$/i.test(href)) return;
    ev.preventDefault();
    fetch(href).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (text) {
      var doc = new DOMParser().parseFromString(text, "text/html");
      var next = doc.querySelector("main"), here = document.querySelector("main");
      if (!next || !here) throw new Error("no main");
      here.className = next.className;
      here.innerHTML = next.innerHTML;
      document.title = doc.title;
      window.scrollTo(0, 0);
      videos(here);
    }).catch(function () { window.location.href = href; });
  });
})();
