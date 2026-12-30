/* MXSG site chrome 2027. Adds the homepage header and footer to every page except the homepage embed.
   Loaded from Settings > Advanced > Code Injection (Header). Needs <html class="mxc-on"> (set by the inline snippet). */
(function () {
  "use strict";
  var d = document, html = d.documentElement;
  if (window.__mxcChrome) return;
  window.__mxcChrome = true;
  if (window.self !== window.top) { html.classList.remove("mxc-on"); return; }

  // neutralize the older page-chrome injection (html.mx-on rules) wherever it still lives
  function killOld() {
    if (!html.classList.contains("mxc-on") || d.getElementById("mxsg-root")) return;
    var st = d.querySelectorAll("style");
    for (var i = 0; i < st.length; i++) {
      var t = st[i].textContent || "";
      if (!st[i].closest(".mxp,.mx-share,.sqs-block-code") && (t.indexOf("html.mx-on") > -1 || t.indexOf(".mx-hdr") > -1) && t.indexOf("mxc-on") === -1) st[i].disabled = true;
    }
    if (html.classList.contains("mx-on")) html.classList.remove("mx-on");
  }
  killOld();
  if (window.MutationObserver) new MutationObserver(killOld).observe(html, { attributes: true, attributeFilter: ["class"] });
  d.addEventListener("DOMContentLoaded", killOld);
  window.addEventListener("load", killOld);

  var SITE = "https://www.momentumxsg.com";
  var LOGO = "https://cdn.jsdelivr.net/gh/MXSG26/mxsg26.github.io@b739eaf44070de132062bb9872bc6c94f9392b24/site2027/assets/logo_w.webp";
  var MARK = '<span class="x-mark" aria-hidden="true"><span class="x-mark__top">MOMENTUM<em>X</em></span><span class="x-mark__sub">STRATEGY GROUP</span></span>';

  var HEADER =
    '<div class="mxc mxc-hdr" id="mxc-hdr">' +
      '<header class="x-nav">' +
        '<div class="x-wrap x-nav__in">' +
          '<a class="x-brand" href="' + SITE + '/" aria-label="MomentumX Strategy Group, home">' +
            '<img src="' + LOGO + '" alt="" width="35" height="40" />' + MARK +
          '</a>' +
          '<button class="x-burger" type="button" aria-expanded="false" aria-controls="mxc-links" aria-label="Menu">' +
            '<svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M0 1h20M0 7h20M0 13h20" /></svg>' +
          '</button>' +
          '<nav class="x-links" id="mxc-links" aria-label="Main">' +
            '<a href="' + SITE + '/#services">Services</a>' +
            '<a href="' + SITE + '/#industries">Industries</a>' +
            '<a href="' + SITE + '/#approach">Approach</a>' +
            '<a href="' + SITE + '/desk" data-mxc-sec="desk">Intelligence Desk</a>' +
            '<a href="' + SITE + '/#about">About</a>' +
            '<a href="' + SITE + '/client-portal" data-mxc-sec="client-portal">Client Portal</a>' +
            '<a href="' + SITE + '/contact" data-mxc-sec="contact">Contact</a>' +
          '</nav>' +
          '<a class="x-btn x-btn--blue x-nav__cta" href="' + SITE + '/contact">Request a Briefing</a>' +
        '</div>' +
      '</header>' +
    '</div>';

  var FOOTER =
    '<div class="mxc mxc-ftr" id="mxc-ftr">' +
      '<footer class="x-foot">' +
        '<div class="x-wrap">' +
          '<div class="x-foot__grid">' +
            '<div class="x-foot__brand">' +
              '<div class="x-foot__logo"><img src="' + LOGO + '" alt="MomentumX Strategy Group" width="45" height="52" />' + MARK + '</div>' +
              '<p>Strategy that moves.</p>' +
            '</div>' +
            '<div><h3>Services</h3><ul>' +
              '<li><a href="' + SITE + '/#services">Travel Risk Intelligence</a></li>' +
              '<li><a href="' + SITE + '/#services">Event Intelligence</a></li>' +
              '<li><a href="' + SITE + '/#services">Protective Intelligence</a></li>' +
              '<li><a href="' + SITE + '/#services">Strategy and Advisory</a></li>' +
            '</ul></div>' +
            '<div><h3>Company</h3><ul>' +
              '<li><a href="' + SITE + '/#industries">Industries</a></li>' +
              '<li><a href="' + SITE + '/#approach">Approach</a></li>' +
              '<li><a href="' + SITE + '/desk">Intelligence Desk</a></li>' +
              '<li><a href="' + SITE + '/#about">About</a></li>' +
            '</ul></div>' +
            '<div><h3>Contact</h3><ul>' +
              '<li><span>Bismarck, North Dakota</span></li>' +
              '<li><a href="mailto:info@momentumxsg.com">info@momentumxsg.com</a></li>' +
              '<li><a href="https://www.linkedin.com/company/momentumxsg/" target="_blank" rel="noopener">LinkedIn</a></li>' +
              '<li><a href="' + SITE + '/contact">Contact form</a></li>' +
            '</ul></div>' +
          '</div>' +
          '<div class="x-foot__base">' +
            '<p>Copyright 2026 MomentumX Strategy Group. D-U-N-S 150021808.</p>' +
            '<p>An intelligence firm that coordinates with licensed protection providers.</p>' +
          '</div>' +
        '</div>' +
      '</footer>' +
    '</div>';

  function frag(s) { var t = d.createElement("div"); t.innerHTML = s; return t.firstChild; }

  function deskHead(path) {
    var m = path.match(/^\/desk\/(category|tag)\/([^/]+)/), sub = "";
    if (m) { try { sub = decodeURIComponent(m[2].replace(/\+/g, " ")); } catch (e) { sub = m[2]; } }
    var cats = [["All assessments", "/desk"], ["Travel risk", "/desk/category/Travel%20Risk"], ["Event intelligence", "/desk/category/Event%20Intelligence"], ["Protective intelligence", "/desk/category/Protective%20Intelligence"]];
    var nav = cats.map(function (c) {
      var cur = (c[1] === "/desk" && !m) || (m && decodeURIComponent(c[1]).toLowerCase() === ("/desk/" + m[1] + "/" + sub).toLowerCase());
      return '<a href="' + SITE + c[1] + '"' + (cur ? ' aria-current="page"' : "") + ">" + c[0] + "</a>";
    }).join("");
    var h = d.createElement("div");
    h.className = "mxc-deskhead";
    h.innerHTML = '<p class="mxc-eyebrow">Intelligence Desk</p>' +
      "<h1>" + (sub ? sub.replace(/[<>&"]/g, "") : "Recent assessments") + "<span>.</span></h1>" +
      '<p class="mxc-lede">Open-source analysis for travelers, protective details and event teams.</p>' +
      '<nav aria-label="Intelligence Desk categories">' + nav + "</nav>";
    return h;
  }

  function mount() {
    if (d.getElementById("mxsg-root") || html.classList.contains("mxsg-on")) { html.classList.remove("mxc-on"); return; }
    if (!html.classList.contains("mxc-on")) html.classList.add("mxc-on");
    if (d.getElementById("mxc-hdr")) return;
    var body = d.body, wrap = d.getElementById("siteWrapper");
    var hdr = frag(HEADER), space = d.createElement("div");
    space.className = "mxc-space";
    space.setAttribute("aria-hidden", "true");
    body.insertBefore(space, body.firstChild);
    body.insertBefore(hdr, body.firstChild);
    var ftr = frag(FOOTER);
    if (wrap && wrap.parentNode === body) body.insertBefore(ftr, wrap.nextSibling); else body.appendChild(ftr);

    var path = location.pathname.replace(/\/+$/, "") || "/";
    var sec = /^\/(desk|intelligence-desk)(\/|$)/.test(path) ? "desk" : (/^\/contact(\/|$)/.test(path) ? "contact" : "");
    if (sec) { var cur = hdr.querySelector('[data-mxc-sec="' + sec + '"]'); if (cur) cur.setAttribute("aria-current", "page"); }

    // Intelligence Desk list view: page heading above the cards
    var bc = body.className || "";
    var list = d.querySelector('#page .blog-list, #page [data-sqsp-section="blog-list"]');
    if (list && /collection-type-blog/.test(bc) && !/view-item/.test(bc) && !d.querySelector(".mxc-deskhead")) {
      var sectionEl = list.closest(".page-section") || list;
      sectionEl.parentNode.insertBefore(deskHead(path), sectionEl);
    }
    // hide list image boxes that hold no image
    var imgs = d.querySelectorAll("#page article.blog-item .blog-image-wrapper");
    for (var i = 0; i < imgs.length; i++) if (!imgs[i].querySelector("img")) imgs[i].classList.add("mxc-noimg");

    // Intelligence Desk post: lift a leading "BLUF." paragraph into a callout
    var first = d.querySelector('body.view-item .blog-item-content .sqs-block-content > p:first-child');
    if (first && first.firstElementChild && first.firstElementChild.tagName === "STRONG" && /^\s*BLUF\.?\s*$/i.test(first.firstElementChild.textContent)) {
      first.classList.add("mxc-bluf");
      first.firstElementChild.textContent = "Bottom line up front";
    }

    // mobile menu
    var burger = hdr.querySelector(".x-burger"), links = hdr.querySelector(".x-links");
    function setOpen(open) { links.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open ? "true" : "false"); }
    burger.addEventListener("click", function () { setOpen(!links.classList.contains("is-open")); });
    links.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) setOpen(false); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && links.classList.contains("is-open")) { setOpen(false); burger.focus(); } });
    d.addEventListener("click", function (e) { if (links.classList.contains("is-open") && !hdr.contains(e.target)) setOpen(false); });

    // in-page anchors clear the fixed header
    if (location.hash && location.hash.length > 1) {
      var t = d.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t) setTimeout(function () { var y = t.getBoundingClientRect().top + window.pageYOffset - 90; window.scrollTo(0, y); }, 80);
    }
    html.classList.add("mxc-ready");
  }

  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", mount); else mount();
})();

