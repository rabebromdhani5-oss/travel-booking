"use client";
import { useState } from "react";
import Link from "next/link";

const kpis = [
  { label: "Membres actifs", value: "487", change: "+12", icon: "👥", color: "text-[#722F37]" },
  { label: "Réservations aujourd'hui", value: "23", change: "+5", icon: "📅", color: "text-[#C9A227]" },
  { label: "Taux de remplissage", value: "78%", change: "+3%", icon: "📊", color: "text-[#4A7C59]" },
  { label: "Sessions ce mois", value: "142", change: "+18", icon: "🎨", color: "text-[#C17F59]" },
];

const recentReservations = [
  { membre: "Lina Ben Ahmed", atelier: "Peinture Aquarelle", date: "23 Juin 10:00", statut: "Confirmée" },
  { membre: "Karim Mansouri", atelier: "Poterie", date: "23 Juin 14:00", statut: "Confirmée" },
  { membre: "Sana Trabelsi", atelier: "Dessin Fusain", date: "24 Juin 09:00", statut: "En attente" },
  { membre: "Ahmed Borsali", atelier: "Acrylique Avancé", date: "25 Juin 16:00", statut: "Confirmée" },
];

const tabs = ["Dashboard", "Ateliers", "Membres", "Galerie", "Événements"];

