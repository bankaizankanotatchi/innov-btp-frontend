import React from "react";
import Link from "next/link";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      
      <div className="text-center max-w-xl">

        {/* 404 */}
        <h1 className="text-[150px] md:text-[200px] font-bold text-[#164D86]">
          404
        </h1>

        {/* Texte */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Oups... page introuvable
        </h2>

        <p className="text-gray-500 mb-4">
          La page que vous recherchez est introuvable
        </p>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            href="/"
            className="px-6 py-3 rounded-md bg-[#164D86] text-white font-medium hover:opacity-90 transition"
          >
            Retour à l&apos;accueil
          </Link>

          <Link
            href="/services"
            className="px-6 py-3 rounded-md border-2 border-[#D6AB23] text-[#D6AB23] font-medium hover:bg-[#D6AB23] hover:text-white transition"
          >
            Explorer nos services
          </Link>

        </div>

      </div>
    </div>
  );
};

export default NotFound;