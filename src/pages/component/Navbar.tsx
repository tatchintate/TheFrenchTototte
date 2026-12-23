import { useState } from "react";
import logo from "../../assets/img/logo.svg";

const liens = [
  { href: "#produit", label: "La tototte" },
  { href: "#saveurs", label: "Saveurs" },
  { href: "#temoignages", label: "Témoignages" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-0 inset-x-0 z-50">
      <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <a href="#" aria-label="The French Tototte, accueil">
          <img src={logo} alt="" className="h-7 w-auto" />
        </a>

        <div className="hidden md:flex items-center gap-8 text-xs">
          {liens.map((l) => (
            <a key={l.href} href={l.href} className="text-prune/70 hover:text-prune transition">
              {l.label}
            </a>
          ))}
          <a
            href="#personnaliser"
            className="px-4 py-2 rounded bg-prune text-white hover:bg-prune-doux transition"
          >
            Acheter
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-prune"
          aria-label="Ouvrir le menu"
          aria-expanded={isOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden mx-4 rounded-xl bg-creme/95 backdrop-blur shadow-lg p-6 flex flex-col gap-4 text-sm">
          {liens.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setIsOpen(false)}>
              {l.label}
            </a>
          ))}
          <a
            href="#personnaliser"
            onClick={() => setIsOpen(false)}
            className="text-center px-4 py-2 rounded bg-prune text-white"
          >
            Acheter
          </a>
        </div>
      )}
    </header>
  );
}
