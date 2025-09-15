import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Logo from "@/components/Layout/Header/Logo";
import { CryptoData } from "@/app/api/data"; // Adjust import as necessary

interface Crypto {
  name: string;
  price: number;
}

const BuyCrypto = () => {
  const [loading, setLoading] = useState(false);
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [formData, setFormData] = useState<{
    name: string;
    price: number;
    amount: string;
    paymentMethod: string;
  }>({
    name: "",
    price: 0,
    amount: "",
    paymentMethod: "creditCard",
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    setCryptos(CryptoData);
    if (CryptoData.length > 0) {
      setFormData((prevData) => ({
        ...prevData,
        name: CryptoData[0].name,
        price: CryptoData[0].price,
      }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    if (name === "amount") {
      setFormData((prevData) => ({ ...prevData, amount: value }));
    }
  };

  const handleDropdownSelect = (crypto: Crypto) => {
    setFormData((prevData) => ({
      ...prevData,
      name: crypto.name,
      price: crypto.price,
    }));
    setIsDropdownOpen(false);
  };

  const totalCost = formData.amount
    ? (formData.price * parseFloat(formData.amount)).toFixed(2)
    : "0.00";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Crypto purchase successful!");
      setFormData((prevData) => ({ ...prevData, amount: "" }));
    } catch (error) {
      toast.error("An error occurred during the purchase.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <div className="flex justify-center mb-16">
        <Logo />
      </div>
     <form onSubmit={handleSubmit}>
  {/* Sélection de l'hôpital */}
  <div className="mb-4 relative">
    <div
      onClick={() => setIsDropdownOpen((prev) => !prev)}
      className="cursor-pointer text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 text-start"
    >
      {formData.hopital || "Sélectionner un hôpital"}
    </div>
    {isDropdownOpen && (
      <div className="absolute z-10 bg-dark border border-dark_border border-opacity-60 mt-1 rounded-md w-full">
        {hopitaux.map((hopital) => (
          <div
            key={hopital.id}
            onClick={() => handleDropdownSelect(hopital)}
            className="px-3 bg-dark_grey text-white hover:text-darkmode py-2 hover:bg-primary cursor-pointer"
          >
            {hopital.nom}
          </div>
        ))}
      </div>
    )}
  </div>

  {/* Sélection du service */}
  <div className="mb-4 relative">
    <div
      onClick={() => setIsDropdownOpen((prev) => !prev)}
      className="cursor-pointer text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 text-start"
    >
      {formData.service || "Sélectionner un service"}
    </div>
    {isDropdownOpen && (
      <div className="absolute z-10 bg-dark border border-dark_border border-opacity-60 mt-1 rounded-md w-full">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => handleDropdownSelect(service)}
            className="px-3 bg-dark_grey text-white hover:text-darkmode py-2 hover:bg-primary cursor-pointer"
          >
            {service.nom}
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
      onChange={handleChange}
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
      onChange={handleChange}
      required
      className="text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 w-full focus:border-primary focus-visible:outline-0"
    />
  </div>

  {/* Email */}
  <div className="mb-4">
    <input
      id="patient-email"
      type="email"
      name="email"
      placeholder="Adresse email"
      value={formData.email}
      onChange={handleChange}
      className="text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 w-full focus:border-primary focus-visible:outline-0"
    />
  </div>

  {/* Priorité */}
  <div className="mb-4 relative">
    <div
      onClick={() => setIsDropdownOpen((prev) => !prev)}
      className="cursor-pointer text-white bg-transparent border border-dark_border border-opacity-60 rounded-md px-3 py-2 text-start"
    >
      {formData.priorite || "Sélectionner une priorité"}
    </div>
    {isDropdownOpen && (
      <div className="absolute z-10 bg-dark border border-dark_border border-opacity-60 mt-1 rounded-md w-full">
        {["Normale", "Urgence"].map((prio) => (
          <div
            key={prio}
            onClick={() => handleDropdownSelect(prio)}
            className="px-3 bg-dark_grey text-white hover:text-darkmode py-2 hover:bg-primary cursor-pointer"
          >
            {prio}
          </div>
        ))}
      </div>
    )}
  </div>

  {/* Bouton */}
  <button className="text-darkmode font-medium text-18 bg-primary w-full border border-primary rounded-lg py-3 hover:text-primary hover:bg-transparent">
    Prendre un ticket
  </button>
</form>

    </div>
  );
};

export default BuyCrypto;
