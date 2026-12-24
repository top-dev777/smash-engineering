/* =========================================================
   Smash Engineering — main script
   All text content (states, projects, team, FAQ) lives in
   index.html so Google and Bing can read it directly.
   This file only adds interactivity and decoration.
   =========================================================
   NOTE: pages load js/main.min.js. After editing this file, copy it over
   js/main.min.js (cp js/main.js js/main.min.js) so the change goes live.
   ========================================================= */
document.documentElement.classList.add("js");

/* ==================== RENDER OPTIMIZATION ==================== */
// Sections off screen skip rendering at first (CSS content-visibility). Render everything
// before any in-page jump and once the page is idle, so anchors and scrolling stay exact.
(function () {
  const root = document.documentElement;
  const full = () => root.classList.add("cv-off");
  if (location.hash) full();
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href*="#"]');
    if (a) full();
  }, true);
  window.addEventListener("hashchange", full);
  window.addEventListener("load", () => {
    const later = window.requestIdleCallback || (cb => setTimeout(cb, 1200));
    setTimeout(() => later(full), 1500);
  });
})();

/* ==================== PROJECT FILTERS ==================== */
function initFilters() {
  const grid = document.getElementById("projectsGrid");
  const more = document.getElementById("moreProjects");
  if (!grid) return;
  const cards = [...grid.querySelectorAll(".project")];
  let expanded = false, current = "all";
  const apply = () => {
    cards.forEach(card => {
      const match = current === "all" || card.dataset.type.split(" ").includes(current);
      // "All" view shows the first cards until expanded; a discipline filter shows every match
      const collapsed = current === "all" && !expanded && card.classList.contains("project--more");
      card.classList.toggle("hide", !match || collapsed);
      if (match && !collapsed) card.classList.add("visible");
    });
    if (more) more.parentElement.hidden = current !== "all" || expanded;
  };
  document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      current = btn.dataset.filter;
      apply();
    });
  });
  if (more) more.addEventListener("click", () => { expanded = true; apply(); });
  apply();
}

/* ==================== HEADER & MENU ==================== */
function initHeader() {
  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 10), { passive: true });

  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }));

  // Scroll-spy only for in-page links (#section) on the home page
  const links = [...nav.querySelectorAll(".nav__link:not(.nav__cta)")]
    .filter(l => /^#[\w-]+$/.test(l.getAttribute("href")));
  const sections = links.map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));
}

/* ==================== SCROLL ANIMATIONS ==================== */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

// Numbers are already written in the HTML; this only animates them on screen
function initCounters() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const end = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const tick = now => {
        const t = Math.min((now - start) / 1600, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3))).toLocaleString() + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach(n => io.observe(n));
}

/* ==================== CONTACT FORM ==================== */
/* Quote requests are emailed through Web3Forms (web3forms.com) to the email
   address that owns the access key in index.html.
   To change the receiving email, create a new access key for the new address
   and paste it into the access_key field in index.html. */

function initForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;
  const btn = form.querySelector("button[type=submit]");
  const show = (type, text) => { status.className = "form__status " + type; status.textContent = text; };
  const THANKS = "Thank you! Your request has been sent. We'll reply within one business day.";
  // Tell Google Analytics that a quote request was sent (no personal details are included)
  const trackLead = (state, service) => {
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", { form_name: "quote_request", project_state: state || "", service_needed: service || "" });
    }
  };

  // Returning from a normal (non-JavaScript) submission
  if (new URLSearchParams(location.search).get("sent") === "1") {
    show("ok", THANKS);
    trackLead();
    history.replaceState(null, "", location.pathname + "#contact");
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.elements.botcheck && form.elements.botcheck.checked) return; // spam bot

    let valid = true;
    form.querySelectorAll("[required]").forEach(f => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("invalid", bad);
      if (bad) valid = false;
    });
    if (!valid) return show("err", "Please fill in the required fields.");

    if (form.elements.access_key.value.startsWith("YOUR_")) {
      return show("err", "The form is not connected yet: add your Web3Forms access key in index.html.");
    }

    // Personalised subject, e.g. "New quote request: John Smith (Texas)"
    form.elements.subject.value = "New quote request: " + form.elements.Name.value.trim() +
      " (" + form.elements["Project state"].value + ")";

    const data = Object.fromEntries(new FormData(form));
    delete data.redirect;
    delete data.botcheck;

    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.success) {
        show("ok", THANKS);
        trackLead(data["Project state"], data["Service needed"]);
        form.reset();
      } else {
        console.warn("Web3Forms:", res.status, out.message);
        show("err", "Sorry, the message could not be sent (" + (out.message || "error " + res.status) +
          "). Please try again in a few minutes.");
      }
    } catch (err) {
      // Network or browser blocked the background request: submit the normal way
      console.warn("Background send failed, using normal submission:", err.message);
      HTMLFormElement.prototype.submit.call(form);
    } finally {
      btn.disabled = false;
      btn.textContent = "Request a Quote";
    }
  });

  form.querySelectorAll("input, select, textarea").forEach(f =>
    f.addEventListener("input", () => f.classList.remove("invalid")));
}

