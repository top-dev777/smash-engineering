/* =========================================================
   Smash Engineering — main script
   All text content (states, projects, team, FAQ) lives in
   index.html so Google and Bing can read it directly.
   This file only adds interactivity and decoration.
   ========================================================= */
document.documentElement.classList.add("js");

/* ==================== PROJECT ILLUSTRATIONS ==================== */
// Line drawings shown when a project card has no photo (decorative only)
const ART = {
  building: `<rect x="90" y="60" width="140" height="130"/><path d="M90 100H230M90 140H230M136 60V190M184 60V190"/><rect x="145" y="155" width="30" height="35"/>`,
  retail: `<path d="M60 90H260V190H60Z M50 90L70 60H250L270 90"/><path d="M60 90q20 20 40 0q20 20 40 0q20 20 40 0q20 20 40 0q20 20 40 0"/><rect x="85" y="120" width="60" height="45"/><rect x="185" y="120" width="40" height="70"/>`,
  warehouse: `<path d="M40 190V90L160 55L280 90V190Z"/><path d="M70 190V140H110V190M130 190V140H170V190M190 190V140H230V190"/><path d="M40 110H280"/>`,
  truss: `<path d="M30 150H290M30 90H290M30 150L60 90L90 150L120 90L150 150L180 90L210 150L240 90L270 150L290 110"/><path d="M30 90V190M290 90V190"/><rect x="120" y="55" width="80" height="35"/>`,
  tower: `<rect x="120" y="30" width="80" height="165"/><path d="M120 55H200M120 80H200M120 105H200M120 130H200M120 155H200M146 30V195M174 30V195"/><rect x="60" y="120" width="60" height="75"/><rect x="200" y="100" width="60" height="95"/>`,
  duct: `<path d="M30 80H180V130H290 M30 110H150V160H290"/><path d="M60 80V110M100 80V110M140 80V110M200 130V160M240 130V160"/><circle cx="90" cy="165" r="22"/><path d="M75 165H105M90 150V180"/>`
};

function drawProjectArt() {
  const bgs = [["#0f1f3a", "#1d3561"], ["#172b4d", "#25457a"], ["#13284a", "#2a3f66"]];
  document.querySelectorAll(".project__img[data-art]").forEach((box, i) => {
    if (box.querySelector("img")) return; // a real photo was added
    const [a, b] = bgs[i % bgs.length];
    const svg = `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
        <pattern id="p${i}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="rgba(255,255,255,.06)"/></pattern>
      </defs>
      <rect width="320" height="200" fill="url(#g${i})"/><rect width="320" height="200" fill="url(#p${i})"/>
      <g fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" opacity=".9">${ART[box.dataset.art] || ART.building}</g>
      <path d="M20 192H300" stroke="#ff5a1f" stroke-width="2"/>
    </svg>`;
    box.insertAdjacentHTML("afterbegin", svg);
  });
}

/* ==================== PROJECT FILTERS ==================== */
function initFilters() {
  const grid = document.getElementById("projectsGrid");
  document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      grid.querySelectorAll(".project").forEach(card => {
        card.classList.toggle("hide", f !== "all" && card.dataset.type !== f);
      });
    });
  });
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

  const links = [...nav.querySelectorAll(".nav__link:not(.nav__cta)")];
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
/* Quote requests are emailed to RECIPIENT through FormSubmit (formsubmit.co).
   ONE-TIME SETUP: the very first message triggers an activation email to
   RECIPIENT. Click "Activate Form" in that email. After that every quote
   request is delivered. (Check the Spam folder if it does not arrive.)

   How sending works:
   1. The script sends the form in the background and shows a thank-you.
   2. If the background send is blocked for any reason, the form falls back
      to a normal submission: FormSubmit receives it and returns the visitor
      to this page (?sent=1), where the thank-you message is shown. */
const RECIPIENT = "kevinjameskenyon@gmail.com";

function initForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;
  const btn = form.querySelector("button[type=submit]");

  const show = (type, text) => { status.className = "form__status " + type; status.textContent = text; };

  // Coming back from a normal (fallback) submission
  const params = new URLSearchParams(location.search);
  if (params.get("sent") === "1") {
    show("ok", "Thank you! Your request has been sent. We'll reply within one business day.");
    history.replaceState(null, "", location.pathname + "#contact");
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.elements._honey && form.elements._honey.value) return; // spam bot

    let valid = true;
    form.querySelectorAll("[required]").forEach(f => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("invalid", bad);
      if (bad) valid = false;
    });
    if (!valid) return show("err", "Please fill in the required fields.");

    // Personalised subject line, e.g. "New quote request: John Smith (Texas)"
    form.elements._subject.value = "New quote request: " + form.elements.Name.value.trim() +
      " (" + form.elements["Project state"].value + ")";

    const data = Object.fromEntries(new FormData(form));
    delete data._honey;
    delete data._next;

    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      const res = await fetch("https://formsubmit.co/ajax/" + RECIPIENT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      const out = await res.json().catch(() => ({}));
      const msg = String(out.message || "");

      if (String(out.success) === "true") {
        show("ok", "Thank you! Your request has been sent. We'll reply within one business day.");
        form.reset();
      } else if (/activat/i.test(msg)) {
        // First use: FormSubmit has emailed an activation link to RECIPIENT
        show("err", "This form is waiting for one-time activation. The site owner has been sent an activation email. Please try again shortly, or email " + RECIPIENT + ".");
        console.warn("FormSubmit:", msg);
      } else {
        throw new Error(msg || "HTTP " + res.status);
      }
    } catch (err) {
      // Background send failed: submit the form the normal way instead
      console.warn("Background send failed, using normal submission:", err.message);
      form.dataset.leaving = "1";
      HTMLFormElement.prototype.submit.call(form);
      return;
    } finally {
      if (!form.dataset.leaving) { btn.disabled = false; btn.textContent = "Send Message"; }
    }
  });

  form.querySelectorAll("input, select, textarea").forEach(f =>
    f.addEventListener("input", () => f.classList.remove("invalid")));
}

/* ==================== INIT ==================== */
document.addEventListener("DOMContentLoaded", () => {
  drawProjectArt();
  initFilters();
  initHeader();
  initReveal();
  initCounters();
  initForm();
  document.getElementById("year").textContent = new Date().getFullYear();
});
