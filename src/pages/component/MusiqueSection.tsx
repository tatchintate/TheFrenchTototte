import telephone from "../../assets/img/telephone-musique.mp4";
import telephonePoster from "../../assets/img/telephone-musique-poster.webp";
import telephoneMobile from "../../assets/img/telephone-musique-mobile.mp4";
import telephonePosterMobile from "../../assets/img/telephone-musique-poster-mobile.webp";
import { Video } from "./Media";
import { reveal } from "../../lib/reveal";

export default function MusiqueSection() {
  return (
    <section
      className="px-6 pt-28 md:pt-[140px] pb-40 md:pb-72"
      style={{
        // Maquette : crème → #eae0d7 (plateau) → crème
        background:
          "linear-gradient(to bottom, #faf6f3 0%, #f2ebe4 14%, #eae0d7 28%, #ebe1d8 58%, #f1e9e2 72%, #faf6f3 100%)",
      }}
    >
      {/* Cadre ≈736 × 383 px, bordure fine, sans fond : le beige passe au travers */}
      <div {...reveal()} className="max-w-[736px] mx-auto rounded border border-[#bcaea8] overflow-hidden">
        <Video
          src={telephone}
          mobile={telephoneMobile}
          poster={telephonePoster}
          posterMobile={telephonePosterMobile}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          differe
          className="w-full aspect-[736/383] object-cover block mix-blend-multiply"
          aria-label="Animation : la tototte connectée en Bluetooth à un téléphone qui joue de la musique"
        />
      </div>

      <div className="mt-16 md:mt-[70px] max-w-[650px] mx-auto grid md:grid-cols-[347px_1fr] gap-8">
        <h2 {...reveal()} className="font-medium text-[44px] md:text-[56px]">
          suçotez <br /> vos titres <br /> préférés
        </h2>

        <div {...reveal(150)}>
          <span className="inline-flex items-center gap-2 border border-prune/40 rounded px-3 py-1.5 text-[11px] text-[#5f3d42]">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
              <path d="M9 18.5a2.5 2.5 0 1 1-2.5-2.5c.36 0 .7.08 1 .21V5.5l11-2v12a2.5 2.5 0 1 1-2.5-2.5c.36 0 .7.08 1 .21V7.3l-8 1.45v9.75Z" />
            </svg>
            Compatible Spotify Connect
          </span>
          <p className="mt-6 text-[12.5px] leading-[1.7] text-prune/70 max-w-[270px]">
            En connectant votre tototte à votre smartphone par la technologie Bluetooth,{" "}
            <strong className="text-prune">dégustez vos morceaux</strong> et vos vidéos préférées
            directement dans votre bouche.
          </p>
        </div>
      </div>
    </section>
  );
}
