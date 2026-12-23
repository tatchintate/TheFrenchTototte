import { reveal } from "../../lib/reveal";

/** Lien « découvrir » avec son trait vertical qui se dessine, et un point qui glisse le long. */
export default function ScrollCue({
  href,
  label,
  hauteur,
  delai = 0,
}: {
  href: string;
  label: string;
  hauteur: string;
  delai?: number;
}) {
  return (
    <a
      href={href}
      {...reveal(delai)}
      className="group flex flex-col items-center gap-5 text-xs text-prune/70 hover:text-prune transition-colors"
    >
      <span className="transition-[letter-spacing] duration-500 group-hover:tracking-[0.15em]">{label}</span>
      <span className={`trait relative block w-px ${hauteur} bg-prune/25`}>
        <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[5px] h-[5px] rounded-full bg-prune/70 animate-indice" />
      </span>
    </a>
  );
}