export default function AdminPage() {
  const [isAuth, setIsAuth] = useState(false);
  const [pwd, setPwd] = useState("");
  const [activeTab, setActiveTab] = useState("Dashboard");

  if (!isAuth) {
    return (
      <div className="pt-24 min-h-screen bg-[#2D2D2D] flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">🔐</div>
            <h1 className="font-display text-3xl font-semibold text-[#2D2D2D]">Administration</h1>
            <p className="text-[#8B8178] text-sm mt-2">Accès réservé à l'équipe Art District</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Email admin</label>
              <input type="email" placeholder="admin@artdistrict.tn"
                className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#2D2D2D] mb-1.5">Mot de passe</label>
              <input type="password" placeholder="••••••••" value={pwd}
                onChange={e => setPwd(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#722F37] text-sm" />
            </div>
            <button onClick={() => setIsAuth(true)}
              className="w-full btn-primary py-3.5 rounded-lg font-semibold text-sm">
              Accéder au panel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-[#FBF8F4]">
      {/* Admin top bar */}
      <div className="bg-[#2D2D2D] text-white px-6 py-3 flex items-center justify-between">
        <span className="font-display text-lg font-semibold">Art District — Admin</span>
        <button onClick={() => setIsAuth(false)} className="text-sm text-white/60 hover:text-white">
          Déconnexion
        </button>
      </div>

      {/* Tab navigation */}
      <div className="bg-white border-b border-[#F5F0E8]">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === t ? "border-[#722F37] text-[#722F37]" : "border-transparent text-[#4A4A4A] hover:text-[#2D2D2D]"
              }`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {activeTab === "Dashboard" && (
          <>
            <h1 className="font-display text-3xl font-semibold text-[#2D2D2D] mb-8">Tableau de bord</h1>

            {/* KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {kpis.map((k) => (
                <div key={k.label} className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="text-3xl mb-3">{k.icon}</div>
                  <div className={`font-display text-3xl font-bold ${k.color}`}>{k.value}</div>
                  <div className="text-sm text-[#8B8178] mt-1">{k.label}</div>
                  <div className="text-xs text-green-600 mt-1">↑ {k.change} ce mois</div>
                </div>
              ))}
            </div>

            {/* Réservations récentes */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-semibold text-[#2D2D2D]">Réservations récentes</h2>
                <button onClick={() => setActiveTab("Membres")} className="text-sm text-[#722F37] font-medium">Voir tout →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-[#8B8178] border-b border-[#F5F0E8]">
                      <th className="text-left pb-3 font-medium">Membre</th>
                      <th className="text-left pb-3 font-medium">Atelier</th>
                      <th className="text-left pb-3 font-medium">Date</th>
                      <th className="text-left pb-3 font-medium">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentReservations.map((r, i) => (
                      <tr key={i} className="border-b border-[#F5F0E8] last:border-0">
                        <td className="py-3 font-medium text-[#2D2D2D]">{r.membre}</td>
                        <td className="py-3 text-[#4A4A4A]">{r.atelier}</td>
                        <td className="py-3 text-[#8B8178]">{r.date}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            r.statut === "Confirmée" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                          }`}>{r.statut}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === "Ateliers" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-display text-3xl font-semibold text-[#2D2D2D]">Gestion des ateliers</h1>
              <button className="btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold">+ Nouvel atelier</button>
            </div>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-[#FBF8F4]">
                  <tr className="text-[#8B8178]">
                    {["Titre", "Catégorie", "Niveau", "Durée", "Prix", "Places", "Actions"].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { titre: "Peinture Aquarelle", cat: "Peinture", niveau: "Débutant", duree: "2h", prix: "45 DT", places: 12 },
                    { titre: "Poterie & Céramique", cat: "Sculpture", niveau: "Tous", duree: "2h30", prix: "55 DT", places: 8 },
                    { titre: "Dessin au Fusain", cat: "Dessin", niveau: "Intermédiaire", duree: "1h30", prix: "35 DT", places: 15 },
                    { titre: "Peinture Acrylique", cat: "Peinture", niveau: "Avancé", duree: "3h", prix: "65 DT", places: 10 },
                  ].map((a, i) => (
                    <tr key={i} className="border-t border-[#F5F0E8] hover:bg-[#FBF8F4]">
                      <td className="px-5 py-3.5 font-medium text-[#2D2D2D]">{a.titre}</td>
                      <td className="px-5 py-3.5 text-[#4A4A4A]">{a.cat}</td>
                      <td className="px-5 py-3.5 text-[#4A4A4A]">{a.niveau}</td>
                      <td className="px-5 py-3.5 text-[#4A4A4A]">{a.duree}</td>
                      <td className="px-5 py-3.5 font-semibold text-[#722F37]">{a.prix}</td>
                      <td className="px-5 py-3.5 text-[#4A4A4A]">{a.places}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex gap-2">
                          <button className="text-[#722F37] hover:underline text-xs font-medium">Modifier</button>
                          <button className="text-red-500 hover:underline text-xs font-medium">Supprimer</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Membres" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-display text-3xl font-semibold text-[#2D2D2D]">Gestion des membres</h1>
              <button className="text-sm text-[#722F37] border border-[#722F37] px-4 py-2 rounded-lg hover:bg-[#722F37] hover:text-white transition-colors">
                Exporter CSV
              </button>
            </div>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-[#FBF8F4]">
                  <tr className="text-[#8B8178]">
                    {["Nom", "Email", "Formule", "Depuis", "Statut"].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { nom: "Lina Ben Ahmed", email: "lina@email.com", formule: "Passionné", depuis: "Jan 2025", statut: "Actif" },
                    { nom: "Karim Mansouri", email: "karim@email.com", formule: "Découverte", depuis: "Mars 2025", statut: "Actif" },
                    { nom: "Sana Trabelsi", email: "sana@email.com", formule: "Artiste", depuis: "Oct 2024", statut: "Actif" },
                    { nom: "Ahmed Borsali", email: "ahmed@email.com", formule: "Passionné", depuis: "Fév 2025", statut: "Suspendu" },
                  ].map((m, i) => (
                    <tr key={i} className="border-t border-[#F5F0E8] hover:bg-[#FBF8F4]">
                      <td className="px-5 py-3.5 font-medium text-[#2D2D2D]">{m.nom}</td>
                      <td className="px-5 py-3.5 text-[#4A4A4A]">{m.email}</td>
                      <td className="px-5 py-3.5 text-[#722F37] font-medium">{m.formule}</td>
                      <td className="px-5 py-3.5 text-[#8B8178]">{m.depuis}</td>
                      <td className="px-5 py-3.5">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          m.statut === "Actif" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                        }`}>{m.statut}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "Galerie" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-display text-3xl font-semibold text-[#2D2D2D]">Gestion de la galerie</h1>
              <button className="btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold">+ Ajouter une œuvre</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {["Coucher de Soleil", "Portrait Fusain", "Vase Bleu", "Médina Abstraite", "Calligraphie", "Nature Morte"].map((titre, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="bg-[#FBF8F4] h-36 flex items-center justify-center text-5xl">🖼️</div>
                  <div className="p-4">
                    <div className="font-medium text-[#2D2D2D] text-sm mb-1">{titre}</div>
                    <div className="text-xs text-[#8B8178] mb-3">Aquarelle · Disponible</div>
                    <div className="flex gap-2">
                      <button className="text-xs text-[#722F37] font-medium hover:underline">Modifier</button>
                      <button className="text-xs text-[#8B8178] font-medium hover:underline">Marquer vendu</button>
                      <button className="text-xs text-red-500 font-medium hover:underline">Retirer</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Événements" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-display text-3xl font-semibold text-[#2D2D2D]">Gestion des événements</h1>
              <button className="btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold">+ Nouvel événement</button>
            </div>
            <div className="space-y-4">
              {[
                { titre: "Vernissage d'Été", date: "28 Juin", inscrits: 34, max: 50, publié: true },
                { titre: "Atelier Ouvert Peinture", date: "5 Juillet", inscrits: 12, max: 20, publié: true },
                { titre: "Soirée Créative", date: "12 Juillet", inscrits: 8, max: 30, publié: false },
              ].map((e, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-5">
                  <div className="bg-[#722F37] text-white rounded-xl px-4 py-3 text-center min-w-[70px] text-sm">
                    <div className="font-bold">{e.date.split(" ")[0]}</div>
                    <div className="text-white/70">{e.date.split(" ")[1]}</div>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#2D2D2D]">{e.titre}</div>
                    <div className="text-sm text-[#8B8178]">{e.inscrits}/{e.max} inscrits</div>
                    <div className="w-full bg-[#F5F0E8] rounded-full h-1.5 mt-2">
                      <div className="bg-[#722F37] h-1.5 rounded-full" style={{ width: `${(e.inscrits / e.max) * 100}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${e.publié ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {e.publié ? "Publié" : "Brouillon"}
                    </span>
                    <button className="text-xs text-[#722F37] font-medium hover:underline">Modifier</button>
                    <button className="text-xs text-[#8B8178] font-medium hover:underline">Inscrits</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
