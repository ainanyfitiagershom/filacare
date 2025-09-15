import Link from "next/link";

const Platform = () => {
  return (
    <section className="md:pt-44 sm:pt-24 pt-12 relative z-1">
     <div className="container mx-auto lg:max-w-screen-xl px-4">
  {/* Titre principal */}
  <div className="text-center mb-10">
    <h2 className="text-white sm:text-40 text-28 font-semibold">
      Notifications
    </h2>
    <p className="text-muted text-opacity-70 text-16 mt-3">
      Gérez vos alertes en temps réel : messages importants, mises à jour de tickets
      et paramètres opt-in / opt-out.
    </p>
  </div>

  {/* Grille de notifications */}
  <div>
    {/* Notification 1 */}
    <div className="bg-section bg-opacity-10 px-10 py-8 rounded-3xl border-2 border-opacity-20 border-section relative overflow-hidden">
      <div className="grid grid-cols-12 items-center">
        <div className="lg:col-span-8 col-span-12">
          <h2 className="text-white sm:text-28 text-22 mb-3">
            Nouvelle <span className="text-primary">notification</span>
          </h2>
          <p className="text-muted text-opacity-70 text-16">
            Vous avez reçu une mise à jour concernant votre ticket en attente.
            <br /> Consultez vos paramètres pour gérer les alertes.
          </p>
        </div>
        <div className="lg:col-span-4 col-span-12">
          <div className="flex lg:justify-end lg:mt-0 mt-5 justify-center">
            <Link
              href="#"
              className="text-darkmode bg-primary border border-primary py-2.5 px-4 rounded-lg sm:text-18 text-16 font-medium hover:bg-transparent hover:text-primary"
            >
             Marquer comme lu ✅
            </Link>
          </div>
        </div>
      </div>
    </div>
    <br />
    {/* Notification 2 */}
    <div className="bg-section bg-opacity-10 px-10 py-8 rounded-3xl border-2 border-opacity-20 border-section relative overflow-hidden">
      <div className="grid grid-cols-12 items-center">
        <div className="lg:col-span-8 col-span-12">
          <h2 className="text-white sm:text-28 text-22 mb-3">
            Notification <span className="text-primary">paramètres</span>
          </h2>
          <p className="text-muted text-opacity-70 text-16">
            Activez ou désactivez les notifications (opt-in / opt-out) pour rester
            informé en temps réel de l’évolution de vos files d’attente.
          </p>
        </div>
        <div className="lg:col-span-4 col-span-12">
          <div className="flex lg:justify-end lg:mt-0 mt-5 justify-center">
            <Link
              href="#"
              className="text-darkmode bg-primary border border-primary py-2.5 px-4 rounded-lg sm:text-18 text-16 font-medium hover:bg-transparent hover:text-primary"
            >
              Marquer comme lu ✅
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
    </section>
  );
};

export default Platform;
