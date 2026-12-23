import { useState } from "react";
import sceneFace from "../../assets/img/tototte-scene-face.webp";
import scenePlug from "../../assets/img/tototte-scene-plug.webp";
import profil from "../../assets/img/tototte-profil-plug.webp";

const PRIX_TOTOTTE = 99;

const photos = [
  { src: sceneFace, alt: "Tototte vue de face" },
  { src: scenePlug, alt: "Tototte avec son plug" },
  { src: profil, alt: "Tototte de profil" },
];

const finitions = [
  { nom: "Or rose", couleur: "linear-gradient(135deg,#f6d9c8,#d7a58c)" },
  { nom: "Lavande", couleur: "linear-gradient(135deg,#e6e8fb,#b9bfe8)" },
  { nom: "Argent", couleur: "linear-gradient(135deg,#f4f4f4,#c9c9c9)" },
  { nom: "Titane", couleur: "linear-gradient(135deg,#9a9a9a,#4f4f4f)" },
];

const ornements = [
  { nom: "Saphir", couleur: "#3b4fd8" },
  { nom: "Turquoise", couleur: "#19e3c4" },
  { nom: "Fuchsia", couleur: "#f0129a" },
  { nom: "Onyx", couleur: "#27373a" },
];

const packs = [
  { id: "starter", nom: "Pack Starter", detail: "3 saveurs de découverte", prix: 0 },
  { id: "sucoteur", nom: "Pack Suçoteur", detail: "6 saveurs", prix: 29 },
  { id: "pro", nom: "Pack Suçoteur Pro", detail: "12 saveurs + Jus de Mynthos", prix: 49, ancienPrix: 59 },
];

const magasins = ["Livraison à domicile", "Tototte Store Lille", "Tototte Store Paris", "Tototte Store Lyon"];

const euros = (n: number) =>
  n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

