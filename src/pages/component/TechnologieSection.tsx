import animation from "../../assets/img/tototte-animation.webp";

export default function TechnologieSection() {
  return (
    <section id="technologie">
      <div className="relative z-10 flex justify-center pt-10 -mb-20 md:-mb-28">
        <img
          src={animation}
          alt="Tototte qui tourne avec son plug rouge"
          loading="lazy"
          className="w-64 md:w-[420px] h-auto"
        />
      </div>

      <div className="bg-gradient-to-b from-[#e6dbd3] via-[#f4eee9] to-creme pt-32 md:pt-44 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl">
            technologie <br /> plug’n’tote
          </h2>

          <div className="mt-8 grid md:grid-cols-2 gap-6 md:gap-12 text-sm text-prune/70 leading-relaxed">
            <p>
              La tototte est équipée de la <strong className="text-prune">technologie plug’n’tote</strong>,
              permettant de changer de plug à volonté, offrant ainsi un accès à une{" "}
              <strong className="text-prune">gamme infinie de saveurs de suçotage</strong> pour satisfaire
              tous les goûts.
            </p>
            <p>
              Cette technologie vous permet de changer en un clin d’œil de saveur pour{" "}
              <strong className="text-prune">voyager du bout des lèvres</strong>.
            </p>
          </div>

          <a
            href="#saveurs"
            className="mt-16 flex flex-col items-center gap-4 text-xs text-prune/70 hover:text-prune transition"
          >
            Découvrir les saveurs
            <span className="block w-px h-24 bg-prune/30" />
          </a>
        </div>
      </div>
    </section>
  );
}
