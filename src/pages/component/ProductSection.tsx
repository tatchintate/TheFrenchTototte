import type { ReactNode } from "react";
import cristal from "../../assets/img/tototte-cristal-trois-quarts.webp";
import gemmes from "../../assets/img/gemmes.webp";
import drapeau from "../../assets/img/tototte-drapeau.webp";
import profil from "../../assets/img/tototte-profil-detoure.webp";
import presentoir from "../../assets/img/plugs-presentoir.webp";
import france from "../../assets/img/france.svg";

function Texte({ titre, children }: { titre: ReactNode; children: ReactNode }) {
  return (
    <div className="relative z-10">
      <h3 className="font-medium text-[26px] leading-[1.05] mb-3">{titre}</h3>
      <p className="text-[13px] text-prune/70 leading-relaxed max-w-[250px]">{children}</p>
    </div>
  );
}

const carte =
  "relative overflow-hidden rounded-xl shadow-[0_12px_40px_rgba(79,48,53,0.07)] min-h-[300px] md:min-h-0";

export default function ProductSection() {
  return (
    <section id="produit" className="px-6 pb-24">
      {/* Maquette : 3 colonnes (≈383 / 283 / 280 px) et 3 rangées de ≈295 px */}
      <div className="max-w-[980px] mx-auto grid gap-5 md:grid-cols-[1.37fr_1fr_1fr] md:grid-rows-[repeat(3,295px)]">
        {/* Élégante : 1re colonne, 2 rangées */}
        <article className={`${carte} md:row-span-2 bg-gradient-to-b from-white via-white to-[#efeefc] flex flex-col justify-end p-7 min-h-[520px]`}>
          <img
            src={cristal}
            alt="Tototte cristal bleu"
            className="absolute -left-[22%] top-[6%] w-[118%] max-w-none -rotate-12"
          />
          <Texte titre="élégante et sophistiquée">
            Design raffiné et ornements exclusifs pour une expérience de suçotage distinguée et élégante.
          </Texte>
        </article>

        {/* Personnalisable : 2 colonnes */}
        <article className={`${carte} md:col-span-2 bg-[#e8e8e8] flex items-center`}>
          <img
            src={gemmes}
            alt="Ornements en pierres précieuses"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-[46%] max-w-[300px]"
          />
          <div className="ml-auto w-[52%] pr-7">
            <Texte titre="personnalisable">
              Ornements et accessoires premium pour créer une tototte unique qui reflète votre style personnel.
            </Texte>
          </div>
        </article>

        {/* Made in France */}
        <article className={`${carte} bg-gradient-to-b from-[#e9e2fb] via-[#f6f4fd] to-white flex flex-col justify-end p-7`}>
          <img
            src={drapeau}
            alt="Tototte aux couleurs de la France"
            className="absolute top-8 left-1/2 -translate-x-1/2 w-[78%]"
          />
          <Texte titre="made in france">
            Savoir-faire français pour une expérience de suçotage authentique et exceptionnelle.
          </Texte>
        </article>

        {/* Innovante */}
        <article className={`${carte} bg-gradient-to-b from-white via-white to-[#ebe2d9] p-7`}>
          <Texte titre="innovante">
            Technologies de pointe offrant une expérience de suçotage révolutionnaire et inégalée.
          </Texte>
          <img
            src={profil}
            alt="Tototte avec son plug rouge"
            className="absolute -right-6 -bottom-2 w-[92%] max-w-none"
          />
        </article>

        {/* Savoureuse : 2 colonnes */}
        <article className={`${carte} md:col-span-2 bg-[#f0effd] p-7`}>
          <Texte titre="savoureuse">
            Palette de saveurs exquises pour une expérience de suçotage délicieusement satisfaisante et immersive.
          </Texte>
          <img
            src={presentoir}
            alt="Présentoir des plugs de saveurs"
            className="absolute right-0 bottom-0 w-[88%] md:w-[64%] max-w-none"
          />
        </article>

        {/* Hébergement */}
        <article className={`${carte} bg-sable flex flex-col justify-end p-7`}>
          <img src={france} alt="Drapeau français" className="absolute top-7 left-7 h-2.5 w-auto" />
          <Texte titre={<>hébergement <br /> 100% français</>}>
            Notre site web est hébergé en France grâce à notre partenaire o2switch.
          </Texte>
        </article>
      </div>
    </section>
  );
}
