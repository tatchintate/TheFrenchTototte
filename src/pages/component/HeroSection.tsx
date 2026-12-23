import heroVideo from "../../assets/img/hero.mp4";
import heroPoster from "../../assets/img/hero-poster.webp";
import heroMobile from "../../assets/img/hero-mobile.mp4";
import heroPosterMobile from "../../assets/img/hero-poster-mobile.webp";
import { Video } from "./Media";
import france from "../../assets/img/france.svg";
import { reveal } from "../../lib/reveal";
import ScrollCue from "./ScrollCue";

export default function HeroSection() {
  return (
    <section className="relative">
      {/* Vidéo sur la hauteur de l'écran, qui se fond dans le crème */}
      <div className="absolute inset-x-0 top-0 h-[64vh] min-h-[420px] md:h-screen md:min-h-[640px] overflow-hidden">
        <Video
          src={heroVideo}
          mobile={heroMobile}
          poster={heroPoster}
          posterMobile={heroPosterMobile}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover animate-zoom-hero"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 md:h-1/2 bg-gradient-to-b from-transparent via-creme/80 to-creme" />
      </div>

      {/* Texte : démarre en bas de la vidéo, le trait descend ensuite dans le crème */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 pt-[max(58vh,390px)] md:pt-[62vh] pb-24 md:pb-40">
        <p {...reveal(200)} className="font-title text-sm md:text-base">
          the french tototte
        </p>
        <img {...reveal(320)} src={france} alt="Drapeau français" className="h-2.5 w-auto mt-2" />

        <h1 className="mt-4 text-prune-hero font-medium text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
          <span {...reveal(450)} className="block">
            pour ceux qui osent
          </span>
          <span {...reveal(620)} className="block">
            être différents
          </span>
        </h1>

        <div className="mt-12 md:mt-16">
          <ScrollCue href="#produit" label="découvrir" hauteur="h-40 md:h-[300px]" delai={900} />
        </div>
      </div>
    </section>
  );
}
