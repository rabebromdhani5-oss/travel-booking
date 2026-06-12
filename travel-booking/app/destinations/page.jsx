"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

// Tableau de données contenant toutes tes destinations réelles
const ALL_DESTINATIONS = [
  {
    id: 1,
    name: "Paris",
    country: "FRANCE",
    description: "La ville de l'amour, de la culture et de la gastronomie d'exception.",
    price: "1500 DT",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    tags: ["paris", "france", "europe"]
  },
  {
    id: 2,
    name: "Dubaï",
    country: "ÉMIRATS ARABES UNIS",
    description: "Une oasis futuriste mêlant gratte-ciels vertigineux et désert doré.",
    price: "2500 DT",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    tags: ["dubai", "emirats arabes unis", "uae", "moyen orient"]
  },
  {
    id: 3,
    name: "Istanbul",
    country: "TURQUIE",
    description: "Une magnifique cité historique reliant majestueusement l'Europe et l'Asie.",
    price: "1200 DT",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80",
    tags: ["istanbul", "turquie", "turkey", "asia", "europe"]
  },
  {
    id: 4,
    name: "Lisbonne",
    country: "PORTUGAL",
    description: "Une ville côtière vallonnée, célèbre pour ses façades en azulejos.",
    price: "1100 DT",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
    tags: ["lisbonne", "lisbon", "portugal", "europe"]
  },
  {
    id: 5,
    name: "Barcelone",
    country: "SPAIN",
    description: "Une ville d'art et de plage incontournable, connue pour la Sagrada Família.",
    price: "1300 DT",
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80",
    tags: ["barcelone", "barcelona", "spain", "espagne", "europe"]
  },
  {
    id: 6,
    name: "Rome",
    country: "ITALY",
    description: "Explorez le Colisée, la fontaine de Trevi et savourez la Dolce Vita italienne.",
    price: "1400 DT",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
    tags: ["rome", "roma", "italy", "italie", "europe"]
  },
  {
    id: 7,
    name: "Le Caire",
    country: "EGYPT",
    description: "Contemplez les majestueuses pyramides de Gizeh et l'histoire des Pharaons.",
    price: "1150 DT",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80",
    tags: ["le caire", "cairo", "egypt", "egypte", "pyramides", "afrique"]
  }
];

// Sous-composant pour gérer la recherche avec useSearchParams (requis par Next.js)
function DestinationsContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");

  // Écoute les changements de l'URL pour pré-remplir la barre de recherche
  useEffect(() => {
    const query = searchParams.get("query");
    if (query) {
      setSearchQuery(query);
    }
  }, [searchParams]);

  // Filtrage dynamique selon la saisie ou la provenance de l'accueil
  const filteredDestinations = ALL_DESTINATIONS.filter((destination) => {
    const query = searchQuery.toLowerCase();
    return (
      destination.name.toLowerCase().includes(query) ||
      destination.country.toLowerCase().includes(query) ||
      destination.tags.some(tag => tag.includes(query))
    );
  });

  return (
    <>
      {/* En-tête avec la barre de recherche */}
      <div className="text-center pt-10 pb-12 max-w-2xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-black text-slate-800 flex items-center justify-center gap-2 mb-3">
          🌍 Explorez nos Destinations
        </h1>
        <p className="text-slate-500 text-sm md:text-base mb-8">
          Trouvez l'endroit idéal pour vos prochaines vacances au meilleur prix.
        </p>

        {/* Barre de recherche connectée */}
        <div className="relative max-w-xl mx-auto shadow-md rounded-2xl bg-white border border-slate-200 focus-within:border-blue-400 transition-all p-1.5 flex items-center">
          <input
            type="text"
            placeholder="Où voulez-vous aller ? (ex: Paris, Espagne, Turquie...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 py-3 text-sm font-medium text-slate-700 placeholder:text-slate-400 bg-transparent focus:outline-none"
          />
          <div className="absolute right-4 text-slate-400 pointer-events-none text-base">
            🔍
          </div>
        </div>
      </div>

      {/* Grille d'affichage des résultats filtrés */}
      <div className="max-w-7xl mx-auto px-6">
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <div key={dest.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
                
                {/* Image */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-md">
                    💰 {dest.price}
                  </div>
                </div>

                {/* Textes */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-slate-800">{dest.name}</h3>
                      <span className="bg-slate-100 text-slate-600 font-bold tracking-wider px-2.5 py-1 rounded-md text-[10px]">
                        {dest.country}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                      {dest.description}
                    </p>
                  </div>

                  {/* Bouton d'action dynamique vers la réservation */}
                  <Link 
                    href={`/reservation?destination=${encodeURIComponent(dest.name)}&price=${encodeURIComponent(dest.price)}`}
                    className="w-full bg-slate-900 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition text-xs md:text-sm cursor-pointer shadow-md text-center block"
                  >
                    Réserver maintenant
                  </Link>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 font-medium">
            Confirmez l'orthographe ! Aucune destination trouvée pour "{searchQuery}".
          </div>
        )}
      </div>
    </>
  );
}

// Composant principal encapsulé dans un Suspense pour éviter les erreurs de Build Next.js avec useSearchParams
export default function Destinations() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Bouton de retour */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
          ← Back to Home
        </Link>
      </div>

      <Suspense fallback={<div className="text-center py-20 text-slate-500">Chargement des destinations...</div>}>
        <DestinationsContent />
      </Suspense>
    </div>
  );
}