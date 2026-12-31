/* MXSG homepage 2027 loader. Embed: <div id="mxsg-root"></div><script src=".../site2027/loader.js"></script> */
(function () {
  "use strict";
  if (window.__mxsgLoader) return;
  window.__mxsgLoader = true;
  var d = document, me = d.currentScript;
  if (!me) { var all = d.getElementsByTagName("script"); for (var i = all.length - 1; i >= 0; i--) if (/site2027[\w-]*\/loader\.js/.test(all[i].src)) { me = all[i]; break; } }
  var BASE = me.src.replace(/loader\.js(\?.*)?$/, "");
  window.__mxsgBase = BASE; // mxsg.js loads data/ files relative to the bundle
  var V = "";
  var root = d.getElementById("mxsg-root");
  if (!root) { root = d.createElement("div"); root.id = "mxsg-root"; me.parentNode.insertBefore(root, me); }
  var html = d.documentElement, head = d.head || d.getElementsByTagName("head")[0];
  html.classList.add("mxsg-on");

  // hide the theme header and footer right away, before the stylesheet arrives
  var pre = d.createElement("style");
  pre.id = "mxsg-pre";
  pre.textContent = "html.mxsg-on #header,html.mxsg-on header.header,html.mxsg-on .Header,html.mxsg-on #footer-sections,html.mxsg-on footer.Footer,html.mxsg-on .mx-sb,html.mxsg-on .mx-hdr,html.mxsg-on .mx-ftr,html.mxsg-on .header-announcement-bar-wrapper{display:none!important}html.mxsg-on body{padding-top:0!important}" +
    "#mxsg-root{display:block;min-height:100vh;background:#0A0F1C}";
  head.appendChild(pre);

  // structured data for search: who MXSG is (no phone, no street address)
  if (!d.getElementById("mxsg-ld")) {
    var ld = d.createElement("script");
    ld.type = "application/ld+json"; ld.id = "mxsg-ld";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://www.momentumxsg.com/#organization",
      "name": "MomentumX Strategy Group",
      "alternateName": "MXSG",
      "url": "https://www.momentumxsg.com",
      "email": "info@momentumxsg.com",
      "logo": "https://brief.momentumxsg.com/assets/img/MXSG_mark_refined.png",
      "image": "https://brief.momentumxsg.com/assets/img/MXSG_mark_refined.png",
      "description": "Practitioner-led intelligence firm providing travel risk intelligence, event intelligence, protective intelligence support for executive protection teams, and strategy and advisory.",
      "areaServed": { "@type": "Place", "name": "Worldwide" },
      "knowsAbout": ["Travel risk intelligence", "Event risk intelligence", "Protective intelligence", "Indicators and warnings", "Destination risk assessment"],
      "sameAs": ["https://www.linkedin.com/company/momentumxsg"]
    });
    head.appendChild(ld);
  }

  function link(rel, href, cross) {
    var l = d.createElement("link"); l.rel = rel; l.href = href; if (cross) l.crossOrigin = "anonymous"; head.appendChild(l); return l;
  }
  link("preconnect", "https://fonts.googleapis.com");
  link("preconnect", "https://fonts.gstatic.com", true);
  link("stylesheet", "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400&family=Inter:wght@400;500;600;800&display=swap");
  var css = link("stylesheet", BASE + "mxsg.css" + V);
  var pl = d.createElement("link"); pl.rel = "preload"; pl.as = "script"; pl.href = BASE + "mxsg.js" + V; head.appendChild(pl); // download in parallel with the markup
  var cssReady = new Promise(function (res) { css.onload = res; css.onerror = res; setTimeout(res, 4000); });

  // let the embed span the full page: clear the theme's padding, widths, grids and transforms above it
  function flatten() {
    for (var el = root.parentElement; el && el !== d.body && el !== html; el = el.parentElement) {
      var s = el.style, cs = getComputedStyle(el);
      ["padding", "margin", "min-height", "transform", "filter", "perspective", "contain", "will-change"].forEach(function (p) {
        s.setProperty(p, p === "margin" || p === "padding" || p === "min-height" ? "0" : (p === "will-change" ? "auto" : "none"), "important");
      });
      s.setProperty("max-width", "none", "important");
      s.setProperty("width", "auto", "important");
      s.setProperty("height", "auto", "important");
      s.setProperty("overflow", "visible", "important");
      if (/grid|flex/.test(cs.display)) s.setProperty("display", "block", "important");
      s.setProperty("grid-area", "auto", "important");
    }
  }

  var htmlReq = fetch(BASE + "mxsg.html" + V, { mode: "cors" }).then(function (r) {
    if (!r.ok) throw new Error("MXSG markup " + r.status);
    return r.text();
  });
  Promise.all([htmlReq, cssReady]).then(function (res) {
    root.innerHTML = res[0];
    flatten();
    var js = d.createElement("script");
    js.src = BASE + "mxsg.js" + V;
    js.onload = function () {
      var p = d.getElementById("mxsg-pre"); if (p) p.textContent = p.textContent.replace(/#mxsg-root\{[^}]*\}/, "");
      if (location.hash && location.hash.length > 1) {
        var t = d.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (t) setTimeout(function () { t.scrollIntoView({ block: "start" }); }, 60);
      }
    };
    d.body.appendChild(js);
  }).catch(function (e) {
    if (window.console) console.error(e);
    root.innerHTML = '<div style="padding:64px 24px;font:16px/1.6 Inter,Arial,sans-serif;color:#fff;background:#0A0F1C;text-align:center">' +
      'MomentumX Strategy Group. <a style="color:#5EC8FF" href="https://www.momentumxsg.com/contact">Contact us</a></div>';
  });
})();
