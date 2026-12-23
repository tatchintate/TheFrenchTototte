import telephone from "../../assets/img/telephone-musique.mp4";

export default function MusiqueSection() {
  return (
    <section className="bg-gradient-to-b from-creme via-[#efe6df] to-creme py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="rounded-lg border border-prune/30 overflow-hidden bg-white max-w-xl mx-auto">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            src={telephone}
            className="w-full h-auto block"
            aria-label="Animation : la tototte connectée à un téléphone qui joue de la musique"
          />
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-8 md:gap-16">
          <h2 className="text-4xl md:text-5xl">
            suçotez <br /> vos titres <br /> préférés
          </h2>

          <div>
            <span className="inline-flex items-center gap-2 border border-prune/40 rounded px-3 py-1.5 text-xs">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                <path d="M9 18.5a2.5 2.5 0 1 1-2.5-2.5c.36 0 .7.08 1 .21V5.5l11-2v12a2.5 2.5 0 1 1-2.5-2.5c.36 0 .7.08 1 .21V7.3l-8 1.45v9.75Z" />
              </svg>
              Compatible Spotify Connect
            </span>
            <p className="mt-6 text-xs md:text-sm text-prune/70 leading-relaxed max-w-xs">
              En connectant votre tototte à votre smartphone par la technologie Bluetooth,{" "}
              <strong className="text-prune">dégustez vos morceaux</strong> et vos vidéos préférées
              directement dans votre bouche.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
