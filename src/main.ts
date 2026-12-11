import "./styles.css";
import { initAnalytics } from "./analytics";
import { initI18n } from "./i18n";

initI18n();

document.querySelectorAll<HTMLElement>("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

initAnalytics();

const revealTargets = document.querySelectorAll<HTMLElement>(
  ".hero-copy, .hero-visual, .steps li, .pillars li, .product-figure, .closing-inner",
);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );

  revealTargets.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.setProperty("--reveal-delay", `${Math.min(index * 40, 180)}ms`);
    observer.observe(el);
  });

  document.querySelector(".hero-copy")?.classList.add("is-visible");
  document.querySelector(".hero-visual")?.classList.add("is-visible");
}
