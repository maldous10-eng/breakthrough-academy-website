const toggle = document.querySelector(".nav-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const reviewMore = document.querySelector("#review-more");
const extraReviews = document.querySelectorAll(".review-extra");
const stickyCta = document.querySelector("#sticky-cta");
const finalCta = document.querySelector("#book");
const year = document.querySelector("#year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

if (toggle && mobileNav) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    toggle.classList.toggle("is-open", !open);
    mobileNav.hidden = open;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      toggle.classList.remove("is-open");
      mobileNav.hidden = true;
    });
  });
}

function clampLongReviews(root = document) {
  root.querySelectorAll(".review-card:not([hidden]) blockquote").forEach((quote) => {
    if (quote.dataset.clamped === "ready") return;
    quote.classList.add("review-quote");
    quote.dataset.clamped = "ready";
    if (quote.scrollHeight > 220) {
      quote.classList.add("is-clamped");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "review-expand";
      button.textContent = "Read full review";
      button.setAttribute("aria-expanded", "false");
      button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") === "true";
        quote.classList.toggle("is-clamped", open);
        button.setAttribute("aria-expanded", String(!open));
        button.textContent = open ? "Read full review" : "Show less";
      });
      quote.after(button);
    }
  });
}

clampLongReviews();

if (reviewMore) {
  reviewMore.addEventListener("click", () => {
    extraReviews.forEach((card) => {
      card.hidden = false;
      card.classList.add("is-visible");
    });
    clampLongReviews();
    reviewMore.hidden = true;
    reviewMore.setAttribute("aria-expanded", "true");
  });
}

if (stickyCta && finalCta && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      stickyCta.classList.toggle("is-hidden", entry.isIntersecting);
    },
    { threshold: 0.35 }
  );
  observer.observe(finalCta);
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(
  ".card, .phase-card, .review-card, .fit-card, .hero-card, .pricing-panel, .resit-panel"
);

if (!reduceMotion && "IntersectionObserver" in window) {
  revealTargets.forEach((el) => el.classList.add("reveal"));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
}
