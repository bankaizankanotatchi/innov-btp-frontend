"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { sponsors } from "@/data/snopsor-image";


export default function SponsorsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Dupliquer les sponsors pour un défilement infini
  const duplicatedSponsors = [...sponsors, ...sponsors];

  return (
    <section className="py-4 md:py-8 bg-[#f3f6f9]" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-2xl md:text-4xl font-bold text-center mb-12 text-gray-800"
        >
          Ils bâtissent avec nous <br />
           Des partenaires qui font la différence
        </motion.h2>
        
        {/* Conteneur de défilement */}
        <div className="overflow-hidden">
          <motion.div
            className="flex items-center gap-8 py-6"
            animate={{
              x: [0, -100 * sponsors.length],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30, // Durée pour un cycle complet
                ease: "linear",
              },
            }}
            style={{
              width: `${200 * duplicatedSponsors.length}px`,
            }}
          >
            {duplicatedSponsors.map((sponsor, index) => (
              <motion.div
                key={`${sponsor.name}-${index}`}
                className="shrink-0 flex justify-center items-center p-2 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                style={{ width: "200px", height: "100px" }}
              >
                <Image
                  src={sponsor.logo}
                  alt={sponsor.name}
                  width={150}
                  height={75}
                  objectFit="contain"
                  className=" w-auto opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Version alternative avec pause au hover */}
        <style jsx>{`
          .scrolling-banner:hover .scrolling-content {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    </section>
  );
}