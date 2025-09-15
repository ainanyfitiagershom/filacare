"use client";

import { upgradeData } from "@/app/api/data";
import { useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { getImagePrefix } from "@/utils/utils";

const Upgrade = () => {
    const [openNearest, setOpenNearest] = useState(false);
  const [openEta, setOpenEta] = useState(false);

  return (
    <section className="md:py-40 py-20" id="upgrade">
<div className="container mx-auto lg:max-w-screen-xl px-4">
  <div className="grid lg:grid-cols-2 sm:gap-0 gap-10 items-center">
    {/* Colonne texte */}
    <div>
      <p className="text-primary sm:text-28 text-18 mb-3">Assistant IA</p>

      <h2 className="text-white sm:text-40 text-30 font-medium mb-3 leading-tight">
        Recherche <span className="text-primary">hôpital/service</span><br className="hidden sm:block" />
        & ETAT <span className="text-primary">prédite</span>
      </h2>

      <p className="text-muted text-opacity-70 text-18 mb-7">
        Exemple : vous tapez « mon enfant tousse » → l’IA suggère le{" "}
        <span className="text-white/90">service adapté</span> (Pédiatrie), propose{" "}
        <span className="text-white/90">l’hôpital le plus proche</span>, et affiche{" "}
        une <span className="text-white/90">estimation d’attente</span>.
      </p>

      {/* Liste par ligne */}
      <div className="flex flex-col gap-4">
        {upgradeData.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-4"
          >
            <Icon
              icon="la:check-circle-solid"
              width="24"
              height="24"
              className="text-primary mt-1"
            />
            <h4 className="text-18 text-white/90">{item.title}</h4>
          </div>
        ))}
      </div>

   <div className="flex items-center md:justify-start justify-center gap-8">
        <button
          onClick={() => setOpenNearest(true)}
          className="bg-primary border border-primary rounded-lg text-21 font-medium hover:bg-transparent hover:text-primary text-darkmode py-2 px-7 z-50"
        >
          Hôpital le plus proche
        </button>

        <button
          onClick={() => setOpenEta(true)}
          className="bg-transparent border border-primary rounded-lg text-21 font-medium hover:bg-primary hover:text-darkmode text-primary py-2 px-7"
        >
          ETAT prédite
        </button>
      </div>

      {/* ============ MODAL 1 — Hôpital le plus proche ============ */}
      <div className={`fixed inset-0 z-50 ${openNearest ? "" : "hidden"}`}>
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setOpenNearest(false)}
        />
        {/* Card */}
        <div className="relative mx-auto max-w-2xl w-[92%] mt-24 rounded-2xl border border-white/10 bg-dark_grey/90 text-white shadow-2xl">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h3 className="text-22 font-semibold">Recherche avancée — Hôpital le plus proche</h3>
            <button
              className="text-white/60 hover:text-white text-20"
              aria-label="Fermer"
              onClick={() => setOpenNearest(false)}
            >
              ✕
            </button>
          </div>

          {/* Body (statique) */}
          <div className="px-6 py-6 grid sm:grid-cols-2 gap-5">
            <div className="col-span-2">
              <label className="block text-14 text-white/70 mb-2">Motif / Symptômes (texte libre)</label>
              <input
                type="text"
                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/40 focus:outline-none"
                placeholder='ex. "mon enfant tousse"'
              />
              <p className="mt-2 text-12 text-white/50">
                L’IA proposera un <span className="text-primary">service</span> adapté.
              </p>
            </div>

            <div>
              <label className="block text-14 text-white/70 mb-2">Service (optionnel)</label>
              <select className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3">
                <option>— Laisser l’IA suggérer —</option>
                <option>Pédiatrie</option>
                <option>Urgences</option>
                <option>Cardiologie</option>
                <option>Général</option>
              </select>
            </div>

            <div>
              <label className="block text-14 text-white/70 mb-2">Localisation</label>
              <input
                type="text"
                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/40"
                placeholder="ex. Ankorondrano, Antananarivo"
              />
              <p className="mt-2 text-12 text-white/50">Ou GPS (mobile).</p>
            </div>

            <div>
              <label className="block text-14 text-white/70 mb-2">Rayon max (km)</label>
              <input type="number" className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3" defaultValue={5} />
            </div>

            <div className="flex items-center gap-3">
              <input id="openNow" type="checkbox" className="h-4 w-4 rounded border-white/20 bg-white/5" />
              <label htmlFor="openNow" className="text-14 text-white/80">Afficher uniquement les hôpitaux ouverts</label>
            </div>
          </div>

          {/* Résultat statique */}
          <div className="px-6 pb-6">
            <div className="mt-1 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between">
                <h4 className="text-18 font-medium">Suggestion IA : <span className="text-primary">Pédiatrie</span></h4>
                <span className="text-12 px-2 py-1 rounded bg-primary/10 text-primary ring-1 ring-primary/25">IA</span>
              </div>
              <p className="text-white/70 text-14 mt-1">Hôpital A — 2.1 km · Affluence : moyenne</p>
              <p className="text-white/60 text-13 mt-1">Alternative : Hôpital B — 3.0 km (faible)</p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/10">
            <button className="px-4 py-2 rounded-lg border border-white/15 text-white/80 hover:bg-white/5" onClick={() => setOpenNearest(false)}>Fermer</button>
            <button className="px-4 py-2 rounded-lg bg-primary border border-primary text-darkmode hover:bg-transparent hover:text-primary">
              Rechercher (statique)
            </button>
          </div>
        </div>
      </div>

      {/* ============ MODAL 2 — ETA prédite ============ */}
      <div className={`fixed inset-0 z-50 ${openEta ? "" : "hidden"}`}>
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setOpenEta(false)}
        />
        <div className="relative mx-auto max-w-2xl w-[92%] mt-24 rounded-2xl border border-white/10 bg-dark_grey/90 text-white shadow-2xl">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h3 className="text-22 font-semibold">ETAT prédite — Basée sur l’historique</h3>
            <button className="text-white/60 hover:text-white text-20" aria-label="Fermer" onClick={() => setOpenEta(false)}>✕</button>
          </div>

          <div className="px-6 py-6 grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-14 text-white/70 mb-2">Hôpital</label>
             
            </div>
            <div>
              <label className="block text-14 text-white/70 mb-2">Service</label>
             
            </div>
            <div>
              <label className="block text-14 text-white/70 mb-2">Date / Heure d’arrivée</label>
              <input type="datetime-local" className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3" />
            </div>
            <div>
              <label className="block text-14 text-white/70 mb-2">Historique pris en compte</label>
              <select className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3">
                <option>7 derniers jours</option><option>30 jours</option><option>90 jours</option>
              </select>
            </div>
            <div>
              <label className="block text-14 text-white/70 mb-2">Affluence actuelle (optionnel)</label>
              <select className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3">
                <option>Auto</option><option>Faible</option><option>Moyenne</option><option>Forte</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <input id="priority" type="checkbox" className="h-4 w-4 rounded border-white/20 bg-white/5" />
              <label htmlFor="priority" className="text-14 text-white/80">Considérer une priorité (RDV / Urgence)</label>
            </div>
          </div>

          {/* Résultat statique */}
          <div className="px-6 pb-6">
            <div className="mt-1 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between">
                <h4 className="text-18 font-medium">ETAT prédite : <span className="text-primary">~18 min</span></h4>
                <span className="text-12 px-2 py-1 rounded bg-primary/10 text-primary ring-1 ring-primary/25">IA</span>
              </div>
              <p className="text-white/70 text-14 mt-1">Historique 30 jours · Affluence : moyenne</p>
              <p className="text-white/60 text-13 mt-1">Intervalle : 12–26 min (statique)</p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/10">
            <button className="px-4 py-2 rounded-lg border border-white/15 text-white/80 hover:bg-white/5" onClick={() => setOpenEta(false)}>Fermer</button>
            <button className="px-4 py-2 rounded-lg bg-primary border border-primary text-darkmode hover:bg-transparent hover:text-primary">
              Calculer (statique)
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* Colonne visuel */}
    <div>
      <div className="relative">
        <Image
          src={`${getImagePrefix()}images/upgrade/img-upgrade.png`}
          alt="IA FilaCare"
          width={625}
          height={580}
          className="rounded-3xl ring-1 ring-white/10 shadow-2xl"
        />
        <div className="absolute -bottom-3 right-3 bg-white/10 backdrop-blur px-4 py-2 rounded-xl ring-1 ring-white/15">
          <p className="text-12 text-white/85">
            <span className="text-primary">ETAT IA</span> · ~18 min
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
    </section>
  );
};

export default Upgrade;
