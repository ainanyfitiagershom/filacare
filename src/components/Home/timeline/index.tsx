"use client";
import Image from "next/image";
import { timelineData } from "@/app/api/data";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { getImagePrefix } from "@/utils/utils";

const TimeLine = () => {
  const ref = useRef(null);
  const inView = useInView(ref);

  const TopAnimation = {
    initial: { y: "-100%", opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: "-100%", opacity: 0 },
    transition: { duration: 0.6, delay: 0.4 },
  };
  return (
    <section className="md:pt-40 pt-9" id="development">
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md lg:px-16 px-4">
  <div className="text-center">
    <motion.div
      whileInView={{ y: 0, opacity: 1 }}
      initial={{ y: "-100%", opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <p className="text-muted sm:text-28 text-18 mb-9">
        Estimation <span className="text-primary">avant ticket</span>
      </p>
      <h2 className="text-white sm:text-40 text-30 font-medium lg:w-80% mx-auto mb-20">
        Comparez les <span className="text-primary">hôpitaux</span> et leurs{" "}
        <span className="text-primary">services</span> selon le temps d’attente estimé
      </h2>
    </motion.div>

    <motion.div
      whileInView={{ scale: 1, opacity: 1 }}
      initial={{ scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Version desktop (statique) */}
      <div className="md:block hidden relative">
        <div>
          <Image
            src={`${getImagePrefix()}images/timeline/img-timeline.png`}
            alt="Estimation avant ticket"
            width={1220}
            height={1000}
            className="w-80% mx-auto rounded-3xl shadow-2xl ring-1 ring-white/10"
          />
        </div>

        {/* Bloc gauche haut */}
        <div className="absolute lg:top-40 top-36 lg:left-0 -left-20 w-72 flex items-center gap-6">
          <div className="text-center">
            <h5 className="text-muted text-28 mb-3">Hôpital A</h5>
            <p className="text-18 text-muted text-opacity-60">
              Service urgences<br />ETAT moyen : 15 min
            </p>
          </div>
          <div className="bg-primary/20 backdrop-blur-sm px-6 py-2 h-fit rounded-full">
            <Image
              src={`${getImagePrefix()}images/timeline/icon-refinement.svg`}
              alt="Hôpital A"
              width={44}
              height={44}
              className="w-16 h-16"
            />
          </div>
        </div>

        {/* Bloc droite haut */}
        <div className="absolute lg:top-40 top-36 lg:right-0 -right-20 w-72 flex items-center gap-6">
          <div className="bg-primary/20 backdrop-blur-sm p-6 h-fit rounded-full">
            <Image
              src={`${getImagePrefix()}images/timeline/icon-planning.svg`}
              alt="Hôpital B"
              width={44}
              height={44}
            />
          </div>
          <div className="text-center">
            <h5 className="text-muted text-28 mb-3">Hôpital B</h5>
            <p className="text-18 text-muted text-opacity-60">
              Service pédiatrie<br />ETAT moyen : 25 min
            </p>
          </div>
        </div>

        {/* Bloc gauche bas */}
        <div className="absolute lg:bottom-48 bottom-36 lg:left-0 -left-20 w-72 flex items-center gap-6">
          <div className="text-center">
            <h5 className="text-muted text-28 mb-3">Hôpital C</h5>
            <p className="text-18 text-muted text-opacity-60">
              Service cardiologie<br />ETAT moyen : 40 min
            </p>
          </div>
          <div className="bg-primary/20 backdrop-blur-sm px-6 py-2 h-fit rounded-full">
            <Image
              src={`${getImagePrefix()}images/timeline/icon-refinement.svg`}
              alt="Hôpital C"
              width={44}
              height={44}
              className="w-16 h-16"
            />
          </div>
        </div>

        {/* Bloc droite bas */}
        <div className="absolute lg:bottom-48 bottom-36 lg:right-0 -right-20 w-72 flex items-center gap-6">
          <div className="bg-primary/20 backdrop-blur-sm px-6 py-2 h-fit rounded-full">
            <Image
              src={`${getImagePrefix()}images/timeline/icon-refinement.svg`}
              alt="Hôpital D"
              width={44}
              height={44}
              className="w-16 h-16"
            />
          </div>
          <div className="text-center">
            <h5 className="text-muted text-28 mb-3">Hôpital D</h5>
            <p className="text-18 text-muted text-opacity-60">
              Service général<br />ETAT moyen : 50 min
            </p>
          </div>
        </div>
      </div>

      {/* Version mobile (timelineData inchangé) */}
      <div className="grid sm:grid-cols-2 gap-8 md:hidden">
        {timelineData.map((item, index) => (
          <div key={index} className="flex items-center gap-6">
            <div className="bg-primary/20 p-6 rounded-full">
              <Image
                src={`${getImagePrefix()}${item.icon}`}
                alt={item.title}
                width={44}
                height={44}
              />
            </div>
            <div className="text-start">
              <h4 className="text-28 text-muted mb-2">{item.title}</h4>
              <p className="text-muted text-opacity-60 text-18">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  </div>
</div>
    </section>
  );
};

export default TimeLine;
