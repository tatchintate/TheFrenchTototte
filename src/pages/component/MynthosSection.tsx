import mynthos from "../../assets/img/mynthos-logo.webp";

export default function MynthosSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <img
          src={mynthos}
          alt="Logo Le jus de Mynthos"
          loading="lazy"
          className="w-56 md:w-64 mx-auto"
        />

        <div>
          <h2 className="text-4xl md:text-5xl">
            le jus de <br /> mynthos
          </h2>
          <span className="mt-4 inline-block border border-prune/40 rounded px-3 py-1 text-xs">
            Collaboration exclusive
          </span>
          <p className="mt-6 text-xs md:text-sm text-prune/70 leading-relaxed max-w-xs">
            Découvrez l’exclusivité : la fusion inédite entre <strong className="text-prune">Le Jus de
            Mynthos</strong> et <strong className="text-prune">the french tototte</strong>, offrant un goût
            frais et rafraîchissant. Une collaboration qui réveille l’essence de l’excellence et de
            l’originalité, à savourer sans plus attendre.
          </p>
        </div>
      </div>
    </section>
  );
}
