/* =====================================================================
   Naomi Jepkogei — Portfolio interactions (vanilla JavaScript)
   Features: theme toggle, mobile nav, typing animation, dynamic greeting,
   scroll reveal, animated skill bars, active-link highlighting, project
   filtering, scroll-to-top, and contact form validation.
   ===================================================================== */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- 1. Dark / light theme toggle (persisted) ---------- */
  const root = document.documentElement;
  const themeToggle = $("#themeToggle");
  const stored = localStorage.getItem("nj-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", stored || (prefersDark ? "dark" : "light"));

  function syncToggleLabel() {
    const dark = root.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  syncToggleLabel();
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("nj-theme", next);
    syncToggleLabel();
  });

  /* ---------- 2. Responsive navigation menu ---------- */
  const navToggle = $("#navToggle");
  const navMenu = $("#navMenu");
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });
  // close the mobile menu after choosing a link
  $$(".nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------- 3. Dynamic greeting based on time of day ---------- */
  const greetingEl = $("#greeting");
  if (greetingEl) {
    const h = new Date().getHours();
    const greeting = h < 12 ? "Good morning, welcome" : h < 17 ? "Good afternoon, welcome" : "Good evening, welcome";
    greetingEl.textContent = greeting + " 👋";
  }

  /* ---------- 4. Typing animation ---------- */
  const typedEl = $("#typed");
  if (typedEl) {
    const roles = ["Software Developer", "Entrepreneur", "Front-End Developer", "BIT Student"];
    let r = 0, i = 0, deleting = false;
    const type = () => {
      const word = roles[r];
      typedEl.textContent = word.slice(0, i);
      if (!deleting && i < word.length) {
        i++;
        setTimeout(type, 90);
      } else if (deleting && i > 0) {
        i--;
        setTimeout(type, 45);
      } else if (!deleting && i === word.length) {
        deleting = true;
        setTimeout(type, 1400);
      } else {
        deleting = false;
        r = (r + 1) % roles.length;
        setTimeout(type, 300);
      }
    };
    type();
  }

  /* ---------- 5. Scroll reveal + 6. animated skill bars ---------- */
  const revealEls = $$(".reveal");
  const fillBars = (ctx) => $$(".bar-fill", ctx).forEach((b) => (b.style.width = b.dataset.level + "%"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target.querySelector(".bar-fill")) fillBars(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
    fillBars(document);
  }

  /* ---------- 7. Header state, active link, scroll-to-top ---------- */
  const header = $("#siteHeader");
  const toTop = $("#toTop");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    toTop.classList.toggle("show", y > 500);

    let current = "";
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach((l) =>
      l.classList.toggle("active", l.getAttribute("href") === "#" + current)
    );
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  /* ---------- 8. Project filtering ---------- */
  const filterBtns = $$(".filter-btn");
  const cards = $$(".project-card");
  filterBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.style.animation = "none";
          // reflow, then a subtle fade-in
          void card.offsetWidth;
          card.style.animation = "cardIn .4s ease";
        }
      });
    })
  );

  /* ---------- 9. Contact form validation ---------- */
  const form = $("#contactForm");
  if (form) {
    const status = $("#formStatus");
    const setError = (id, msg) => {
      const input = $("#" + id);
      const err = $("#err-" + id);
      input.classList.toggle("invalid", Boolean(msg));
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg || "";
      return !msg;
    };
    const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

    // live clearing of errors as the user types
    ["name", "email", "message"].forEach((id) =>
      $("#" + id).addEventListener("input", () => setError(id, ""))
    );

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#name").value.trim();
      const email = $("#email").value.trim();
      const message = $("#message").value.trim();

      const vName = setError("name", name.length < 2 ? "Please enter your name (at least 2 characters)." : "");
      const vEmail = setError("email", !email ? "Please enter your email address." : !emailOk(email) ? "Please enter a valid email address." : "");
      const vMsg = setError("message", message.length < 10 ? "Your message should be at least 10 characters." : "");

      if (vName && vEmail && vMsg) {
        status.textContent = "Thank you, " + name.split(" ")[0] + "! Your message is ready to send.";
        status.className = "form-status ok";
        // open the user's mail client with the message pre-filled
        const subject = encodeURIComponent($("#subject").value.trim() || "Portfolio enquiry");
        const bodyText = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
        window.location.href = "mailto:naomi.jepkogei@example.com?subject=" + subject + "&body=" + bodyText;
        form.reset();
        setTimeout(() => { status.textContent = ""; status.className = "form-status"; }, 6000);
      } else {
        status.textContent = "Please fix the highlighted fields and try again.";
        status.className = "form-status bad";
      }
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
