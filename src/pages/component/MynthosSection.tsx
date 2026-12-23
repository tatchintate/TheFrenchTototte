import mynthos from "../../assets/img/mynthos-logo.webp";

export default function MynthosSection() {
  return (
    <section className="pt-24 md:pt-40 pb-24 md:pb-40 px-6">
      <div className="max-w-[650px] mx-auto grid md:grid-cols-[300px_1fr] gap-10 md:gap-12 items-center">
        <img
          src={mynthos}
          alt="Logo Le jus de Mynthos"
          loading="lazy"
          className="w-52 md:w-[260px] mx-auto"
        />

        <div>
          <h2 className="font-medium text-[44px] md:text-[54px]">
            le jus de <br /> mynthos
          </h2>
          <span className="mt-4 inline-block border border-prune/40 rounded-sm px-2.5 py-1 text-[11px] text-[#5f3d42]">
            Collaboration exclusive
          </span>
          <p className="mt-6 text-[12.5px] leading-[1.7] text-prune/70 max-w-[290px]">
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
