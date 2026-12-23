import { useEffect, useState } from "react";

/** Même point de rupture que Tailwind : en dessous de `md` (768 px), on est sur mobile. */
export const REQUETE_MOBILE = "(max-width: 767px)";

/** Vrai sur un écran de téléphone ; se met à jour si la fenêtre change de taille. */
export function useEstMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia(REQUETE_MOBILE).matches);

  useEffect(() => {
    const mq = window.matchMedia(REQUETE_MOBILE);
    const maj = () => setMobile(mq.matches);
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, []);

  return mobile;
}
