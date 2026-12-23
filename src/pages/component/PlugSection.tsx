import rouge from "../../assets/img/plug-rouge.webp";
import vert from "../../assets/img/plug-vert.webp";
import rose from "../../assets/img/plug-rose.webp";
import camouflage from "../../assets/img/plug-camouflage.webp";
import bacon from "../../assets/img/plug-bacon.webp";
import tricolore from "../../assets/img/plug-tricolore.webp";
import moustache from "../../assets/img/plug-moustache.webp";
import raisin from "../../assets/img/plug-raisin.webp";
import { reveal } from "../../lib/reveal";
import Compteur from "./Compteur";

const plugs = [
  { src: rouge, nom: "Fraise" },
  { src: vert, nom: "Pomme verte" },
  { src: rose, nom: "Barbe à papa" },
  { src: camouflage, nom: "Camouflage" },
  { src: bacon, nom: "Bacon" },
  { src: tricolore, nom: "Tricolore" },
  { src: moustache, nom: "Jus de Mynthos" },
  { src: raisin, nom: "Raisin" },
];

export default function PlugSection() {
  return (
    <section id="saveurs" className="pt-28 md:pt-36 pb-28 md:pb-80 px-6 overflow-hidden">
      {/* Rangée de plugs (maquette : ≈690 px de large, plugs de 150 px de haut) */}
      <div className="relative max-w-[700px] mx-auto">
        {/* Ombre portée : ellipse ≈1300 × 110 px sous la rangée */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 bottom-[-50px] w-[160%] md:w-[1300px] h-[110px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(205,186,168,0.85) 0%, rgba(222,207,195,0.6) 30%, rgba(240,233,226,0.35) 55%, rgba(250,246,243,0) 72%)",
          }}
        />
        <ul className="relative flex justify-center gap-1.5 sm:gap-3 md:gap-4">
          {plugs.map((p, i) => (
            <li key={p.nom} {...reveal(i * 90)} className="group">
              {/* Chaque plug flotte doucement, décalé de ses voisins */}
              <span className="block animate-float" style={{ animationDelay: `${i * -0.6}s` }}>
              <img
                src={p.src}
                alt={`Plug saveur ${p.nom}`}
                title={p.nom}
                loading="lazy"
                className="h-[72px] sm:h-[110px] md:h-[150px] w-auto transition-[translate,scale] group-hover:-translate-y-3 group-hover:scale-105 duration-500"
              />
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Chiffres clés : bloc de 650 px, colonnes ≈166 / 180 / 300 px */}
      <div className="mt-20 md:mt-28 max-w-[650px] mx-auto grid grid-cols-2 md:grid-cols-[166px_180px_1fr] gap-y-8 items-start">
        <div {...reveal()}>
          <p className="font-sans font-extrabold text-[44px] leading-none tracking-tight">
            <Compteur fin={30} />
          </p>
          <p className="mt-3 text-[11px] leading-snug text-prune/70">
            Saveurs <br /> disponibles
          </p>
        </div>
        <div {...reveal(120)}>
          <p className="font-sans font-extrabold text-[44px] leading-none tracking-tight">
            <Compteur fin={11} />
          </p>
          <p className="mt-3 text-[11px] leading-snug text-prune/70">
            Vertus <br /> médicinales
          </p>
        </div>
        <p {...reveal(240)} className="col-span-2 md:col-span-1 text-[12.5px] leading-[1.7] text-prune/70 max-w-[300px]">
          Laissez-vous tenter par les saveurs des différents plugs et{" "}
          <strong className="text-prune">découvrez un monde de délices</strong> pour chaque envie.
        </p>
      </div>
    </section>
  );
}
