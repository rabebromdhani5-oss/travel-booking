"use client";

import { useState } from "react";
import Link from "next/link";

// Simulation des données avec de vraies images de voyage de qualité
const initialDestinations = [
  {
    id: 1,
    name: "Paris",
    country: "France",
    price: "1200 DT",
    description: "La ville de l'amour, de la culture et de la gastronomie d'exception.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Dubaï",
    country: "Émirats Arabes Unis",
    price: "1800 DT",
    description: "Une oasis futuriste mêlant gratte-ciels vertigineux et désert doré.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Istanbul",
    country: "Turquie",
    price: "900 DT",
    description: "Une magnifique cité historique reliant majestueusement l'Europe et l'Asie.",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Destinations() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filtrer les destinations selon la recherche de l'utilisateur
  const filteredDestinations = initialDestinations.filter((dest) =>
    dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dest.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Section En-tête & Barre de recherche */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-4 flex items-center justify-center gap-2">
          🌍 Explorez nos Destinations
        </h1>
        <p className="text-slate-600 mb-6">
          Trouvez l'endroit idéal pour vos prochaines vacances au meilleur prix.
        </p>
        
        {/* Input de recherche stylisé */}
        <div className="relative">
          <input
            type="text"
            placeholder="Où voulez-vous aller ? (ex: Paris, Turquie...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-5 pr-12 py-3 border border-slate-300 rounded-full text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm transition"
          />
          <span className="absolute right-4 top-3.5 text-slate-400">🔍</span>
        </div>
      </div>

      {/* Grille des cartes de destinations */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => (
            <div 
              key={dest.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col"
            >
              {/* Image de la destination */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-200">
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                {/* Badge du prix */}
                <div className="absolute top-4 right-4 bg-blue-600 text-white font-bold px-3 py-1 rounded-full text-sm shadow-md">
                  💰 {dest.price}
                </div>
              </div>

              {/* Contenu textuel de la carte */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold text-slate-800">{dest.name}</h2>
                    <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-md">
                      {dest.country}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-3 mb-5">
                    {dest.description}
                  </p>
                </div>

                {/* Bouton d'action lié à votre page de réservation */}
                <Link 
                  href="/booking"
                  className="block w-full text-center bg-slate-900 hover:bg-blue-600 text-white font-medium py-2.5 rounded-xl transition-colors duration-200 cursor-pointer"
                >
                  Réserver maintenant
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-slate-500">
          Aucune destination ne correspond à votre recherche. 🏖️
        </div>
      )}
    </div>
  );
}