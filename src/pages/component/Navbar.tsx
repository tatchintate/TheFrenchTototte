import { useEffect, useState } from "react";
import logo from "../../assets/img/logo.svg";

const liens = [
  { href: "#produit", label: "La tototte" },
  { href: "#saveurs", label: "Saveurs" },
  { href: "#temoignages", label: "Témoignages" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [defile, setDefile] = useState(false);

  // Après 40 px de défilement, la barre prend un fond crème translucide
  useEffect(() => {
    const maj = () => setDefile(window.scrollY > 40);
    maj();
    window.addEventListener("scroll", maj, { passive: true });
    return () => window.removeEventListener("scroll", maj);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        defile || isOpen ? "bg-creme/80 backdrop-blur-md shadow-[0_1px_0_rgba(44,17,22,0.06)]" : ""
      }`}
    >
      <nav className={`max-w-6xl mx-auto px-6 flex items-center justify-between transition-[padding] duration-500 ${defile ? "py-3" : "py-6"}`}>
        <a href="#" aria-label="The French Tototte, accueil">
          <img src={logo} alt="" className="h-7 w-auto transition-transform duration-500 hover:-rotate-6 hover:scale-110" />
        </a>

        <div className="hidden md:flex items-center gap-8 text-xs">
          {liens.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-prune/70 hover:text-prune transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-prune after:scale-x-0 after:origin-right after:transition-transform after:duration-500 hover:after:scale-x-100 hover:after:origin-left"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#personnaliser"
            className="px-4 py-2 rounded bg-prune text-white transition-[background-color,translate] duration-300 hover:bg-prune-doux hover:-translate-y-0.5"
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
        <div className="md:hidden mx-4 mb-4 rounded-xl bg-creme/95 backdrop-blur shadow-lg p-6 flex flex-col gap-4 text-sm animate-fondu">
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
