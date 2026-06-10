"use client";

import { useState } from "react";

export default function Booking() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Réservation enregistrée pour ${name} (${email}) !`);
  };

  return (
    <div className="max-w-md mx-auto my-12 p-6 bg-white rounded-xl shadow-md border border-slate-100">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        📝 Formulaire de Réservation
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Champ Nom */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Votre Nom
          </label>
          <input
            type="text"
            placeholder="Ex: Jean Dupont"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        {/* Champ Email */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Adresse Email
          </label>
          <input
            type="email"
            placeholder="jean.dupont@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        {/* Bouton de validation */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm cursor-pointer"
        >
          Confirmer la Réservation
        </button>
      </form>
    </div>
  );
}