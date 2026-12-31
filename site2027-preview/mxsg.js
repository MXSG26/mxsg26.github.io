/* MXSG homepage 2027. Runs after loader.js has injected the markup into #mxsg-root. */
(function () {
  if (window.__mxsgInit || !document.getElementById("mxsg-root") || !document.getElementById("x-bb")) return;
  window.__mxsgInit = true;

      /* request actions: one form URL for every request button (swap for a JotForm link here) */
      var REQUEST_FORM_URL = "https://www.momentumxsg.com/contact";
      var REQUEST_EMAIL = "mike.mees@momentumxsg.com";
      (function () {
        var rq = document.getElementById("x-rq"), sumEl = document.getElementById("x-rq-sum"), go = document.getElementById("x-rq-go"),
          mail = document.getElementById("x-rq-mail"), copy = document.getElementById("x-rq-copy"), back = null, text = "", ct;
        go.href = REQUEST_FORM_URL;
        [].forEach.call(document.querySelectorAll("a[data-req], #x-subbtn"), function (a) { a.href = REQUEST_FORM_URL; a.target = "_blank"; a.rel = "noopener"; });
        function open(subject, summary, from) {
          text = summary; back = from || document.activeElement;
          sumEl.textContent = summary;
          mail.href = "mailto:" + REQUEST_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(summary + "\n");
          clearTimeout(ct); copy.textContent = "Copy summary";
          rq.hidden = false; document.documentElement.style.overflow = "hidden";
          copy.focus();
        }
        function close() { rq.hidden = true; document.documentElement.style.overflow = ""; if (back && back.focus) back.focus(); }
        window.xRequest = open;
        // every data-req link is a real link to the form; with JS it shows the summary first
        document.addEventListener("click", function (e) {
          var a = e.target.closest && e.target.closest("a[data-req]");
          if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          open(a.getAttribute("data-req-subject") || "Briefing request", a.getAttribute("data-req-summary") || "Request: Intelligence briefing", a);
        });
        function fallback() {
          var t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.top = "0"; t.style.opacity = "0";
          rq.appendChild(t); t.select(); t.setSelectionRange(0, text.length);
          var ok = false; try { ok = document.execCommand("copy"); } catch (err) {}
          rq.removeChild(t); copy.focus(); return ok;
        }
        function done(ok) { copy.textContent = ok ? "Copied" : "Select and copy the text above"; clearTimeout(ct); ct = setTimeout(function () { copy.textContent = "Copy summary"; }, 2500); }
        copy.addEventListener("click", function () {
          if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback()); });
          } else done(fallback());
        });
        document.getElementById("x-rqx").addEventListener("click", close);
        rq.addEventListener("click", function (e) { if (e.target === rq) close(); });
        rq.addEventListener("keydown", function (e) {
          if (e.key === "Escape") { e.preventDefault(); close(); }
          else if (e.key === "Tab") {
            var f = rq.querySelectorAll("button, a[href]"), first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          }
        });
      })();
    

      (function () {
        var site = document.querySelector(".x-site");
        var burger = document.querySelector(".x-burger");
        var links = document.getElementById("x-links");
        burger.addEventListener("click", function () {
          var open = links.classList.toggle("is-open");
          burger.setAttribute("aria-expanded", open ? "true" : "false");
        });
        links.addEventListener("click", function (e) {
          if (e.target.closest("a")) { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); }
        });
        if (!("IntersectionObserver" in window)) return;
        site.classList.add("x-js");
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
          });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
        document.querySelectorAll(".x-reveal").forEach(function (el) { io.observe(el); });
      })();
    

      (function () {
        var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        function $(id) { return document.getElementById(id); }
        // hero clock (Las Vegas time) and lock screen
        var clock = $("x-clock");
        function tick() {
          var d = new Date(), t;
          try { t = d.toLocaleTimeString("en-GB", { timeZone: "America/Los_Angeles", hour12: false }); } catch (e) { t = d.toTimeString().slice(0, 8); }
          if (clock) clock.textContent = t + " PT";
          $("x-ltime").textContent = $("x-sbt").textContent = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, "");
          $("x-ldate").textContent = d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
        }
        tick(); setInterval(tick, 1000);
        // ticker: hold on touch
        var tk = document.querySelector(".x-ticker");
        tk.addEventListener("touchstart", function () { tk.classList.add("is-held"); }, { passive: true });
        ["touchend", "touchcancel"].forEach(function (ev) { tk.addEventListener(ev, function () { tk.classList.remove("is-held"); }, { passive: true }); });
        // alert demo
        var A = {
          PRIORITY: { t: "MXSG ALERT | PRIORITY", b: "Protest group gathering 0.4 mi from venue. Recommend north entrance arrival." },
          ROUTINE: { t: "MXSG | ROUTINE", b: "Flight UA 1532 delayed 40 min. Pickup adjusted." },
          FLASH: { t: "MXSG ALERT | FLASH", b: "Shelter in place order near hotel. Confirm team status." }
        };
        var LINE = { ROUTINE: "Daily digest to the team.", PRIORITY: "Team lead within 15 minutes, with a reroute.", FLASH: "Team lead and client immediately." };
        var START = "One fictional event day: alerts, a text thread, a reroute, then FLASH.";
        var scr = $("x-screen"), notes = $("x-notes"), flash = $("x-flash"), out = $("x-readout"), btns = document.querySelectorAll(".x-tier");
        var bubs = scr.querySelectorAll(".x-bub"), dlv = scr.querySelector(".x-dlv"), typ = scr.querySelector(".x-typ"), mscr = scr.querySelector(".x-scr--msg");
        var rt = $("x-rt"), rt0 = $("x-rt0"), car = $("x-car"), L = rt.getTotalLength(), T = [], raf, on = false;
        rt.style.strokeDasharray = rt0.style.strokeDasharray = L + " " + L;
        function el(tag, txt, cls) { var e = document.createElement(tag); if (txt) e.textContent = txt; if (cls) e.className = cls; return e; }
        function note(a) {
          var n = el("div", "", "x-note"), top = el("div", "", "x-note__top");
          top.appendChild(el("span", "MXSG")); top.appendChild(el("em", "now"));
          n.appendChild(el("i", "X", "x-note__ico")); n.appendChild(top); n.appendChild(el("strong", a.t)); n.appendChild(el("span", a.b));
          return n;
        }
        function add(a) { [].forEach.call(notes.children, function (n) { n.classList.add("is-back"); }); notes.appendChild(note(a)); }
        function later(f, ms) { T.push(setTimeout(f, ms)); }
        function stop() { T.forEach(clearTimeout); T = []; cancelAnimationFrame(raf); }
        function ease(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
        function draw(p) { rt.style.strokeDashoffset = rt0.style.strokeDashoffset = L * (1 - p); }
        function move(p) { var pt = rt.getPointAtLength(L * ease(p)); car.setAttribute("transform", "translate(" + pt.x + " " + pt.y + ")"); }
        function anim(dur, fn, done) {
          var t0 = null;
          function f(t) { if (t0 === null) t0 = t; var p = Math.min(1, (t - t0) / dur); fn(p); if (p < 1) raf = requestAnimationFrame(f); else if (done) done(); }
          raf = requestAnimationFrame(f);
        }
        function show(s) { scr.setAttribute("data-step", s); }
        function sheet(v) { scr.classList.toggle("is-sheet", v); }
        function lock() {
          show("lock"); sheet(false); notes.innerHTML = "";
          if (reduce) { add(A.ROUTINE); add(A.PRIORITY); return; }
          later(function () { add(A.ROUTINE); }, 500);
          later(function () { add(A.PRIORITY); }, 2200);
          later(function () { // tap the notification, then open the app from it
            var n = notes.lastChild, r = n.getBoundingClientRect(), s = scr.getBoundingClientRect();
            n.classList.add("is-tap");
            later(function () { msg((r.left + r.width / 2 - s.left) + "px " + (r.top + r.height / 2 - s.top) + "px"); }, 260);
          }, 4600);
        }
        function msg(origin) {
          mscr.style.transformOrigin = origin || "50% 50%";
          bubs.forEach(function (b) { b.classList.toggle("is-on", reduce); });
          dlv.classList.toggle("is-on", reduce); typ.classList.remove("is-on");
          show("msg"); sheet(false);
          if (reduce) return;
          function typing(i, ms) {
            later(function () { typ.style.top = bubs[i].offsetTop + "px"; typ.classList.add("is-on"); }, ms);
            later(function () { typ.classList.remove("is-on"); bubs[i].classList.add("is-on"); }, ms + 1000);
          }
          typing(0, 500); typing(1, 1900);
          later(function () { bubs[2].classList.add("is-on"); }, 3900);
          later(function () { dlv.classList.add("is-on"); }, 4500);
          later(map, 6200);
        }
        function map() {
          show("map"); sheet(reduce);
          if (reduce) { draw(1); move(.4); return; }
          draw(0); move(0);
          anim(1600, function (p) { draw(ease(p)); }, function () { sheet(true); anim(5000, move); });
          later(fl, 7400);
        }
        function fl() {
          flash.innerHTML = ""; flash.appendChild(note(A.FLASH));
          cancelAnimationFrame(raf); draw(1); move(1); sheet(true); show("flash");
          if (!reduce) later(lock, 4400);
        }
        var STEP = { ROUTINE: lock, PRIORITY: msg, FLASH: fl };
        function play(f) { stop(); on = true; (f || (reduce ? map : lock))(); }
        btns.forEach(function (b) {
          b.addEventListener("click", function () {
            var tier = b.getAttribute("data-tier");
            btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
            var sp = el("span"); sp.appendChild(el("b", tier)); sp.appendChild(document.createTextNode(LINE[tier]));
            out.textContent = ""; out.appendChild(sp);
            play(STEP[tier]);
          });
        });
        $("x-replay").addEventListener("click", function () {
          btns.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          out.textContent = START;
          play();
        });
        var demo = document.querySelector(".x-demo");
        if (!("IntersectionObserver" in window)) { play(); return; }
        new IntersectionObserver(function (en) {
          if (en[0].isIntersecting) { if (!on) play(); } else if (!reduce) { stop(); on = false; }
        }, { threshold: 0.35 }).observe(demo);
      })();
    

      (function () {
        var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        var fine = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
        var IO = "IntersectionObserver" in window;
        function $(id) { return document.getElementById(id); }
        function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

        // pause looping CSS animations while offscreen
        if (IO) {
          var pz = new IntersectionObserver(function (en) { en.forEach(function (e) { e.target.classList.toggle("x-paused", !e.isIntersecting); }); });
          qa(".x-ticker, #contact").forEach(function (el) { pz.observe(el); });
        }

        // mobile pill: after the hero, hidden while the contact band or an interactive section shows
        var pill = $("x-pill"), past = false, hide = {}, HIDE = ["contact", "alerts", "explore", "build"];
        if (IO) {
          var po = new IntersectionObserver(function (en) {
            en.forEach(function (e) { if (e.target.id) hide[e.target.id] = e.isIntersecting; else past = !e.isIntersecting && e.boundingClientRect.top < 0; });
            pill.classList.toggle("is-on", past && !HIDE.some(function (k) { return hide[k]; }));
          });
          po.observe(document.querySelector(".x-hero"));
          HIDE.forEach(function (k) { if ($(k)) po.observe($(k)); });
        }

        // stat counters
        var figs = qa("[data-count]");
        function count(el) {
          var end = +el.getAttribute("data-count"), t0 = null;
          function f(t) {
            if (!t0) t0 = t;
            var p = Math.min(1, (t - t0) / 1400);
            el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(f);
          }
          requestAnimationFrame(f);
        }
        if (IO && !reduce) {
          figs.forEach(function (el) { el.textContent = "0"; });
          var so = new IntersectionObserver(function (en) {
            if (en[0].isIntersecting) { figs.forEach(count); so.disconnect(); }
          }, { threshold: 0.4 });
          so.observe(document.querySelector(".x-stats"));
        }

        // D1 to D6 explorer
        var RATE = { CRITICAL: "#8b1e1e", HIGH: "#c0612b", MODERATE: "#c9a227", LOW: "#4f7a5a", MINIMAL: "#7d8a99" };
        var D = [
          ["Personal Security", "HIGH", "Rideshare impersonation thefts reported near the nightlife district; use vetted transport only."],
          ["Cyber and Digital", "MODERATE", "Lookalike event domains registered this month; brief staff on phishing before travel."],
          ["Health and Medical", "LOW", "Level I trauma center 9 minutes from the hotel; heat advisory possible."],
          ["Geopolitical", "MODERATE", "Permitted march planned near the convention district on Day 2; adjust the arrival window."],
          ["Criminal and Kidnap for Ransom", "MODERATE", "Express kidnapping risk low in the venue area but elevated off the Strip after midnight."],
          ["Infrastructure and Logistics", "MODERATE", "High wind advisory may close outdoor stages and slow airport arrivals Thursday."]
        ];
        var dBtns = qa(".x-rx__d"), card = $("x-rx-card"), cur = 0, swapT;
        function fill(i) {
          var d = D[i], c = RATE[d[1]];
          $("x-rx-code").textContent = "D" + (i + 1) + " · Sample finding";
          $("x-rx-name").textContent = d[0];
          $("x-rx-rate").textContent = d[1];
          $("x-rx-bar").style.background = c;
          $("x-rx-chip").style.borderColor = c;
          $("x-rx-find").textContent = d[2];
        }
        function pick(i) {
          if (i === cur) return;
          cur = i;
          dBtns.forEach(function (b, j) { b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
          clearTimeout(swapT);
          if (reduce) { fill(i); return; }
          card.classList.add("is-swap");
          swapT = setTimeout(function () { fill(i); card.classList.remove("is-swap"); }, 180);
        }
        dBtns.forEach(function (b, j) {
          b.addEventListener("click", function () { pick(j); });
          b.addEventListener("focus", function () { pick(j); });
          if (fine) b.addEventListener("mouseenter", function () { pick(j); });
        });

        // readiness check
        var Q = ["Do you have a destination-specific brief?", "Do you have an emergency medical plan?", "Is there a check-in procedure?", "Do you know your evacuation route and safe haven?", "Is someone monitoring while you travel?", "Has the traveler's online exposure been reviewed?"];
        var qi = 0, score = 0, qv = $("x-q"), rv = $("x-res");
        function showQ() {
          $("x-q-n").textContent = "Question " + (qi + 1) + " of 6";
          var pct = Math.round(qi / 6 * 100);
          $("x-q-pct").textContent = pct + "%";
          $("x-q-bar").style.width = pct + "%";
          $("x-q-text").textContent = Q[qi];
        }
        function result() {
          qv.hidden = true; rv.hidden = false;
          var line = score === 6 ? "Well prepared. Keep it current." : score >= 3 ? "Some gaps worth closing before you go." : "Significant gaps. A pre-travel brief would help.";
          $("x-res-line").textContent = line;
          $("x-resreq").setAttribute("data-req-summary", "Trip Readiness Check score: " + score + "/6\nResult: " + line);
          $("x-ring").setAttribute("aria-label", "Score " + score + " of 6");
          var fillEl = $("x-ring-fill"), n = $("x-ring-n");
          fillEl.style.strokeDashoffset = 100;
          if (reduce) { fillEl.style.strokeDashoffset = 100 - score / 6 * 100; n.textContent = score; return; }
          n.textContent = "0";
          void fillEl.getBoundingClientRect();
          requestAnimationFrame(function () { fillEl.style.strokeDashoffset = 100 - score / 6 * 100; });
          var k = 0;
          (function up() { if (k < score) { setTimeout(function () { n.textContent = ++k; up(); }, 1100 / Math.max(score, 1)); } })();
        }
        qa("[data-a]", qv).forEach(function (b) {
          b.addEventListener("click", function () {
            score += +b.getAttribute("data-a"); qi++;
            if (qi < 6) showQ(); else result();
          });
        });
        $("x-restart").addEventListener("click", function () {
          qi = 0; score = 0; rv.hidden = true; qv.hidden = false; showQ();
          qa("[data-a]", qv)[0].focus();
        });

        // sample stack
        var stack = $("x-stack"), cards = qa("figure", stack), dots = qa("button", $("x-dots")), si = 0, n3 = cards.length;
        function go(i) {
          si = (i + n3) % n3;
          cards.forEach(function (c, j) {
            var p = (j - si + n3) % n3;
            p = p === n3 - 1 ? 2 : p > 1 ? 3 : p;
            c.setAttribute("data-pos", p);
            c.setAttribute("aria-hidden", p ? "true" : "false");
            if (p) { c.removeAttribute("tabindex"); c.removeAttribute("role"); c.removeAttribute("aria-label"); }
            else { c.tabIndex = 0; c.setAttribute("role", "button"); c.setAttribute("aria-label", "Open " + c.querySelector("figcaption").textContent + " full size"); }
            c.querySelector("img").style.transform = "";
          });
          dots.forEach(function (d, j) { d.setAttribute("aria-current", j === si ? "true" : "false"); });
          if (lb && !lb.hidden) lbShow();
        }
        // lightbox
        var lb = $("x-lb"), lbImg = $("x-lbimg"), lbBack = null, moved = false;
        function lbShow() {
          var im = cards[si].querySelector("img");
          var cl = im.cloneNode(false); cl.className = "x-lb__img"; cl.removeAttribute("loading"); cl.removeAttribute("style");
          lbImg.innerHTML = ""; lbImg.appendChild(cl);
          $("x-lbcap").textContent = cards[si].querySelector("figcaption").textContent;
          $("x-lbnum").textContent = (si + 1) + " of " + n3;
        }
        function lbOpen() { lbBack = document.activeElement; lbShow(); lb.hidden = false; document.documentElement.style.overflow = "hidden"; $("x-lbx").focus(); }
        function lbClose() { lb.hidden = true; document.documentElement.style.overflow = ""; var f = cards[si]; if (f) f.focus(); else if (lbBack) lbBack.focus(); }
        $("x-lbx").addEventListener("click", lbClose);
        $("x-lbp").addEventListener("click", function () { go(si - 1); });
        $("x-lbn").addEventListener("click", function () { go(si + 1); });
        lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });
        lb.addEventListener("keydown", function (e) {
          if (e.key === "Escape") { e.preventDefault(); lbClose(); }
          else if (e.key === "ArrowLeft") { e.preventDefault(); go(si - 1); }
          else if (e.key === "ArrowRight") { e.preventDefault(); go(si + 1); }
          else if (e.key === "Tab") {
            var f = qa("button", lb), first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          }
        });
        var lx = null, ly = 0;
        lb.addEventListener("touchstart", function (e) { lx = e.touches[0].clientX; ly = e.touches[0].clientY; }, { passive: true });
        lb.addEventListener("touchend", function (e) {
          if (lx === null) return;
          var dx = e.changedTouches[0].clientX - lx, dy = e.changedTouches[0].clientY - ly; lx = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(si + (dx < 0 ? 1 : -1));
        }, { passive: true });
        stack.addEventListener("click", function (e) {
          if (moved) { moved = false; return; }
          var f = e.target.closest("figure"); if (!f) return;
          var j = cards.indexOf(f), p = f.getAttribute("data-pos");
          if (p === "0") lbOpen(); else if (p === "1" || p === "2") go(j);
        });
        stack.addEventListener("keydown", function (e) {
          if ((e.key === "Enter" || e.key === " ") && e.target === cards[si]) { e.preventDefault(); lbOpen(); }
        });
        $("x-prev").addEventListener("click", function () { go(si - 1); });
        $("x-next").addEventListener("click", function () { go(si + 1); });
        dots.forEach(function (d, j) { d.addEventListener("click", function () { go(j); }); });
        stack.addEventListener("x-go", function (e) { go(e.detail); });
        stack.addEventListener("x-open", function (e) { go(e.detail); lbOpen(); });
        var sx = null, sy = 0;
        stack.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
        stack.addEventListener("touchend", function (e) {
          if (sx === null) return;
          var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { moved = true; go(si + (dx < 0 ? 1 : -1)); setTimeout(function () { moved = false; }, 400); }
        }, { passive: true });
        stack.addEventListener("mousedown", function (e) { sx = e.clientX; });
        stack.addEventListener("mouseup", function (e) {
          if (sx === null) return;
          var dx = e.clientX - sx; sx = null;
          if (Math.abs(dx) > 40) { moved = true; go(si + (dx < 0 ? 1 : -1)); setTimeout(function () { moved = false; }, 400); }
        });
        if (fine && !reduce) {
          stack.addEventListener("mousemove", function (e) {
            var c = cards[si], r = c.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
            c.querySelector("img").style.transform = "perspective(900px) rotateY(" + (x * 12).toFixed(1) + "deg) rotateX(" + (-y * 12).toFixed(1) + "deg) translateY(-6px)";
          });
          stack.addEventListener("mouseleave", function () { cards[si].querySelector("img").style.transform = ""; sx = null; });
        }
        go(0);

        // newsletter: summary panel, then the request form
        var em = $("x-email"), sub = $("x-subbtn"), msg = $("x-submsg");
        function ok() { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim()); }
        em.addEventListener("input", function () { msg.textContent = ""; });
        sub.addEventListener("click", function (e) {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          if (!ok()) { msg.textContent = "Enter a valid email address."; em.focus(); return; }
          msg.textContent = "";
          window.xRequest("Subscribe: Weekly Risk Outlook", "Subscribe to the MXSG Weekly Risk Outlook\nEmail: " + em.value.trim(), sub);
        });
        em.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); sub.click(); } });
      })();
    

      /* simplified world outline, lon,lat pairs; shared by the hero and the explore map */
      var XLAND = [
        [-168,66,-162,70,-156,71.3,-141,69.6,-128,70,-115,68,-95,72,-85,69,-82,66,-90,64,-94,59,-92,57,-85,55,-80,52,-79,57,-77,62,-72,61,-65,60,-61,56,-56,52,-60,49,-65,49,-64,45,-70,43.5,-70,41.7,-74,40.5,-76,38,-75.5,35.5,-81,31.5,-80,27,-80.5,25.2,-82,26.5,-83,29.7,-89,30.2,-94,29.5,-97.3,27.5,-97.5,24,-97,21,-95,18.5,-91,18.8,-90.4,21,-87,21.5,-88,16,-84,15.5,-83.5,11,-81.5,9,-79.5,9.5,-77.5,8.5,-78,7.5,-80,7.3,-83,8.3,-85.7,10.5,-87.5,13,-92,14.5,-95,16,-98,16.2,-105,19.5,-106,23,-109.5,27,-112.7,31.5,-114.5,30,-112,26,-109.8,23,-110.5,24,-114,28,-115.7,30.5,-117.1,32.5,-120.6,34.5,-122.5,37.5,-124,40.5,-124.5,43,-124,46.5,-124.7,48.4,-123,49,-127,50.5,-130,54.5,-134,58,-139.5,59.7,-146,60.5,-152,59,-154,57,-158,56.5,-164,54.5,-158,58.5,-162,60,-165,62.5,-164.5,64.5],
        [-73,78,-60,82,-35,83.5,-20,82,-18,76,-22,70,-32,68,-40,65,-43,60,-48,61,-53,66,-55,70,-60,76],
        [-80,73.7,-68,70.5,-61.5,66.5,-65.5,62,-72,63.5,-77.5,64.5,-73,67.5,-81,70,-89,72.5],
        [-90,76.5,-78,76.2,-74,78.5,-62,82,-75,83,-90,81.5,-96,79],
        [-118,72.5,-105,73.5,-101,70,-110,68,-118,69.2],
        [-85,21.9,-80,23.2,-74.2,20.2,-77.5,19.8,-81,21.7],
        [-74.4,18.5,-68.4,18.6,-68.7,19.9,-73,19.9],
        [-77.5,8.5,-75,11,-71.5,12.5,-67,10.7,-62,10.5,-60,8.5,-57,6,-52,5,-50,1.5,-48,-1,-44,-2.5,-38.5,-3.7,-35,-5.5,-35,-9,-37.5,-12.5,-39,-17.5,-40,-20.5,-42,-23,-46,-24,-48.5,-26.5,-48.7,-28.5,-51,-31,-53,-34,-56,-34.8,-57.5,-36.5,-57,-38.5,-62,-39,-62.5,-41,-65,-42,-64.5,-45,-67.5,-46.5,-66,-48,-69,-51,-68.5,-52.5,-70,-55,-73,-53.5,-75,-50,-74,-45,-73.5,-41,-73.5,-37,-71.5,-32,-71.5,-28,-70.5,-23,-70.2,-18.5,-72,-17,-76,-14,-77.7,-11,-79.5,-7,-81.2,-5,-80,-2,-80.5,0,-79,1.5,-77.5,4,-77.4,7],
        [-9,37,-9.5,39,-8.8,42,-9.3,43.2,-8,43.7,-2,43.4,-1.4,44.5,-1.2,46,-2.5,47.3,-4.7,48,-1.6,48.7,1.5,50,3,51.2,4.5,52,5,53.3,8,53.6,8.6,55.5,8.2,57,10.5,57.7,10.5,56,12.3,56.3,11,59,8,58,5.5,59,5,62,8,63.5,13,66,17,69,21,70,26,71,31,70,40,67.5,44,68.5,53,68.5,60,69,68,69,69,73,73,72.5,80,73,87,75,100,77,106,77.5,113,73.5,127,73,140,72.5,150,71.5,160,70,170,70,180,69,180,65,177,62.5,170,60,163,57,160,53,156.7,51,156,57,159,61.5,154,59.3,143,59.3,137,54,141,52.5,140,48,135,43.5,130.7,42.3,129.5,39.5,129.4,35.5,126.5,34.5,126,37.5,124.5,39.8,121.5,39,122,40.5,118,39,119,37,122.5,37,119,35,121.5,31.8,122,29,119.5,25.5,116.5,22.9,113,22,110,21,108,21.5,106,20,106.5,17.5,109,12,109,11,105,8.6,104.5,10.5,102.5,12.2,100.9,13.5,99.2,10,100.3,8,101.3,6.8,103.4,4,103.5,1.4,101,2.9,98.3,7.8,98.5,12,97.7,16.5,94.5,16.2,94.3,18.5,92.3,20.7,90,22,86.9,21.5,86.5,20,80.3,15.8,80.2,13,79.9,10.3,77.5,8,76.3,9.8,74.5,14.8,72.8,19,72.6,21.5,70.5,20.8,68.8,22.5,66.6,25.4,61.6,25.2,57.3,25.8,56.4,27,54.7,26.5,51.5,27.9,50,30,48,30,48.5,28.5,50.2,26.5,51.5,24.3,54,24.1,56.3,26.2,56.4,24.9,59.8,22.5,58.5,20.5,55,17,52,15.8,45,13,43.4,12.7,42.7,16,39.2,21.5,35,28,34.9,29.5,34.2,31.3,35,33,36,34.6,36,36.6,32.5,36.1,29,36.7,27,37.7,26.2,39.4,26,40.8,23.5,40.2,22.7,37,21.1,38,19.4,41.8,15.5,44,13.6,45.6,12.3,45.3,12.4,44.2,14,42.5,16,41.4,18.5,40.2,17,39,16,38,15.7,40,12.5,41.8,10.5,43,8.7,44.4,6.6,43.1,3.1,43.1,3.2,41.9,0.9,41,-0.3,39.5,0,38.8,-0.7,37.6,-2.1,36.7,-4.4,36.7,-5.6,36,-6.4,36.8,-7.4,37.2],
        [-5.7,50,1.4,51.2,1.7,52.7,0,53.5,-0.5,54.5,-2,55.9,-1.8,57.5,-4,57.6,-3,58.6,-5,58.6,-6.2,56.8,-5,55.6,-3,54.9,-3.3,53.4,-4.6,53.3,-4.3,52.3,-5.3,51.8,-3,51.4],
        [-6,52.2,-6.2,54,-5.7,54.6,-7.3,55.3,-8.5,54.5,-10,53.5,-9.5,52,-10.3,51.6,-8,51.6],
        [-22,64,-24,65.5,-21,66.2,-15,66.4,-13.5,65,-18,63.4],
        [-6,35.8,-1.5,35.1,3,36.8,10,37.2,11,35.5,10.2,34,11.5,33,15.3,32.3,19,30.3,20,31.8,25,31.8,29,30.9,32.3,31.3,34.2,31.3,34.9,29.5,32.6,29.9,33.8,27,35.8,23.5,37.4,18.5,39.5,15.5,41.5,13.5,43.3,11.8,44.5,10.4,51.3,11.8,51,10.4,47.5,4.5,42,-1,40.2,-2.8,39.3,-6,39.6,-10,40.6,-15.5,37,-17.5,35.3,-22,32.9,-25.9,32.6,-28.5,31,-29.9,27.5,-33.5,25,-34,22,-34.3,20,-34.8,18.4,-34,18,-32,15.3,-27,14.4,-22.5,11.8,-17.2,13.6,-12,12.2,-6,9.6,-2.5,9.4,1,9.8,3.6,8.5,4.5,6,4.3,4.5,6.4,1.5,6.1,-2,4.8,-4.6,5.2,-7.5,4.4,-9.5,5.6,-11.5,6.9,-13.3,9,-15,10.8,-16.7,12.5,-17.2,14.7,-16.5,16.5,-16.2,19.5,-17,21,-15,24.5,-13.2,27.5,-10,29,-9.8,31.5,-8.5,33.3,-6.8,34.1],
        [49.3,-12,50.5,-15.5,49.7,-17.5,47.2,-25,45,-25.5,43.6,-23.5,44.3,-20,44,-17,46.3,-15.7],
        [79.9,9.8,81.8,7.5,81.4,6.2,80.1,6,79.8,8],
        [129.8,33,131,31.2,132,33.8,135.2,33.6,136.9,34.3,139,34.6,140.8,35.6,140.9,38,141.9,39.8,141.4,41.4,140,40.7,139.8,38.5,137,36.9,136,35.6,133,35.5,130.9,34.2],
        [140,41.5,141.6,42.6,143.3,42,145.5,43.3,144.5,44,141.8,45.4,141.4,43.4],
        [95.3,5.6,98,4,100.5,1.5,104,-1.5,106,-3.2,104.5,-5.9,102.3,-4,100.5,-1,97.5,1.8],
        [105.2,-6.8,108,-6.3,111,-6.4,114.5,-7.7,114.5,-8.7,111,-8.2,106.4,-7.4],
        [109,1.5,110,1.8,111.5,2.6,113,3.2,115.4,5,116.8,7,118.5,5,117.6,3.5,118,1,117.5,-1,116.5,-3.8,114.5,-4,111.5,-3.3,110,-1.8,109,0],
        [120.5,18.5,122.2,18.5,122,16,124,13,123,13.5,120.6,14.2,119.8,16.2],
        [122,7,125.5,9.5,126.5,7,125.5,5.6,123.5,7.7],
        [131,-1.2,134,-0.9,137.5,-1.6,141,-2.6,145.5,-4.5,147.5,-6.2,150.8,-10.5,147,-10,144,-7.8,141,-9.1,138.5,-8.3,137.6,-5,134.3,-4,132,-2.8],
        [113.5,-22,114,-26,115,-30,115,-33.5,117.8,-35.1,123.5,-33.9,126,-32.3,131,-31.5,135.5,-34.8,138,-34,139.7,-37.2,143.5,-38.8,146.3,-39.1,150,-37.5,151.2,-34,153.2,-30.5,153,-25.3,150.8,-22.5,149,-20.5,146,-18,145.3,-15,143.5,-14,142.5,-10.7,141.5,-13,141.6,-16.5,139.5,-17.4,136,-15.6,137,-12.3,135.5,-12,132.5,-11.4,131,-12.2,129.5,-14.9,126.8,-13.8,124.5,-16.4,122.2,-18,121,-19.6,117,-20.6],
        [145,-40.8,148.3,-40.9,148,-43,146.5,-43.6,145.2,-42.2],
        [172.7,-34.4,174.5,-36.5,175.8,-37,178.5,-37.7,177.9,-39.2,176.8,-40,175.2,-41.6,174.6,-39.8,173.8,-39.2,174.6,-37.4],
        [172.7,-40.5,174.3,-41.7,173,-43.8,171.2,-44.5,169,-46.6,166.5,-46,168.4,-44,170.8,-42.7]
      ];
      var XHOLES = [
        [28,41.2,28.5,43.5,30,45.5,33,46,35.5,45.3,38,47,39.5,44,41.5,41.5,36,41.7,31,41.1],
        [47,45,49.5,46.5,53,45.3,51.3,43,53,40.8,54,37.3,49,37.5,49.5,40,47.5,42.5],
        [14,54.5,19,54.5,21,56.5,24,57.5,24,59.5,29,60,22.5,60.3,21.5,61,21.5,63.5,25.3,65,22,65.8,17.5,62.5,18.5,60,16.5,57,14.5,56]
      ];
      function xMiller(lat) { return 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * Math.PI / 180)) * 180 / Math.PI; }
    

      /* hero: arcs from Bismarck, world view, zoom to Las Vegas, live camera */
      (function () {
        var stage = document.querySelector(".x-stage"), cv = document.getElementById("x-world");
        if (!stage || !cv || !cv.getContext) return;
        var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        var ctx = cv.getContext("2d"), my = xMiller;
        var cnt = document.getElementById("x-count"), cntn = document.getElementById("x-countn"), ts = document.getElementById("x-ts");
        var steps = stage.querySelectorAll("[data-st]");
        function ring(a) { var r = []; for (var i = 0; i < a.length; i += 2) r.push([a[i], my(a[i + 1])]); return r; }
        var LAND = XLAND.map(ring), HOLES = XHOLES.map(ring), O = [-100.78, my(46.81)];
        var CT = [["MINNEAPOLIS",-93.27,44.98,0,"r"],["CHICAGO",-87.63,41.88,0,"r"],["NEW YORK",-74,40.71,0,"r"],["WASHINGTON DC",-77.04,38.9,0,"b"],["HOUSTON",-95.37,29.76,0,"r"],["DENVER",-104.99,39.74,0,"l"],["LOS ANGELES",-118.24,34.05,0,"l"],["LAS VEGAS",-115.14,36.17,0,"a"],["MIAMI",-80.19,25.76,0,"r"],
          ["MEXICO CITY",-99.13,19.43,0,"l"],["TORONTO",-79.38,43.65,0,"a"],["LONDON",-0.13,51.51,1,"l"],["PARIS",2.35,48.86,1,"b"],["DUBAI",55.27,25.2,2,"a"],["TEL AVIV",34.78,32.08,2,"l"],["JOHANNESBURG",28.05,-26.2,3,"r"],["MUMBAI",72.88,19.08,2,"r"],["SINGAPORE",103.82,1.35,2,"r"],["TOKYO",139.69,35.69,2,"r"],["SYDNEY",151.21,-33.87,4,"r"],["SAO PAULO",-46.63,-23.55,5,"r"]];
        var A = CT.map(function (c, i) {
          var p = [c[1], my(c[2])], dx = p[0] - O[0], dy = p[1] - O[1], d = Math.sqrt(dx * dx + dy * dy), nx = -dy / d, ny = dx / d, us = i < 9;
          if (ny < 0) { nx = -nx; ny = -ny; }
          return { c: c, p: p, q: [(O[0] + p[0]) / 2 + nx * d * 0.24, (O[1] + p[1]) / 2 + ny * d * 0.24], us: us, t0: us ? 500 + i * 320 : 4600 + (i - 9) * 300, dur: us ? 900 : 1100 };
        });
        var w, h, dpr, wide;
        function size() { dpr = Math.min(window.devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; wide = w > 860; cv.width = w * dpr; cv.height = h * dpr; }
        function cams() {
          var s0 = wide ? w * 0.5 / 58 : w * 0.95 / 60, fx = wide ? 0.66 : 0.5, fy = wide ? 0.5 : 0.42;
          return [{ u: -96, v: my(38), s: s0, fx: fx, fy: fy }, { u: wide ? 10 : 25, v: my(14), s: wide ? w * 0.6 / 360 : w / 270, fx: wide ? 0.64 : 0.5, fy: 0.5 }, s0 * 7];
        }
        function ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
        function cam(t, C) {
          var a = C[0], b = C[1], e;
          if (t < 3700) return a;
          if (t < 9600) { e = ease((t - 3700) / 1900); return { u: a.u + (b.u - a.u) * e, v: a.v + (b.v - a.v) * e, s: a.s * Math.pow(b.s / a.s, e), fx: a.fx + (b.fx - a.fx) * e, fy: a.fy + (b.fy - a.fy) * e }; }
          e = ease((t - 9600) / 1800);
          var s = b.s * Math.pow(C[2] / b.s, e), P = A[7].p, x0 = b.fx * w + (P[0] - b.u) * b.s, y0 = b.fy * h - (P[1] - b.v) * b.s;
          var x = x0 + (a.fx * w - x0) * e, y = y0 + (a.fy * h - y0) * e;
          return { u: P[0] - (x - a.fx * w) / s, v: P[1] + (y - a.fy * h) / s, s: s, fx: a.fx, fy: a.fy };
        }
        var lastTxt = "";
        function draw(t) {
          var C = cams(), c = cam(t, C), i, g;
          function X(u) { return c.fx * w + (u - c.u) * c.s; }
          function Y(v) { return c.fy * h - (v - c.v) * c.s; }
          function path(R) { ctx.beginPath(); R.forEach(function (r) { r.forEach(function (p, j) { ctx[j ? "lineTo" : "moveTo"](X(p[0]), Y(p[1])); }); ctx.closePath(); }); }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); ctx.lineJoin = ctx.lineCap = "round"; ctx.lineWidth = 1;
          path(LAND); ctx.fillStyle = "rgba(28,44,74,.75)"; ctx.fill(); ctx.strokeStyle = "rgba(94,200,255,.34)"; ctx.stroke();
          path(HOLES); ctx.globalCompositeOperation = "destination-out"; ctx.fill(); ctx.globalCompositeOperation = "source-over"; ctx.stroke();
          ctx.beginPath();
          for (g = -180; g <= 180; g += 30) { ctx.moveTo(X(g), Y(my(80))); ctx.lineTo(X(g), Y(my(-60))); }
          for (g = -60; g <= 80; g += 20) { ctx.moveTo(X(-180), Y(my(g))); ctx.lineTo(X(180), Y(my(g))); }
          ctx.strokeStyle = "rgba(94,200,255,.07)"; ctx.stroke();
          var ox = X(O[0]), oy = Y(O[1]), segs = [], dots = [], n = 0, cs = {};
          var usA = Math.max(0, Math.min(1, (c.s / C[0].s - 0.55) / 0.3));
          A.forEach(function (a) {
            var k = t - a.t0, p = k / a.dur; if (p <= 0) return;
            var e = p > 1 ? 1 : 1 - (1 - p) * (1 - p), qx = X(a.q[0]), qy = Y(a.q[1]), ex = X(a.p[0]), ey = Y(a.p[1]);
            var ax = ox + (qx - ox) * e, ay = oy + (qy - oy) * e;
            segs.push([ax, ay, ax + (qx + (ex - qx) * e - ax) * e, ay + (qy + (ey - qy) * e - ay) * e]);
            if (p < 1) return;
            var L = k - a.dur, f = (L / 1700 + a.t0 / 997) % 1, m = 1 - f;
            n++; cs[a.c[3]] = 1;
            dots.push({ x: ex, y: ey, L: L, a: a, px: m * m * ox + 2 * m * f * qx + f * f * ex, py: m * m * oy + 2 * m * f * qy + f * f * ey, pa: Math.sin(Math.PI * f) });
          });
          ctx.beginPath(); segs.forEach(function (s) { ctx.moveTo(ox, oy); ctx.quadraticCurveTo(s[0], s[1], s[2], s[3]); });
          ctx.lineWidth = 4; ctx.strokeStyle = "rgba(47,128,255,.22)"; ctx.stroke();
          ctx.lineWidth = 1.4; ctx.strokeStyle = "rgba(94,200,255,.9)"; ctx.stroke();
          ctx.font = '600 12px Inter, "Helvetica Neue", Arial, sans-serif';
          dots.forEach(function (d) {
            ctx.fillStyle = "rgba(94,200,255," + (0.3 * d.pa) + ")"; ctx.beginPath(); ctx.arc(d.px, d.py, 5, 0, 6.3); ctx.fill();
            ctx.fillStyle = "rgba(255,255,255," + d.pa + ")"; ctx.beginPath(); ctx.arc(d.px, d.py, 2, 0, 6.3); ctx.fill();
            ctx.fillStyle = "#5EC8FF"; ctx.beginPath(); ctx.arc(d.x, d.y, 3, 0, 6.3); ctx.fill();
            if (d.L < 900) { ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(94,200,255," + (1 - d.L / 900) + ")"; ctx.beginPath(); ctx.arc(d.x, d.y, 3 + 14 * d.L / 900, 0, 6.3); ctx.stroke(); }
            var la = Math.min(1, d.L / 400) * (d.a.us ? usA : 1) * (!wide && !d.a.us ? Math.max(0, Math.min(1, 1 - (d.L - 2400) / 500)) : 1);
            if (la > 0.02) label(d.a.c[0], d.x, d.y, d.a.c[4], la);
          });
          var bk = (t % 2000) / 2000;
          ctx.lineWidth = 2; ctx.strokeStyle = "rgba(47,128,255," + (0.8 * (1 - bk)) + ")"; ctx.beginPath(); ctx.arc(ox, oy, 6 + 14 * bk, 0, 6.3); ctx.stroke();
          ctx.fillStyle = "#2F80FF"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ox, oy, 5, 0, 6.3); ctx.fill(); ctx.stroke();
          label("BISMARCK", ox, oy, "tl", 1);
          var nc = Object.keys(cs).length, txt = n + (n === 1 ? " city" : " cities") + " | " + nc + (nc === 1 ? " continent" : " continents");
          if (txt !== lastTxt) { cntn.textContent = lastTxt = txt; cnt.classList.toggle("is-on", n > 0); }
        }
        function label(s, x, y, side, a) {
          ctx.fillStyle = "rgba(220,228,240," + a + ")";
          ctx.textAlign = side === "l" || side === "tl" ? "right" : side === "a" ? "center" : "left";
          ctx.fillText(s, x + (side === "r" ? 8 : side === "b" ? 6 : side === "a" ? 0 : -9), y + (side === "a" ? -9 : side === "b" ? 16 : side === "tl" ? -8 : 4));
        }
        var cars = [].map.call(stage.querySelectorAll(".x-car"), function (el) {
          var p = document.getElementById(el.getAttribute("data-r"));
          return { el: el, p: p, L: p.getTotalLength(), sp: +el.getAttribute("data-sp") || 0, o: +el.getAttribute("data-o") || 0, team: el.classList.contains("x-car--team") };
        });
        var STEP = [900, 2200, 3400, 4600], stepN = 0, lastTs = "";
        function live(lt) {
          var s = 50418 + Math.floor(lt * 0.1135), str = [s / 3600 | 0, (s / 60 | 0) % 60, s % 60].map(function (v) { return (v < 10 ? "0" : "") + v; }).join(":");
          if (str !== lastTs) ts.textContent = lastTs = str;
          while (stepN < 4 && lt >= STEP[stepN]) { stepN++; [].forEach.call(stage.querySelectorAll('[data-st="' + stepN + '"]'), function (e) { e.classList.add("is-on"); }); }
          cars.forEach(function (c) {
            var f = c.team ? Math.min(1, Math.max(0, (lt - 3400) / 2600)) : ((lt / 1000 * c.sp + c.o) % 1 + 1) % 1, pt = c.p.getPointAtLength(f * c.L);
            c.el.setAttribute("cx", pt.x.toFixed(1)); c.el.setAttribute("cy", pt.y.toFixed(1));
          });
        }
        size();
        if (reduce) { stage.classList.add("is-live"); live(4700); return; }
        var T = 0, last = 0, on = false, raf = 0, isLive = false, CYCLE = 17400;
        function frame(now) {
          var dt = last ? Math.min(now - last, 50) : 16; last = now; T += dt;
          if (T >= CYCLE) { T = 0; isLive = false; stepN = 0; stage.classList.remove("is-live"); [].forEach.call(steps, function (e) { e.classList.remove("is-on"); }); }
          if (T < 12000) draw(T);
          if (T >= 11000) { if (!isLive) { isLive = true; stage.classList.add("is-live"); } live(T - 11000); }
          raf = requestAnimationFrame(frame);
        }
        function go(v) { if (v === on) return; on = v; if (v) { last = 0; raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); }
        window.addEventListener("resize", function () { size(); if (T < 12000) draw(T); });
        draw(0);
        if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { go(en[0].isIntersecting); }).observe(stage.parentNode);
        else go(true);
      })();

      /* one passive, rAF-throttled scroll loop: progress bar + subtle parallax (desktop only, visible bands only) */
      (function () {
        var site = document.querySelector(".x-site"), prog = document.getElementById("x-prog"), h = document.documentElement;
        var mq = window.matchMedia ? matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)") : { matches: true };
        var els = [].slice.call(document.querySelectorAll(".x-news > img, .x-imgband > img, .x-imgband > .x-art-svg")), vis = [], busy = false, max = 1;
        els.forEach(function (el) { el.classList.add("x-px"); });
        if ("IntersectionObserver" in window) {
          var vo = new IntersectionObserver(function (en) {
            en.forEach(function (e) { var el = e.target.xPx, i = vis.indexOf(el); if (e.isIntersecting) { if (i < 0) vis.push(el); } else if (i > -1) vis.splice(i, 1); });
            req();
          }, { rootMargin: "60px 0px" });
          els.forEach(function (el) { el.parentNode.xPx = el; vo.observe(el.parentNode); });
        } else vis = els;
        function measure() { max = Math.max(1, h.scrollHeight - h.clientHeight); site.classList.toggle("x-pxon", mq.matches); if (!mq.matches) els.forEach(function (el) { el.style.transform = ""; }); }
        function upd() {
          busy = false;
          prog.style.transform = "scaleX(" + Math.min(1, (window.scrollY || h.scrollTop) / max).toFixed(4) + ")";
          if (!mq.matches) return;
          var vh = window.innerHeight;
          vis.forEach(function (el) {
            var r = el.parentNode.getBoundingClientRect();
            var p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
            el.style.transform = "translate3d(0," + (-p * 0.06 * r.height).toFixed(1) + "px,0)";
          });
        }
        function req() { if (!busy) { busy = true; requestAnimationFrame(upd); } }
        window.addEventListener("scroll", req, { passive: true });
        window.addEventListener("resize", function () { measure(); req(); }, { passive: true });
        window.addEventListener("load", function () { measure(); req(); });
        if (window.ResizeObserver) new ResizeObserver(function () { measure(); req(); }).observe(site);
        measure(); upd();
      })();
    

      /* explore the risk picture */
      (function () {
        var box = document.getElementById("x-wmap"); if (!box) return;
        var K = 1000 / 360, NS = "http://www.w3.org/2000/svg";
        function X(lon) { return (lon + 170) * K; }
        function Y(lat) { return (105 - xMiller(lat)) * K; }
        function area(r) { var s = 0; for (var i = 0; i < r.length; i += 2) { var j = (i + 2) % r.length; s += r[i] * r[j + 1] - r[j] * r[i + 1]; } return s; }
        function rev(r) { var o = []; for (var i = r.length - 2; i >= 0; i -= 2) o.push(r[i], r[i + 1]); return o; }
        function d(r) { var s = ""; for (var i = 0; i < r.length; i += 2) s += (i ? "L" : "M") + X(r[i]).toFixed(1) + " " + Y(r[i + 1]).toFixed(1); return s + "Z"; }
        var eu = area(XLAND[8]) > 0;
        var holes = XHOLES.map(function (r) { return (area(r) > 0) === eu ? rev(r) : r; });
        document.getElementById("x-wland").setAttribute("d", XLAND.concat(holes).map(d).join(""));
        var g = "", i;
        for (i = -150; i <= 180; i += 30) g += "M" + X(i).toFixed(1) + " 0V480";
        for (i = -40; i <= 80; i += 20) g += "M0 " + Y(i).toFixed(1) + "H1000";
        document.getElementById("x-wgrid").setAttribute("d", g);
        var COL = { wx: "#5EC8FF", cu: "#ff7a59", ta: "#b48cff", ev: "#f2c94c" }, NAME = { wx: "Weather", cu: "Civil unrest", ta: "Travel advisories", ev: "Events" };
        var Z = { ta: [[-102, 23, 11], [45, 28, 13], [24, -29, 9], [2, 48, 6]], wx: [[-102, 47, 7], [-90, 43, 5], [-88, 27, 6], [136, 31, 7], [29, -26, 5], [-73, 41, 4]], cu: [[-99, 19.4, 4], [-0.1, 51.5, 3], [28, -26.2, 4], [-74, 40.7, 2.5], [-87.6, 41.9, 2.5]],
          ev: [[-115.14, 36.17], [-74, 40.71], [-0.13, 51.51], [55.27, 25.2], [139.69, 35.69], [-99.13, 19.43], [-93.27, 44.98], [28.05, -26.2], [-87.63, 41.88]] };
        var zg = document.getElementById("x-wzones"), groups = {};
        ["ta", "wx", "cu", "ev"].forEach(function (k) {
          var gr = document.createElementNS(NS, "g"); gr.setAttribute("data-l", k); groups[k] = gr; zg.appendChild(gr);
          Z[k].forEach(function (z) {
            var e;
            if (k === "ev") { e = document.createElementNS(NS, "rect"); e.setAttribute("width", 9); e.setAttribute("height", 9); e.setAttribute("transform", "translate(" + (X(z[0]) + 9).toFixed(1) + " " + (Y(z[1]) - 15).toFixed(1) + ") rotate(45)"); e.setAttribute("fill", COL.ev); e.setAttribute("stroke", "#0A0F1C"); e.setAttribute("stroke-width", 1.5); }
            else { e = document.createElementNS(NS, "circle"); e.setAttribute("cx", X(z[0]).toFixed(1)); e.setAttribute("cy", Y(z[1]).toFixed(1)); e.setAttribute("r", (z[2] * K).toFixed(1)); e.setAttribute("fill", COL[k]); e.setAttribute("fill-opacity", k === "ta" ? 0.13 : 0.2); e.setAttribute("stroke", COL[k]); e.setAttribute("stroke-opacity", 0.5); e.setAttribute("stroke-dasharray", k === "ta" ? "4 4" : "none"); }
            gr.appendChild(e);
          });
        });
        var CITIES = [
          ["Bismarck, ND", -100.78, 46.81, 0, "l", "Blizzard watch, western ND, 6 to 10 in. possible", "No planned demonstrations", "Domestic, no advisories", "Legislative session, Capitol traffic"],
          ["Minneapolis", -93.27, 44.98, 1, "t", "Ice storm risk on the I-94 corridor", "Permitted march downtown, Saturday", "Domestic, no advisories", "Stadium concert, 66,000 expected"],
          ["Chicago", -87.63, 41.88, 1, "r", "Lake-effect snow, ORD delays likely", "Labor rally in the Loop, midday", "Domestic, no advisories", "Trade convention at McCormick Place"],
          ["New York", -74, 40.71, 1, "r", "Coastal wind advisory", "Transit strike vote scheduled", "Domestic, no advisories", "UN General Assembly week, road closures"],
          ["Las Vegas", -115.14, 36.17, 1, "l", "Heat advisory, 109°F", "No activity reported", "Domestic, no advisories", "Stadium event, 65,000; Koval Ln closed"],
          ["Mexico City", -99.13, 19.43, 2, "l", "Afternoon storms, street flooding risk", "Union march on Reforma, rolling closures", "Level 2, exercise increased caution", "Football final at Estadio Azteca"],
          ["London", -0.13, 51.51, 1, "l", "Gusty winds, rail disruption possible", "Climate protest, Westminster", "Level 2, exercise increased caution", "Major tennis tournament, SW19"],
          ["Dubai", 55.27, 25.2, 0, "r", "Extreme heat, 46°C", "No activity reported", "Level 2, regional tensions", "Large trade show at DWTC"],
          ["Johannesburg", 28.05, -26.2, 2, "r", "Thunderstorms, hail possible", "Service-delivery protests, southern suburbs", "Level 2, crime", "Rugby test match, Ellis Park"],
          ["Tokyo", 139.69, 35.69, 0, "r", "Typhoon track under watch", "No activity reported", "Level 1, normal precautions", "Marathon road closures, Sunday"]
        ];
        var BRIEF = [
          [["Winter driving plan for US-83 and I-94", "Shelter-in-place kit for vehicles", "Capitol-area parking and access during session"], "Mon 06:15 CT"],
          [["Ice-safe ground transport off I-94", "Downtown routing around Saturday's march", "Stadium egress timing after the concert"], "Mon 07:40 CT"],
          [["ORD delay contingency and rebooking plan", "Loop routing around the midday rally", "Venue access at McCormick Place"], "Mon 08:05 CT"],
          [["Wind-delay plan for coastal flights", "Ground transport if the transit strike passes", "UNGA closure map around Midtown East"], "Mon 09:20 ET"],
          [["Arrival routing around stadium closures", "Heat plan for outdoor staff", "Rideshare impersonation awareness"], "Mon 06:30 PT"],
          [["Routing around the Reforma march", "Flood-aware transport in afternoon storms", "Estadio Azteca arrival and egress plan"], "Mon 07:10 CST"],
          [["Rail disruption backups for wind", "Westminster avoidance during the protest", "SW19 crowd and transport timing"], "Mon 13:45 BST"],
          [["Heat plan for outdoor staff and drivers", "Regional tension watch points", "DWTC access and show-day traffic"], "Mon 16:20 GST"],
          [["Secure ground transport and vetted drivers", "Protest areas to avoid in the southern suburbs", "Ellis Park match-day routing"], "Mon 14:00 SAST"],
          [["Typhoon contingency and shelter plan", "Marathon closures for Sunday movements", "Rail fallback if flights cancel"], "Mon 21:30 JST"]
        ];
        var BANDS = [["LOW", "#4f7a5a"], ["MODERATE", "#c9a227"], ["HIGH", "#c0612b"]], KEYS = ["wx", "cu", "ta", "ev"], on = { wx: 1, cu: 1, ta: 1, ev: 1 }, cur = -1;
        var card = document.getElementById("x-wcard"), nm = document.getElementById("x-wname"), band = document.getElementById("x-wband"), lines = document.getElementById("x-wlines"), row = document.getElementById("x-wcities");
        var pins = [], chips = [];
        CITIES.forEach(function (c, n) {
          var p = document.createElement("button"), s = document.createElement("span");
          p.type = "button"; p.className = "x-pin" + (c[4] === "l" ? " x-pin--l" : c[4] === "t" ? " x-pin--t" : ""); p.setAttribute("aria-label", c[0]); p.setAttribute("aria-pressed", "false");
          p.style.left = (X(c[1]) / 10) + "%"; p.style.top = (Y(c[2]) / 4.8) + "%"; s.textContent = c[0].split(",")[0].toUpperCase(); p.appendChild(s);
          var b = document.createElement("button"); b.type = "button"; b.className = "x-chipb"; b.textContent = c[0]; b.setAttribute("aria-pressed", "false");
          p.addEventListener("click", function () { show(n); }); b.addEventListener("click", function () { show(n); });
          box.appendChild(p); row.appendChild(b); pins.push(p); chips.push(b);
        });
        function show(n) {
          cur = n;
          pins.concat(chips).forEach(function (e, j) { e.setAttribute("aria-pressed", j % CITIES.length === n ? "true" : "false"); });
          if (n < 0) { card.hidden = true; return; }
          var c = CITIES[n], bd = BANDS[c[3]], any = false;
          nm.textContent = c[0]; band.style.borderColor = bd[1]; band.querySelector("i").style.background = bd[1]; band.querySelector("em").textContent = bd[0];
          lines.innerHTML = "";
          KEYS.forEach(function (k, j) {
            if (!on[k]) return; any = true;
            var li = document.createElement("li"), dot = document.createElement("i"), t = document.createElement("span"), h = document.createElement("b");
            dot.style.background = COL[k]; h.textContent = NAME[k]; t.appendChild(h); t.appendChild(document.createTextNode(c[5 + j])); li.appendChild(dot); li.appendChild(t); lines.appendChild(li);
          });
          if (!any) { var li = document.createElement("li"); li.textContent = "Turn on a layer to see its line."; lines.appendChild(li); }
          var bl = document.getElementById("x-wbrief"); bl.innerHTML = "";
          BRIEF[n][0].forEach(function (t) { var li = document.createElement("li"); li.textContent = t; bl.appendChild(li); });
          document.getElementById("x-wtime").textContent = "Last updated " + BRIEF[n][1] + " (sample)";
          var wr = document.getElementById("x-wreq"), lay = KEYS.filter(function (k) { return on[k]; }).map(function (k) { return NAME[k]; });
          wr.setAttribute("data-req-subject", "Brief request: " + c[0]);
          wr.setAttribute("data-req-summary", "Request: Brief for this city\nCity: " + c[0] + "\nSample risk level: " + bd[0] + "\nLayers viewed: " + (lay.length ? lay.join(", ") : "None"));
          card.hidden = false;
        }
        document.getElementById("x-wclose").addEventListener("click", function () { var p = pins[cur]; show(-1); if (p) p.focus(); });
        card.addEventListener("keydown", function (e) { if (e.key === "Escape") show(-1); });
        [].forEach.call(document.querySelectorAll(".x-layers .x-chipb"), function (b) {
          b.addEventListener("click", function () {
            var k = b.getAttribute("data-l"); on[k] = on[k] ? 0 : 1;
            b.setAttribute("aria-pressed", on[k] ? "true" : "false"); groups[k].classList.toggle("is-off", !on[k]);
            if (cur >= 0) show(cur);
          });
        });
      })();

    
})();

