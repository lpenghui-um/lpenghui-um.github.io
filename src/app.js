/*
 * One-page homepage, rendered from content/home.js and content/publications.js.
 * No project subpages: everything a reader needs is on this page.
 */
(function () {
  "use strict";
  var S = window.SITE || {};
  var H = S.home;
  var PUBS = S.publications || [];
  var ILL = S.illustrations || {};
  var main = document.getElementById("main");

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Annotation overlay. Coordinates are in the media's own pixels (w × h),
  // so labels and arrows stay on the same spot at any display size.
  function notes(list, w, h) {
    if (!list || !list.length || !w || !h) return "";
    var hs = w * 0.011, svg = "", html = "";
    list.forEach(function (n) {
      if (n.line) {
        var x1 = n.line[0], y1 = n.line[1], x2 = n.line[2], y2 = n.line[3];
        var a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s2 = Math.sin(a);
        var bx = x2 - hs * c, by = y2 - hs * s2;
        svg += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '"/>' +
          '<polygon points="' + x2 + "," + y2 + " " + (bx - hs * 0.5 * s2).toFixed(1) + "," + (by + hs * 0.5 * c).toFixed(1) + " " +
          (bx + hs * 0.5 * s2).toFixed(1) + "," + (by - hs * 0.5 * c).toFixed(1) + '"/>';
      }
      html += '<span class="note ' + (n.anchor || "middle") + '" style="left:' + (100 * n.at[0] / w).toFixed(2) + "%;top:" + (100 * n.at[1] / h).toFixed(2) + '%">' + esc(n.text) + "</span>";
    });
    return '<div class="ann" aria-hidden="true"><svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none">' + svg + "</svg>" + html + "</div>";
  }

  function mediaItem(m, cls) {
    var cap = m.caption ? "<figcaption>" + esc(m.caption) + "</figcaption>" : "";
    var inner;
    if (m.type === "video") {
      inner = '<div class="vid"><video src="' + esc(m.src) + '"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : "") +
        (m.w && m.h ? ' width="' + m.w + '" height="' + m.h + '"' : "") +
        ' muted loop playsinline autoplay preload="metadata" aria-label="' + esc(m.caption || m.label || "Video") + '"></video>' +
        (m.label ? '<span class="tag">' + esc(m.label) + "</span>" : "") + notes(m.notes, m.w, m.h) + "</div>";
    } else if (m.type === "toggle") {
      inner = '<div class="toggle">' +
        '<img src="' + esc(m.a.src) + '" alt="Actuator ' + esc(m.a.label.toLowerCase()) + '" loading="lazy">' +
        '<img class="b" src="' + esc(m.b.src) + '" alt="Actuator ' + esc(m.b.label.toLowerCase()) + '" loading="lazy">' +
        '<span class="tag ta">' + esc(m.a.label) + '</span><span class="tag tb">' + esc(m.b.label) + "</span></div>";
    } else if (m.type === "slides") {
      inner = '<div class="slides n' + m.items.length + '" style="aspect-ratio:' + (m.w || 16) + '/' + (m.h || 9) + '">' +
        m.items.map(function (it, i) {
          return '<div class="slide s' + i + '"><div class="sbox" style="aspect-ratio:' + (it.w || m.w) + "/" + (it.h || m.h) + '">' +
            '<img src="' + esc(it.src) + '" alt="' + esc(it.alt) + '" loading="lazy">' +
            notes(it.notes, it.w, it.h) + '<span class="tag">' + esc(it.label) + "</span></div></div>";
        }).join("") + "</div>";
    } else if (m.type === "illustration") {
      if (!ILL[m.key]) return "";
      inner = '<div class="ill">' + ILL[m.key] + '<span class="tag">Illustration · photo coming</span></div>';
    } else {
      inner = '<img src="' + esc(m.src) + '" alt="' + esc(m.alt) + '" loading="lazy">';
    }
    return '<figure class="' + (cls || "") + '">' + inner + cap + "</figure>";
  }

  function numbers(list) {
    return '<ul class="nums">' + (list || []).map(function (n) {
      return "<li><b>" + esc(n[0]) + "</b><span>" + esc(n[1]) + "</span></li>";
    }).join("") + "</ul>";
  }

  function text(r) {
    return '<div class="r-text">' +
      '<p class="r-meta">' + r.meta.map(esc).join('<span class="dot">·</span>') + "</p>" +
      "<h3>" + esc(r.title) + "</h3>" +
      '<p class="r-what">' + esc(r.what) + "</p>" +
      '<p class="r-status">' + esc(r.status) + "</p>" +
      numbers(r.numbers) + "</div>";
  }

  function research() {
    return '<section id="research" class="sec"><h2 class="sec-title">Research</h2>' +
      H.research.map(function (r) {
        if (r.featured) {
          var side = r.photo
            ? '<figure class="f-photo"><img src="' + esc(r.photo.src) + '" alt="' + esc(r.photo.alt) + '" loading="lazy">' +
              (r.photo.caption ? "<figcaption>" + esc(r.photo.caption) + "</figcaption>" : "") + "</figure>"
            : '<div class="f-side">' + numbers(r.numbers) + "</div>";
          return '<article class="r r-featured' + (r.photo ? " has-photo" : "") + '" id="' + esc(r.id) + '">' +
            (r.media || []).map(function (m) { return mediaItem(m, "hero"); }).join("") +
            '<div class="f-body"><div class="f-main">' +
              '<p class="r-meta">' + r.meta.map(esc).join('<span class="dot">·</span>') + "</p>" +
              "<h3>" + esc(r.title) + '</h3><p class="r-what">' + esc(r.what) + "</p>" +
              '<p class="r-status">' + esc(r.status) + "</p>" +
              (r.photo ? numbers(r.numbers).replace('class="nums"', 'class="nums rowed"') : "") +
            "</div>" + side + "</div>" +
            (r.below || []).map(function (m) { return mediaItem(m, "hero below"); }).join("") +
            (r.strip ? '<div class="strip">' + r.strip.map(function (m) { return mediaItem(m, "thumb"); }).join("") + "</div>" : "") +
            (r.figure ? '<div class="figblock"><h4 class="fig-title">' + esc(r.figure.title) + "</h4>" +
              '<figure class="paperfig"><a class="plain" href="' + esc(r.figure.src) + '" target="_blank" rel="noopener">' +
              '<img src="' + esc(r.figure.src) + '" alt="' + esc(r.figure.alt) + '" width="' + r.figure.w + '" height="' + r.figure.h + '" loading="lazy"></a>' +
              "<figcaption>" + esc(r.figure.caption) + "</figcaption></figure></div>" : "") +
            "</article>";
        }
        return '<article class="r" id="' + esc(r.id) + '">' +
          mediaItem((r.media || [])[0] || {}, "side") + text(r) + "</article>";
      }).join("") +
      (H.earlier && H.earlier.length ? '<div class="earlier"><p class="label">Earlier projects</p><ul>' +
        H.earlier.map(function (e) {
          return "<li><b>" + esc(e.title) + '</b><span class="where">' + esc(e.where) + "</span>" +
            '<span class="tags">' + (e.tags || []).map(function (t) { return "<i>" + esc(t) + "</i>"; }).join("") + "</span></li>";
        }).join("") + "</ul></div>" : "") +
      "</section>";
  }

  var ICON = {
    circuit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h4l1.5-4 3 8 3-8 3 8L18 12h4"/></svg>',
    prompt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/></svg>',
    explain: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/></svg>',
    test: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>'
  };

  function toolsSection() {
    var t = H.tools;
    if (!t) return "";
    // Two videos side by side at equal height: column widths follow each clip's aspect ratio.
    var cols = (t.pair || []).map(function (m) { return ((m.w || 16) / (m.h || 9)).toFixed(3) + "fr"; }).join(" ");
    var pair = '<div class="pair" style="grid-template-columns:' + cols + '">' +
      (t.pair || []).map(function (m) { return mediaItem(m, "pair-item"); }).join("") + "</div>" +
      (t.pairNote ? '<p class="pair-note">' + esc(t.pairNote) + "</p>" : "");
    var phases = '<div class="phases" aria-label="How one tuning run proceeds">' +
      '<p class="label">One tuning run</p><ol>' +
      t.phases.map(function (ph) {
        var sq = "";
        for (var i = 0; i < ph.n; i++) sq += "<i></i>";
        if (ph.more) sq += '<i class="more"></i>';
        return '<li class="ph ph-' + esc(ph.key) + '"><span class="sq">' + sq + "</span>" +
          "<b>" + esc(ph.name) + "</b><span>" + esc(ph.detail) + "</span></li>";
      }).join("") + "</ol><p class=\"foot\">Each square is one physical test on the linkage.</p>" +
      (t.result ? '<figure class="result"><img src="' + esc(t.result.src) + '" alt="' + esc(t.result.alt) + '" width="' + t.result.w + '" height="' + t.result.h + '" loading="lazy">' +
        "<figcaption>" + esc(t.result.caption) + "</figcaption></figure>" : "") + "</div>";
    var ex = t.explainer, pr = t.prompting;
    var explainer = ex ? '<div class="card explainer"><p class="label">For students · explainer video</p>' +
      '<figure><video src="' + esc(ex.src) + '" poster="' + esc(ex.poster) + '" controls preload="none" playsinline width="1280" height="720" data-manual="1"></video></figure>' +
      "<h4>" + esc(ex.title) + '</h4><p class="muted">' + esc(ex.note) + "</p></div>" : "";
    var prompting = pr ? '<div class="card prompting"><p class="label">For students · lab exercises</p>' +
      "<h4>" + esc(pr.title) + '</h4><p class="muted">' + esc(pr.note) + "</p>" +
      '<ol class="flow">' + pr.steps.map(function (x) {
        return '<li><span class="ico">' + (ICON[x.key] || "") + "</span><b>" + esc(x.name) + "</b><span>" + esc(x.detail) + "</span></li>";
      }).join("") + "</ol>" +
      '<div class="code-pair">' +
        '<div class="code bad"><span>' + esc(pr.bad.label) + "</span><pre><code>" + esc(pr.bad.code) + "</code></pre></div>" +
        '<div class="code good"><span>' + esc(pr.good.label) + "</span><pre><code>" + esc(pr.good.code) + "</code></pre></div>" +
      "</div>" +
      '<p class="lesson">' + esc(pr.lesson) + "</p></div>" : "";
    var roles = (H.teaching || []).map(function (x) {
      return '<li><span class="when">' + esc(x.when) + "</span><span><b>" + esc(x.title) + "</b></span></li>";
    }).join("");
    var r = { meta: t.meta, title: t.title, what: t.what, numbers: t.numbers, status: t.status };
    return '<section id="tools" class="sec"><h2 class="sec-title">Teaching Tools</h2>' +
      '<article class="r r-featured r-tool">' + pair +
        '<div class="tool-head"><p class="r-meta">' + r.meta.map(esc).join('<span class="dot">·</span>') + "</p><h3>" + esc(r.title) + "</h3></div>" +
        '<div class="r-featured-body"><div class="r-text"><p class="r-what">' + esc(r.what) + '</p><p class="r-status">' + esc(r.status) + "</p>" +
          numbers(r.numbers) + "</div>" + phases + "</div>" +
        '<div class="for-students">' + explainer + prompting + "</div>" +
      "</article>" +
      (roles ? '<div class="roles"><span class="label">Teaching roles</span><ul class="rows">' + roles + "</ul></div>" : "") +
      "</section>";
  }

  function pubs() {
    var items = PUBS.map(function (o) {
      var authors = o.authors.map(function (a) {
        var n = esc(a.name) + (a.equal ? "*" : "");
        return a.self ? '<span class="self">' + n + "</span>" : n;
      }).join(", ");
      var where = o.type === "presentation" ? "EMBC 2026, poster" : [o.venue, o.status.label].filter(Boolean).join(", ");
      return '<li><p class="p-title">' + esc(o.title.charAt(0).toUpperCase() + o.title.slice(1)) + "</p>" +
        '<p class="muted">' + authors + '<span class="dot">·</span><i>' + esc(where) + "</i></p></li>";
    }).join("");
    return '<section id="publications" class="sec"><h2 class="sec-title">Publications</h2><ul class="pubs">' + items + "</ul>" +
      '<p class="foot">* equal contribution</p></section>';
  }

  function rows(id, title, list, a, b, c) {
    return '<section id="' + id + '" class="sec"><h2 class="sec-title">' + title + '</h2><ul class="rows">' +
      list.map(function (x) {
        return '<li><span class="when">' + esc(x[c]) + "</span><span><b>" + esc(x[a]) + "</b>" +
          (b && x[b] ? '<span class="muted"> · ' + esc(x[b]) + "</span>" : "") +
          (x.detail2 ? '<span class="muted line2">' + esc(x.detail2) + "</span>" : "") + "</span></li>";
      }).join("") + "</ul></section>";
  }

  function life() {
    var L = H.life;
    if (!L) return "";
    return '<section id="life-page" class="sec life-page"><p class="back"><a href="#top">Back to main page</a></p>' +
      '<h1 class="life-title">' + esc(L.title) + '</h1><div class="life">' +
      L.items.map(function (it) {
        return '<article class="life-item"><div class="life-photos n' + it.photos.length + '">' +
          it.photos.map(function (ph) {
            return '<figure><img src="' + esc(ph.src) + '" alt="' + esc(ph.alt) + '" loading="lazy">' +
              (ph.tag ? '<span class="tag">' + esc(ph.tag) + "</span>" : "") + "</figure>";
          }).join("") + '</div><div class="life-text"><h3>' + esc(it.name) + "</h3><p>" + esc(it.text) + "</p></div></article>";
      }).join("") + "</div></section>";
  }

  function render() {
    var links = '<a href="mailto:' + esc(H.email) + '">' + esc(H.email) + "</a>" +
      (H.cv ? '<a href="' + esc(H.cv) + '" target="_blank" rel="noopener">CV</a>' : "");
    main.innerHTML =
      '<header class="head' + (H.photo ? " with-photo" : "") + '" id="top"><div class="head-text">' +
        "<h1>" + esc(H.name) + (H.nameNative ? ' <span class="native" lang="zh">' + esc(H.nameNative) + "</span>" : "") + "</h1>" +
        '<p class="role">' + esc(H.role) + '<span class="dot">·</span>' + esc(H.degree) + "</p>" +
        '<p class="statement">' + esc(H.statement) + "</p>" +
        (H.epigraph ? '<figure class="epigraph"><blockquote><p class="zh" lang="zh">' + esc(H.epigraph.zh) + '</p><p class="en">' + esc(H.epigraph.en) + "</p></blockquote>" +
          "<figcaption>" + esc(H.epigraph.source) + "</figcaption></figure>" : "") +
        '<p class="links">' + links + "</p></div>" +
        (H.photo ? '<figure class="head-photo"><img src="' + esc(H.photo.src) + '" alt="' + esc(H.photo.alt) + '" width="900" height="1125"></figure>' : "") +
      "</header>" +
      research() + toolsSection() + pubs() +
      rows("education", "Education", H.education, "school", "detail", "when");
  }

  // Play videos only while on screen; respect reduced-motion by showing controls instead.
  function videos() {
    var list = Array.prototype.slice.call(document.querySelectorAll("video:not([data-manual])"));
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.forEach(function (v) {
      v.muted = true;
      if (reduce) { v.removeAttribute("autoplay"); v.pause(); v.controls = true; }
    });
    if (reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.15 });
    list.forEach(function (v) { io.observe(v); });
  }

  // Two views in one page: the main page, and "Outside the Lab", shown only at #life.
  var view = null;
  function show() {
    var isLife = location.hash === "#life";
    if (isLife) {
      if (view !== "life") { main.innerHTML = life(); view = "life"; }
      window.scrollTo(0, 0);
    } else if (view !== "home") {
      render(); videos(); view = "home";
      var el = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
      if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
    }
    document.body.classList.toggle("on-life", isLife);
  }
  var f = document.getElementById("footer");
  if (f) f.innerHTML = '<div class="foot-inner"><span>' + esc(H.name) + " · " + esc(H.email) + "</span></div>";
  window.addEventListener("hashchange", show);
  show();
})();
