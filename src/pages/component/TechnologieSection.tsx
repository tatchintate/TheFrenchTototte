import animation from "../../assets/img/tototte-animation.webp";

export default function TechnologieSection() {
  return (
    <section id="technologie" className="pt-28 md:pt-40">
      {/* Tototte posée sur le bord de la bande beige, avec un halo derrière */}
      <div className="relative z-10 flex justify-center">
        <div
          aria-hidden="true"
          className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/3 w-[520px] md:w-[760px] h-[260px] md:h-[340px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(214,198,188,0.75) 0%, rgba(230,219,211,0.45) 40%, rgba(250,246,243,0) 70%)",
          }}
        />
        <img
          src={animation}
          alt="Tototte qui tourne avec son plug rouge"
          loading="lazy"
          className="relative w-80 md:w-[480px] h-auto -mb-4 md:-mb-6"
        />
      </div>

      <div className="bg-gradient-to-b from-[#e6dbd3] via-[#f4eee9] to-creme pt-20 md:pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-medium text-4xl md:text-5xl">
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
            className="mt-16 flex flex-col items-center gap-5 text-xs text-prune/70 hover:text-prune transition"
          >
            Découvrir les saveurs
            <span className="block w-px h-40 md:h-[300px] bg-prune/25" />
          </a>
        </div>
      </div>
    </section>
  );
}
