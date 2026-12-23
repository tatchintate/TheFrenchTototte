import { useEffect, useRef, useState } from "react";
import type { ImgHTMLAttributes, VideoHTMLAttributes } from "react";
import { REQUETE_MOBILE, useEstMobile } from "../../lib/useEstMobile";

/**
 * Image avec une version allégée pour téléphone.
 * Le navigateur ne télécharge que la version qui correspond à l'écran.
 * <picture> est en display: contents : la mise en page reste celle de l'<img>.
 */
export function Img({ mobile, ...props }: ImgHTMLAttributes<HTMLImageElement> & { mobile: string }) {
  return (
    <picture style={{ display: "contents" }}>
      <source media={REQUETE_MOBILE} srcSet={mobile} />
      <img {...props} />
    </picture>
  );
}

/**
 * Vidéo avec une version mobile (et son image d'attente). Seule la bonne version est chargée.
 * `differe` : la vidéo n'est téléchargée qu'à l'approche de l'écran (pour les vidéos bas de page).
 */
export function Video({
  src,
  mobile,
  poster,
  posterMobile,
  differe = false,
  ...props
}: VideoHTMLAttributes<HTMLVideoElement> & {
  src: string;
  mobile: string;
  poster: string;
  posterMobile: string;
  differe?: boolean;
}) {
  const estMobile = useEstMobile();
  const ref = useRef<HTMLVideoElement>(null);
  const [proche, setProche] = useState(!differe);

  useEffect(() => {
    if (proche || !ref.current) return;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setProche(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }, // on commence un peu avant qu'elle soit visible
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [proche]);

  const fichier = estMobile ? mobile : src;

  // key : si l'écran change de taille, la vidéo est rechargée avec le bon fichier
  return (
    <video
      ref={ref}
      key={fichier}
      src={proche ? fichier : undefined}
      poster={estMobile ? posterMobile : poster}
      {...props}
    />
  );
}
