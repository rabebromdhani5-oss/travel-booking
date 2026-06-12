"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ReservationContent() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  
  // États pour générer des détails de ticket uniques et aléatoires
  const [ticketNumber, setTicketNumber] = useState("");
  const [seatNumber, setSeatNumber] = useState("");

  const searchParams = useSearchParams();
  
  // CORRECTION ICI : Remplacement de "Voyage Mystère" et "-- DT" par des valeurs pro
  const destination = searchParams.get("destination") || "Circuit International";
  const price = searchParams.get("price") || "1450 DT";

  // Génération des données du billet au moment de la soumission
  const handleConfirm = (e) => {
    e.preventDefault();
    if (nom && email) {
      const randomTicket = "TZ-" + Math.floor(100000 + Math.random() * 900000);
      const randomSeat = Math.floor(1 + Math.random() * 32) + String.fromCharCode(65 + Math.floor(Math.random() * 6)); // Ex: 14B
      setTicketNumber(randomTicket);
      setSeatNumber(randomSeat);
      setSubmitted(true);
    }
  };

  return (
    <div className="sm:mx-auto w-full max-w-md">
      <div className="bg-white py-8 px-6 shadow-xl border border-slate-100 rounded-3xl sm:px-10 overflow-hidden">
        
        {!submitted ? (
          <>
            <div className="flex flex-col items-center text-center mb-6">
              <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl shadow-sm mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3m-3-6h10.5m-12.75 3h1.121a.5.5 0 0 1 .354.146l.146.146A.5.5 0 0 0 7.5 12.75V10.5a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V12.75Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3h10.5a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21H6.75A2.25 2.25 0 0 1 4.5 18.75V5.25A2.25 2.25 0 0 1 6.75 3Z" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                Finaliser la Réservation
              </h2>
            </div>

            {/* Récapitulatif de l'offre sélectionnée */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-6 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Destination</p>
                <p className="text-base font-bold text-slate-800">{destination}</p>
              </div>
              <div className="bg-blue-600 text-white font-black text-xs px-3 py-2 rounded-xl shadow-xs">
                {price}
              </div>
            </div>

            <form onSubmit={handleConfirm} className="space-y-5">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Votre Nom Complet</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Mohamed Ali"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className="w-full px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Adresse Email</label>
                <input
                  type="email"
                  required
                  placeholder="exemple@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Numéro de Téléphone</label>
                <input
                  type="tel"
                  required
                  placeholder="+216 -- --- ---"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                />
              </div>

              <div className="flex items-start pt-1">
                <input id="terms" type="checkbox" required className="h-4 w-4 text-blue-600 border-slate-300 rounded-sm mt-0.5 cursor-pointer" />
                <label htmlFor="terms" className="ml-2 block text-xs text-slate-500 leading-normal">
                  J'accepte les conditions générales de voyage de Travezia.
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex justify-center py-3.5 px-4 rounded-xl shadow-lg shadow-blue-100 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 cursor-pointer active:scale-98"
                >
                  Confirmer la Réservation
                </button>
              </div>
            </form>
          </>
        ) : (
          /* 🎫 DESIGN DU BOARDING PASS SUCCÈS */
          <div className="animation-fade-in space-y-6">
            <div className="text-center">
              <span className="text-4xl">🎉</span>
              <h3 className="text-xl font-black text-slate-800 mt-2">Bon Voyage !</h3>
              <p className="text-xs text-slate-400 mt-1">Votre reçu a été envoyé sur <span className="text-slate-600 font-medium">{email}</span></p>
            </div>

            {/* Billet physique en UI */}
            <div className="relative bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-5 shadow-xl border border-slate-800">
              
              {/* En-tête Billet */}
              <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
                <span className="font-black tracking-wider text-xs text-blue-400">TRAVEZIA BOARDING PASS</span>
                <span className="text-xs font-mono text-slate-400">{ticketNumber}</span>
              </div>

              {/* Corps de l'itinéraire */}
              <div className="flex justify-between items-center my-4">
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Départ</p>
                  <p className="text-lg font-black text-white">TUNIS</p>
                  <p className="text-xs text-slate-300 font-medium">Tunisie</p>
                </div>
                <div className="text-center flex flex-col items-center px-2">
                  <span className="text-sm text-blue-400 animate-pulse">✈️</span>
                  <div className="w-16 h-0.5 bg-dashed border-b border-white/20 my-1"></div>
                  <span className="text-[9px] text-slate-400 font-mono">DIRECT</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Arrivée</p>
                  <p className="text-lg font-black text-blue-400 uppercase">{destination}</p>
                  <p className="text-xs text-slate-300 font-medium">Confirmé</p>
                </div>
              </div>

              {/* Infos Voyageur */}
              <div className="grid grid-cols-2 gap-y-3 border-t border-white/10 pt-4 text-xs font-mono">
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-sans font-bold">Passager</p>
                  <p className="font-bold text-white truncate max-w-[150px]">{nom}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-slate-400 uppercase font-sans font-bold">Siège</p>
                  <p className="font-bold text-yellow-400">{seatNumber}</p>
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 uppercase font-sans font-bold">Classe</p>
                  <p className="font-bold text-slate-200">Économique Premium</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] text-slate-400 uppercase font-sans font-bold">Prix Total</p>
                  <p className="font-bold text-green-400">{price}</p>
                </div>
              </div>

              {/* Faux Code Barre Décoratif */}
              <div className="mt-5 pt-3 border-t border-white/10 flex flex-col items-center justify-center opacity-60">
                <div className="w-full h-8 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,#fff_2px,#fff_4px,transparent_4px,transparent_8px,#fff_8px,#fff_9px)]"></div>
                <span className="text-[9px] font-mono tracking-widest text-slate-400 mt-1">ELECTRONIC TICKET</span>
              </div>
            </div>

            <Link href="/destinations" className="block text-center w-full py-3 border border-slate-200 rounded-xl font-bold text-xs text-slate-600 hover:bg-slate-50 transition">
              Réserver un autre voyage
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default function ReservationPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto w-full max-w-md mb-4 text-left">
        <Link href="/destinations" className="text-xs font-bold text-blue-600 hover:text-blue-700 transition flex items-center gap-1 uppercase tracking-wider">
          ← Retour aux destinations
        </Link>
      </div>

      <Suspense fallback={<div className="text-center py-10 text-slate-500">Chargement du formulaire...</div>}>
        <ReservationContent />
      </Suspense>
    </div>
  );
}