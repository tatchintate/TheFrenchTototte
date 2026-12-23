import temoignage1 from "../../assets/img/temoignage-1.webp";
import temoignage2 from "../../assets/img/temoignage-2.webp";
import temoignage3 from "../../assets/img/temoignage-3.webp";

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
    <section id="temoignages" className="bg-gradient-to-b from-[#faf6f3] to-[#f1effc] py-24 px-6 md:px-24 lg:px-0">
      <div className="max-w-5xl mx-auto">
        {/* Titre */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#30171B] leading-tight">
            ils ont suçoté, <br /> ils ont adoré
          </h2>
          <p className="mt-4 text-sm text-neutral-600 max-w-md mx-auto">
            Nos tototes sont utilisées par les plus grands de ce monde, et
            vous voulez notre avis ? Ce n'est pas un hasard.
          </p>
        </div>

        {/* Cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {temoignages.map((t) => (
            <figure
              key={t.nom}
              className="bg-white/70 rounded-xl shadow-lg overflow-hidden flex flex-col"
            >
              <img
                src={t.photo}
                alt={`${t.nom} avec sa tototte`}
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
              <div className="p-6 flex flex-col gap-4 flex-grow">
                <blockquote className="text-sm text-neutral-700 leading-relaxed flex-grow">
                  « {t.texte} »
                </blockquote>
                <figcaption>
                  <p className="font-bold text-[#30171B]">{t.nom}</p>
                  <p className="text-xs text-neutral-500">{t.role}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