/* 2027: card spotlight, sample flip cards, tooltips */
(function () {
  if (window.__mxsgPreviewFx) return;
  var root = document.getElementById("mxsg-root");
  if (!root || !document.getElementById("x-stack")) return;
  window.__mxsgPreviewFx = true;
  var mm = window.matchMedia ? function (q) { return matchMedia(q).matches; } : function () { return false; };
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // cursor-following spotlight on card panels (skipped where there is no hover)
  if (!mm("(hover: none)")) {
    var SPOT = ".x-svc, .x-stat, .x-ind > li, .x-dom > li, .x-points > li, .x-art, .x-rx__card, .x-quiz, .x-sum, .x-wcard, .x-proof .x-glass, .x-adv__card, .x-adv__pick, .x-snap, .x-lt";
    var pend = null, raf = 0;
    root.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      pend = e;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        var ev = pend, c = ev.target && ev.target.closest ? ev.target.closest(SPOT) : null;
        if (!c || !root.contains(c)) return;
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (ev.clientX - r.left).toFixed(0) + "px");
        c.style.setProperty("--my", (ev.clientY - r.top).toFixed(0) + "px");
      });
    }, { passive: true });
  }

  // sample products: flip cards
  var stack = document.getElementById("x-stack"), btn = document.getElementById("x-flip");
  var cards = qa("figure", stack), label = btn ? btn.querySelector("span") : null;
  function setBack(f, on) {
    var back = f.querySelector(".x-face--back"), a = back && back.querySelector("a");
    f.classList.toggle("is-flipped", on);
    if (back) back.setAttribute("aria-hidden", on ? "false" : "true");
    if (a) a.tabIndex = on ? 0 : -1;
    if (on) { f.removeAttribute("role"); f.removeAttribute("tabindex"); f.removeAttribute("aria-label"); }
  }
  function syncBtn(on) {
    if (!btn) return;
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    if (label) label.textContent = on ? "Show the cover" : "What's inside";
  }
  function unflipAll() {
    cards.forEach(function (f) { if (f.classList.contains("is-flipped")) setBack(f, false); });
    syncBtn(false);
  }
  if (btn) {
    syncBtn(false);
    btn.addEventListener("click", function () {
      var f = stack.querySelector('figure[data-pos="0"]');
      if (!f) return;
      var on = !f.classList.contains("is-flipped");
      if (!on) {
        // hand the card back to the carousel: same state go() gives the active card
        setBack(f, false);
        f.tabIndex = 0; f.setAttribute("role", "button");
        f.setAttribute("aria-label", "Open " + f.querySelector("figcaption").textContent + " full size");
      } else setBack(f, true);
      syncBtn(on);
    });
  }
  // any carousel move (arrows, dots, swipe, drag, lightbox) turns the cards back to their covers
  if ("MutationObserver" in window) {
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) if (list[i].attributeName === "data-pos") { unflipAll(); return; }
    }).observe(stack, { attributes: true, subtree: true, attributeFilter: ["data-pos"] });
  }
  // the request button on a card back opens the request summary instead of the lightbox
  stack.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".x-face--back a[data-req]");
    if (!a) return;
    e.stopPropagation();
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (typeof window.xRequest === "function") window.xRequest(a.getAttribute("data-req-subject") || "Product request", a.getAttribute("data-req-summary") || "Request: Sample product", a);
    else window.open(a.href, "_blank", "noopener");
  }, true);
  // keep Enter and Space on the request button from reaching the card's lightbox key handler
  stack.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest(".x-face--back")) e.stopPropagation();
  }, true);

  // tooltips: keep the bubble on screen, tap to toggle, Escape to dismiss
  var tips = qa(".x-tip", root);
  function place(t) {
    var b = t.querySelector(".x-tip__b"); if (!b) return;
    b.style.setProperty("--tx", "0px");
    var r = b.getBoundingClientRect(), pad = 12, vw = document.documentElement.clientWidth, dx = 0;
    if (r.left < pad) dx = pad - r.left; else if (r.right > vw - pad) dx = vw - pad - r.right;
    if (dx) b.style.setProperty("--tx", dx.toFixed(0) + "px");
  }
  tips.forEach(function (t) {
    t.addEventListener("mouseenter", function () { t.classList.remove("is-closed"); place(t); });
    t.addEventListener("focus", function () { t.classList.remove("is-closed"); place(t); });
    t.addEventListener("blur", function () { t.classList.remove("is-open"); });
    t.addEventListener("click", function (e) {
      if (e.target.closest(".x-tip__b")) return;
      var open = !t.classList.contains("is-open");
      tips.forEach(function (o) { o.classList.remove("is-open"); });
      t.classList.toggle("is-open", open); t.classList.toggle("is-closed", !open);
      if (open) place(t);
    });
    t.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { t.classList.remove("is-open"); t.classList.add("is-closed"); }
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") tips.forEach(function (t) { if (t.classList.contains("is-open") || t.matches(":hover")) { t.classList.remove("is-open"); t.classList.add("is-closed"); } });
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".x-tip")) return;
    tips.forEach(function (t) { t.classList.remove("is-open"); });
  });
})();

