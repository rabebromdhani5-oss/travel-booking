"use client";

import { useState } from "react";
import Link from "next/link";

export default function ReservationPage() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (nom && email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Bouton Retour à l'accueil */}
      <div className="sm:mx-auto w-full max-w-md mb-4 text-left">
        <Link href="/destinations" className="text-xs font-bold text-blue-600 hover:text-blue-700 transition flex items-center gap-1 uppercase tracking-wider">
          ← Retour aux destinations
        </Link>
      </div>

      <div className="sm:mx-auto w-full max-w-md">
        {/* Boîte principale du formulaire */}
        <div className="bg-white py-8 px-6 shadow-xl border border-slate-100 rounded-3xl sm:px-10">
          
          {/* En-tête du formulaire */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl shadow-sm mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3m-3-6h10.5m-12.75 3h1.121a.5.5 0 0 1 .354.146l.146.146A.5.5 0 0 0 7.5 12.75V10.5a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75V12.75Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3h10.5a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21H6.75A2.25 2.25 0 0 1 4.5 18.75V5.25A2.25 2.25 0 0 1 6.75 3Z" />
              </svg>
            </div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
              Formulaire de Réservation
            </h2>
            <p className="text-slate-400 text-xs mt-1">
              Sécurisez votre place en complétant vos informations obligatoires.
            </p>
          </div>

          {/* Affichage d'un message de succès si soumis */}
          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-center space-y-2">
              <p className="font-bold text-sm">🎉 Réservation prise en compte !</p>
              <p className="text-xs text-green-600">Merci {nom}, un e-mail de confirmation vient d'être envoyé à {email}.</p>
            </div>
          ) : (
            <form onSubmit={handleConfirm} className="space-y-5">
              
              {/* Champ : Votre Nom */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Votre Nom
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Ex: Jean Dupont"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    className="w-full px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 placeholder:font-normal bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Champ : Adresse Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Adresse Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="jean.dupont@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 placeholder:font-normal bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Conditions Générales */}
              <div className="flex items-start pt-1">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded-sm mt-0.5 cursor-pointer"
                />
                <label htmlFor="terms" className="ml-2 block text-xs text-slate-500 leading-normal">
                  J'accepte les conditions générales de vente et la politique de confidentialité de Travezia.
                </label>
              </div>

              {/* Bouton d'action principal */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-100 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none transition-all duration-200 cursor-pointer hover:shadow-blue-200 active:scale-98"
                >
                  Confirmer la Réservation
                </button>
              </div>

            </form>
          )}

        </div>
      </div>
    </div>
  );
}