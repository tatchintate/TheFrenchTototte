import temoignage1 from "../../assets/img/temoignage-1.webp";
import temoignage2 from "../../assets/img/temoignage-2.webp";
import temoignage3 from "../../assets/img/temoignage-3.webp";
import { reveal } from "../../lib/reveal";

// Noms et textes provisoires : à remplacer par les vrais témoignages.
const temoignages = [
  {
    photo: temoignage1,
    nom: "Hugo M.",
    role: "Créateur de contenu",
    texte:
      "Depuis que j'ai ma tototte, mes lives durent deux fois plus longtemps. Le plug fraise, c'est une dinguerie.",
  },
  {
    photo: temoignage2,
    nom: "Patrick L.",
    role: "Collectionneur rétro",
    texte:
      "J'ai testé les 30 saveurs. Toutes. Deux fois. Le cristal bleu va parfaitement avec mes chemises.",
  },
  {
    photo: temoignage3,
    nom: "Camille R.",
    role: "Festivalière",
    texte:
      "Trois jours de festival sans recharger, et tout le monde me demande où je l'ai trouvée. Made in France, évidemment.",
  },
];

export default function TestimonialSection() {
  return (
    <section id="temoignages" className="bg-gradient-to-b from-creme via-[#f4f1f9] to-[#f0effd] pt-24 md:pt-40 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Titre */}
        <div {...reveal()} className="text-center mb-16">
          <h2 className="font-medium text-[42px] md:text-[50px]">
            ils ont suçoté, <br /> ils ont adoré
          </h2>
          <p className="mt-5 text-[12px] leading-[1.6] text-prune/70 max-w-[390px] mx-auto">
            Nos tototes sont utilisées par les plus grands de ce monde, et
            vous voulez notre avis ? Ce n'est pas un hasard.
          </p>
        </div>

        {/* Cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {temoignages.map((t, i) => (
            <figure
              key={t.nom}
              {...reveal(i * 140)}
              className="group bg-white/70 rounded-xl shadow-lg overflow-hidden flex flex-col hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(79,48,53,0.14)]"
            >
              <div className="overflow-hidden">
                <img
                  src={t.photo}
                  alt={`${t.nom} avec sa tototte`}
                  loading="lazy"
                  className="w-full aspect-[4/3] md:aspect-square object-cover transition-[scale] duration-[1400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
                />
              </div>
              <div className="p-6 flex flex-col gap-4 flex-grow">
                <blockquote className="text-[12.5px] text-prune/75 leading-[1.7] flex-grow">
                  « {t.texte} »
                </blockquote>
                <figcaption>
                  <p className="font-bold text-[13px]">{t.nom}</p>
                  <p className="text-[11px] text-prune/60">{t.role}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
