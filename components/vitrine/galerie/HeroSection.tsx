import Image from "next/image";

export default function HeroSection({
  highlight = "Galerie",
  title = "Notre",
  subtitle = "de réalisations de projets.",
  image = "/images/projet_hero.png",
}: {
  highlight?: string;
  title?: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative w-full overflow-hidden h-[30vh]  md:h-[40vh]">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeLeft {
          from { opacity: 0; transform: translateX(-24px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes shimmerGold {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes kenburns {
          0%   { transform: scale(1.06) translate(0%, 0%); }
          50%  { transform: scale(1.11) translate(-1%, -0.8%); }
          100% { transform: scale(1.06) translate(0%, 0%); }
        }

        .hero-img { animation: kenburns 18s ease-in-out infinite; }

        .hero-badge  { animation: fadeLeft 0.8s cubic-bezier(0.22,1,0.36,1) 0.15s both; }
        .hero-title  { animation: fadeUp  0.85s cubic-bezier(0.22,1,0.36,1) 0.30s both; }
        .hero-line   { animation: fadeUp  0.85s cubic-bezier(0.22,1,0.36,1) 0.45s both; }
        .hero-sub    { animation: fadeUp  0.85s cubic-bezier(0.22,1,0.36,1) 0.58s both; }

        .shimmer-gold {
          background: linear-gradient(90deg, #D6AB23 0%, #f5d980 35%, #D6AB23 55%, #b8921c 85%, #D6AB23 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmerGold 4s linear infinite;
        }
      `}</style>

      {/* Image de fond */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={image}
          alt={`${title} ${highlight}`}
          fill
          priority
          className="object-cover hero-img"
          style={{ transformOrigin: "center center" }}
          sizes="100vw"
        />
      </div>

      {/* Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(8,18,38,0.82) 0%, rgba(22,77,134,0.60) 45%, rgba(8,18,38,0.38) 100%)",
        }}
      />

      {/* Grain texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.04,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Ligne dorée */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(214,171,35,0.45), transparent)",
        }}
      />

      {/* Contenu */}
      <div className="relative z-10 flex items-center h-full w-full">
        <div
          className="mx-auto w-full px-6 md:px-10 lg:px-16 xl:px-20"
          style={{ maxWidth: 1440 }}
        >
          <h1
            className="hero-title text-white leading-none tracking-[-0.03em] mt-24"
            style={{
              fontSize: "clamp(2.4rem, 3.8vw, 4rem)",
              fontWeight: 700,
            }}
          >
            {title} <span className="shimmer-gold">{highlight}</span>
            <br />
            <span
              className="text-white"
              style={{
                fontWeight: 300,
                fontSize: "clamp(1.3rem, 2.6vw, 2.8rem)",
              }}
            >
              {subtitle}
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
