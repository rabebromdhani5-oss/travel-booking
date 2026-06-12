"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Destinations");
  const [searchInputValue, setSearchInputValue] = useState("");

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* 1. NAVBAR PREMIUM */}
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-50 rounded-b-2xl shadow-xs">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-2 rounded-xl shadow-md shadow-blue-200">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
            </svg>
          </div>
          <span className="text-xl font-black tracking-tight text-slate-800">Travezia</span>
        </div>

        {/* Liens épurés et cliquables CORRIGÉS */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="/" className="text-blue-600 font-semibold">Home</Link>
          <Link href="/destinations" className="hover:text-blue-600 transition-colors">Destinations</Link>
          <Link href="/reservation" className="hover:text-blue-600 transition-colors">Tours</Link>
        </div>

        <Link href="/signin" className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-full transition shadow-md shadow-blue-200 cursor-pointer inline-block text-center">
          Sign In
        </Link>
      </nav>

      {/* 2. HERO SECTION ASYMÉTRIQUE */}
      <main className="max-w-7xl mx-auto px-6 pt-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-12">
          
          {/* Côté Gauche : Titres publicitaires */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-full">
              ✈️ Explore the world
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
              Travel Beyond <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">Your Imagination</span>
            </h1>
            <p className="text-slate-600 text-base md:text-lg max-w-md leading-relaxed">
              Discover amazing places, book your dream vacation and create unforgettable memories.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <Link href="/destinations" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-full shadow-lg shadow-blue-200 transition text-sm flex items-center gap-2 cursor-pointer">
                Explore Now <span>➔</span>
              </Link>
            </div>
          </div>

          {/* Côté Droit : Visuels de vacances */}
          <div className="lg:col-span-7 relative h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200" 
              alt="Resort de rêve" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            
            {/* Badge flottant Maldives */}
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 flex items-center gap-4 max-w-xs">
              <img 
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=150" 
                className="w-14 h-14 rounded-xl object-cover shadow"
                alt="Maldives mini"
              />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-slate-800">Maldives</h4>
                  <span className="text-xs text-blue-600">✈️</span>
                </div>
                <div className="text-yellow-500 text-xs my-0.5">⭐⭐⭐⭐⭐</div>
                <div className="text-xs text-slate-500 font-medium">From <span className="text-blue-600 font-bold text-sm">$899</span> / person</div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. BARRE DE RECHERCHE DYNAMIQUE ET SIMPLIFIÉE */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 max-w-5xl mx-auto">
          {/* Onglets filtrés */}
          <div className="flex gap-2 border-b border-slate-100 pb-4 mb-5 overflow-x-auto">
            {["Destinations", "Tours"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-semibold rounded-xl transition cursor-pointer whitespace-nowrap ${
                  activeTab === tab 
                    ? "bg-blue-50 text-blue-600" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                {tab === "Destinations" && "🌍 "}
                {tab === "Tours" && "🗺️ "}
                {tab}
              </button>
            ))}
          </div>

          {/* Formulaire Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            
            {/* Input global élargi pour un meilleur confort visuel */}
            <div className="md:col-span-2 border border-slate-200 rounded-xl p-3 focus-within:border-blue-400 transition">
              <label className="block text-xs font-bold text-slate-400 uppercase">
                {activeTab === "Destinations" ? "Où voulez-vous aller ?" : "Quel type de circuit ?"}
              </label>
              <input 
                type="text" 
                value={searchInputValue}
                onChange={(e) => setSearchInputValue(e.target.value)}
                placeholder="Ex: Paris, Espagne, Rome, Turquie..."
                className="w-full text-sm font-semibold text-slate-800 bg-transparent focus:outline-none mt-1 placeholder:text-slate-400 placeholder:font-normal" 
              />
            </div>

            {/* Dates de voyage par défaut */}
            <div className="border border-slate-200 rounded-xl p-3 hover:border-blue-400 transition">
              <label className="block text-xs font-bold text-slate-400 uppercase">
                Période de voyage
              </label>
              <input type="text" defaultValue="20 Jun - 27 Jun" className="w-full text-sm font-semibold text-slate-800 bg-transparent focus:outline-none mt-1" />
            </div>

            {/* Bouton de soumission avec redirection intelligente selon l'onglet actif */}
            <Link 
              href={
                activeTab === "Destinations"
                  ? `/destinations?query=${encodeURIComponent(searchInputValue)}`
                  : `/reservation?destination=${encodeURIComponent(searchInputValue)}`
              } 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-full py-4 rounded-xl shadow-lg shadow-blue-200 transition text-sm flex items-center justify-center gap-2 cursor-pointer text-center block"
            >
              🔍 Rechercher
            </Link>
          </div>
        </div>

        {/* 4. SECTIONS GARANTIES */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 max-w-5xl mx-auto border-t border-slate-200/60 mt-12 text-center md:text-left">
          <div>
            <h5 className="font-bold text-sm text-slate-800">🛡️ Best Price Guarantee</h5>
            <p className="text-xs text-slate-500 mt-0.5">We offer the best market prices.</p>
          </div>
          <div>
            <h5 className="font-bold text-sm text-slate-800">🎧 24/7 Support</h5>
            <p className="text-xs text-slate-500 mt-0.5">We're here to help anytime.</p>
          </div>
          <div>
            <h5 className="font-bold text-sm text-slate-800">🏨 Handpicked Hotels</h5>
            <p className="text-xs text-slate-500 mt-0.5">Quality stays you can trust.</p>
          </div>
          <div>
            <h5 className="font-bold text-sm text-slate-800">💳 Secure Booking</h5>
            <p className="text-xs text-slate-500 mt-0.5">Your personal data is 100% safe.</p>
          </div>
        </div>

      </main>
    </div>
  );
}