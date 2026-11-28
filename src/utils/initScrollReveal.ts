export function initScrollReveal() {
  if (typeof window === "undefined") return;

  // Mark JS as ready for CSS scroll-reveal rules
  document.documentElement.classList.add("js-ready");

  // If user prefers reduced motion, do not hide elements or observe scroll
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const observerCallback: IntersectionObserverCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, {
    root: null,
    rootMargin: "0px 0px -40px 0px",
    threshold: 0.05,
  });

  const observeElements = () => {
    const elements = document.querySelectorAll("[data-reveal], .reveal-item, .reveal-word");
    elements.forEach((el) => {
      if (!el.classList.contains("is-revealed")) {
        observer.observe(el);
      }
    });
  };

  // Run initial observation
  observeElements();

  // Watch for dynamic DOM additions
  const mutationObserver = new MutationObserver(() => {
    observeElements();
  });

  mutationObserver.observe(document.body, { childList: true, subtree: true });
}
