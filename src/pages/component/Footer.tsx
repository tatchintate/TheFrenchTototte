import { reveal } from "../../lib/reveal";

const reseaux = [
  {
    nom: "Instagram",
    icone: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" />
      </>
    ),
  },
  {
    nom: "YouTube",
    icone: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9l5 3-5 3z" fill="#32131a" />
      </>
    ),
  },
  {
    nom: "Threads",
    icone: (
      <path
        d="M16.5 11.2c-.3-2.4-1.9-3.6-4.3-3.6-2 0-3.4.9-4 2.4m8.3 1.2c1.8.8 2.8 2.2 2.8 3.8 0 3-2.9 5-7.2 5C7.6 20 4.5 17 4.5 12S7.6 4 12 4c3.4 0 5.8 1.6 6.8 4.3M16.3 11.4c-3.4-.8-6.8.1-6.8 2.5 0 1.4 1.3 2.3 3 2.2 2.4-.1 3.7-1.9 3.8-4.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ),
  },
  {
    nom: "LinkedIn",
    icone: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" stroke="#32131a" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  {
    nom: "X",
    icone: <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />,
  },
];

/** Tête de coq de la maquette : à placer dans un parent `relative` au fond #32131a */
export function Coq() {
  return (
    <svg
      aria-hidden="true"
      {...reveal(200)}
      viewBox="0 0 480 645"
      className="absolute left-0 bottom-0 w-[200px] md:w-[518px] h-auto pointer-events-none"
    >
      <path
        fill="#49272e"
        d="M0 170 C50 150 100 135 125 120 C120 95 122 70 130 50 C150 75 170 100 180 120 C180 95 185 65 195 45 C260 80 295 140 290 210 C287 245 270 275 245 290 L305 322 L262 346 L370 645 L0 645 Z"
      />
      <circle cx="173" cy="333" r="24" fill="#32131a" />
      <path fill="#49272e" d="M285 352 C330 335 420 335 430 385 C440 440 380 465 345 440 C320 420 300 385 285 352 Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative px-6 pt-40 md:pt-[180px] pb-10">
      <div {...reveal()} className="max-w-[1446px] mx-auto">
        <ul className="flex gap-3 text-[#83686b]">
          {reseaux.map((r) => (
            <li key={r.nom}>
              <a href="#" aria-label={r.nom} className="block transition-[color,translate] duration-300 hover:text-white hover:-translate-y-0.5">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                  {r.icone}
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-2 flex flex-col md:flex-row md:items-end gap-3 md:gap-10">
          <p className="font-title text-[34px] md:text-[43px] leading-none text-[#83686b]">
            the french tototte<sup className="text-[0.3em] align-super ml-0.5">®</sup>
          </p>
          <div className="text-[10px] text-white/35 leading-relaxed">
            <p>Copyright © {new Date().getFullYear()} The French Tototte. Tous droits réservés.</p>
            <p>
              Site hébergé en France par o2switch ·{" "}
              <a href="#" className="hover:text-white">
                Mentions légales
              </a>{" "}
              ·{" "}
              <a href="#" className="hover:text-white">
                CGV
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
