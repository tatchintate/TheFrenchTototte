import cristal from "../../assets/img/tototte-cristal-face.webp";
import cristalMobile from "../../assets/img/tototte-cristal-face-mobile.webp";
import { Img } from "./Media";
import { reveal } from "../../lib/reveal";
import Compteur from "./Compteur";

export default function AutonomieSection() {
  return (
    <section className="px-6 pb-16 md:pb-6 overflow-hidden">
      {/* Maquette : bloc de 650 px ; tototte en diagonale à 45° sous le texte, « 50h » en bas à droite */}
      <div className="relative max-w-[650px] mx-auto md:h-[940px]">
        <div className="relative z-10 max-w-[290px]">
          <h2 {...reveal()} className="font-medium text-[44px] md:text-[54px]">
            suçotez <br /> sans <br /> soucis
          </h2>
          <p {...reveal(150)} className="mt-5 text-[12.5px] leading-[1.7] text-prune/70">
            La tototte offre une <strong className="text-prune">autonomie impressionnante</strong> de 50
            heures de suçotage grâce à sa batterie au lithium, assurant ainsi{" "}
            <strong className="text-prune">des heures de plaisir ininterrompu</strong> pour encore plus de
            confort et de tranquillité.
          </p>
        </div>

        {/* Boîte ≈560 × 553 px : l'image de 608 px pivotée à -45° la remplit */}
        <div className="relative md:absolute md:left-[35px] md:top-[190px] h-[340px] md:w-[560px] md:h-[553px] flex items-center justify-center my-8 md:my-0">
          {/* Apparition puis flottement lent */}
          <div {...reveal(200)}>
          <Img
            mobile={cristalMobile}
            src={cristal}
            alt="Tototte cristal vue de face"
            loading="lazy"
            className="w-[380px] md:w-[608px] max-w-none -rotate-45 animate-float-lent"
          />
          </div>
        </div>

        <div {...reveal(300)} className="md:absolute md:left-[363px] md:top-[715px] max-w-[290px]">
          <p className="font-sans font-extrabold text-[44px] leading-none tracking-tight">
            <Compteur fin={50} suffixe="h" />
          </p>
          <p className="mt-2 text-[11px] leading-snug text-prune/70">
            de suçotage Bluetooth <br /> sans interruption
          </p>
          <p className="mt-7 text-[12.5px] leading-[1.7] text-prune/70">
            Grâce aux <strong className="text-prune">technologies sans contact</strong>, profitez d’une
            recharge rapide sur son socle à induction.
          </p>
        </div>
      </div>
    </section>
  );
}
