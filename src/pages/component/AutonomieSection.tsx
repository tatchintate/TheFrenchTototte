import cristal from "../../assets/img/tototte-cristal-face.webp";

export default function AutonomieSection() {
  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-10 md:gap-0 items-center">
        <div className="md:self-start">
          <h2 className="text-4xl md:text-5xl">
            suçotez <br /> sans <br /> soucis
          </h2>
          <p className="mt-6 text-xs md:text-sm text-prune/70 leading-relaxed max-w-xs">
            La tototte offre une <strong className="text-prune">autonomie impressionnante</strong> de 50
            heures de suçotage grâce à sa batterie au lithium, assurant ainsi{" "}
            <strong className="text-prune">des heures de plaisir ininterrompu</strong> pour encore plus de
            confort et de tranquillité.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start">
          {/* Conteneur à hauteur fixe : l'image pivotée ne déborde pas sur le texte */}
          <div className="h-[300px] md:h-[460px] w-full flex items-center justify-center md:justify-start md:-ml-16">
            <img
              src={cristal}
              alt="Tototte cristal vue de face"
              loading="lazy"
              className="w-[300px] md:w-[460px] max-w-none -rotate-[65deg]"
            />
          </div>
          <div className="md:ml-16">
            <p className="font-sans font-bold text-4xl">50h</p>
            <p className="mt-1 text-xs text-prune/70">
              de suçotage Bluetooth <br /> sans interruption
            </p>
            <p className="mt-6 text-xs text-prune/70 leading-relaxed max-w-[220px]">
              Grâce aux <strong className="text-prune">technologies sans contact</strong>, profitez d’une
              recharge rapide sur son socle à induction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
