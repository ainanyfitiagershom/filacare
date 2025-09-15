"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { getImagePrefix } from "@/utils/utils";

const Work = () => {
  const ref = useRef(null);
  const inView = useInView(ref);

  const TopAnimation = {
    initial: { y: "-100%", opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: "-100%", opacity: 0 },
    transition: { duration: 0.6, delay: 0.4 },
  };

  const bottomAnimation = {
    initial: { y: "100%", opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: "100%", opacity: 0 },
    transition: { duration: 0.6, delay: 0.4 },
  };

  const services = [
    {
      icon: "/images/icons/icon-blockchain.svg",
      text: "Indiquer depuis quand",
    },
    {
      icon: "/images/icons/icon-Services.svg",
      text: "Choisir le niveau d’urgencet",
    },
        {
      icon: "/images/icons/icon-consulting.svg",
      text: "Ajouter observations/allergies",
    },
  ];

  return (
<section className="md:pt-28" id="work">
  <div className="container mx-auto lg:max-w-screen-xl px-4">
    <div ref={ref} className="grid grid-cols-12 items-center">
      {/* Colonne gauche – inchangée sauf textes */}
      <motion.div {...bottomAnimation} className="lg:col-span-7 col-span-12">
        <p className="sm:text-28 text-18 text-white">
          Formulaire de <span className="text-primary">ticket (maladie)</span>
        </p>
        <h2 className="sm:text-40 text-30 text-white lg:w-full md:w-70% font-medium">
          Décrivez le motif médical pour générer le ticket.
        </h2>

        <div className="grid md:grid-cols-2 gap-7 mt-11">
          {services.map((service, index) => (
            <div key={index} className="flex items-center gap-5">
              <div className="px-5 py-5 bg-light_grey bg-opacity-30 rounded-full">
                <Image
                  src={`${getImagePrefix()}${service.icon}`}
                  alt={`${service.text} icon`}
                  width={40}
                  height={40}
                />
              </div>
              {/* On laisse service.text pour ne rien casser, c’est uniquement visuel */}
              <p className="text-24 text-muted">{service.text}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Colonne droite – Formulaire ticket centré sur la maladie */}
      <motion.div {...TopAnimation} className="lg:col-span-5 col-span-12">
        <div className="2xl:-mr-40 mt-9 flex justify-center">
          <div className="bg-dark_grey bg-opacity-50 p-8 rounded-xl w-full max-w-md">
            <h3 className="text-24 text-white mb-6 font-medium">
              Détails du ticket (santé)
            </h3>

            {/* Formulaire purement statique – pas d’état, pas de handlers */}
            <form>
              {/* Motif / catégorie */}
              <div className="mb-4">
                <select className="w-full px-4 py-3 rounded-md bg-transparent border border-dark_border text-white focus:border-primary focus:outline-none">
                  <option>Motif principal</option>
                  <option>Fièvre</option>
                  <option>Toux / Rhume</option>
                  <option>Douleurs / Blessure</option>
                  <option>Suivi de traitement</option>
                  <option>Autre</option>
                </select>
              </div>

              {/* Symptômes */}
              <div className="mb-4">
                <textarea
                  placeholder="Symptômes (ex. fièvre 38.5°C, toux sèche, maux de tête…) "
                  rows={3}
                  className="w-full px-4 py-3 rounded-md bg-transparent border border-dark_border text-white focus:border-primary focus:outline-none"
                />
              </div>

              {/* Depuis quand */}
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Depuis quand ? (ex. 2 jours, ce matin…) "
                  className="w-full px-4 py-3 rounded-md bg-transparent border border-dark_border text-white focus:border-primary focus:outline-none"
                />
              </div>

              {/* Niveau d'urgence */}
              <div className="mb-4">
                <select className="w-full px-4 py-3 rounded-md bg-transparent border border-dark_border text-white focus:border-primary focus:outline-none">
                  <option>Niveau d’urgence</option>
                  <option>Normale</option>
                  <option>Prioritaire</option>
                  <option>Urgence</option>
                </select>
              </div>

              {/* Allergies / Observations */}
              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Allergies / observations (optionnel)"
                  className="w-full px-4 py-3 rounded-md bg-transparent border border-dark_border text-white focus:border-primary focus:outline-none"
                />
              </div>

              <button
                type="button"
                className="w-full bg-primary text-darkmode font-medium py-3 rounded-md hover:bg-transparent hover:text-primary border border-primary"
              >
                Générer le ticket
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>


  );
};

export default Work;
