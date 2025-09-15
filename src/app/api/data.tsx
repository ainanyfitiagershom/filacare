import { title } from "process";

export const footerlabels: { label: string; herf: string }[] = [
  { label: "Terms", herf: "#" },
  { label: "Disclosures", herf: "#" },
  { label: "Disclosures", herf: "#" },
  { label: "Latest News", herf: "#" },
];

export const pricedeta: {
  title: string;
  short: string;
  icon: string;
  background: string;
  price: string;
  mark: string;
  width: number;
  height: number;
  padding: string;
}[] = [
        {
          title: "Statistiques d’attente",
          short: "Temps/service",
          icon: "/images/icons/icon-bitcoin.svg",
          background: "bg-warning bg-opacity-20",
          price: "⏱️ 15 min",
          mark: "",
          width: 18,
          height: 23,
          padding: "px-4 py-3",
        },
        {
          title: "Gestion en temps réel",
          short: "Appel patients",
          icon: "/images/icons/icon-ethereum.svg",
          background: "bg-light_grey",
          price: "🔔 Auto",
          mark: "",
          width: 18,
          height: 23,
          padding: "px-4 py-2",
        },
        {
          title: "Application mobile",
          short: "Accès patient",
          icon: "/images/icons/icon-solana.svg",
          background: "bg-warning bg-opacity-20",
          price: "📱 Mobile",
          mark: "",
          width: 46,
          height: 46,
          padding: "px-0 py-0",
        },
        {
          title: "Multi-hôpitaux",
          short: "Gestion",
          icon: "/images/icons/icon-litecoin.svg",
          background: "bg-light_grey",
          price: "🏥 Réseau",
          mark: "",
          width: 18,
          height: 23,
          padding: "px-4 py-3",
        },
];

export const portfolioData: { image: string; title: string }[] = [
  {
    image: "/images/portfolio/icon-wallet.svg",
    title: "Patient #A032 — Dupont Jean",
  },
  {
    image: "/images/portfolio/icon-vault.svg",
     title: "Patient #A033 — Rakoto Marie",
  },
  {
    image: "/images/portfolio/icon-mobileapp.svg",
    title: "Patient #A034 — Andriamisa",
  },
  {
    image: "/images/portfolio/icon-mobileapp.svg",
    title: "Patient #A035 — Mamy",
  },
  {
    image: "/images/portfolio/icon-mobileapp.svg",
    title: "Patient #A036 — Alice",
  },
  {
    image: "/images/portfolio/icon-mobileapp.svg",
    title: "Patient #A037 — Anaïs",
  },
];

export const upgradeData: { title: string }[] = [
{ title: "Compréhension : mon enfant tousse" },
  { title: "Service suggéré : Pédiatrie" },
  { title: "Hôpital le plus proche : Hôpital A (2.1 km)" },
  { title: "Affluence actuelle : moyenne" },
  { title: "ETAT prédite : ~18 minutes" },
  { title: "Mention IA : basée sur l’historique des files" },
];

export const perksData: {
  icon: string;
  title: string;
  text: string;
  space: string;
}[] = [
{
  icon: "/images/perks/icon-support.svg",
  title: "Donnez une note",
  text: "Attribuez une note de <br /> 1 à 5 étoiles à votre expérience après le passage.",
  space: "lg:mt-8",
},
{
  icon: "/images/perks/icon-community.svg",
  title: "Laissez un avis",
  text: "Partagez un commentaire court pour exprimer votre satisfaction ou vos suggestions.",
  space: "lg:mt-14",
},
{
  icon: "/images/perks/icon-academy.svg",
  title: "Aidez à améliorer",
  text: "Vos retours anonymes sont utilisés pour optimiser <br /> la qualité du service.",
  space: "lg:mt-4",
},
];

export const timelineData: {
  icon: string;
  title: string;
  text: string;
  position: string;
}[] = [
  {
    icon: "/images/timeline/icon-planning.svg",
    title: "Planning",
    text: "Map the project's scope and architecture",
    position: "md:top-0 md:left-0",
  },
  {
    icon: "/images/timeline/icon-refinement.svg",
    title: "Refinement",
    text: "Refine and improve your solution",
    position: "md:top-0 md:right-0",
  },
  {
    icon: "/images/timeline/icon-prototype.svg",
    title: "Prototype",
    text: "Build a working prototype to test your product",
    position: "md:bottom-0 md:left-0",
  },
  {
    icon: "/images/timeline/icon-support.svg",
    title: "Support",
    text: "Deploy the product and ensure full support by us",
    position: "md:bottom-0 md:right-0",
  },
];

export const CryptoData: { name: string; price: number }[] = [
  { name: "Bitcoin BTC/USD", price: 67646.84 },
  { name: "Ethereum ETH/USD", price: 2515.93 },
  { name: "Bitcoin Cash BTC/USD", price: 366.96 },
  { name: "Litecoin LTC/USD", price: 61504.54 },
];
