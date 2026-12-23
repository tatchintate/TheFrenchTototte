import type { ReactNode } from "react";
import cristal from "../../assets/img/tototte-cristal-trois-quarts.webp";
import gemmes from "../../assets/img/plugs-banniere.webp";
import drapeau from "../../assets/img/tototte-drapeau.webp";
import profil from "../../assets/img/tototte-profil-plug.webp";
import presentoir from "../../assets/img/plugs-presentoir.webp";
import france from "../../assets/img/france.svg";

function Texte({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-xl md:text-2xl mb-2">{titre}</h3>
      <p className="text-xs md:text-sm text-prune/70 leading-relaxed max-w-xs">{children}</p>
    </div>
  );
}

const carte = "rounded-xl shadow-[0_10px_30px_rgba(48,23,27,0.08)] overflow-hidden relative";

export default function ProductSection() {
  return (
    <section id="produit" className="py-24 px-6">
      <div className="max-w-5xl mx-auto grid gap-4 md:grid-cols-12 md:auto-rows-[minmax(220px,auto)]">
        {/* Élégante : grande carte verticale */}
        <article className={`${carte} md:col-span-4 md:row-span-2 bg-gradient-to-b from-white via-white to-lavande flex flex-col justify-between p-6 min-h-[380px]`}>
          <img src={cristal} alt="Tototte cristal bleu" className="-ml-10 -mt-6 w-[115%] max-w-none" />
          <Texte titre="élégante et sophistiquée">
            Design raffiné et ornements exclusifs pour une expérience de suçotage distinguée et élégante.
          </Texte>
        </article>

        {/* Personnalisable */}
        <article
          className={`${carte} md:col-span-8 bg-[#ececec] bg-no-repeat bg-cover bg-left flex items-center justify-end p-6 min-h-[200px]`}
          style={{ backgroundImage: `url(${gemmes})` }}
        >
          <div className="max-w-[55%]">
            <Texte titre="personnalisable">
              Ornements et accessoires premium pour créer une tototte unique qui reflète votre style personnel.
            </Texte>
          </div>
        </article>

        {/* Made in France */}
        <article className={`${carte} md:col-span-4 bg-gradient-to-b from-[#ebe7fb] to-white flex flex-col justify-between p-6 min-h-[260px]`}>
          <img src={drapeau} alt="Tototte aux couleurs de la France" className="w-4/5 mx-auto" />
          <Texte titre="made in france">
            Savoir-faire français pour une expérience de suçotage authentique et exceptionnelle.
          </Texte>
        </article>

        {/* Innovante */}
        <article className={`${carte} md:col-span-4 bg-gradient-to-b from-white to-sable flex flex-col justify-between min-h-[260px]`}>
          <div className="p-6">
            <Texte titre="innovante">
              Technologies de pointe offrant une expérience de suçotage révolutionnaire et inégalée.
            </Texte>
          </div>
          <img src={profil} alt="Tototte avec son plug rouge" className="w-full h-28 object-cover object-[70%_50%]" />
        </article>

        {/* Savoureuse */}
        <article className={`${carte} md:col-span-8 bg-lavande flex flex-col md:flex-row min-h-[220px]`}>
          <div className="p-6 md:w-2/5">
            <Texte titre="savoureuse">
              Palette de saveurs exquises pour une expérience de suçotage délicieusement satisfaisante et immersive.
            </Texte>
          </div>
          <img src={presentoir} alt="Présentoir des plugs de saveurs" className="md:w-3/5 object-cover object-top self-end" />
        </article>

        {/* Hébergement */}
        <article className={`${carte} md:col-span-4 bg-sable flex flex-col justify-end p-6 min-h-[220px]`}>
          <img src={france} alt="Drapeau français" className="absolute top-5 left-6 h-3 w-auto" />
          <Texte titre="hébergement 100% français">
            Notre site web est hébergé en France grâce à notre partenaire o2switch.
          </Texte>
        </article>
      </div>
    </section>
  );
}
