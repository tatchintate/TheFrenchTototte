import heroVideo from "../../assets/img/hero.mp4";
import france from "../../assets/img/france.svg";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        src={heroVideo}
      />

      {/* Fondu vers la couleur crème du reste de la page */}
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-b from-transparent via-creme/80 to-creme" />

      <div className="relative z-10 h-full flex flex-col items-center justify-end text-center px-4 pb-8">
        <p className="font-title text-sm md:text-base">the french tototte</p>
        <img src={france} alt="Drapeau français" className="h-2.5 w-auto mt-2" />

        <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl">
          pour ceux qui osent <br /> être différents
        </h1>

        <a
          href="#produit"
          className="mt-10 flex flex-col items-center gap-4 text-xs text-prune/70 hover:text-prune transition"
        >
          découvrir
          <span className="block w-px h-20 md:h-28 bg-prune/30" />
        </a>
      </div>
    </section>
  );
}
