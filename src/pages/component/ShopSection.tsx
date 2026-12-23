import { useState } from "react";
import sceneFace from "../../assets/img/tototte-scene-face.webp";
import scenePlug from "../../assets/img/tototte-scene-plug.webp";
import profil from "../../assets/img/tototte-profil-plug.webp";
import sceneFaceMobile from "../../assets/img/tototte-scene-face-mobile.webp";
import scenePlugMobile from "../../assets/img/tototte-scene-plug-mobile.webp";
import profilMobile from "../../assets/img/tototte-profil-plug-mobile.webp";
import { Img } from "./Media";
import Footer, { Coq } from "./Footer";
import { reveal } from "../../lib/reveal";

const PRIX_TOTOTTE = 99;

const photos = [
  { src: sceneFace, mobile: sceneFaceMobile, alt: "Tototte vue de face" },
  { src: scenePlug, mobile: scenePlugMobile, alt: "Tototte avec son plug" },
  { src: profil, mobile: profilMobile, alt: "Tototte de profil" },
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
      <legend className="font-title font-medium text-[30px] leading-none">{titre}</legend>
      <p className="mt-2 text-[11px] text-prune/60">
        {sousTitre} : <span className="text-prune">{choix}</span>
      </p>
      <div className="mt-5 flex gap-2.5">
        {options.map((o) => (
          <button
            key={o.nom}
            type="button"
            onClick={() => onChange(o.nom)}
            aria-label={o.nom}
            aria-pressed={choix === o.nom}
            title={o.nom}
            className={`w-9 h-9 rounded-full border border-prune/10 transition-all duration-300 ring-offset-2 ring-offset-lavande ${
              choix === o.nom ? "ring-2 ring-prune scale-105" : "hover:scale-110"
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
      {/* 9. Personnalisation — maquette : bloc ≈1446 px, carrousel ≈961 × 540 px, colonne de 395 px */}
      <section id="personnaliser" className="bg-[#f0effd] px-6 pt-24 md:pt-[280px] pb-24 md:pb-[185px]">
        <div className="max-w-[1446px] mx-auto grid lg:grid-cols-[1fr_395px] gap-12 lg:gap-[90px]">
          {/* Carrousel */}
          <div {...reveal()} className="lg:sticky lg:top-24 self-start">
            <div className="relative rounded-md overflow-hidden bg-[#d4d4d4] aspect-[961/540]">
              <Img
                key={photo}
                mobile={photos[photo].mobile}
                src={photos[photo].src}
                alt={photos[photo].alt}
                className="w-full h-full object-cover animate-fondu"
              />
              {photo > 0 && (
                <button
                  type="button"
                  onClick={() => setPhoto(photo - 1)}
                  aria-label="Photo précédente"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-prune text-sm shadow-sm transition-[scale,background-color] duration-300 hover:scale-110 animate-fondu"
                >
                  ‹
                </button>
              )}
              <button
                type="button"
                onClick={() => setPhoto((photo + 1) % photos.length)}
                aria-label="Photo suivante"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-prune text-sm shadow-sm transition-[scale,background-color] duration-300 hover:scale-110"
              >
                ›
              </button>
              <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5">
                {photos.map((p, i) => (
                  <button
                    key={p.alt}
                    type="button"
                    onClick={() => setPhoto(i)}
                    aria-label={`Voir la photo ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === photo ? "w-5 bg-prune" : "w-1.5 bg-prune/25 hover:bg-prune/50"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Options : ≈125 px entre les groupes, comme sur la maquette */}
          <div className="flex flex-col gap-16 md:gap-[125px]">
            <div {...reveal(120)}>
              <h2 className="font-medium text-[44px] md:text-[52px]">
                personnalisez <br /> votre tototte
              </h2>
              <p className="mt-4 text-[11px] text-prune/60 leading-relaxed">
                Vous allez créer la tototte idéale pour vous. <br />À chacun son expérience, à chacun sa
                tototte.
              </p>
            </div>

            <div {...reveal()}>
            <Pastilles
              titre="finition"
              sousTitre="Choisissez votre favorite"
              options={finitions}
              choix={finition}
              onChange={changer(setFinition)}
            />
            </div>

            <div {...reveal()}>
            <Pastilles
              titre="ornement"
              sousTitre="Choisissez votre pierre précieuse"
              options={ornements}
              choix={ornement}
              onChange={changer(setOrnement)}
            />
            </div>

            <fieldset {...reveal()}>
              <legend className="font-title font-medium text-[30px] leading-none">pack saveur</legend>
              <p className="mt-2 text-[11px] text-prune/60">Choisissez votre pack de saveurs</p>
              <div className="mt-5 flex flex-col gap-1">
                {packs.map((p) => (
                  <label
                    key={p.id}
                    className={`flex items-center justify-between gap-4 px-6 h-[75px] rounded-sm border cursor-pointer transition-all duration-500 ${
                      packId === p.id ? "border-prune/60 bg-white/50 shadow-[0_8px_24px_rgba(79,48,53,0.08)]" : "border-transparent hover:border-prune/20 hover:translate-x-1"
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
                      <span className="block text-[13px] font-extrabold">{p.nom}</span>
                      <span className="block text-[11px] text-prune/60">{p.detail}</span>
                    </span>
                    <span className="text-[11px] whitespace-nowrap">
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

      {/* 10. Panier + footer : un seul fond, le coq chevauche les deux */}
      <div className="relative bg-[#32131a] text-white overflow-hidden">
        <Coq />

        <section id="panier" className="relative px-6 pt-20">
          <div className="max-w-[1446px] mx-auto grid lg:grid-cols-[1fr_395px] gap-12 lg:gap-[90px]">
            <div className="hidden lg:block" />
            <div {...reveal()}>
              <h2 className="font-medium text-[34px] md:text-[40px]">votre panier est prêt</h2>
              <p className="mt-2 text-[11px] text-white/40">Récapitulatif de votre commande</p>

              <dl className="mt-8 text-[11px] space-y-3">
                <div className="flex justify-between gap-4">
                  <dt>
                    1 x thefrenchtototte
                    <span className="block text-white/60 mt-0.5 pl-2">+ Finition {finition.toLowerCase()}</span>
                    <span className="block text-white/60 pl-2">+ Ornement {ornement.toLowerCase()}</span>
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
                <div className="flex justify-between gap-4">
                  <dt>Prix</dt>
                  {/* Le prix « saute » légèrement quand il change */}
                  <dd key={total} className="animate-pop font-bold">
                    {euros(total)}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 space-y-3 text-[11px]">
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
                className={`relative overflow-hidden mt-6 w-full h-9 rounded-sm text-[11px] transition-colors duration-500 before:absolute before:inset-y-0 before:-left-1/2 before:w-1/2 before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:-skew-x-12 before:-translate-x-full hover:before:translate-x-[400%] before:transition-transform before:duration-1000 ${
                  ajoute ? "bg-white text-prune" : "bg-[#6b4d53] hover:bg-white hover:text-prune"
                }`}
              >
                {ajoute ? "Ajouté au panier ✓" : "Ajouter au panier"}
              </button>

              <p className="mt-4 text-[9px] leading-relaxed text-white/35">
                Les prix sont indiqués TTC. Livraison offerte en France métropolitaine. Retour gratuit sous 30
                jours. La tototte est un produit d’agrément : ne pas laisser à la portée des enfants de moins
                de 3 ans. Les plugs de saveur sont à usage individuel et se conservent à l’abri de la chaleur.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
