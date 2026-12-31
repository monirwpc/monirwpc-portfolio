(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header border on scroll */
  const header = document.querySelector(".site-header");
  const onHeaderScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onHeaderScroll();
  window.addEventListener("scroll", onHeaderScroll, { passive: true });

  /* Back to top links (works even when the hash is already #top) */
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    });
  });

  /* Mobile nav */
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a") && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* Scroll-spy for nav links */
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const spyTargets = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  let spyTick = false;
  const updateSpy = () => {
    spyTick = false;
    const line = window.scrollY + header.offsetHeight + 120;
    let current = spyTargets[0];
    for (const target of spyTargets) {
      if (target.offsetTop <= line) current = target;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + current.id);
    });
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!spyTick) {
        spyTick = true;
        requestAnimationFrame(updateSpy);
      }
    },
    { passive: true }
  );
  updateSpy();

  /* Reveal on scroll */
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Process step activation */
  const processSteps = Array.from(document.querySelectorAll("[data-process]"));
  if (processSteps.length && "IntersectionObserver" in window) {
    const processObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            processSteps.forEach((step) => step.classList.toggle("is-active", step === entry.target));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    processSteps.forEach((step) => processObserver.observe(step));
  }

  /* Stat counters */
  const counters = Array.from(document.querySelectorAll("[data-count]"));
  const animateCount = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion || !target) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (counters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* Reviews slider */
  const track = document.querySelector("[data-track]");
  const dotsBox = document.querySelector("[data-dots]");
  const viewport = document.querySelector(".reviews__viewport");
  if (track && dotsBox && viewport) {
    const slides = Array.from(track.children);
    const prevBtn = document.querySelector("[data-prev]");
    const nextBtn = document.querySelector("[data-next]");
    let index = 0;

    const renderDots = () => {
      dotsBox.innerHTML = "";
      slides.forEach((_, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-label", "Show review " + (i + 1) + " of " + slides.length);
        btn.setAttribute("aria-selected", String(i === index));
        btn.addEventListener("click", () => {
          index = i;
          render();
        });
        dotsBox.appendChild(btn);
      });
    };

    const render = () => {
      index = (index + slides.length) % slides.length;
      track.style.transform = "translateX(-" + index * 100 + "%)";
      Array.from(dotsBox.children).forEach((dot, i) => {
        dot.setAttribute("aria-selected", String(i === index));
      });
    };

    if (prevBtn) prevBtn.addEventListener("click", () => { index -= 1; render(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { index += 1; render(); });

    renderDots();
    render();
    viewport.setAttribute("aria-live", "polite");
  }

  /* Shared dialog for case studies and posts */
  const dialog = document.getElementById("dialog");
  if (dialog && typeof dialog.showModal === "function") {
    const dialogTitle = document.getElementById("dialog-title");
    const dialogMeta = document.getElementById("dialog-meta");
    const dialogBody = document.getElementById("dialog-body");
    const closeBtn = dialog.querySelector("[data-dialog-close]");

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-dialog]");
      if (!trigger) return;
      dialogTitle.textContent = trigger.dataset.title || "";
      dialogMeta.textContent = trigger.dataset.meta || "";
      dialogBody.textContent = trigger.dataset.body || "";
      dialog.showModal();
    });

    closeBtn.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  /* Full landing page dialog */
  const shotDialog = document.getElementById("shot-dialog");
  if (shotDialog && typeof shotDialog.showModal === "function") {
    const shotTitle = document.getElementById("shot-title");
    const shotMeta = document.getElementById("shot-meta");
    const shotImg = document.getElementById("shot-img");
    const shotVisit = document.getElementById("shot-visit");
    const shotClose = shotDialog.querySelector("[data-shot-close]");

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-shot]");
      if (!trigger) return;
      shotTitle.textContent = trigger.dataset.shotTitle || "";
      shotMeta.textContent = trigger.dataset.shotMeta || "";
      shotImg.src = trigger.dataset.shotSrc || "";
      shotImg.alt = (trigger.dataset.shotTitle || "") + " full landing page";
      shotVisit.href = trigger.dataset.shotUrl || "#";
      shotVisit.hidden = !trigger.dataset.shotUrl;
      shotDialog.showModal();
    });

    shotClose.addEventListener("click", () => shotDialog.close());

    shotDialog.addEventListener("click", (e) => {
      if (e.target === shotDialog) shotDialog.close();
    });
  }
})();
