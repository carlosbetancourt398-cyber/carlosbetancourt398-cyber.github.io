/* Renders the page from the content/*.js files and handles the
   EN / ES language switch. You normally don't need to edit this file. */
(function () {
  "use strict";
  var CONTENT = window.CONTENT || {};
  var LANGS = Object.keys(CONTENT).filter(function (k) { return CONTENT[k].site; });
  var DEFAULT_LANG = "en";
  var S = {}, P = [];
  var galleries = [];
  var firstRender = true;

  /* ---------- helpers ---------- */
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S);
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function has(v) { return Array.isArray(v) ? v.length > 0 : !!v; }
  function pad(n) { return String(n).padStart(2, "0"); }

  /* ---------- language choice: ?lang= → saved choice → browser → default ---------- */
  function pickLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && CONTENT[q]) return q;
    try { var saved = localStorage.getItem("lang"); if (saved && CONTENT[saved]) return saved; } catch (e) {}
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (CONTENT[nav]) return nav;
    return CONTENT[DEFAULT_LANG] ? DEFAULT_LANG : LANGS[0];
  }

  /* ---------- project block ---------- */
  function list(items) {
    return "<ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
  }

  function renderProject(p, idx) {
    var L = (S.work && S.work.labels) || {};
    var g = p.gallery || [];
    galleries[idx] = g;
    var h = [];
    h.push('<article class="project" id="project-' + esc(p.id) + '">');

    h.push('<header class="project__head reveal">');
    if (p.fictionalNote) h.push('<p class="tag">' + esc(p.fictionalNote) + "</p>");
    h.push('<h3 class="project__title">' + esc(p.title) + "</h3>");
    if (p.summary) h.push('<p class="project__summary">' + esc(p.summary) + "</p>");
    h.push('<dl class="meta">');
    if (p.sector) h.push("<div><dt>" + esc(L.sector) + "</dt><dd>" + esc(p.sector) + "</dd></div>");
    if (has(p.tools)) h.push("<div><dt>" + esc(L.tools) + "</dt><dd>" + p.tools.map(esc).join(" · ") + "</dd></div>");
    if (p.period) h.push("<div><dt>" + esc(L.period) + "</dt><dd>" + esc(p.period) + "</dd></div>");
    if (p.role) h.push("<div><dt>" + esc(L.role) + "</dt><dd>" + esc(p.role) + "</dd></div>");
    h.push("</dl></header>");

    if (p.question || p.context) {
      h.push('<div class="project__brief">');
      if (p.question) h.push('<div class="question reveal"><p class="kicker">' + esc(L.question) + '</p><p class="question__text">' + esc(p.question) + "</p></div>");
      if (p.context) h.push('<div class="context reveal"><p class="kicker">' + esc(L.context) + "</p><p>" + esc(p.context) + "</p></div>");
      h.push("</div>");
    }

    if (g.length) {
      h.push('<div class="block"><div class="block__head reveal"><h4 class="kicker">' + esc(L.gallery) + '</h4><span class="hint">' + esc(L.galleryHint) + "</span></div>");
      h.push('<div class="gallery">');
      g.forEach(function (img, i) {
        h.push('<figure class="gallery__item reveal' + (i === 0 ? " gallery__item--lead" : "") + '">' +
          '<button type="button" class="frame" data-gallery="' + idx + '" data-index="' + i + '" aria-label="' + esc(img.title) + " — " + esc(S.ui.enlarge) + '">' +
          '<img src="' + esc(i === 0 ? img.src : (img.thumb || img.src)) + '"' +
          (i === 0 && img.thumb ? ' srcset="' + esc(img.thumb) + " 900w, " + esc(img.src) + ' 1800w" sizes="(min-width: 900px) 70vw, 100vw"' : "") +
          ' width="' + (img.w || 1600) + '" height="' + (img.h || 900) + '" loading="lazy" decoding="async" alt="' + esc(img.title + ": " + img.caption) + '">' +
          "</button>" +
          '<figcaption><span class="gallery__num">' + pad(i + 1) + "</span> <strong>" + esc(img.title) + "</strong>" +
          (i === 0 ? " — " + esc(img.caption) : "") + "</figcaption></figure>");
      });
      h.push("</div></div>");
    }

    if (has(p.snapshot)) {
      h.push('<div class="snapshot reveal" role="group" aria-label="' + esc(L.snapshot) + '">');
      p.snapshot.forEach(function (s) {
        h.push('<div class="snapshot__item"><span class="snapshot__value">' + esc(s.value) + '</span><span class="snapshot__label">' + esc(s.label) + "</span></div>");
      });
      h.push("</div>");
    }

    if (has(p.findings)) {
      h.push('<div class="block"><div class="block__head reveal"><h4 class="kicker">' + esc(L.findings) + "</h4></div><div class=\"findings\">");
      p.findings.forEach(function (f) {
        h.push('<div class="finding reveal"><p class="finding__figure">' + esc(f.figure) + '</p><p class="finding__label">' + esc(f.label) + '</p><p class="finding__text">' + esc(f.text) + "</p></div>");
      });
      h.push("</div></div>");
    }

    if (has(p.recommendations)) {
      h.push('<div class="block"><div class="block__head reveal"><h4 class="kicker">' + esc(L.recommendations) + '</h4></div><ol class="recs">');
      p.recommendations.forEach(function (r) {
        h.push('<li class="reveal"><p class="recs__title">' + esc(r.title) + "</p><p>" + esc(r.text) + "</p></li>");
      });
      h.push("</ol></div>");
    }

    if (p.data || has(p.process)) {
      h.push('<div class="block"><div class="block__head reveal"><h4 class="kicker">' + esc(L.process) + "</h4></div>");
      if (p.data) {
        h.push('<dl class="data reveal">');
        [["dataSource", "source"], ["dataPeriod", "period"], ["dataSize", "size"], ["dataCurrency", "currency"]].forEach(function (k) {
          if (p.data[k[1]]) h.push("<div><dt>" + esc(L[k[0]]) + "</dt><dd>" + esc(p.data[k[1]]) + "</dd></div>");
        });
        h.push("</dl>");
      }
      if (has(p.process)) {
        h.push('<div class="process">');
        p.process.forEach(function (st, i) {
          h.push('<div class="process__card reveal"><p class="process__step">' + pad(i + 1) + " · " + esc(st.tool || "") + '</p><h5 class="process__name">' + esc(st.name) + "</h5>");
          if (has(st.items)) h.push(list(st.items));
          if (has(st.code)) h.push('<pre class="code"><code>' + st.code.map(esc).join("\n\n") + "</code></pre>");
          h.push("</div>");
        });
        h.push("</div>");
      }
      h.push("</div>");
    }

    if (p.links && p.links.embed) {
      h.push('<div class="block"><div class="block__head reveal"><h4 class="kicker">' + esc(L.liveReport) + "</h4></div>" +
        '<div class="embed reveal"><iframe title="' + esc(p.title) + '" src="' + esc(p.links.embed) + '" loading="lazy" allowfullscreen></iframe></div></div>');
    }

    h.push('<div class="project__foot reveal">');
    if (p.links && (p.links.pdf || p.links.pbix)) {
      h.push('<div class="project__actions">');
      if (p.links.pdf) h.push('<a class="btn btn--primary" href="' + esc(p.links.pdf) + '" target="_blank" rel="noopener">' + esc(L.viewPdf) + "</a>");
      if (p.links.pbix) h.push('<a class="btn btn--ghost" href="' + esc(p.links.pbix) + '" download>' + esc(L.downloadPbix) + "</a>");
      h.push("</div>");
    }
    if (p.teamNote) h.push('<p class="team-note"><span class="kicker">' + esc(L.teamNote) + "</span>" + esc(p.teamNote) + "</p>");
    h.push("</div></article>");
    return h.join("");
  }

  /* ---------- full render for one language ---------- */
  function render(lang) {
    S = CONTENT[lang].site;
    P = CONTENT[lang].projects || [];
    galleries = [];

    document.documentElement.lang = S.lang || lang;
    if (S.meta) {
      document.title = S.meta.title;
      var d = $('meta[name="description"]'); if (d) d.setAttribute("content", S.meta.description);
    }

    $all("[data-text]").forEach(function (el) {
      var v = get(el.getAttribute("data-text"));
      if (v != null) el.textContent = v;
    });
    $all("[data-aria]").forEach(function (el) {
      var v = get(el.getAttribute("data-aria"));
      if (v != null) el.setAttribute("aria-label", v);
    });

    var person = S.person || {};
    $("#hero-focus").innerHTML = (person.focus || []).map(function (f) {
      return "<span>" + esc(f) + "</span>";
    }).join('<span class="dot" aria-hidden="true">·</span>');
    $("#cv-link").href = person.cv;
    $("#hero-linkedin").href = person.linkedin;
    $("#contact-email").href = "mailto:" + person.email;
    $("#contact-email").textContent = person.email;
    $("#contact-linkedin").href = person.linkedin;

    $("#nav-menu").innerHTML = (S.nav || []).map(function (n) {
      return '<li><a href="' + esc(n.href) + '">' + esc(n.label) + "</a></li>";
    }).join("");

    $("#projects").innerHTML = P.map(renderProject).join('<hr class="rule">');

    var ex = (S.process && S.process.exampleLabel) || "";
    $("#steps").innerHTML = ((S.process && S.process.steps) || []).map(function (s, i) {
      return '<li class="step reveal"><span class="step__num">' + pad(i + 1) + '</span><h3 class="step__name">' + esc(s.name) +
        '</h3><p class="step__text">' + esc(s.text) + "</p>" +
        (s.example ? '<p class="step__example"><span class="step__ex">' + esc(ex) + "</span> " + esc(s.example) + "</p>" : "") + "</li>";
    }).join("");

    var scaleLabel = (S.skills && S.skills.scaleLabel) || "";
    $("#skills-grid").innerHTML = ((S.skills && S.skills.groups) || []).map(function (g) {
      var body = "";
      if (has(g.items)) {
        body += '<ul class="levels">' + g.items.map(function (it) {
          var bars = "";
          for (var i = 1; i <= 5; i++) bars += '<span class="' + (i <= it.score ? "on" : "") + '"></span>';
          return '<li><div class="levels__row"><span class="levels__name">' + esc(it.name) + '</span><span class="levels__level">' + esc(it.level) +
            '</span></div><div class="levels__bar" role="img" aria-label="' + esc(it.level) + ", " + it.score + " " + esc(scaleLabel) + '">' + bars + "</div></li>";
        }).join("") + "</ul>";
      }
      if (has(g.tags)) body += '<ul class="tags">' + g.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
      return '<div class="skill-group reveal"><h3 class="kicker">' + esc(g.name) + "</h3>" + body + "</div>";
    }).join("");

    var about = S.about || {};
    $("#about-text").innerHTML = (about.paragraphs || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
    $("#about-facts").innerHTML = (about.facts || []).map(function (f) {
      return "<div><dt>" + esc(f.label) + "</dt><dd>" + esc(f.value) + (f.extra ? "<span>" + esc(f.extra) + "</span>" : "") + "</dd></div>";
    }).join("");

    $all(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });

    setupReveal(!firstRender);
    firstRender = false;
  }

  /* ---------- language switch (built from the available content files) ---------- */
  var switcher = $("#lang-switch");
  switcher.innerHTML = LANGS.map(function (l) {
    return '<button type="button" data-lang="' + l + '" lang="' + l + '" title="' + esc(CONTENT[l].site.langName || l) + '">' + l.toUpperCase() + "</button>";
  }).join("");
  switcher.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-lang]");
    if (!b) return;
    var lang = b.getAttribute("data-lang");
    try { localStorage.setItem("lang", lang); } catch (err) {}
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url.pathname + url.search + url.hash);
    render(lang);
  });

  /* ---------- nav (mobile menu) ---------- */
  var menu = $("#nav-menu");
  var toggle = $(".nav__toggle");
  function closeMenu() { toggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); }
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    document.body.classList.toggle("menu-open", !open);
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  var header = $(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 12); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $("#year").textContent = new Date().getFullYear();

  /* ---------- copy email ---------- */
  var copyBtn = $("#copy-email");
  copyBtn.addEventListener("click", function () {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(S.person.email).then(function () {
      copyBtn.textContent = S.contact.copied;
      setTimeout(function () { copyBtn.textContent = S.contact.copy; }, 1800);
    });
  });

  /* ---------- lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lb-img"), lbCap = $("#lb-caption");
  var current = { g: 0, i: 0 }, lastFocus = null;

  function show() {
    var items = galleries[current.g], it = items[current.i];
    lbImg.style.opacity = "0";
    lbImg.onload = function () { lbImg.style.opacity = "1"; };
    lbImg.src = it.src;
    if (lbImg.complete) lbImg.style.opacity = "1";
    new Image().src = items[(current.i + 1) % items.length].src;
    lbImg.alt = it.title + ": " + it.caption;
    lbCap.innerHTML = "<strong>" + esc(it.title) + "</strong> — " + esc(it.caption) +
      ' <span class="lightbox__count">' + (current.i + 1) + " " + esc(S.lightbox.of) + " " + items.length + "</span>";
    var many = items.length > 1;
    $("#lb-prev").hidden = !many; $("#lb-next").hidden = !many;
  }
  function open(g, i) {
    current = { g: g, i: i };
    lastFocus = document.activeElement;
    show();
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    $("#lb-close").focus();
  }
  function close() {
    lb.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    lb.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    var n = galleries[current.g].length;
    current.i = (current.i + d + n) % n;
    show();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-gallery]");
    if (b) open(+b.getAttribute("data-gallery"), +b.getAttribute("data-index"));
  });
  $("#lb-close").addEventListener("click", close);
  $("#lb-prev").addEventListener("click", function () { step(-1); });
  $("#lb-next").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") {
      var f = $all("button:not([hidden])", lb);
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var touchX = null;
  lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ---------- reveal on scroll ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io = (!reduce && "IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;

  function setupReveal(showAll) {
    $all(".reveal:not(.is-visible)").forEach(function (el) {
      // After a language switch, show everything at once (no re-animation)
      if (showAll || !io) el.classList.add("is-visible");
      else io.observe(el);
    });
  }

  render(pickLang());
  document.documentElement.classList.add("js-ready");
})();
