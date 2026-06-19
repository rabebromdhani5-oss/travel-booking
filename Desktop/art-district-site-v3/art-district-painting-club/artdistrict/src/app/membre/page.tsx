"use client";
import { useState } from "react";
import Link from "next/link";

const reservations = [
  { id: 1, atelier: "Peinture Aquarelle", date: "Lundi 23 Juin", heure: "10:00–12:00", statut: "Confirmée" },
  { id: 2, atelier: "Poterie & Céramique", date: "Samedi 28 Juin", heure: "09:00–11:30", statut: "Confirmée" },
  { id: 3, atelier: "Dessin au Fusain", date: "Mercredi 18 Juin", heure: "14:00–15:30", statut: "Terminée" },
];

const statutColors: Record<string, string> = {
  "Confirmée": "bg-green-100 text-green-700",
  "Terminée": "bg-gray-100 text-gray-600",
  "Annulée": "bg-red-100 text-red-600",
};

export default function MembrePage() {
  const [tab, setTab] = useState<"dashboard" | "reservations" | "profil">("dashboard");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  if (!isLoggedIn) {
    return (
      <div className="pt-24 min-h-screen bg-[#FBF8F4] flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#722F37] to-[#5A252C] flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-display text-2xl font-semibold">A</span>
            </div>
            <h1 className="font-display text-3xl font-semibold text-[#2D2D2D]">Mon Espace Membre</h1>
            <p className="text-[#8B8178] text-sm mt-2">Connectez-vous pour accéder à votre tableau de bord</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Email</label>
              <input type="email" placeholder="votre@email.com" value={loginData.email}
                onChange={e => setLoginData(d => ({ ...d, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Mot de passe</label>
              <input type="password" placeholder="••••••••" value={loginData.password}
                onChange={e => setLoginData(d => ({ ...d, password: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] text-sm" />
            </div>
            <button onClick={() => setIsLoggedIn(true)}
              className="w-full btn-primary py-3.5 rounded-lg font-semibold text-sm">
              Se connecter
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#8B8178]">Pas encore membre ?{" "}
              <Link href="/formules" className="text-[#722F37] font-medium hover:underline">Rejoindre Art District</Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-[#FBF8F4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-4 text-center">
              <div className="w-16 h-16 rounded-full bg-[#722F37]/10 mx-auto mb-3 flex items-center justify-center text-3xl">👤</div>
              <div className="font-semibold text-[#2D2D2D]">Baha Membre</div>
              <div className="text-sm text-[#722F37] font-medium">Formule Passionné</div>
              <div className="mt-3 text-xs text-[#8B8178]">Membre depuis Juin 2025</div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {[
                { key: "dashboard", label: "Tableau de bord", icon: "📊" },
                { key: "reservations", label: "Mes réservations", icon: "📅" },
                { key: "profil", label: "Mon profil", icon: "👤" },
              ].map((item) => (
                <button key={item.key} onClick={() => setTab(item.key as typeof tab)}
                  className={`w-full flex items-center gap-3 px-5 py-4 text-sm font-medium border-b border-[#F5F0E8] last:border-0 transition-colors ${
                    tab === item.key ? "bg-[#722F37] text-white" : "text-[#4A4A4A] hover:bg-[#FBF8F4]"
                  }`}>
                  <span>{item.icon}</span> {item.label}
                </button>
              ))}
              <button onClick={() => setIsLoggedIn(false)}
                className="w-full flex items-center gap-3 px-5 py-4 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
                🚪 Se déconnecter
              </button>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1">
            {tab === "dashboard" && (
              <div>
                <h1 className="font-display text-3xl font-semibold text-[#2D2D2D] mb-8">Bonjour, Baha 👋</h1>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                  {[
                    { label: "Sessions ce mois", value: "3/8", icon: "🎨" },
                    { label: "Prochain atelier", value: "Lundi 23", icon: "📅" },
                    { label: "Formule active", value: "Passionné", icon: "⭐" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
                      <span className="text-3xl">{s.icon}</span>
                      <div>
                        <div className="font-display text-2xl font-bold text-[#722F37]">{s.value}</div>
                        <div className="text-sm text-[#8B8178]">{s.label}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                  <h2 className="font-semibold text-[#2D2D2D] mb-4">Prochain atelier</h2>
                  <div className="flex items-center gap-4 p-4 bg-[#722F37]/5 rounded-xl border border-[#722F37]/10">
                    <div className="bg-[#722F37] text-white rounded-xl px-4 py-3 text-center min-w-[70px]">
                      <div className="font-bold text-xl">23</div>
                      <div className="text-xs text-white/80">Juin</div>
                    </div>
                    <div>
                      <div className="font-semibold text-[#2D2D2D]">Peinture Aquarelle</div>
                      <div className="text-sm text-[#8B8178]">10:00 – 12:00 · Salle 1</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h2 className="font-semibold text-[#2D2D2D] mb-4">Réserver un atelier</h2>
                  <Link href="/ateliers" className="btn-primary px-6 py-3 rounded-lg font-semibold text-sm inline-block">
                    Explorer les ateliers →
                  </Link>
                </div>
              </div>
            )}

            {tab === "reservations" && (
              <div>
                <h1 className="font-display text-3xl font-semibold text-[#2D2D2D] mb-8">Mes réservations</h1>
                <div className="space-y-4">
                  {reservations.map((r) => (
                    <div key={r.id} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-5">
                      <div className="bg-[#722F37]/10 rounded-xl p-3 text-2xl">🎨</div>
                      <div className="flex-1">
                        <div className="font-semibold text-[#2D2D2D]">{r.atelier}</div>
                        <div className="text-sm text-[#8B8178]">{r.date} · {r.heure}</div>
                      </div>
                      <span className={`text-xs font-medium px-3 py-1.5 rounded-full ${statutColors[r.statut]}`}>
                        {r.statut}
                      </span>
                      {r.statut === "Confirmée" && (
                        <button className="text-sm text-red-500 hover:text-red-700 font-medium">Annuler</button>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Link href="/ateliers" className="btn-primary px-6 py-3 rounded-lg font-semibold text-sm inline-block">
                    + Nouvelle réservation
                  </Link>
                </div>
              </div>
            )}

            {tab === "profil" && (
              <div>
                <h1 className="font-display text-3xl font-semibold text-[#2D2D2D] mb-8">Mon profil</h1>
                <div className="bg-white rounded-2xl shadow-sm p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { label: "Prénom", value: "Baha" },
                      { label: "Nom", value: "Membre" },
                      { label: "Email", value: "baha@example.com" },
                      { label: "Téléphone", value: "+216 XX XXX XXX" },
                    ].map((f) => (
                      <div key={f.label}>
                        <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">{f.label}</label>
                        <input type="text" defaultValue={f.value}
                          className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] text-sm" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-6">
                    <button className="btn-primary px-6 py-3 rounded-lg font-semibold text-sm">
                      Sauvegarder les modifications
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-8 mt-6">
                  <h2 className="font-semibold text-[#2D2D2D] mb-4">Mon abonnement</h2>
                  <div className="flex items-center justify-between p-4 bg-[#722F37]/5 rounded-xl border border-[#722F37]/20">
                    <div>
                      <div className="font-semibold text-[#722F37]">Formule Passionné</div>
                      <div className="text-sm text-[#8B8178]">Renouvellement le 1er Juillet 2025 · 59 DT/mois</div>
                    </div>
                    <Link href="/formules" className="text-sm font-medium text-[#722F37] border border-[#722F37] px-4 py-2 rounded-lg hover:bg-[#722F37] hover:text-white transition-colors">
                      Changer
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
