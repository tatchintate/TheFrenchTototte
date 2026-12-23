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

      {/* Bande beige : démarre net sous la tototte puis se fond dans le crème (relevé sur la maquette) */}
      <div
        className="pt-20 md:pt-32 pb-24 px-6"
        style={{
          background:
            "linear-gradient(to bottom, #e9e0d9 0%, #ece4dd 12%, #f1ebe5 25%, #f6f2ed 38%, #faf6f3 55%)",
        }}
      >
        {/* Maquette : bloc de ≈650 px, colonnes de ≈300 et ≈330 px */}
        <div className="max-w-[650px] mx-auto">
          <h2 className="font-medium text-[42px] md:text-[54px]">
            technologie <br /> plug’n’tote<sup className="text-[0.3em] align-super ml-0.5">®</sup>
          </h2>

          <div className="mt-6 grid md:grid-cols-[300px_330px] md:justify-between gap-5 text-[12.5px] text-prune/70 leading-[1.7]">
            <p>
              La tototte est équipée de la <strong className="text-prune">technologie plug’n’tote</strong>{" "}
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
            className="mt-20 md:mt-[90px] flex flex-col items-center gap-5 text-xs text-prune hover:opacity-70 transition"
          >
            Découvrir les saveurs
            <span className="block w-px h-48 md:h-[420px] bg-prune/40" />
          </a>
        </div>
      </div>
    </section>
  );
}