/* 2027: global advisory map (U.S. State Department levels) and the Trip Risk Snapshot */
(function () {
  if (window.__mxsgAdv) return;
  var sec = document.getElementById("advisories");
  if (!sec) return;
  window.__mxsgAdv = true;
  var me = document.currentScript;
  var BASE = window.__mxsgBase || (me && me.src ? me.src.replace(/mxsg\.js(\?.*)?$/, "") : "");
  // data files: GitHub Pages copy first (not pinned to a commit, so the daily refresh shows), then next to the bundle
  var PAGES = (function () { var m = /\/(site2027[\w-]*)\/$/.exec(BASE); return m ? "https://brief.momentumxsg.com/" + m[1] + "/data/" : ""; })();
  function getJSON(name) {
    function get(u) { return fetch(u, { mode: "cors" }).then(function (r) { if (!r.ok) throw new Error(name + " " + r.status); return r.json(); }); }
    var local = BASE + "data/" + name;
    if (!PAGES || PAGES === BASE + "data/") return get(local);
    return get(PAGES + name).catch(function () { return get(local); });
  }
  var GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
  var OFFICIAL = "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html";
  var LABEL = { 1: "Exercise Normal Precautions", 2: "Exercise Increased Caution", 3: "Reconsider Travel", 4: "Do Not Travel" };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function fmtDay(iso) { // "2026-12-28" to "Dec 28, 2026" without time zone shifts
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); if (!m) return "";
    return MON[+m[2] - 1] + " " + (+m[3]) + ", " + m[1];
  }
  function norm(s) { return (s || "").normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\u2019']/g, "'").replace(/^the\s+/, "").trim() : String(s).toLowerCase(); }
  function lvText(r) { return "Level " + r.level + ": " + (r.label || LABEL[r.level]); }
  function band(node, lv, text) {
    node.querySelector("i").className = "x-lv" + (lv || 0);
    node.querySelector("em").textContent = text;
    node.style.borderColor = "var(--lv" + (lv || 0) + ")";
  }

  /* ---- data ---- */
  var DATA = null, dataP = null, byCode = {};
  function loadData() {
    if (dataP) return dataP;
    dataP = getJSON("advisories.json").then(function (d) {
      DATA = d;
      d.countries.forEach(function (c) { c.key = norm(c.name); c.keys = [c.key].concat((c.aka || []).map(norm)); byCode[c.iso3] = c; });
      var src = $("x-adv-src"); src.textContent = "";
      src.appendChild(document.createTextNode("Source: "));
      var a = el("a", null, "U.S. Department of State"); a.href = OFFICIAL; a.target = "_blank"; a.rel = "noopener";
      src.appendChild(a);
      var up = new Date(d.updated);
      src.appendChild(document.createTextNode(", updated " + (isNaN(up) ? fmtDay(d.updated) : MON[up.getMonth()] + " " + up.getDate() + ", " + up.getFullYear())));
      buildList(); buildDatalist();
      return d;
    });
    dataP.catch(function (e) {
      if (window.console) console.error(e);
      $("x-adv-msg").textContent = "Advisory data is not available right now. See the official advisories at travel.state.gov.";
      $("x-adv-count").textContent = "Advisory data is not available right now.";
    });
    return dataP;
  }
  function find(text) {
    var k = norm(text); if (!k || !DATA) return null;
    for (var i = 0; i < DATA.countries.length; i++) if (DATA.countries[i].keys.indexOf(k) > -1) return DATA.countries[i];
    return null;
  }

  /* ---- country card ---- */
  var card = $("x-adv-card"), sel = null, pathsBy = {};
  function select(r, scroll) {
    sel = r;
    $("x-adv-name").textContent = r.name;
    band($("x-adv-band"), r.level, lvText(r));
    var parts = $("x-adv-parts"); parts.textContent = "";
    if (r.parts) {
      $("x-adv-date").textContent = "Two separate advisories cover this area.";
      r.parts.forEach(function (p) {
        var li = el("li"), i = el("i"); i.className = "x-lv" + p.level; li.appendChild(i);
        var a = el("a", null, p.name + ": Level " + p.level + ", " + p.label); a.href = p.link; a.target = "_blank"; a.rel = "noopener";
        li.appendChild(a); li.appendChild(document.createTextNode(" (" + fmtDay(p.date) + ")")); parts.appendChild(li);
      });
      parts.hidden = false;
    } else {
      $("x-adv-date").textContent = "Advisory updated " + fmtDay(r.date) + (r.note ? ". " + r.note : "");
      parts.hidden = true;
    }
    var req = $("x-adv-req");
    req.setAttribute("data-req-subject", "Destination brief request: " + r.name);
    req.setAttribute("data-req-summary", "Request: Destination brief\nCountry: " + r.name + "\nState Department advisory: " + lvText(r) +
      (r.date ? " (updated " + fmtDay(r.date) + ")" : ""));
    var off = $("x-adv-off");
    off.href = r.link || OFFICIAL;
    off.hidden = !!r.parts;
    card.hidden = false;
    Object.keys(pathsBy).forEach(function (k) { pathsBy[k].forEach(function (p) { p.classList.remove("is-sel"); }); });
    (r.codes || [r.iso3]).forEach(function (c) { (pathsBy[c] || []).forEach(function (p) { p.classList.add("is-sel"); if (p.parentNode) p.parentNode.appendChild(p); }); });
    [].forEach.call($("x-adv-list").querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-c") === r.iso3 ? "true" : "false"); });
    if (scroll && card.getBoundingClientRect) {
      var rc = card.getBoundingClientRect();
      if (rc.top < 0 || rc.bottom > (window.innerHeight || 800)) card.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    }
  }
  $("x-adv-close").addEventListener("click", function () {
    card.hidden = true; sel = null;
    Object.keys(pathsBy).forEach(function (k) { pathsBy[k].forEach(function (p) { p.classList.remove("is-sel"); }); });
    [].forEach.call($("x-adv-list").querySelectorAll('button[aria-pressed="true"]'), function (b) { b.setAttribute("aria-pressed", "false"); });
  });

  /* ---- searchable picker ---- */
  var q = $("x-adv-q"), list = $("x-adv-list");
  function buildList() {
    list.textContent = "";
    DATA.countries.forEach(function (c) {
      var li = el("li"), b = el("button"), i = el("i");
      b.type = "button"; b.setAttribute("data-c", c.iso3); b.setAttribute("aria-pressed", "false");
      i.className = "x-lv" + c.level; i.setAttribute("aria-hidden", "true");
      b.appendChild(i); b.appendChild(el("span", null, c.name)); b.appendChild(el("em", null, "Level " + c.level));
      b.setAttribute("aria-label", c.name + ", Level " + c.level + ", " + c.label);
      li.appendChild(b); list.appendChild(li);
    });
    filter();
  }
  function filter() {
    if (!DATA) return;
    var k = norm(q.value), n = 0;
    [].forEach.call(list.children, function (li, i) {
      var c = DATA.countries[i], hit = !k || c.keys.some(function (x) { return x.indexOf(k) > -1; });
      li.hidden = !hit; if (hit) n++;
    });
    $("x-adv-count").textContent = k ? (n ? n + (n === 1 ? " match" : " matches") : "No matches. Try another spelling.") : DATA.countries.length + " countries and territories";
  }
  q.addEventListener("input", function () { loadData(); filter(); });
  q.addEventListener("focus", function () { loadData(); });
  q.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); var b = list.querySelector("li:not([hidden]) button"); if (b) b.click(); }
    if (e.key === "ArrowDown") { e.preventDefault(); var f = list.querySelector("li:not([hidden]) button"); if (f) f.focus(); }
  });
  list.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    var vis = [].slice.call(list.querySelectorAll("li:not([hidden]) button")), i = vis.indexOf(document.activeElement);
    if (i < 0) return; e.preventDefault();
    if (e.key === "ArrowDown" && vis[i + 1]) vis[i + 1].focus();
    if (e.key === "ArrowUp") (vis[i - 1] || q).focus();
  });
  list.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button[data-c]"); if (!b) return;
    var r = byCode[b.getAttribute("data-c")]; if (r) select(r, true);
  });

  /* ---- map: TopoJSON decode, Natural Earth projection, inline SVG ---- */
  function decode(topo, obj) {
    var tf = topo.transform, arcs = topo.arcs.map(function (a) {
      var x = 0, y = 0;
      return a.map(function (p) {
        if (tf) { x += p[0]; y += p[1]; return [x * tf.scale[0] + tf.translate[0], y * tf.scale[1] + tf.translate[1]]; }
        return p;
      });
    });
    function ring(ids) {
      var out = [];
      ids.forEach(function (i, k) {
        var a = i < 0 ? arcs[~i].slice().reverse() : arcs[i];
        out = out.concat(k ? a.slice(1) : a);
      });
      return out;
    }
    return obj.geometries.map(function (g) {
      var polys = g.type === "Polygon" ? [g.arcs] : g.type === "MultiPolygon" ? g.arcs : [];
      return { id: g.id, name: (g.properties || {}).name || "", polys: polys.map(function (p) { return p.map(ring); }) };
    });
  }
  function proj(lon, lat) {
    var l = lon * Math.PI / 180, p = lat * Math.PI / 180, p2 = p * p, p4 = p2 * p2;
    return [l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
      p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))];
  }
  var W = 1000, X0 = proj(-180, 0)[0], X1 = proj(180, 0)[0], YT = proj(0, 84)[1], YB = proj(0, -58)[1];
  var K = W / (X1 - X0), H = Math.round((YT - YB) * K);
  function pt(lon, lat) { var q2 = proj(lon, lat); return ((q2[0] - X0) * K).toFixed(1) + " " + ((YT - q2[1]) * K).toFixed(1); }
  function ringPath(r) {
    var cross = false;
    for (var i = 1; i < r.length; i++) if (Math.abs(r[i][0] - r[i - 1][0]) > 180) { cross = true; break; }
    var d = "";
    r.forEach(function (c, i) {
      var lon = c[0]; if (cross && lon < 0) lon += 360; // rings cut by the antimeridian (Chukotka, Wrangel, Fiji) stay in one piece
      d += (i ? "L" : "M") + pt(lon, c[1]);
    });
    return d + "Z";
  }
  function graticule() {
    var d = "", lon, lat;
    for (lon = -150; lon <= 150; lon += 30) { d += "M" + pt(lon, -58); for (lat = -56; lat <= 84; lat += 4) d += "L" + pt(lon, lat); }
    [-30, 0, 30, 60].forEach(function (la) { d += "M" + pt(-180, la); for (lon = -176; lon <= 180; lon += 4) d += "L" + pt(lon, la); });
    return d;
  }
  var NS = "http://www.w3.org/2000/svg", tip = $("x-adv-tip"), stage = $("x-adv-stage"), mapP = null;
  function recFor(f) {
    var al = DATA.map_aliases || {}, codes = al[f.id] || al["name:" + f.name];
    if (codes) {
      var rs = codes.map(function (c) { return byCode[c]; }).filter(Boolean);
      if (rs.length === 1) return rs[0];
      if (rs.length > 1) {
        var lv = Math.max.apply(null, rs.map(function (r) { return r.level; }));
        return { name: rs.map(function (r) { return r.name; }).join(" and "), level: lv, label: LABEL[lv], parts: rs, codes: rs.map(function (r) { return r.iso3; }), iso3: rs[0].iso3 };
      }
    }
    for (var i = 0; i < DATA.countries.length; i++) if (DATA.countries[i].id === f.id) return DATA.countries[i];
    return null;
  }
  function drawMap(topo) {
    var feats = decode(topo, topo.objects.countries);
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
    var sea = document.createElementNS(NS, "path"), outline = "";
    for (var la = -58; la <= 84; la += 2) outline += (la === -58 ? "M" : "L") + pt(-180, la);
    for (la = 84; la >= -58; la -= 2) outline += "L" + pt(180, la);
    sea.setAttribute("d", outline + "Z"); sea.setAttribute("class", "x-adv__sea"); svg.appendChild(sea);
    var gr = document.createElementNS(NS, "path"); gr.setAttribute("d", graticule()); gr.setAttribute("class", "x-adv__grat"); svg.appendChild(gr);
    var g = document.createElementNS(NS, "g"); svg.appendChild(g);
    var noAdv = DATA.no_advisory || {};
    feats.forEach(function (f) {
      if (f.id === "010") return; // Antarctica: listed in the search instead
      var d = ""; f.polys.forEach(function (p) { p.forEach(function (r) { d += ringPath(r); }); });
      if (!d) return;
      var p = document.createElementNS(NS, "path"), r = recFor(f);
      p.setAttribute("d", d); p.setAttribute("class", "x-adv__c"); p.setAttribute("fill-rule", "evenodd");
      p.setAttribute("data-lv", r ? r.level : 0);
      p.__rec = r; p.__name = r ? r.name : (noAdv[f.id] || f.name);
      if (r) (r.codes || [r.iso3]).forEach(function (c) { (pathsBy[c] = pathsBy[c] || []).push(p); });
      g.appendChild(p);
    });
    stage.textContent = ""; stage.style.aspectRatio = W + " / " + H; stage.appendChild(svg);
    if (sel) select(sel);
    var hot = null;
    function hide() { tip.hidden = true; if (hot) hot.classList.remove("is-hot"); hot = null; }
    svg.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      var p = e.target.closest ? e.target.closest(".x-adv__c") : null;
      if (!p) { hide(); return; }
      if (p !== hot) {
        if (hot) hot.classList.remove("is-hot");
        hot = p; p.classList.add("is-hot");
        tip.textContent = "";
        tip.appendChild(el("b", null, p.__name));
        var s = el("span"), i = el("i");
        if (p.__rec) { i.className = "x-lv" + p.__rec.level; s.appendChild(i); s.appendChild(document.createTextNode(lvText(p.__rec))); }
        else s.appendChild(document.createTextNode("No State Department advisory"));
        tip.appendChild(s);
        if (p.__rec) tip.appendChild(el("small", null, p.__rec.parts ? "Two advisories. Click for both." : "Updated " + fmtDay(p.__rec.date) + ". Click for details."));
        tip.hidden = false;
      }
      var box = stage.parentNode.getBoundingClientRect(), x = e.clientX - box.left + 14, y = e.clientY - box.top + 14;
      var tw = tip.offsetWidth, th = tip.offsetHeight;
      if (x + tw > box.width - 8) x = e.clientX - box.left - tw - 14;
      if (y + th > box.height - 8) y = e.clientY - box.top - th - 14;
      tip.style.left = Math.max(8, x) + "px"; tip.style.top = Math.max(8, y) + "px";
    });
    svg.addEventListener("pointerleave", hide);
    svg.addEventListener("click", function (e) {
      var p = e.target.closest ? e.target.closest(".x-adv__c") : null;
      if (p && p.__rec) { hide(); select(p.__rec, true); }
    });
  }
  function loadMap() {
    if (mapP) return mapP;
    $("x-adv-msg").textContent = "Loading the advisory map";
    mapP = Promise.all([loadData(), fetch(GEO_URL, { mode: "cors" }).then(function (r) { if (!r.ok) throw new Error("geometry " + r.status); return r.json(); })])
      .then(function (res) { drawMap(res[1]); })
      .catch(function (e) {
        if (window.console) console.warn(e);
        if (DATA) $("x-adv-msg").textContent = "The map could not load. Use the country search below to see any destination's level.";
      });
    return mapP;
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      if (en.some(function (x) { return x.isIntersecting; })) { io.disconnect(); loadMap(); }
    }, { rootMargin: "400px 0px" });
    io.observe(sec);
  } else loadMap();

  /* ---- Trip Risk Snapshot ---- */
  var form = $("x-snap"), fc = $("x-snap-c"), fs = $("x-snap-s"), fe = $("x-snap-e"), fg = $("x-snap-g"), fm = $("x-snap-m");
  function buildDatalist() {
    var dl = $("x-snap-dl"); dl.textContent = "";
    DATA.countries.forEach(function (c) { var o = el("option"); o.value = c.name; dl.appendChild(o); });
    usDatalist(dl);
  }
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  fs.min = fe.min = today();
  fs.addEventListener("change", function () { if (fs.value) fe.min = fs.value; });
  fc.addEventListener("focus", function () { loadData(); });
  function err(input, msg) {
    var e = $(input.id + "-e"); e.textContent = msg || "";
    if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    return !msg;
  }
  [fc, fs, fe, fg, fm].forEach(function (i) { i.addEventListener("input", function () { if (i.getAttribute("aria-invalid")) err(i, ""); }); });
  var LINES_HIGH = ["Evacuation and safe-haven planning for your dates and locations",
    "Security escort and ground transport assessment",
    "Daily monitoring of the conditions behind the advisory while you travel"];
  var LINES_LOW = ["Neighborhood and transport risk around where you stay and work",
    "Health and medical access, including the nearest capable hospital",
    "Event and protest calendar for your travel dates"];
  var LINES_US = ["Venue and route assessment for your locations and dates",
    "Protest and event calendar for your travel dates",
    "Severe weather and hazard watch for your dates and route"];
  function snapScroll(res) {
    res.hidden = false;
    res.focus({ preventScroll: true });
    var rc = res.getBoundingClientRect();
    if (rc.bottom > (window.innerHeight || 800)) res.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var raw = fc.value, usOnly = US_SUFFIX.test(norm(raw));
    function go() {
      var r = usOnly ? null : find(raw), s = r ? null : usFind(raw), t = today(), ok = true, first = null;
      function chk(input, msg) { if (!err(input, msg)) { ok = false; if (!first) first = input; } }
      chk(fc, !raw.trim() ? "Enter a destination country or U.S. state." : (!r && !s) ? (DATA || usOnly ? "Choose a country or U.S. state from the list." : "Advisory data is not available right now. U.S. states still work, for example Texas, USA.") : "");
      chk(fs, !fs.value ? "Choose a start date." : "");
      chk(fe, !fe.value ? "Choose an end date." : (fs.value && fe.value < fs.value) ? "The end date is before the start date." : fe.value < t ? "Choose dates that have not passed." : "");
      chk(fg, !fg.value ? "Choose a group type." : "");
      chk(fm, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fm.value.trim()) ? "Enter a valid email address." : "");
      if (!ok) { first.focus(); return; }
      var dates = fmtDay(fs.value) + " to " + fmtDay(fe.value), res = $("x-snap-res"), ul = $("x-snap-lines"), ev = $("x-snap-ev"), req = $("x-snap-req"), off = $("x-snap-off");
      ul.textContent = ""; ev.textContent = ""; ev.hidden = true;
      var shz = $("x-snap-hz"); shz.textContent = ""; shz.hidden = true; form.__tok = null;
      if (r) {
        fc.value = r.name;
        $("x-snap-rname").textContent = r.name + ", " + dates;
        band($("x-snap-band"), r.level, lvText(r));
        $("x-snap-date").textContent = "State Department advisory updated " + fmtDay(r.date) + ". Group: " + fg.value + ".";
        (r.level >= 3 ? LINES_HIGH : LINES_LOW).forEach(function (x) { ul.appendChild(el("li", null, x)); });
        req.setAttribute("data-req-subject", "Trip Risk Snapshot: " + r.name + ", " + dates);
        req.setAttribute("data-req-summary", "Request: Full trip risk brief\nDestination: " + r.name + "\nDates: " + dates + "\nGroup type: " + fg.value +
          "\nEmail: " + fm.value.trim() + "\nState Department advisory: " + lvText(r) + " (updated " + fmtDay(r.date) + ")");
        off.href = r.link || OFFICIAL; off.textContent = "Official advisory";
        snapScroll(res);
        return;
      }
      fc.value = s.name + ", USA";
      $("x-snap-rname").textContent = s.name + ", USA, " + dates;
      band($("x-snap-band"), 0, "Checking live alerts");
      $("x-snap-date").textContent = "Loading current National Weather Service alerts.";
      LINES_US.forEach(function (x) { ul.appendChild(el("li", null, x)); });
      off.href = NWS_PAGE; off.textContent = "NWS alerts for " + s.name;
      function fill(live) {
        var a = live ? stateAlerts(s.code) : null, top = a ? topEvents(a) : [];
        if (a) band($("x-snap-band"), a.sv, a.n ? a.n + (a.n === 1 ? " active NWS alert" : " active NWS alerts") : "No active NWS alerts");
        else band($("x-snap-band"), 0, "Live alerts unavailable");
        $("x-snap-date").textContent = (a ? "Current National Weather Service alerts, live as of " + fmtTime(NWS.at) + ". Current conditions, not a forecast for your dates." :
          "Live National Weather Service alerts could not load right now.") + " Group: " + fg.value + ".";
        evList(ev, top);
        req.setAttribute("data-req-subject", "Trip Risk Snapshot: " + s.name + ", USA, " + dates);
        req.__base = "Request: Full trip risk brief (domestic)\nDestination: " + s.name + ", USA\nDates: " + dates + "\nGroup type: " + fg.value +
          "\nEmail: " + fm.value.trim() + "\n" + alertLine(s, a, top);
        req.setAttribute("data-req-summary", req.__base + hzSuffix(s.code));
      }
      fill(!!NWS);
      var snapTok = {}; form.__tok = snapTok;
      hzFill(shz, s.code);
      hzAll().then(function () {
        if (form.__tok !== snapTok) return;
        hzFill(shz, s.code);
        if (req.__base) req.setAttribute("data-req-summary", req.__base + hzSuffix(s.code));
      });
      snapScroll(res);
      if (!NWS) loadNws().then(function () { fill(true); }, function () { fill(false); });
    }
    loadData().then(go, go);
  });

  /* ---- Domestic view: live National Weather Service alerts by state ---- */
  var NWS_URL = "https://api.weather.gov/alerts/active?status=actual";
  var NWS_PAGE = "https://www.weather.gov/alerts";
  var US_GEO = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";
  var US_SUFFIX = /,?\s*(usa|u\.s\.a\.?|u\.s\.?|united states( of america)?)$/;
  var SV = { Extreme: 4, Severe: 3, Moderate: 2, Minor: 1, Unknown: 1 }, SVN = ["None", "Minor", "Moderate", "Severe", "Extreme"];
  var STATES = ("01:AL:Alabama|02:AK:Alaska|04:AZ:Arizona|05:AR:Arkansas|06:CA:California|08:CO:Colorado|09:CT:Connecticut|10:DE:Delaware|" +
    "11:DC:District of Columbia|12:FL:Florida|13:GA:Georgia|15:HI:Hawaii|16:ID:Idaho|17:IL:Illinois|18:IN:Indiana|19:IA:Iowa|20:KS:Kansas|" +
    "21:KY:Kentucky|22:LA:Louisiana|23:ME:Maine|24:MD:Maryland|25:MA:Massachusetts|26:MI:Michigan|27:MN:Minnesota|28:MS:Mississippi|" +
    "29:MO:Missouri|30:MT:Montana|31:NE:Nebraska|32:NV:Nevada|33:NH:New Hampshire|34:NJ:New Jersey|35:NM:New Mexico|36:NY:New York|" +
    "37:NC:North Carolina|38:ND:North Dakota|39:OH:Ohio|40:OK:Oklahoma|41:OR:Oregon|42:PA:Pennsylvania|44:RI:Rhode Island|" +
    "45:SC:South Carolina|46:SD:South Dakota|47:TN:Tennessee|48:TX:Texas|49:UT:Utah|50:VT:Vermont|51:VA:Virginia|53:WA:Washington|" +
    "54:WV:West Virginia|55:WI:Wisconsin|56:WY:Wyoming|72:PR:Puerto Rico").split("|").map(function (x) {
      var p = x.split(":"); return { fips: p[0], code: p[1], name: p[2], key: norm(p[2]) };
    });
  var stBy = {}, stFips = {};
  STATES.forEach(function (st) { stBy[st.code] = st; stFips[st.fips] = st; });
  function usFind(text) {
    var k = norm(text).replace(US_SUFFIX, "").trim();
    if (!k) return null;
    for (var i = 0; i < STATES.length; i++) if (STATES[i].key === k) return STATES[i];
    if (/^[a-z]{2}$/.test(k) && stBy[k.toUpperCase()]) return stBy[k.toUpperCase()];
    return null;
  }
  function usDatalist(dl) { STATES.forEach(function (st) { var o = el("option"); o.value = st.name + ", USA"; dl.appendChild(o); }); }
  usDatalist($("x-snap-dl"));
  function fmtTime(d) {
    try { return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short" }) + ", " + MON[d.getMonth()] + " " + d.getDate(); }
    catch (x) { return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }
  }

  var NWS = null, nwsP = null;
  function loadNws() {
    if (nwsP && !(NWS && Date.now() - NWS.at > 600000)) return nwsP;
    nwsP = fetch(NWS_URL, { mode: "cors", headers: { Accept: "application/geo+json" } }).then(function (r) {
      if (!r.ok) throw new Error("NWS " + r.status);
      return r.json();
    }).then(function (d) {
      var by = {}, total = 0;
      (d.features || []).forEach(function (f) {
        var p = f.properties || {}; if (p.messageType === "Cancel") return;
        var g = p.geocode || {}, seen = {}, hit = false;
        (g.UGC || []).forEach(function (u) { var c = String(u).slice(0, 2); if (stBy[c]) seen[c] = 1; });
        if (!Object.keys(seen).length) (g.SAME || []).forEach(function (u) { var st = stFips[String(u).slice(1, 3)]; if (st) seen[st.code] = 1; });
        Object.keys(seen).forEach(function (c) { (by[c] = by[c] || []).push({ ev: p.event || "Alert", sv: SV[p.severity] || 1, sevName: p.severity || "Unknown" }); hit = true; });
        if (hit) total++;
      });
      NWS = { by: by, at: new Date(), total: total };
      return NWS;
    });
    nwsP.catch(function (e) { if (window.console) console.warn(e); nwsP = null; });
    return nwsP;
  }
  function stateAlerts(code) {
    var list = (NWS && NWS.by[code]) || [], sv = 0;
    list.forEach(function (a) { if (a.sv > sv) sv = a.sv; });
    return { n: list.length, sv: sv, list: list };
  }
  function topEvents(a) {
    var m = {}, out = [];
    a.list.forEach(function (x) { var k = x.ev; if (!m[k]) { m[k] = { ev: k, sv: x.sv, sevName: x.sevName, n: 0 }; out.push(m[k]); } m[k].n++; if (x.sv > m[k].sv) { m[k].sv = x.sv; m[k].sevName = x.sevName; } });
    return out.sort(function (p, q) { return q.sv - p.sv || q.n - p.n; }).slice(0, 3);
  }
  function evList(ul, top) {
    ul.textContent = "";
    top.forEach(function (t) {
      var li = el("li"), i = el("i"); i.className = "x-lv" + t.sv; i.setAttribute("aria-hidden", "true"); li.appendChild(i);
      li.appendChild(el("span", null, t.ev + ", " + t.sevName + (t.n > 1 ? " (" + t.n + ")" : "")));
      ul.appendChild(li);
    });
    ul.hidden = !top.length;
  }
  function alertLine(st, a, top) {
    if (!a) return "Active NWS alerts: live data unavailable at request time";
    return "Active NWS alerts at request time: " + a.n + (a.n ? " (highest: " + SVN[a.sv] + ")" : "") +
      (top.length ? "\nTop alerts: " + top.map(function (t) { return t.ev + " (" + t.sevName + ")"; }).join("; ") : "");
  }

  /* state card */
  var usCard = $("x-us-card"), usSel = null, usPaths = {};
  function usSelect(st, scroll) {
    usSel = st;
    var a = NWS ? stateAlerts(st.code) : null, top = a ? topEvents(a) : [];
    $("x-us-name").textContent = st.name;
    if (a) band($("x-us-band"), a.sv, a.n ? "Highest: " + SVN[a.sv] : "No active alerts");
    else band($("x-us-band"), 0, "Live data unavailable");
    $("x-us-date").textContent = a ? (a.n + (a.n === 1 ? " active alert" : " active alerts") + ". Live as of " + fmtTime(NWS.at) + ".") :
      "Live National Weather Service alerts are not available right now. You can still request a brief.";
    evList($("x-us-ev"), top);
    var req = $("x-us-req");
    req.setAttribute("data-req-subject", "Domestic brief request: " + st.name);
    var base = "Request: Domestic event or travel brief\nState: " + st.name + "\n" + alertLine(st, a, top);
    req.setAttribute("data-req-summary", base + hzSuffix(st.code));
    hzFill($("x-us-hz"), st.code);
    hzAll().then(function () { if (usSel !== st) return; hzFill($("x-us-hz"), st.code); req.setAttribute("data-req-summary", base + hzSuffix(st.code)); });
    var off = $("x-us-off"); off.textContent = "NWS alerts for " + st.name; off.href = NWS_PAGE;
    if (hzCard) hzClose();
    usCard.hidden = false;
    Object.keys(usPaths).forEach(function (k) { usPaths[k].classList.toggle("is-sel", k === st.code); });
    if (usPaths[st.code] && usPaths[st.code].parentNode) usPaths[st.code].parentNode.appendChild(usPaths[st.code]);
    [].forEach.call($("x-us-list").querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-s") === st.code ? "true" : "false"); });
    if (scroll && usCard.getBoundingClientRect) {
      var rc = usCard.getBoundingClientRect();
      if (rc.top < 0 || rc.bottom > (window.innerHeight || 800)) usCard.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    }
  }
  $("x-us-close").addEventListener("click", function () {
    usCard.hidden = true; usSel = null;
    Object.keys(usPaths).forEach(function (k) { usPaths[k].classList.remove("is-sel"); });
    [].forEach.call($("x-us-list").querySelectorAll('button[aria-pressed="true"]'), function (b) { b.setAttribute("aria-pressed", "false"); });
  });

  /* state picker */
  var uq = $("x-us-q"), ulist = $("x-us-list");
  function usBuildList() {
    ulist.textContent = "";
    STATES.forEach(function (st) {
      var a = NWS ? stateAlerts(st.code) : null, li = el("li"), b = el("button"), i = el("i");
      b.type = "button"; b.setAttribute("data-s", st.code); b.setAttribute("aria-pressed", usSel === st ? "true" : "false");
      i.className = "x-lv" + (a ? a.sv : 0); i.setAttribute("aria-hidden", "true");
      b.appendChild(i); b.appendChild(el("span", null, st.name));
      var cnt = a ? (a.n ? a.n + (a.n === 1 ? " alert" : " alerts") : "None") : "";
      b.appendChild(el("em", null, cnt));
      b.setAttribute("aria-label", st.name + (a ? ", " + (a.n ? a.n + " active alerts, highest " + SVN[a.sv] : "no active alerts") : ""));
      li.appendChild(b); ulist.appendChild(li);
    });
    usFilter();
  }
  function usFilter() {
    var k = norm(uq.value).replace(US_SUFFIX, "").trim(), n = 0;
    [].forEach.call(ulist.children, function (li, i) {
      var st = STATES[i], hit = !k || st.key.indexOf(k) > -1 || st.code.toLowerCase() === k;
      li.hidden = !hit; if (hit) n++;
    });
    $("x-us-count").textContent = k ? (n ? n + (n === 1 ? " match" : " matches") : "No matches. Try another spelling.") :
      (NWS ? NWS.total + " active alerts across " + Object.keys(NWS.by).length + " states and territories" : STATES.length + " states, DC and Puerto Rico");
  }
  uq.addEventListener("input", usFilter);
  uq.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); var b = ulist.querySelector("li:not([hidden]) button"); if (b) b.click(); }
    if (e.key === "ArrowDown") { e.preventDefault(); var f = ulist.querySelector("li:not([hidden]) button"); if (f) f.focus(); }
  });
  ulist.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    var vis = [].slice.call(ulist.querySelectorAll("li:not([hidden]) button")), i = vis.indexOf(document.activeElement);
    if (i < 0) return; e.preventDefault();
    if (e.key === "ArrowDown" && vis[i + 1]) vis[i + 1].focus();
    if (e.key === "ArrowUp") (vis[i - 1] || uq).focus();
  });
  ulist.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button[data-s]"); if (!b) return;
    var st = stBy[b.getAttribute("data-s")]; if (st) usSelect(st, true);
  });
  usBuildList();

  /* map: Albers equal-area for the lower 48, with Alaska, Hawaii and Puerto Rico insets */
  function albers(lon0, lat0, p1, p2) {
    var r = Math.PI / 180, s1 = Math.sin(p1 * r), n = (s1 + Math.sin(p2 * r)) / 2, C = Math.cos(p1 * r) * Math.cos(p1 * r) + 2 * n * s1,
      r0 = Math.sqrt(C - 2 * n * Math.sin(lat0 * r)) / n;
    return function (lon, lat) { var rho = Math.sqrt(C - 2 * n * Math.sin(lat * r)) / n, t = n * (lon - lon0) * r; return [rho * Math.sin(t), r0 - rho * Math.cos(t)]; };
  }
  var UW = 960, UH = 600;
  var GROUPS = {
    L48: { f: albers(-96, 37.5, 29.5, 45.5), box: [10, 8, 950, 572] },
    AK: { f: albers(-154, 50, 55, 65), box: [12, 438, 222, 590], inset: true },
    HI: { f: albers(-157, 20, 8, 18), box: [250, 500, 370, 590], inset: true },
    PR: { f: albers(-66.4, 18.2, 18, 19), box: [846, 548, 946, 590], inset: true }
  };
  function groupOf(fips) { return fips === "02" ? "AK" : fips === "15" ? "HI" : fips === "72" ? "PR" : "L48"; }
  function drawUS(topo) {
    var feats = decode(topo, topo.objects.states).filter(function (f) { return stFips[f.id]; });
    feats.forEach(function (f) {
      var G = GROUPS[groupOf(f.id)];
      f.g = G;
      f.rings = [];
      f.polys.forEach(function (p) { p.forEach(function (r) {
        f.rings.push(r.map(function (c) { var lon = c[0]; if (f.id === "02" && lon > 0) lon -= 360; return G.f(lon, c[1]); }));
      }); });
    });
    Object.keys(GROUPS).forEach(function (k) {
      var G = GROUPS[k], x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      feats.forEach(function (f) { if (f.g !== G) return; f.rings.forEach(function (r) { r.forEach(function (q) {
        if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (-q[1] < y0) y0 = -q[1]; if (-q[1] > y1) y1 = -q[1];
      }); }); });
      var b = G.box, k2 = Math.min((b[2] - b[0]) / (x1 - x0), (b[3] - b[1]) / (y1 - y0));
      G.k = k2; G.x0 = x0; G.y0 = y0;
      G.ox = b[0] + ((b[2] - b[0]) - (x1 - x0) * k2) / 2; G.oy = b[1] + ((b[3] - b[1]) - (y1 - y0) * k2) / 2;
      G.w = (x1 - x0) * k2; G.h = (y1 - y0) * k2;
    });
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + UW + " " + UH); svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
    Object.keys(GROUPS).forEach(function (k) {
      var G = GROUPS[k]; if (!G.inset || !isFinite(G.k)) return;
      var rc = document.createElementNS(NS, "rect");
      rc.setAttribute("x", (G.ox - 6).toFixed(1)); rc.setAttribute("y", (G.oy - 6).toFixed(1));
      rc.setAttribute("width", (G.w + 12).toFixed(1)); rc.setAttribute("height", (G.h + 12).toFixed(1)); rc.setAttribute("rx", "8");
      rc.setAttribute("class", "x-us__inset"); svg.appendChild(rc);
    });
    var g = document.createElementNS(NS, "g"); svg.appendChild(g);
    feats.forEach(function (f) {
      var G = f.g, d = "";
      f.rings.forEach(function (r) {
        r.forEach(function (q, i) { d += (i ? "L" : "M") + (G.ox + (q[0] - G.x0) * G.k).toFixed(1) + " " + (G.oy + (-q[1] - G.y0) * G.k).toFixed(1); });
        d += "Z";
      });
      var p = document.createElementNS(NS, "path"), st = stFips[f.id];
      p.setAttribute("d", d); p.setAttribute("class", "x-adv__c x-us__s"); p.setAttribute("fill-rule", "evenodd");
      p.__st = st; usPaths[st.code] = p; g.appendChild(p);
    });
    var stage = $("x-us-stage");
    stage.textContent = ""; stage.style.aspectRatio = UW + " / " + UH; stage.appendChild(svg);
    usSvg = svg;
    usPaint(); hzDraw();
    var tipU = $("x-us-tip"), hot = null;
    function hide() { tipU.hidden = true; if (hot) hot.classList.remove("is-hot"); hot = null; }
    function posTip(e) {
      var box = stage.parentNode.getBoundingClientRect(), x = e.clientX - box.left + 14, y = e.clientY - box.top + 14;
      var tw = tipU.offsetWidth, th = tipU.offsetHeight;
      if (x + tw > box.width - 8) x = e.clientX - box.left - tw - 14;
      if (y + th > box.height - 8) y = e.clientY - box.top - th - 14;
      tipU.style.left = Math.max(8, x) + "px"; tipU.style.top = Math.max(8, y) + "px";
    }
    var hotM = null;
    svg.addEventListener("pointermove", function (e) {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      var mk = e.target.closest ? e.target.closest(".x-hz__m") : null;
      if (mk) {
        if (hot) { hot.classList.remove("is-hot"); hot = null; }
        if (mk !== hotM) {
          hotM = mk; var it = hzFind(mk.getAttribute("data-id"));
          tipU.textContent = "";
          if (it) { tipU.appendChild(el("b", null, it.title)); tipU.appendChild(el("span", null, it.line)); tipU.appendChild(el("small", null, "Click for details.")); }
          tipU.hidden = !it;
        }
        posTip(e); return;
      }
      hotM = null;
      var p = e.target.closest ? e.target.closest(".x-us__s") : null;
      if (!p) { hide(); return; }
      if (p !== hot) {
        if (hot) hot.classList.remove("is-hot");
        hot = p; p.classList.add("is-hot");
        var a = NWS ? stateAlerts(p.__st.code) : null;
        tipU.textContent = "";
        tipU.appendChild(el("b", null, p.__st.name));
        var s2 = el("span"), i = el("i"); i.className = "x-lv" + (a ? a.sv : 0); s2.appendChild(i);
        s2.appendChild(document.createTextNode(a ? (a.n ? a.n + (a.n === 1 ? " alert" : " alerts") + ", highest " + SVN[a.sv] : "No active alerts") : "Live data unavailable"));
        tipU.appendChild(s2);
        tipU.appendChild(el("small", null, "Click for details."));
        tipU.hidden = false;
      }
      posTip(e);
    });
    svg.addEventListener("pointerleave", function () { hotM = null; hide(); });
    svg.addEventListener("click", function (e) {
      var mk = e.target.closest ? e.target.closest(".x-hz__m") : null;
      if (mk) { var it = hzFind(mk.getAttribute("data-id")); hotM = null; hide(); if (it) hzSelect(it, true); return; }
      var p = e.target.closest ? e.target.closest(".x-us__s") : null;
      if (p) { hide(); usSelect(p.__st, true); }
    });
    if (usSel) usSelect(usSel);
  }
  function usPaint() {
    Object.keys(usPaths).forEach(function (c) {
      var p = usPaths[c], a = NWS ? stateAlerts(c) : null;
      p.setAttribute("data-lv", a ? a.sv : 0);
      p.style.setProperty("--fo", a && a.n ? (0.62 + 0.38 * Math.min(a.n, 12) / 12).toFixed(2) : "1");
    });
  }
  function usSource(ok) {
    var src = $("x-us-src"); src.textContent = "";
    src.appendChild(document.createTextNode("Source: "));
    var a = el("a", null, "National Weather Service"); a.href = NWS_PAGE; a.target = "_blank"; a.rel = "noopener"; src.appendChild(a);
    src.appendChild(document.createTextNode(ok ? ", live. Fetched " + fmtTime(NWS.at) + "." : ", live data unavailable right now."));
  }
  var usMapP = null;
  function loadUS() {
    var nw = loadNws().then(function () { usSource(true); usPaint(); usBuildList(); if (usSel) usSelect(usSel); return true; }, function () {
      usSource(false);
      $("x-us-msg").textContent = "Live National Weather Service alerts are not available right now. Pick a state below to request a brief.";
      return false;
    });
    if (!usMapP) {
      $("x-us-msg").textContent = "Loading live National Weather Service alerts";
      usMapP = Promise.all([nw, fetch(US_GEO, { mode: "cors" }).then(function (r) { if (!r.ok) throw new Error("US geometry " + r.status); return r.json(); })])
        .then(function (res) { if (res[0]) drawUS(res[1]); else usMapP = null; })
        .catch(function (e) {
          if (window.console) console.warn(e); usMapP = null;
          if (NWS) $("x-us-msg").textContent = "The map could not load. Use the state search below to see live alert counts.";
        });
    }
    return nw;
  }

  /* ---- Domestic hazard layers: USGS earthquakes and NIFC wildfires (live in the browser), FAA airport delays (baked) ---- */
  var EQ_URL = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson";
  var EQ_PAGE = "https://earthquake.usgs.gov/earthquakes/map/";
  var FIRE_URL = "https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Incident_Locations_Current/FeatureServer/0/query?" + [
    "where=" + encodeURIComponent("IncidentTypeCategory='WF' AND IncidentSize>=100 AND (PercentContained IS NULL OR PercentContained<100)"),
    "outFields=" + encodeURIComponent("IncidentName,IncidentSize,PercentContained,POOState,POOCounty,FireDiscoveryDateTime,ModifiedOnDateTime_dt,UniqueFireIdentifier"),
    "orderByFields=" + encodeURIComponent("IncidentSize DESC"), "resultRecordCount=500", "f=geojson"].join("&");
  var FIRE_PAGE = "https://data-nifc.opendata.arcgis.com/datasets/nifc::current-wildland-fire-incident-locations/about";
  var FAA_PAGE = "https://nasstatus.faa.gov/";
  var HZ = { eq: null, fire: null, air: null }, hzP = {}, hzErr = {};
  var LAYERS = { wx: true, eq: false, fire: false, air: false };
  var HZNAME = { eq: "Earthquakes", fire: "Wildfires", air: "Airport delays" };
  var AIRK = { closure: 4, stop: 3, gdp: 2, delay: 1 };
  var STLONG = STATES.slice().sort(function (p, q) { return q.name.length - p.name.length; });
  var usSvg = null, hzSel = null;
  function fmtN(n) { try { return Math.round(n).toLocaleString("en-US"); } catch (x) { return String(Math.round(n)); } }
  function inUS(lon, lat) { return lat > 17 && lat < 72 && (lon < -64 || lon > 170); }
  function placeState(place, lon, lat) {
    if (!inUS(lon, lat)) return null;
    var m = /,\s*([A-Za-z .]+)$/.exec(place || "");
    if (m) {
      var t = m[1].trim();
      if (/^[A-Z]{2}$/.test(t)) return stBy[t] || null;
      var k = norm(t);
      for (var i = 0; i < STATES.length; i++) if (STATES[i].key === k) return STATES[i];
    }
    for (var j = 0; j < STLONG.length; j++) if (new RegExp("\\b" + STLONG[j].name + "\\b").test(place || "")) return STLONG[j];
    return null;
  }
  function fetchJSON(u) { return fetch(u, { mode: "cors" }).then(function (r) { if (!r.ok) throw new Error(u.split("?")[0] + " " + r.status); return r.json(); }); }
  function parseEq(d) {
    var items = [];
    (d.features || []).forEach(function (f) {
      var p = f.properties || {}, c = (f.geometry || {}).coordinates || [];
      if (typeof p.mag !== "number" || p.mag < 2.5 || c.length < 2) return;
      var st = placeState(p.place, c[0], c[1]); if (!st) return;
      var when = new Date(p.time), place = p.place || "Location not given", mag = p.mag.toFixed(1);
      items.push({ L: "eq", id: "eq:" + (f.id || items.length), lon: c[0], lat: c[1], st: st, v: p.mag,
        kick: "Earthquake", title: "M" + mag + ", " + place, short: "M" + mag + " earthquake",
        line: "Magnitude " + mag + ", " + fmtTime(when),
        facts: [["Magnitude", mag + (p.magType ? " (" + p.magType + ")" : "")], ["Location", place], ["Time", fmtTime(when)],
          ["Depth", typeof c[2] === "number" ? c[2].toFixed(1) + " km" : "Not given"], ["Review status", p.status === "reviewed" ? "Reviewed by a seismologist" : "Automatic, not yet reviewed"]],
        link: /^https:\/\/earthquake\.usgs\.gov\//.test(p.url || "") ? p.url : EQ_PAGE, linkText: "USGS event page", place: place });
    });
    items.sort(function (p, q) { return q.v - p.v; });
    return { items: items, at: new Date(), meta: (d.metadata || {}) };
  }
  function parseFire(d) {
    var items = [];
    (d.features || []).forEach(function (f, i) {
      var p = f.properties || {}, c = (f.geometry || {}).coordinates || [];
      if (c.length < 2) return;
      var code = String(p.POOState || "").replace(/^US-/, ""), st = stBy[code] || null;
      var name = String(p.IncidentName || "Unnamed").trim(), acres = +p.IncidentSize || 0;
      var pc = p.PercentContained == null ? null : +p.PercentContained;
      var short = /\bfire\b|\bcomplex\b/i.test(name) ? name : name + " incident";
      var disc = p.FireDiscoveryDateTime ? new Date(p.FireDiscoveryDateTime) : null, mod = p.ModifiedOnDateTime_dt ? new Date(p.ModifiedOnDateTime_dt) : null;
      var where = (p.POOCounty ? p.POOCounty + " County, " : "") + (st ? st.name : code || "State not given");
      items.push({ L: "fire", id: "fire:" + (p.UniqueFireIdentifier || i), lon: c[0], lat: c[1], st: st, v: acres,
        kick: "Wildfire", title: name, short: short, place: short + ", " + (st ? st.name : code),
        line: fmtN(acres) + " acres, " + (pc == null ? "containment not reported" : pc + "% contained"),
        facts: [["Size", fmtN(acres) + " acres"], ["Contained", pc == null ? "Not reported" : pc + "%"], ["Location", where],
          ["Discovered", disc && !isNaN(disc) ? MON[disc.getMonth()] + " " + disc.getDate() + ", " + disc.getFullYear() : "Not given"],
          ["Record updated", mod && !isNaN(mod) ? fmtTime(mod) : "Not given"]],
        link: FIRE_PAGE, linkText: "NIFC incident data" });
    });
    items.sort(function (p, q) { return q.v - p.v; });
    return { items: items, at: new Date() };
  }
  function parseAir(d) {
    var f = (d && d.faa) || {}, items = [];
    (f.airports || []).forEach(function (a) {
      var st = stBy[a.state] || null, evs = a.events || [], top = evs[0] || {};
      var facts = [];
      evs.forEach(function (e) {
        facts.push(["Type", e.label + (e.dir ? ", " + e.dir.toLowerCase() + "s" : "")]);
        if (e.reason) facts.push(["Reason", e.reason]);
        if (e.avg) facts.push(["Average delay", e.avg]);
        if (e.min && e.max) facts.push(["Delay range", e.min + " to " + e.max]);
        else if (e.max) facts.push(["Maximum delay", e.max]);
        if (e.trend) facts.push(["Trend", e.trend]);
        if (e.end) facts.push(["Expected end", e.end]);
        if (e.reopen) facts.push(["Expected to reopen", e.reopen.replace(/\.$/, "")]);
      });
      var nm = a.name || a.code;
      items.push({ L: "air", id: "air:" + a.code, lon: a.lon, lat: a.lat, st: st, v: AIRK[a.kind] || 1, kind: a.kind, code: a.code,
        kick: "Airport delay", title: a.code + ", " + nm, short: a.code + " " + (top.label || "delay").toLowerCase(), place: a.code + " (" + nm + ")",
        line: (top.label || "Delay") + (top.avg ? ", average " + top.avg : top.max ? ", up to " + top.max : ""),
        facts: [["Airport", nm + (a.city ? ", " + a.city : "") + (a.state ? ", " + a.state : "")]].concat(facts),
        link: FAA_PAGE, linkText: "FAA airport status", mapped: typeof a.lat === "number" && typeof a.lon === "number" });
    });
    items.sort(function (p, q) { return q.v - p.v || (p.code < q.code ? -1 : 1); });
    var asOf = f.as_of ? new Date(f.as_of) : null;
    return { items: items, at: new Date(), asOf: asOf && !isNaN(asOf) ? asOf : null };
  }
  function getHz(k) {
    if (HZ[k] && Date.now() - HZ[k].at < 600000) return Promise.resolve(HZ[k]);
    if (hzP[k]) return hzP[k];
    var p = k === "eq" ? fetchJSON(EQ_URL).then(parseEq) : k === "fire" ? fetchJSON(FIRE_URL).then(function (d) {
      if (d && d.error) throw new Error("NIFC " + (d.error.message || "error")); return parseFire(d); }) : getJSON("hazards.json").then(parseAir);
    hzP[k] = p.then(function (d) { HZ[k] = d; hzErr[k] = false; hzP[k] = null; return d; },
      function (e) { hzErr[k] = true; hzP[k] = null; if (window.console) console.warn(e); throw e; });
    return hzP[k];
  }
  function settle(ps) { return Promise.all(ps.map(function (p) { return p.then(function (v) { return v; }, function () { return null; }); })); }
  function hzAll() { return settle([getHz("eq"), getHz("fire"), getHz("air")]); }

  /* hazards inside one state, for the state card and the Trip Risk Snapshot */
  function hzInState(code) {
    var out = [];
    function of(k) { return HZ[k] ? HZ[k].items.filter(function (x) { return x.st && x.st.code === code; }) : []; }
    var q = of("eq"), f = of("fire"), a = of("air");
    if (q.length) out.push({ k: "eq", t: "Earthquakes, past day: " + q.length + ", largest M" + q[0].v.toFixed(1) + " (" + q[0].place + ")" });
    if (f.length) out.push({ k: "fire", t: "Wildfires over 100 acres: " + f.length + ", largest: " + f[0].short + " (" + f[0].line + ")" });
    if (a.length) out.push({ k: "air", t: "Airport delays: " + a.slice(0, 3).map(function (x) { return x.code + " " + x.line.charAt(0).toLowerCase() + x.line.slice(1); }).join("; ") + (a.length > 3 ? "; and " + (a.length - 3) + " more" : "") });
    return out;
  }
  function hzFill(ul, code) {
    ul.textContent = "";
    var lines = hzInState(code);
    lines.forEach(function (l) {
      var li = el("li"), i = el("i", "x-hz__k x-hz__k--" + l.k); i.setAttribute("aria-hidden", "true"); li.appendChild(i);
      li.appendChild(el("span", null, l.t)); ul.appendChild(li);
    });
    ul.hidden = !lines.length;
    return lines;
  }
  function hzSuffix(code) {
    var lines = hzInState(code);
    return lines.length ? "\nOther live hazards at request time:\n" + lines.map(function (l) { return "- " + l.t; }).join("\n") : "";
  }

  /* drawing */
  function usXY(it) {
    if (typeof it.lon !== "number" || typeof it.lat !== "number" || !it.st) return null;
    var G = GROUPS[groupOf(it.st.fips)]; if (!G || !isFinite(G.k)) return null;
    var lon = it.lon; if (it.st.fips === "02" && lon > 0) lon -= 360;
    var q = G.f(lon, it.lat), x = G.ox + (q[0] - G.x0) * G.k, y = G.oy + (-q[1] - G.y0) * G.k, b = G.box;
    if (x < b[0] - 10 || x > b[2] + 10 || y < b[1] - 10 || y > b[3] + 10) return null;
    return [x, y];
  }
  function svgEl(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function hzDraw() {
    if (!usSvg) return;
    var old = usSvg.querySelector(".x-hz__layer"); if (old) old.parentNode.removeChild(old);
    var top = svgEl("g", { "class": "x-hz__layer" });
    ["fire", "eq", "air"].forEach(function (k) {
      if (!LAYERS[k] || !HZ[k]) return;
      var g = svgEl("g", { "class": "x-hz__g x-hz__g--" + k });
      HZ[k].items.slice().reverse().forEach(function (it) {
        var xy = usXY(it); it.drawn = !!xy; if (!xy) return;
        var m = svgEl("g", { "class": "x-hz__m", "data-id": it.id, transform: "translate(" + xy[0].toFixed(1) + " " + xy[1].toFixed(1) + ")" });
        m.appendChild(svgEl("circle", { "class": "x-hz__hit", r: 13 }));
        if (k === "eq") m.appendChild(svgEl("circle", { "class": "x-hz__eq", r: Math.min(18, 3 + (it.v - 2.5) * 3.2).toFixed(1) }));
        else if (k === "fire") { var s = Math.min(16, 6 + Math.max(0, Math.log(it.v / 100) / Math.LN10) * 3); m.appendChild(svgEl("path", { "class": "x-hz__fire", d: "M0 " + (-s).toFixed(1) + "L" + (s * .92).toFixed(1) + " " + (s * .7).toFixed(1) + "H" + (-s * .92).toFixed(1) + "Z" })); }
        else m.appendChild(svgEl("rect", { "class": "x-hz__air x-hz__air--" + it.kind, x: -6.5, y: -6.5, width: 13, height: 13, rx: 3.5 }));
        if (hzSel && hzSel.id === it.id) m.classList.add("is-sel");
        g.appendChild(m);
      });
      top.appendChild(g);
    });
    usSvg.appendChild(top);
  }
  function hzList() {
    var ul = $("x-hz-list"), det = $("x-hz-more"), n = 0; ul.textContent = "";
    ["air", "fire", "eq"].forEach(function (k) {
      if (!LAYERS[k] || !HZ[k]) return;
      HZ[k].items.forEach(function (it) {
        var li = el("li"), b = el("button"), i = el("i", k === "air" ? "x-hz__a x-hz__a--" + it.kind : "x-hz__k x-hz__k--" + k);
        b.type = "button"; b.setAttribute("data-id", it.id); i.setAttribute("aria-hidden", "true");
        b.appendChild(i); b.appendChild(el("span", null, it.title)); b.appendChild(el("em", null, it.L === "eq" ? it.facts[2][1] : it.line));
        li.appendChild(b); ul.appendChild(li); n++;
      });
    });
    var any = LAYERS.eq || LAYERS.fire || LAYERS.air;
    det.hidden = !any;
    $("x-hz-sum").textContent = n ? "List the " + n + (n === 1 ? " hazard" : " hazards") + " in the layers you turned on" : "No hazards to list in the layers you turned on";
  }
  function hzSource(k) {
    var p = $("x-hz-src-" + k); if (!p) return;
    p.textContent = "Source: ";
    var a = el("a", null, k === "eq" ? "USGS" : k === "fire" ? "NIFC WFIGS" : "FAA NAS Status");
    a.href = k === "eq" ? EQ_PAGE : k === "fire" ? FIRE_PAGE : FAA_PAGE; a.target = "_blank"; a.rel = "noopener"; p.appendChild(a);
    var d = HZ[k], t;
    if (hzErr[k] && !d) t = ", data unavailable right now.";
    else if (!d) t = ", loading.";
    else if (k === "air") t = d.asOf ? ". Last change recorded " + fmtTime(d.asOf) + ". Checked about every 30 minutes." : ". Checked about every 30 minutes.";
    else t = ", live. Fetched " + fmtTime(d.at) + ".";
    p.appendChild(document.createTextNode(t));
  }
  function hzStatus() {
    var parts = [];
    ["eq", "fire", "air"].forEach(function (k) {
      if (!LAYERS[k]) return;
      var d = HZ[k];
      if (!d) { parts.push(hzErr[k] ? HZNAME[k] + " could not load right now." : "Loading " + HZNAME[k].toLowerCase() + "."); return; }
      var n = d.items.length;
      parts.push(k === "eq" ? (n ? n + (n === 1 ? " earthquake" : " earthquakes") + " of magnitude 2.5 or more in the past day." : "No earthquakes of magnitude 2.5 or more in the past day.") :
        k === "fire" ? (n ? n + (n === 1 ? " active wildfire" : " active wildfires") + " of 100 acres or more." : "No active wildfires of 100 acres or more.") :
        (n ? n + (n === 1 ? " airport" : " airports") + " with FAA delays or closures." : "No FAA airport delays reported."));
    });
    $("x-hz-status").textContent = parts.join(" ");
  }
  function hzRefresh() {
    ["eq", "fire", "air"].forEach(function (k) {
      var on = LAYERS[k], lg = document.querySelector('#domestic [data-lg="' + k + '"]'); if (lg) lg.hidden = !on;
      if (on) hzSource(k);
    });
    var wl = document.querySelector('#domestic [data-lg="wx"]'); if (wl) wl.hidden = !LAYERS.wx;
    $("x-us-stage").classList.toggle("is-nowx", !LAYERS.wx);
    if (hzSel && !LAYERS[hzSel.L]) hzClose();
    hzDraw(); hzList(); hzStatus();
  }
  function hzShowLayer(k) {
    hzRefresh();
    getHz(k).then(hzRefresh, hzRefresh);
  }
  [].forEach.call(document.querySelectorAll("#domestic .x-hz__chip"), function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-layer"), on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on ? "true" : "false"); LAYERS[k] = on;
      if (k === "wx" || !on) hzRefresh(); else hzShowLayer(k);
    });
  });

  /* hazard card */
  var hzCard = $("x-hz-card");
  function hzSelect(it, scroll) {
    hzSel = it;
    $("x-hz-k").textContent = it.kick;
    $("x-hz-name").textContent = it.title;
    $("x-hz-date").textContent = it.L === "air" ? (HZ.air && HZ.air.asOf ? "FAA status, last change recorded " + fmtTime(HZ.air.asOf) + ". Delays change by the minute." : "FAA status. Delays change by the minute.") :
      it.L === "eq" ? "USGS, live. Fetched " + fmtTime(HZ.eq.at) + "." : "NIFC, live. Fetched " + fmtTime(HZ.fire.at) + ". Reported by the agencies on the incident.";
    var ul = $("x-hz-facts"); ul.textContent = "";
    it.facts.forEach(function (f) { var li = el("li"); li.appendChild(el("b", null, f[0])); li.appendChild(el("span", null, f[1])); ul.appendChild(li); });
    var req = $("x-hz-req");
    req.setAttribute("data-req-subject", "Brief request: " + it.place + " hazard");
    req.setAttribute("data-req-summary", "Request: Travel or event brief\nHazard: " + it.kick + ", " + it.title + "\n" +
      it.facts.map(function (f) { return f[0] + ": " + f[1]; }).join("\n") + "\nSource: " + it.linkText + " (" + it.link + ")");
    var off = $("x-hz-off"); off.href = it.link; off.textContent = it.linkText;
    usCard.hidden = true;
    hzCard.hidden = false;
    if (usSvg) [].forEach.call(usSvg.querySelectorAll(".x-hz__m"), function (m) { m.classList.toggle("is-sel", m.getAttribute("data-id") === it.id); if (m.getAttribute("data-id") === it.id) m.parentNode.appendChild(m); });
    if (scroll && hzCard.getBoundingClientRect) {
      var rc = hzCard.getBoundingClientRect();
      if (rc.top < 0 || rc.bottom > (window.innerHeight || 800)) hzCard.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    }
  }
  function hzClose() {
    hzCard.hidden = true; hzSel = null;
    if (usSvg) [].forEach.call(usSvg.querySelectorAll(".x-hz__m.is-sel"), function (m) { m.classList.remove("is-sel"); });
  }
  function hzFind(id) {
    var out = null;
    ["eq", "fire", "air"].forEach(function (k) { if (HZ[k]) HZ[k].items.forEach(function (x) { if (x.id === id) out = x; }); });
    return out;
  }
  $("x-hz-close").addEventListener("click", hzClose);
  $("x-hz-list").addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button[data-id]"); if (!b) return;
    var it = hzFind(b.getAttribute("data-id")); if (it) hzSelect(it, true);
  });

  /* Global / Domestic toggle */
  var TXT = {
    g: ["The global advisory picture.", "Every country shaded by its current U.S. State Department Travel Advisory level. Hover or tap a country, or search for one below."],
    d: ["The domestic hazard picture.", "Every state shaded by its active National Weather Service alerts, live. Hover or tap a state, or search for one below."]
  };
  function setMode(dom) {
    $("x-advtog-g").setAttribute("aria-pressed", dom ? "false" : "true");
    $("x-advtog-d").setAttribute("aria-pressed", dom ? "true" : "false");
    $("x-adv-global").hidden = dom; $("domestic").hidden = !dom;
    $("x-adv-pick").hidden = dom; $("x-us-pick").hidden = !dom;
    $("x-adv-title").textContent = TXT[dom ? "d" : "g"][0];
    $("x-adv-lede").textContent = TXT[dom ? "d" : "g"][1];
    if (dom) loadUS(); else loadMap();
  }
  $("x-advtog-g").addEventListener("click", function () { setMode(false); });
  $("x-advtog-d").addEventListener("click", function () { setMode(true); });
  if (location.hash === "#domestic") setMode(true);

  /* ---- Build Your Brief: assembles the product from who, where, what and when ---- */
  (function () {
    var f = $("x-bb-form"); if (!f) return;
    var wIn = $("x-bb-where"), dl = $("x-bb-dl"), bs = $("x-bb-s"), be = $("x-bb-e"), dlDone = false;
    usDatalist(dl);
    function addCountries() {
      if (dlDone || !DATA) return; dlDone = true;
      var first = dl.firstChild;
      DATA.countries.forEach(function (c) { var o = el("option"); o.value = c.name; dl.insertBefore(o, first); });
    }
    wIn.addEventListener("focus", function () { loadData().then(function () { addCountries(); update(); }, function () {}); });
    bs.min = be.min = today();
    bs.addEventListener("change", function () { if (bs.value) be.min = bs.value; });
    function val(n) { var x = f.querySelector('input[name="' + n + '"]:checked'); return x ? x.value : ""; }
    function where() {
      var raw = wIn.value; if (!raw.trim()) return null;
      var usOnly = US_SUFFIX.test(norm(raw)), r = usOnly ? null : find(raw);
      if (r) return { c: r, name: r.name };
      var st = usFind(raw); if (st) return { s: st, name: st.name + ", USA" };
      return null;
    }
    function addDays(iso, n) { var p = iso.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2] + n); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
    var SIX = "Six-domain assessment: personal security, cyber and digital, health and medical, geopolitical, criminal and kidnap for ransom, infrastructure and logistics";
    function build(who, wh, what, pl, high) {
      var ep = who === "EP team support", ev = !ep && (what === "Public event" || what === "Conference or summit"), rel = what === "Relocation or extended stay";
      var name = ep ? "Protective Intelligence Support Package" : ev ? "Event Threat Matrix and Mitigation Plan" : rel ? "Travel Risk Intelligence Brief, extended stay" : "Travel Risk Intelligence Brief";
      var secs = [SIX];
      if (ep) secs.push("Advance work report for each location", "Principal threat profile", "Staff intelligence briefing for the detail");
      if (ev) secs.push("Threat matrix scoring each scenario by likelihood and impact", "Mitigation plan for the priority scenarios");
      if (who === "Executive" && !ep) secs.push("Executive threat assessment");
      if (rel) secs.push("Neighborhood and housing area assessment");
      if (what === "Mission trip") secs.push("Health and medical access near each site, including the nearest capable hospital");
      secs.push(ev ? "Routes, rally points and safe havens around the venue" : "Secure routes and safe havens");
      if (high) secs.push("Evacuation planning");
      secs.push(ev ? "Indicators and warnings in the run-up to the event" : "Indicators and warnings for your dates");
      if (!ep && !ev) secs.push("Five priority actions");
      secs.push(ep ? "Monitoring cadence: monitoring on the move, throughout the detail" :
        ev ? "Monitoring cadence: through the event, with an event-day watch" :
        rel ? "Monitoring cadence: through the stay, with alerts if conditions change" :
        high ? "Monitoring cadence: Daily Monitoring Digest while you are there, then 30 days of monitoring after travel" :
        "Monitoring cadence: 30 days of monitoring after travel, with alerts if conditions change");
      if (ep || ev || what === "Mission trip") secs.push("After-action report");
      var when = ep ? "Before the advance team arrives, then daily updates" : ev ? "At least 5 days before the event, with an update in the final 48 hours" :
        rel ? "Before the move, then monthly updates" : "48 to 72 hours before departure";
      var lead = ep ? 3 : ev ? 5 : rel ? 7 : 2;
      if (wh) when += " (by " + fmtDay(addDays(wh, -lead)) + ")";
      if (wh && wh <= addDays(today(), 3)) when += ". Short notice: a 48-hour rapid assessment is available.";
      else when += ".";
      return { name: name, secs: secs, when: when };
    }
    var seq = 0;
    function update() {
      var who = val("bb-who"), what = val("bb-what"), pl = where(), s = bs.value, e = be.value, my = ++seq;
      var bad = s && e && e < s;
      $("x-bb-e-e").textContent = bad ? "The end date is before the start date." : "";
      if (bad) be.setAttribute("aria-invalid", "true"); else be.removeAttribute("aria-invalid");
      var dates = s ? fmtDay(s) + (e && !bad ? " to " + fmtDay(e) : "") : "";
      var left = [who, pl, what, s && !bad].filter(function (x) { return !x; }).length;
      var placeLine = "", high = false, box = $("x-bb-place");
      if (pl && pl.c) {
        high = pl.c.level >= 3;
        band($("x-bb-band"), pl.c.level, lvText(pl.c));
        $("x-bb-lv").textContent = "U.S. State Department advisory for " + pl.c.name + ", updated " + fmtDay(pl.c.date) + ".";
        placeLine = "State Department advisory: " + lvText(pl.c) + " (updated " + fmtDay(pl.c.date) + ")";
        box.hidden = false;
      } else if (pl && pl.s) {
        if (NWS) {
          var a = stateAlerts(pl.s.code); high = a.sv >= 3;
          band($("x-bb-band"), a.sv, a.n ? a.n + (a.n === 1 ? " active NWS alert" : " active NWS alerts") + ", highest " + SVN[a.sv] : "No active NWS alerts");
          $("x-bb-lv").textContent = "National Weather Service alerts for " + pl.s.name + ", live as of " + fmtTime(NWS.at) + ". Current conditions, not a forecast for your dates.";
          placeLine = "Active NWS alerts at request time: " + a.n + (a.n ? " (highest: " + SVN[a.sv] + ")" : "");
        } else {
          band($("x-bb-band"), 0, "Checking live alerts");
          $("x-bb-lv").textContent = "Loading current National Weather Service alerts.";
          placeLine = "Active NWS alerts: not loaded at request time";
          loadNws().then(function () { if (my === seq) update(); }, function () {
            if (my !== seq) return; band($("x-bb-band"), 0, "Live alerts unavailable"); $("x-bb-lv").textContent = "Live National Weather Service alerts could not load right now.";
          });
        }
        box.hidden = false;
      } else box.hidden = true;
      var b = build(who, s, what, pl, high);
      $("x-bb-name").textContent = b.name;
      var forTxt = [who ? "For: " + who : "", pl ? "Where: " + pl.name : "", what ? "What: " + what : "", dates ? "When: " + dates : ""].filter(Boolean).join(". ");
      $("x-bb-for").textContent = forTxt ? forTxt + "." : "Make your choices to fill in the details.";
      var ul = $("x-bb-secs"); ul.textContent = "";
      b.secs.forEach(function (x) { ul.appendChild(el("li", null, x)); });
      $("x-bb-when").textContent = b.when;
      $("x-bb-steps").textContent = left ? left + (left === 1 ? " choice left" : " of 4 choices left") : "All four choices made. Request it as built, or tell us what to change.";
      var req = $("x-bb-req");
      req.setAttribute("data-req-subject", "Brief request: " + b.name + (pl ? ", " + pl.name : "") + (dates ? ", " + dates : ""));
      req.setAttribute("data-req-summary", "Request: " + b.name +
        "\nWho: " + (who || "Not chosen") + "\nWhere: " + (pl ? pl.name : (wIn.value.trim() ? wIn.value.trim() + " (not in the list)" : "Not chosen")) +
        "\nWhat: " + (what || "Not chosen") + "\nWhen: " + (dates || "Not chosen") + (placeLine ? "\n" + placeLine : "") +
        "\nSections:\n" + b.secs.map(function (x) { return "- " + x; }).join("\n") + "\nDelivery: " + b.when);
    }
    f.addEventListener("input", update);
    f.addEventListener("change", update);
    f.addEventListener("submit", function (e) { e.preventDefault(); });
    update();
  })();

  /* Latest Weekly Risk Outlook card: baked into the markup, refreshed from outlook.json */
  (function () {
    var card = $("x-lt"); if (!card) return;
    function show(o) {
      if (!o || !o.title || !/^https:\/\/www\.momentumxsg\.com\//.test(o.url || "")) return;
      $("x-lt-title").textContent = o.title;
      if (o.excerpt) $("x-lt-ex").textContent = o.excerpt;
      var t = $("x-lt-date"); if (o.date) { t.textContent = fmtDay(o.date); t.setAttribute("datetime", o.date); }
      $("x-lt-url").href = o.url;
      var im = $("x-lt-img");
      if (o.image && /^https:\/\//.test(o.image)) { if (im.getAttribute("src") !== o.image) im.src = o.image; im.parentNode.hidden = false; }
      else im.parentNode.hidden = true;
    }
    var go = function () { getJSON("outlook.json").then(show, function (e) { if (window.console) console.warn(e); }); };
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (en) { if (en.some(function (x) { return x.isIntersecting; })) { io2.disconnect(); go(); } }, { rootMargin: "600px 0px" });
      io2.observe(card);
    } else go();
  })();
})();