/* ==================== INIT ==================== */
document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  initHeader();
  initReveal();
  initCounters();
  initForm();
  document.getElementById("year").textContent = new Date().getFullYear();
});

/* ==================== REVIEWS SLIDER ==================== */
function initReviews() {
  const root = document.querySelector(".reviews-slider");
  if (!root || root.closest("[hidden]")) return;
  const track = root.querySelector(".reviews");
  const cards = [...track.children];
  // tell screen readers which slide they are on
  cards.forEach((c, i) => { if (!c.hasAttribute("aria-label")) c.setAttribute("aria-label", `Review ${i + 1} of ${cards.length}`); });
  const prev = root.querySelector(".reviews-slider__btn--prev");
  const next = root.querySelector(".reviews-slider__btn--next");
  const dotsBox = root.querySelector(".reviews-slider__dots");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const perView = () => Math.max(1, Math.round(track.clientWidth / cards[0].getBoundingClientRect().width));
  const pages = () => Math.max(1, cards.length - perView() + 1);
  const current = () => Math.round(track.scrollLeft / (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : 1));
  const go = i => { const n = pages(); i = (i + n) % n; track.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: reduce ? "auto" : "smooth" }); };
  let dots = [];
  const build = () => {
    const n = pages();
    root.classList.toggle("is-static", n <= 1);
    dotsBox.innerHTML = "";
    dots = Array.from({ length: n }, (_, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", `Go to review ${i + 1}`);
      b.addEventListener("click", () => { go(i); restart(); });
      dotsBox.appendChild(b); return b;
    });
    update();
  };
  const update = () => {
    const i = Math.min(current(), pages() - 1);
    dots.forEach((d, k) => d.setAttribute("aria-current", k === i ? "true" : "false"));
  };
  prev.addEventListener("click", () => { go(current() - 1); restart(); });
  next.addEventListener("click", () => { go(current() + 1); restart(); });
  track.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
  });
  let t; track.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(update, 80); }, { passive: true });
  // gentle auto-advance; pauses on hover, focus or touch, and is off for reduced-motion users
  let timer = null;
  const start = () => { if (!reduce && pages() > 1) timer = setInterval(() => go(current() + 1), 6000); };
  const stop = () => { clearInterval(timer); timer = null; };
  function restart() { stop(); start(); }
  ["mouseenter", "focusin", "touchstart"].forEach(ev => root.addEventListener(ev, stop, { passive: true }));
  ["mouseleave", "focusout"].forEach(ev => root.addEventListener(ev, start));
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 150); });
  build(); start();
}
document.addEventListener("DOMContentLoaded", initReviews);

/* ==================== ANALYTICS: CLICK TRACKING ==================== */
// Sends anonymous click events to Google Analytics (no personal details are included):
//   email_click         a visitor clicked the email address
//   quote_button_click  a visitor clicked a "Get a quote" button or link
//   profile_click       a visitor clicked LinkedIn, Houzz or Archinect
// See them in Google Analytics under Reports > Engagement > Events.
function initTracking() {
  const send = (name, params) => { if (typeof window.gtag === "function") window.gtag("event", name, params); };
  const where = el => {
    if (el.closest("header")) return "header";
    if (el.closest("footer")) return "footer";
    if (el.closest(".cta")) return "cta_band";
    if (el.closest(".hero, .page-hero")) return "hero";
    if (el.closest("aside")) return "sidebar";
    const sec = el.closest("section[id]");
    return sec ? sec.id : "content";
  };
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.startsWith("mailto:")) return send("email_click", { link_location: where(a) });
    if (/#contact$/.test(href)) {
      return send("quote_button_click", { link_text: a.textContent.trim().slice(0, 40), link_location: where(a) });
    }
    const m = href.match(/linkedin\.com|houzz\.com|archinect\.com/);
    if (m) send("profile_click", { profile: m[0].split(".")[0], link_location: where(a) });
  });
}
document.addEventListener("DOMContentLoaded", initTracking);
