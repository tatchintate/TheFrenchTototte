import { useEffect, useRef, useState } from "react";

/** Chiffre qui défile de 0 jusqu'à `fin` quand il arrive à l'écran. */
export default function Compteur({ fin, suffixe = "", duree = 1600 }: { fin: number; suffixe?: string; duree?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [valeur, setValeur] = useState(fin);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    setValeur(0);
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        observer.disconnect();
        const debut = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - debut) / duree);
          const doux = 1 - Math.pow(1 - p, 3); // ralentit à la fin
          setValeur(Math.round(fin * doux));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [fin, duree]);

  return (
    <span ref={ref} className="tabular-nums">
      {valeur}
      {suffixe}
    </span>
  );
}
