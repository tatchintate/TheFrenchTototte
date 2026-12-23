import logo from "../../assets/img/logo.svg";

const reseaux = ["Instagram", "YouTube", "TikTok", "X"];

export default function Footer() {
  return (
    <footer className="relative bg-prune-fonce text-white px-6 pt-32 pb-10 overflow-hidden">
      {/* Coq en fond : le logo, découpé en masque et teinté */}
      <div
        aria-hidden="true"
        className="absolute -left-16 -bottom-10 w-[420px] h-[420px] md:w-[520px] md:h-[520px] bg-white/[0.06] pointer-events-none"
        style={{
          maskImage: `url("${logo}")`,
          WebkitMaskImage: `url("${logo}")`,
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        <ul className="flex gap-4 text-[11px] text-white/50">
          {reseaux.map((r) => (
            <li key={r}>
              <a href="#" className="hover:text-white transition">
                {r}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col md:flex-row md:items-end gap-4 md:gap-10">
          <p className="font-title text-3xl md:text-4xl text-white/70">the french tototte</p>
          <div className="text-[10px] text-white/40 leading-relaxed pb-1">
            <p>© {new Date().getFullYear()} The French Tototte. Tous droits réservés.</p>
            <p>
              Site hébergé en France par o2switch ·{" "}
              <a href="#" className="underline hover:text-white">
                Mentions légales
              </a>{" "}
              ·{" "}
              <a href="#" className="underline hover:text-white">
                CGV
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
