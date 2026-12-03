function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen flex overflow-hidden">

      {/* ─── LEFT PANEL — 50% desktop, hidden mobile ─── */}
      <aside className="hidden lg:block relative w-1/2 shrink-0">

        {/* Photo de fond : chantier */}
        <img
          src="/images/hero_acceuil.webp"
          alt="Chantier Innov-BTP"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay dégradé — assombrit le bas pour lisibilité */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,22,45,0.25) 0%, rgba(15,22,45,0.15) 40%, rgba(15,22,45,0.75) 100%)",
          }}
        />

        {/* Bande dorée en haut */}
        <div
          className="absolute top-0 left-0 right-0 h-0.75"
          style={{ background: "#FBC12A" }}
        />

        {/* ── Logo en haut à gauche ── */}
        <div className="absolute top-10 left-10">
          <p
            className="text-[10px] font-semibold tracking-[0.35em] uppercase mb-2"
            style={{ color: "#FBC12A" }}
          >
            Depuis 2019
          </p>
          <h1 className="text-3xl font-black text-white tracking-tight">
            INNOV<span style={{ color: "#FBC12A" }}>-</span>BTP SARL
          </h1>
        </div>

        {/* ── Contenu bas : slogan + contact ── */}
        <div className="absolute bottom-0 left-0 right-0 px-10 pb-12">

          {/* Ligne décorative dorée */}
          <div
            className="w-8 h-0.5 mb-6"
            style={{ background: "#FBC12A" }}
          />

          <p className="text-white text-xs tracking-[0.2em] uppercase mb-3">
            Notre promesse
          </p>

          <blockquote className="text-white text-[1.6rem] font-light leading-snug tracking-tight max-w-sm">
            Construire avec rigueur,
            <br />
            <em
              className="not-italic font-semibold"
              style={{ color: "#FBC12A" }}
            >
              bâtir pour durer.
            </em>
          </blockquote>

          {/* Séparateur */}
          <div className="w-full h-px bg-white/10 my-8" />

          {/* Infos contact discrètes */}
          <div className="flex items-center gap-8">
            <div>
              <p className="text-white text-[10px] uppercase tracking-widest mb-0.5">Téléphone</p>
              <p className="text-white/70 text-sm font-light">+237 673 64 96 58</p>
            </div>
            <div className="w-px h-8 bg-white/15" />
            <div>
              <p className="text-white text-[10px] uppercase tracking-widest mb-0.5">Localisation</p>
              <p className="text-white/70 text-sm font-light">Japoma, Douala</p>
            </div>
          </div>

          {/* Points décoratifs */}
          <div className="flex gap-1.5 mt-8">
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: 4,
                  height: 4,
                  background: i % 4 === 0 ? "#FBC12A" : "rgba(255,255,255,0.2)",
                }}
              />
            ))}
          </div>
        </div>
      </aside>

      {/* ─── RIGHT PANEL — formulaire ─── */}
      <main className="flex-1 flex flex-col bg-white overflow-y-auto">

        {/* Accent doré haut */}
        <div
          className="w-full h-0.75 shrink-0"
          style={{ background: "linear-gradient(to right, #FBC12A, #ffe08a, #FBC12A)" }}
        />

  

        {/* Zone formulaire centrée */}
        <div className="flex-1 flex items-center justify-center px-8 sm:px-14 lg:px-16 py-12">
          <div className="w-full max-w-sm">
            {children}
          </div>
        </div>

        {/* Footer discret */}
        <footer className="px-8 pb-6 text-center lg:text-right">
          <p className="text-[11px] text-gray-500 tracking-wider">
            © {new Date().getFullYear()} INNOV-BTP SARL — Tous droits réservés
          </p>
        </footer>

      </main>
    </div>
  );
}

export default LoginLayout;