import { perksData } from "@/app/api/data";
import { getImagePrefix } from "@/utils/utils";
import Image from "next/image";

const Perks = () => {
  return (
    <section className="pb-28 relative">
      <div className="container mx-auto lg:max-w-screen-xl px-4">
  <div className="text-center">
    <p className="text-muted sm:text-28 text-18 mb-4 pb-6 relative after:content-[''] after:w-8 after:h-0.5 after:bg-primary after:absolute after:bottom-0 after:left-1/2">
      Votre avis <span className="text-primary">compte</span>
    </p>
    <h2 className="text-white sm:text-40 text-30 font-medium">
      Partagez votre <span className="text-primary">satisfaction</span> après votre passage
    </h2>

    {/* Bloc statistique + feedback intégré */}
    <div className="mt-16 border border-border border-opacity-20 py-16 gap-10 px-20 rounded-3xl sm:bg-perk bg-dark_grey bg-opacity-35 lg:bg-bottom bg-center bg-no-repeat">
      
      {/* --- Zone de feedback en haut --- */}
      <div className="mb-12">
        <h3 className="text-white text-24 mb-6">Votre évaluation</h3>

        {/* Boutons étoiles */}
        <div className="flex justify-center gap-3 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className="text-30 text-yellow-400 hover:scale-110 transition"
            >
              ★
            </button>
          ))}
        </div>

        {/* Champ commentaire */}
        <textarea
          placeholder="Ajoutez un commentaire (facultatif)..."
          className="w-full bg-dark_grey border border-white/20 rounded-lg p-4 text-white mb-6 focus:ring-2 focus:ring-primary outline-none"
          rows="3"
        ></textarea>

        {/* Bouton envoyer */}
        <button className="bg-primary hover:bg-transparent hover:text-primary border border-primary py-3 px-8 rounded-lg text-18 font-medium text-darkmode transition">
          Envoyer le feedback
        </button>
      </div>

      {/* --- Statistique/Cartes --- */}
      <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-10">
        {perksData.map((item, index) => (
          <div
            key={index}
            className="text-center flex items-center justify-end flex-col"
          >
            <div className="bg-primary bg-opacity-25 backdrop-blur-sm p-4 rounded-full w-fit">
              <Image
                src={`${getImagePrefix()}${item.icon}`}
                alt={item.title}
                width={44}
                height={44}
              />
            </div>
            <h4 className={`text-white text-28 mb-4 ${item.space}`}>
              {item.title}
            </h4>
            <div
              className="text-muted text-opacity-60"
              dangerouslySetInnerHTML={{ __html: item.text }}
            />
          </div>
        ))}
      </div>
    </div>
  </div>
</div>
      <div className="bg-gradient-to-br from-tealGreen to-charcoalGray sm:w-50 w-96 sm:h-50 h-96 rounded-full sm:-bottom-80 bottom-0 blur-400 z-0 absolute sm:-left-48 opacity-60"></div>
   
   {/* Section Historique du patient */}
{/* Section Historique du patient */}
<div className="container mx-auto lg:max-w-screen-xl px-4 mt-24">
  <div className="text-center">
    <p className="text-muted sm:text-28 text-18 mb-4 pb-6 relative after:content-[''] after:w-8 after:h-0.5 after:bg-primary after:absolute after:bottom-0 after:left-1/2">
      Suivi <span className="text-primary">patient</span>
    </p>
    <h2 className="text-white sm:text-40 text-30 font-medium">
      Consultez l’historique de vos <span className="text-primary">tickets</span> et{" "}
      <span className="text-primary">rendez-vous</span>
    </h2>

    <div className="mt-16 border border-border border-opacity-20 py-12 px-8 rounded-3xl sm:bg-perk bg-dark_grey bg-opacity-35 bg-center bg-no-repeat">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* 9 exemples statiques */}
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">Ticket #0145</h4>
          <p className="text-muted text-16 mb-1">Service : Urgences</p>
          <p className="text-muted text-16 mb-1">Date : 12/02/2025</p>
          <p className="text-primary text-16">Statut : Servi</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">Ticket #0142</h4>
          <p className="text-muted text-16 mb-1">Service : Consultation</p>
          <p className="text-muted text-16 mb-1">Date : 10/02/2025</p>
          <p className="text-yellow-400 text-16">Statut : Annulé</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">RDV #0098</h4>
          <p className="text-muted text-16 mb-1">Service : Pédiatrie</p>
          <p className="text-muted text-16 mb-1">Date : 08/02/2025</p>
          <p className="text-emerald-400 text-16">Statut : Validé</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">Ticket #0135</h4>
          <p className="text-muted text-16 mb-1">Service : Cardiologie</p>
          <p className="text-muted text-16 mb-1">Date : 05/02/2025</p>
          <p className="text-primary text-16">Statut : Servi</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">Ticket #0128</h4>
          <p className="text-muted text-16 mb-1">Service : Général</p>
          <p className="text-muted text-16 mb-1">Date : 02/02/2025</p>
          <p className="text-primary text-16">Statut : Servi</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">RDV #0085</h4>
          <p className="text-muted text-16 mb-1">Service : Laboratoire</p>
          <p className="text-muted text-16 mb-1">Date : 28/01/2025</p>
          <p className="text-emerald-400 text-16">Statut : Validé</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">Ticket #0120</h4>
          <p className="text-muted text-16 mb-1">Service : Urgences</p>
          <p className="text-muted text-16 mb-1">Date : 25/01/2025</p>
          <p className="text-primary text-16">Statut : Servi</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">Ticket #0115</h4>
          <p className="text-muted text-16 mb-1">Service : Pédiatrie</p>
          <p className="text-muted text-16 mb-1">Date : 20/01/2025</p>
          <p className="text-yellow-400 text-16">Statut : Absent</p>
        </div>

        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 text-left">
          <h4 className="text-white text-22 font-semibold mb-2">RDV #0079</h4>
          <p className="text-muted text-16 mb-1">Service : Imagerie</p>
          <p className="text-muted text-16 mb-1">Date : 15/01/2025</p>
          <p className="text-emerald-400 text-16">Statut : Validé</p>
        </div>
      </div>
    </div>
  </div>
</div>
    </section>
  );
};

export default Perks;