/* Indicators and warnings board: this week's Risk Outlook items from data/indicators.json (3 or more items),
   otherwise the fictional sample in the markup. Missing fields show a neutral dash; nothing is filled in. */
(function () {
  var b = document.getElementById("x-iw");
  if (!b || window.__mxsgIw) return;
  window.__mxsgIw = true;
  var chips = [].slice.call(b.querySelectorAll(".x-iw__chips .x-chipb")), cnt = document.getElementById("x-iw-count"), tl = b.querySelector(".x-iw__tl");
  function rows() { return [].slice.call(b.querySelectorAll(".x-iw__row")); }
  function dots() { return [].slice.call(b.querySelectorAll(".x-iw__dot[data-trend]")); }
  function match(n, f) {
    var g = n.getAttribute("data-grade"), t = n.getAttribute("data-trend");
    return f === "all" || (f === "AB" ? g === "A" || g === "B" : f === "C" ? g === "C" : t === f);
  }
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.getAttribute("data-f"), n = 0, r = rows();
      chips.forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
      r.forEach(function (x) { var m = match(x, f); x.hidden = !m; if (m) n++; });
      dots().forEach(function (d) { d.classList.toggle("is-dim", !match(d, f)); });
      cnt.textContent = "Showing " + n + " of " + r.length + (b.classList.contains("is-live") ? " items" : " indicators");
    });
  });
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function play() {
    if (reduce || !("IntersectionObserver" in window)) { tl.classList.add("is-play"); return; }
    var io = new IntersectionObserver(function (en) {
      if (en.some(function (x) { return x.isIntersecting; })) { io.disconnect(); tl.classList.add("is-play"); }
    }, { threshold: 0.35 });
    io.observe(tl);
  }

  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var TR = { Rising: ["up", "rising", '<path d="M3 10.5l7.5-7.5M5 3h5.5v5.5"/>'], Steady: ["flat", "steady", '<path d="M1.5 7h10M8 3.5L11.5 7 8 10.5"/>'], Falling: ["down", "falling", '<path d="M3 3.5l7.5 7.5M10.5 5.5V11H5"/>'] };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function day(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); return m ? { y: +m[1], m: +m[2], d: +m[3], t: Date.UTC(+m[1], +m[2] - 1, +m[3]) } : null; }
  function short(iso) { var x = day(iso); return x ? MON[x.m - 1] + " " + x.d : ""; }
  function long(iso) { var x = day(iso); return x ? MON[x.m - 1] + " " + x.d + ", " + x.y : ""; }
  function dash(lbl) { var s = el("span", "x-iw__na", "-"); s.setAttribute("aria-label", lbl); return s; }
  function str(v) { return typeof v === "string" ? v.replace(/\s*[\u2014\u2013]\s*/g, ", ").trim() : ""; }

  function render(d) {
    var items = (d && d.items || []).filter(function (x) { return x && str(x.indicator); });
    if (items.length < 3 || !/^https:\/\//.test(d.source_url || "")) return false;
    b.classList.add("is-live");
    var k = b.querySelector(".x-iw__top .x-adv__k"); if (k) k.textContent = "From this week's Risk Outlook";
    var h = b.querySelector(".x-iw__h"); if (h) h.textContent = str(d.title) || "MXSG Weekly Risk Outlook";
    var meta = b.querySelector(".x-iw__meta");
    if (meta) {
      meta.textContent = items.length + " items from the " + (str(d.section) || "Outlook") + (d.updated ? ", published " + long(d.updated) : "") + ". ";
      var a = el("a", "x-iw__link", "Read the full Outlook"); a.href = d.source_url; a.target = "_blank"; a.rel = "noopener"; meta.appendChild(a);
    }
    var meter = b.querySelector(".x-iw__meter"); if (meter) meter.hidden = true; // no overall trend is stated in the Outlook
    var head = b.querySelector(".x-iw__head");
    if (head) head.innerHTML = "<span>Date</span><span>Item</span><span>Source</span><span>Grade</span><span>Trend</span>";
    var list = document.getElementById("x-iw-rows"); list.innerHTML = "";
    items.forEach(function (x, i) {
      var tr = TR[x.trend] || null, g = /^[A-F][1-6]$/.test(x.grade || "") ? x.grade : "";
      var li = el("li", "x-iw__row"); li.setAttribute("data-trend", tr ? tr[1] : ""); li.setAttribute("data-grade", g ? g[0] : "");
      var dt = el("p", "x-iw__date"); dt.appendChild(el("span", "x-iw__n", "I" + (i + 1)));
      if (short(x.date)) dt.appendChild(el("span", null, short(x.date))); else dt.appendChild(dash("Date not stated"));
      li.appendChild(dt);
      var main = el("div", "x-iw__main"); main.appendChild(el("p", "x-iw__txt", str(x.indicator)));
      if (str(x.points_to)) { var p = el("p", "x-iw__pts"); p.appendChild(el("b", null, "Points to")); p.appendChild(document.createTextNode(str(x.points_to))); main.appendChild(p); }
      if (str(x.confidence)) { var c = el("p", "x-iw__pts"); c.appendChild(el("b", null, "Confidence")); c.appendChild(document.createTextNode(str(x.confidence))); main.appendChild(c); }
      li.appendChild(main);
      var src = el("p", "x-iw__src"); src.appendChild(el("span", "x-iw__lab", "Source")); if (str(x.source)) src.appendChild(document.createTextNode(str(x.source))); else src.appendChild(dash("Source not stated"));
      li.appendChild(src);
      var gr = el("p", "x-iw__gr"); gr.appendChild(el("span", "x-iw__lab", "Grade"));
      if (g) gr.appendChild(el("span", "x-iw__grade", g)); else gr.appendChild(dash("Grade not stated"));
      li.appendChild(gr);
      var t = el("p", "x-iw__tr" + (tr ? " x-iw__tr--" + tr[0] : " x-iw__tr--na"));
      if (tr) { t.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' + tr[2] + "</svg>"; t.appendChild(document.createTextNode(x.trend)); }
      else { t.appendChild(el("span", "x-iw__lab", "Trend")); t.appendChild(dash("Trend not stated")); }
      li.appendChild(t);
      list.appendChild(li);
    });
    // timeline: dated items between the earliest date and the latest of (last item, publish date)
    var dated = items.map(function (x, i) { return { i: i, d: day(x.date), x: x }; }).filter(function (o) { return o.d; });
    if (dated.length >= 2) {
      var pub = day(d.updated), t0 = Math.min.apply(null, dated.map(function (o) { return o.d.t; })), t1 = Math.max.apply(null, dated.map(function (o) { return o.d.t; }).concat(pub ? [pub.t] : []));
      var span = Math.max(t1 - t0, 864e5);
      function pos(t) { return (4 + 92 * (t - t0) / span).toFixed(1) + "%"; }
      tl.innerHTML = "";
      var groups = [];
      dated.sort(function (a, c) { return a.d.t - c.d.t || a.i - c.i; }).forEach(function (o) {
        var last = groups[groups.length - 1];
        if (last && last.t === o.d.t) last.list.push(o); else groups.push({ t: o.d.t, list: [o] });
      });
      groups.forEach(function (gp, n) { // one dot per date; same-date items share it
        var o = gp.list[0], one = gp.list.length === 1, tr = one ? TR[o.x.trend] || null : null, g = one && /^[A-F][1-6]$/.test(o.x.grade || "") ? o.x.grade : "";
        var li = el("li", "x-iw__dot " + (tr ? "x-iw__dot--" + tr[0] : "x-iw__dot--na")); li.style.setProperty("--x", pos(gp.t)); li.style.setProperty("--i", n);
        li.setAttribute("data-trend", tr ? tr[1] : ""); li.setAttribute("data-grade", g ? g[0] : "");
        li.appendChild(el("b", null, gp.list.map(function (x) { return "I" + (x.i + 1); }).join(", "))); li.appendChild(el("span", null, short(o.x.date))); tl.appendChild(li);
      });
      if (pub) { var pl = el("li", "x-iw__dot x-iw__dot--now"); pl.style.setProperty("--x", pos(pub.t)); pl.style.setProperty("--i", groups.length); pl.appendChild(el("b", null, "Published")); pl.appendChild(el("span", null, short(d.updated))); tl.appendChild(pl); }
      tl.setAttribute("aria-label", "Dates named in each item");
    } else tl.hidden = true;
    // filters: keep only chips that match at least one item
    var live = 0;
    chips.forEach(function (c) {
      var f = c.getAttribute("data-f"), any = f === "all" || rows().some(function (r) { return match(r, f); });
      c.hidden = !any; if (any && f !== "all") live++;
    });
    var cg = b.querySelector(".x-iw__chips"); if (cg && !live) cg.hidden = true;
    cnt.textContent = "Showing " + items.length + " of " + items.length + " items";
    var nx = (d.next_to_watch || []).map(str).filter(Boolean), nb = b.querySelector(".x-iw__next");
    if (nb) {
      if (nx.length) { var ul = nb.querySelector("ul"); ul.innerHTML = ""; nx.forEach(function (s) { ul.appendChild(el("li", null, s)); }); }
      else { nb.hidden = true; nb.parentNode.style.justifyContent = "flex-end"; }
    }
    return true;
  }

  // sample stays until the data arrives; fetched when the board nears the viewport
  var BASE = window.__mxsgBase || "";
  var PAGES = (function () { var m = /\/(site2027[\w-]*)\/$/.exec(BASE); return m ? "https://brief.momentumxsg.com/" + m[1] + "/data/" : ""; })();
  function get(u) { return fetch(u, { mode: "cors" }).then(function (r) { if (!r.ok) throw new Error("indicators " + r.status); return r.json(); }); }
  function load() {
    var local = BASE + "data/indicators.json";
    var p = (!PAGES || PAGES === BASE + "data/") ? get(local) : get(PAGES + "indicators.json").catch(function () { return get(local); });
    return p.then(render, function (e) { if (window.console) console.warn(e); return false; });
  }
  if (!BASE) { play(); return; }
  if ("IntersectionObserver" in window) {
    var lo = new IntersectionObserver(function (en) {
      if (en.some(function (x) { return x.isIntersecting; })) { lo.disconnect(); load().then(play); }
    }, { rootMargin: "700px 0px" });
    lo.observe(b);
  } else load().then(play);
})();

/* 2027: Indicators in hindsight timeline (plays once on scroll; static with reduced motion) */
(function () {
  var tl = document.getElementById("x-hs-tl");
  if (!tl || window.__mxsgHs) return;
  window.__mxsgHs = true;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) { tl.classList.add("is-play"); return; }
  var io = new IntersectionObserver(function (en) {
    if (en.some(function (x) { return x.isIntersecting; })) { io.disconnect(); tl.classList.add("is-play"); }
  }, { threshold: 0.15 });
  io.observe(tl);
})();
