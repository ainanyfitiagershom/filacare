"use client";
import Image from "next/image";
import { portfolioData } from "@/app/api/data";
import { motion } from "framer-motion";
import { getImagePrefix } from "@/utils/utils";

const Portfolio = () => {
  return (
    <section className="md:pt-48 sm:pt-28 pt-12" id="portfolio">
     <div className="container mx-auto lg:max-w-screen-xl px-4 sm:px-6">
  <div className="grid grid-cols-12">
    {/* CONTENU PLEIN ÉCRAN */}
    <motion.div
      whileInView={{ y: 0, opacity: 1 }}
      initial={{ y: "100%", opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="col-span-12"
    >
      <p className="sm:text-28 text-18 text-muted mb-3 text-center">
        File d’attente <span className="text-primary">en temps réel</span>
      </p>

      <h2 className="text-white sm:text-48 text-32 mb-6 font-semibold leading-tight text-center">
        Suivez votre <span className="text-primary">rang</span> et l’<span className="text-primary">ETAT</span>
      </h2>

      <p className="text-muted/70 text-18 mb-10 text-center">
        Consultez la liste des patients en attente et l’estimation du temps restant.
        <br className="md:block hidden" /> Interface affichée statiquement pour démo.
      </p>

      {/* Barre de progression (statique) */}
      <div className="w-full lg:w-2/3 mx-auto mb-10">
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-2 w-[45%] bg-primary rounded-full"></div>
        </div>
        <div className="flex justify-between text-xs text-muted/60 mt-2">
          <span>Début</span>
          <span>Votre position</span>
          <span>Fin</span>
        </div>
      </div>

      {/* LISTE DES ÉLÉMENTS */}
      <div className="w-full lg:w-2/3 mx-auto rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4">
        <table className="w-full">
          <tbody>
            {portfolioData.map((item, index) => (
              <tr
                key={index}
                className="group border-b last:border-b-0 border-white/10"
              >
                <td className="py-5 align-top">
                  <div className="bg-primary/20 p-4 rounded-2xl w-fit ring-1 ring-primary/30 group-hover:ring-primary/50 transition">
                    <Image
                      src={`${getImagePrefix()}${item.image}`}
                      alt={item.title}
                      width={35}
                      height={35}
                      className="rounded-md"
                    />
                  </div>
                </td>

                <td className="py-5 pl-4 align-top w-full">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white sm:text-24 text-18 font-medium">
                      {item.title}
                    </h4>

                    <div className="hidden sm:flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-xs bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30">
                        Statut · En attente
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs bg-primary/15 text-primary ring-1 ring-primary/30">
                        ETAT · ~12 min
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-xs bg-white/10 text-white/80 ring-1 ring-white/20">
                        Rang · #015
                      </span>
                    </div>
                  </div>

                  <p className="text-muted/70 text-sm mt-2 leading-relaxed">
                    Patient en file pour le service sélectionné. Mise à jour visuelle
                    du rang et du temps estimé (démo statique).
                  </p>

                  <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-1.5 w-[30%] bg-primary rounded-full"></div>
                  </div>

                  <div className="sm:hidden flex items-center gap-2 mt-3">
                    <span className="px-2 py-0.5 rounded-full text-[11px] bg-emerald-500/15 text-emerald-300">
                      En attente
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] bg-primary/15 text-primary">
                      ETAT ~12 min
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] bg-white/10 text-white/80">
                      #015
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  </div>
</div>
    </section>
  );
};

export default Portfolio;
