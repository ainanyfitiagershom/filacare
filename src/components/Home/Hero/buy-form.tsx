"use client";

import { useState, useEffect } from "react";
// import Logo from "@/components/Logo"; // si tu as un composant Logo

type Hopital = { id: number; nom: string };
type Service = { id: number; nom: string };
type Priorite = "Normale" | "Urgence";

type FormData = {
  hopital?: string;
  service?: string;
  nom: string;
  telephone: string;
  email?: string;
  priorite?: Priorite;
};

const hopitaux: Hopital[] = [
  { id: 1, nom: "CHU Joseph Ravoahangy Andrianavalona" },
  { id: 2, nom: "Hôpital HJRA - Pavillon Mère-Enfant" },
  { id: 3, nom: "Hôpital Be" },
];

const services: Service[] = [
  { id: 1, nom: "Urgences" },
  { id: 2, nom: "Cardiologie" },
  { id: 3, nom: "Pédiatrie" },
];

export default function BuyTicketForm() {
  const [formData, setFormData] = useState<FormData>({
    hopital: "",
    service: "",
    nom: "",
    telephone: "",
    email: "",
    priorite: undefined,
  });

  // quel dropdown est ouvert : "hopital" | "service" | "priorite" | null
  const [openMenu, setOpenMenu] = useState<null | "hopital" | "service" | "priorite">(null);

  const toggleMenu = (menu: "hopital" | "service" | "priorite") => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectHopital = (h: Hopital) => {
    setFormData((prev) => ({ ...prev, hopital: h.nom }));
    setOpenMenu(null);
  };

  const selectService = (s: Service) => {
    setFormData((prev) => ({ ...prev, service: s.nom }));
    setOpenMenu(null);
  };

  const selectPriorite = (p: Priorite) => {
    setFormData((prev) => ({ ...prev, priorite: p }));
    setOpenMenu(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // déco : pas d’appel réseau
    console.log("Form sent (demo):", formData);
    // reset minimal si tu veux
    // setFormData({ hopital: "", service: "", nom: "", telephone: "", email: "", priorite: undefined });
  };

  return (
    <div className="max-w-md mx-auto p-4">
      {/* <div className="flex justify-center mb-16"><Logo /></div> */}

      <form onSubmit={handleSubmit}>
        {/* Sélection de l'hôpital */}
        <div className="mb-4 relative">
          <div
            onClick={() => toggleMenu("hopital")}
            className="cursor-pointer text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 text-start"
          >
            {formData.hopital || "Sélectionner un hôpital"}
          </div>
          {openMenu === "hopital" && (
            <div className="absolute z-10 bg-dark border border-dark_border border-opacity-60 mt-1 rounded-md w-full">
              {hopitaux.map((h) => (
                <div
                  key={h.id}
                  onClick={() => selectHopital(h)}
                  className="px-3 bg-dark_grey text-white hover:text-darkmode py-2 hover:bg-primary cursor-pointer"
                >
                  {h.nom}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sélection du service */}
        <div className="mb-4 relative">
          <div
            onClick={() => toggleMenu("service")}
            className="cursor-pointer text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 text-start"
          >
            {formData.service || "Sélectionner un service"}
          </div>
          {openMenu === "service" && (
            <div className="absolute z-10 bg-dark border border-dark_border border-opacity-60 mt-1 rounded-md w-full">
              {services.map((s) => (
                <div
                  key={s.id}
                  onClick={() => selectService(s)}
                  className="px-3 bg-dark_grey text-white hover:text-darkmode py-2 hover:bg-primary cursor-pointer"
                >
                  {s.nom}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Nom du patient */}
        <div className="mb-4">
          <input
            id="patient-name"
            type="text"
            name="nom"
            placeholder="Nom du patient"
            value={formData.nom}
            onChange={handleInputChange}
            required
            className="text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 w-full focus:border-primary focus-visible:outline-0"
          />
        </div>

        {/* Numéro de téléphone */}
        <div className="mb-4">
          <input
            id="patient-phone"
            type="tel"
            name="telephone"
            placeholder="Numéro de téléphone"
            value={formData.telephone}
            onChange={handleInputChange}
            required
            className="text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 w-full focus:border-primary focus-visible:outline-0"
          />
        </div>

        {/* Email (optionnel) */}
        <div className="mb-4">
          <input
            id="patient-email"
            type="email"
            name="email"
            placeholder="Adresse email (optionnel)"
            value={formData.email}
            onChange={handleInputChange}
            className="text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 w-full focus:border-primary focus-visible:outline-0"
          />
        </div>

        {/* Priorité */}
        <div className="mb-6 relative">
          <div
            onClick={() => toggleMenu("priorite")}
            className="cursor-pointer text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 text-start"
          >
            {formData.priorite || "Sélectionner une priorité"}
          </div>
          {openMenu === "priorite" && (
            <div className="absolute z-10 bg-dark border border-dark_border border-opacity-60 mt-1 rounded-md w-full">
              {(["Normale", "Urgence"] as Priorite[]).map((p) => (
                <div
                  key={p}
                  onClick={() => selectPriorite(p)}
                  className="px-3 bg-dark_grey text-white hover:text-darkmode py-2 hover:bg-primary cursor-pointer"
                >
                  {p}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bouton */}
        <button
          type="submit"
          className="text-darkmode font-medium text-18 bg-primary w-full border border-primary rounded-lg py-3 hover:text-primary hover:bg-transparent"
        >
          Prendre un ticket
        </button>
      </form>
    </div>
  );
}