/* MXSG public email swap (Dec 2026): native page links to info@ */
(function(){
  var OLD='mike.mees@momentumxsg.com', NEW='info@momentumxsg.com';
  function swap(){
    try{
      document.querySelectorAll('a[href*="'+OLD+'"]').forEach(function(a){
        a.setAttribute('href', a.getAttribute('href').split(OLD).join(NEW));
        if (a.textContent.indexOf(OLD) > -1) a.textContent = a.textContent.split(OLD).join(NEW);
      });
      var w=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while((n=w.nextNode())){ if(n.nodeValue.indexOf(OLD)>-1) n.nodeValue=n.nodeValue.split(OLD).join(NEW); }
    }catch(e){}
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',swap);}else{swap();}
  window.addEventListener('load',swap);
  setTimeout(swap,1500);
})();

/* Preview 2027: cursor-following spotlight on Intelligence Desk cards and page panels */
(function () {
  if (window.__mxcSpot || (window.matchMedia && matchMedia("(hover: none)").matches)) return;
  window.__mxcSpot = true;
  var pend = null, raf = 0;
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    if (!document.documentElement.classList.contains("mxc-on")) return;
    pend = e;
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0;
      var ev = pend, c = ev.target && ev.target.closest ? ev.target.closest("#page article.blog-item, .mxp .bento") : null;
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (ev.clientX - r.left).toFixed(0) + "px");
      c.style.setProperty("--my", (ev.clientY - r.top).toFixed(0) + "px");
    });
  }, { passive: true });
})();
