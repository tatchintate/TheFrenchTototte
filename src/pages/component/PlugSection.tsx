import rouge from "../../assets/img/plug-rouge.webp";
import vert from "../../assets/img/plug-vert.webp";
import rose from "../../assets/img/plug-rose.webp";
import camouflage from "../../assets/img/plug-camouflage.webp";
import bacon from "../../assets/img/plug-bacon.webp";
import tricolore from "../../assets/img/plug-tricolore.webp";
import moustache from "../../assets/img/plug-moustache.webp";
import raisin from "../../assets/img/plug-raisin.webp";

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
    <section id="saveurs" className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Rangée de plugs */}
        <div className="relative">
          <ul className="relative z-10 flex justify-center gap-1.5 sm:gap-3 md:gap-4">
            {plugs.map((p) => (
              <li key={p.nom} className="group">
                <img
                  src={p.src}
                  alt={`Plug saveur ${p.nom}`}
                  title={p.nom}
                  loading="lazy"
                  className="h-16 sm:h-24 md:h-32 w-auto transition-transform duration-300 group-hover:-translate-y-2"
                />
              </li>
            ))}
          </ul>
          {/* Ombre portée sous les plugs */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 w-[110%] h-10 rounded-[50%] bg-prune/10 blur-xl" />
        </div>

        {/* Chiffres clés */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 items-start">
          <div>
            <p className="font-sans font-bold text-4xl">30</p>
            <p className="mt-2 text-xs text-prune/70">Saveurs <br /> disponibles</p>
          </div>
          <div>
            <p className="font-sans font-bold text-4xl">11</p>
            <p className="mt-2 text-xs text-prune/70">Vertus <br /> médicinales</p>
          </div>
          <p className="col-span-2 text-xs md:text-sm text-prune/70 leading-relaxed">
            Laissez-vous tenter par les saveurs des différents plugs et{" "}
            <strong className="text-prune">découvrez un monde de délices</strong> pour chaque envie.
          </p>
        </div>
      </div>
    </section>
  );
}
