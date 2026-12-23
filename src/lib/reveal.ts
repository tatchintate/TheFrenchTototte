import { useEffect } from "react";
import type { CSSProperties } from "react";

/**
 * Attributs à étaler sur un élément pour qu'il apparaisse en douceur au défilement.
 * Exemple : <h2 {...reveal(150)}>…</h2>  (150 = délai en millisecondes)
 */
export function reveal(delai = 0) {
  return {
    "data-reveal": "",
    style: { "--d": `${delai}ms` } as CSSProperties,
  };
}

/** À appeler une fois dans la page : observe tous les éléments [data-reveal]. */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const racine = document.documentElement;
    racine.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      racine.classList.remove("js-reveal");
    };
  }, []);
}
