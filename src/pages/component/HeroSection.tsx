import heroVideo from "../../assets/img/hero.mp4";
import france from "../../assets/img/france.svg";

export default function HeroSection() {
  return (
    <section className="relative">
      {/* Vidéo sur la hauteur de l'écran, qui se fond dans le crème */}
      <div className="absolute inset-x-0 top-0 h-screen min-h-[640px] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          src={heroVideo}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent via-creme/80 to-creme" />
      </div>

      {/* Texte : démarre en bas de la vidéo, le trait descend ensuite dans le crème */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 pt-[58vh] md:pt-[62vh] pb-24 md:pb-40">
        <p className="font-title text-sm md:text-base">the french tototte</p>
        <img src={france} alt="Drapeau français" className="h-2.5 w-auto mt-2" />

        <h1 className="mt-4 text-prune-hero font-medium text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
          pour ceux qui osent <br /> être différents
        </h1>

        <a
          href="#produit"
          className="mt-12 md:mt-16 flex flex-col items-center gap-5 text-xs text-prune/70 hover:text-prune transition"
        >
          découvrir
          <span className="block w-px h-40 md:h-[300px] bg-prune/25" />
        </a>
      </div>
    </section>
  );
}