function dateLivraison() {
  const d = new Date();
  // Avant 17h : livré dans 2 jours, sinon 3
  d.setDate(d.getDate() + (d.getHours() < 17 ? 2 : 3));
  return d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

function Pastilles({
  titre,
  sousTitre,
  options,
  choix,
  onChange,
}: {
  titre: string;
  sousTitre: string;
  options: { nom: string; couleur: string }[];
  choix: string;
  onChange: (nom: string) => void;
}) {
  return (
    <fieldset>
      <legend className="font-title font-bold text-2xl">{titre}</legend>
      <p className="mt-1 text-xs text-prune/60">
        {sousTitre} : <span className="text-prune">{choix}</span>
      </p>
      <div className="mt-4 flex gap-3">
        {options.map((o) => (
          <button
            key={o.nom}
            type="button"
            onClick={() => onChange(o.nom)}
            aria-label={o.nom}
            aria-pressed={choix === o.nom}
            title={o.nom}
            className={`w-8 h-8 rounded-full border border-prune/10 transition ring-offset-2 ring-offset-lavande ${
              choix === o.nom ? "ring-2 ring-prune" : "hover:scale-110"
            }`}
            style={{ background: o.couleur }}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default function ShopSection() {
  const [photo, setPhoto] = useState(0);
  const [finition, setFinition] = useState(finitions[0].nom);
  const [ornement, setOrnement] = useState(ornements[0].nom);
  const [packId, setPackId] = useState(packs[0].id);
  const [magasin, setMagasin] = useState(magasins[1]);
  const [ajoute, setAjoute] = useState(false);

  const pack = packs.find((p) => p.id === packId)!;
  const total = PRIX_TOTOTTE + pack.prix;
  const retrait = magasin !== magasins[0];

  const changer = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setAjoute(false);
  };

  return (
    <>
      {/* 9. Personnalisation */}
      <section id="personnaliser" className="bg-lavande py-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[3fr_2fr] gap-12">
          {/* Carrousel */}
          <div className="md:sticky md:top-8 self-start">
            <div className="relative rounded-lg overflow-hidden bg-[#e9e9e9] aspect-[16/10]">
              <img
                key={photo}
                src={photos[photo].src}
                alt={photos[photo].alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPhoto((photo - 1 + photos.length) % photos.length)}
                aria-label="Photo précédente"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-sm"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setPhoto((photo + 1) % photos.length)}
                aria-label="Photo suivante"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-sm"
              >
                ›
              </button>
              <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
                {photos.map((p, i) => (
                  <button
                    key={p.alt}
                    type="button"
                    onClick={() => setPhoto(i)}
                    aria-label={`Voir la photo ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      i === photo ? "w-4 bg-prune" : "w-1.5 bg-prune/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl">
                personnalisez <br /> votre tototte
              </h2>
              <p className="mt-4 text-xs text-prune/60 leading-relaxed">
                Vous allez créer la tototte idéale pour vous. <br />À chacun son expérience, à chacun sa
                tototte.
              </p>
            </div>

            <Pastilles
              titre="finition"
              sousTitre="Choisissez votre favorite"
              options={finitions}
              choix={finition}
              onChange={changer(setFinition)}
            />

            <Pastilles
              titre="ornement"
              sousTitre="Choisissez votre pierre précieuse"
              options={ornements}
              choix={ornement}
              onChange={changer(setOrnement)}
            />

            <fieldset>
              <legend className="font-title font-bold text-2xl">pack saveur</legend>
              <p className="mt-1 text-xs text-prune/60">Choisissez votre pack de saveurs</p>
              <div className="mt-4 flex flex-col gap-2">
                {packs.map((p) => (
                  <label
                    key={p.id}
                    className={`flex items-center justify-between gap-4 px-4 py-3 rounded border cursor-pointer transition ${
                      packId === p.id ? "border-prune bg-white" : "border-transparent hover:border-prune/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pack"
                      value={p.id}
                      checked={packId === p.id}
                      onChange={() => changer(setPackId)(p.id)}
                      className="sr-only"
                    />
                    <span>
                      <span className="block text-sm font-bold">{p.nom}</span>
                      <span className="block text-xs text-prune/60">{p.detail}</span>
                    </span>
                    <span className="text-xs whitespace-nowrap">
                      {p.ancienPrix && (
                        <span className="line-through text-prune/40 mr-2">{euros(p.ancienPrix)}</span>
                      )}
                      {p.prix === 0 ? "Offert" : euros(p.prix)}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </section>

      {/* 10. Panier */}
      <section id="panier" className="bg-prune-fonce text-white px-6 pt-24 pb-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[3fr_2fr] gap-12">
          <div className="hidden md:block" />
          <div>
            <h2 className="text-3xl md:text-4xl">votre panier est prêt</h2>
            <p className="mt-2 text-xs text-white/50">Récapitulatif de votre commande</p>

            <dl className="mt-8 text-xs space-y-4">
              <div className="flex justify-between gap-4">
                <dt>
                  1 x thefrenchtototte
                  <span className="block text-white/50 mt-1">+ Finition {finition.toLowerCase()}</span>
                  <span className="block text-white/50">+ Ornement {ornement.toLowerCase()}</span>
                </dt>
                <dd>{euros(PRIX_TOTOTTE)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>1 x {pack.nom}</dt>
                <dd>{pack.prix === 0 ? "Offert" : euros(pack.prix)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Livraison</dt>
                <dd>Offerte</dd>
              </div>
              <div className="flex justify-between gap-4 pt-4 border-t border-white/10 text-sm font-bold">
                <dt>Prix</dt>
                <dd>{euros(total)}</dd>
              </div>
            </dl>

            <div className="mt-10 space-y-4 text-xs">
              <label className="flex items-center justify-between gap-4">
                <span>{retrait ? "Retrait en magasin" : "Mode de réception"}</span>
                <select
                  value={magasin}
                  onChange={(e) => changer(setMagasin)(e.target.value)}
                  className="bg-transparent text-right cursor-pointer focus:outline-none"
                >
                  {magasins.map((m) => (
                    <option key={m} value={m} className="text-prune">
                      {m}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex justify-between gap-4">
                <span>Commandez avant 17h</span>
                <span className="text-white/70">
                  {retrait ? "Disponible le" : "Livré le"} {dateLivraison()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAjoute(true)}
              className={`mt-8 w-full py-3 rounded text-sm transition ${
                ajoute ? "bg-white text-prune" : "bg-prune-doux hover:bg-white hover:text-prune"
              }`}
            >
              {ajoute ? "Ajouté au panier ✓" : "Ajouter au panier"}
            </button>

            <p className="mt-6 text-[10px] leading-relaxed text-white/40">
              Les prix sont indiqués TTC. Livraison offerte en France métropolitaine. Retour gratuit sous 30
              jours. La tototte est un produit d’agrément : ne pas laisser à la portée des enfants de moins
              de 3 ans. Les plugs de saveur sont à usage individuel et se conservent à l’abri de la chaleur.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
