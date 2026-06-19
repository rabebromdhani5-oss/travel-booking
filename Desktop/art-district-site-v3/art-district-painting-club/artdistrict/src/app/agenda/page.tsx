const evenements = [
  { id: 1, titre: "Vernissage d'Été", date: "28 Juin 2025", heure: "18:00 – 21:00", type: "Vernissage", places: 50, description: "Inauguration de notre exposition estivale avec 20 artistes membres. Cocktail offert.", gratuit: false, prix: 15 },
  { id: 2, titre: "Atelier Ouvert — Peinture", date: "5 Juillet 2025", heure: "10:00 – 13:00", type: "Atelier ouvert", places: 20, description: "Venez expérimenter la peinture acrylique lors de cet atelier découverte gratuit.", gratuit: true, prix: 0 },
  { id: 3, titre: "Soirée Créative Thématique", date: "12 Juillet 2025", heure: "19:00 – 22:00", type: "Soirée", places: 30, description: "Thème : La Médina de Tunis. Musique, art et convivialité.", gratuit: false, prix: 25 },
  { id: 4, titre: "Stage Intensif Poterie", date: "19-20 Juillet 2025", heure: "09:00 – 17:00", type: "Stage", places: 8, description: "Weekend immersif autour de la poterie avec Karim Slama. Tous niveaux.", gratuit: false, prix: 180 },
];

const typeColors: Record<string, string> = {
  "Vernissage": "text-[#722F37] bg-[#722F37]/10",
  "Atelier ouvert": "text-[#4A7C59] bg-[#4A7C59]/10",
  "Soirée": "text-[#C9A227] bg-[#C9A227]/10",
  "Stage": "text-[#C17F59] bg-[#C17F59]/10",
};

export default function AgendaPage() {
  return (
    <div className="pt-24">
      <section className="bg-gradient-to-r from-[#2D2D2D] to-[#722F37] py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Agenda</span>
          <h1 className="font-display text-5xl font-semibold text-white mt-3 mb-4">Événements & Vernissages</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Ne manquez aucun événement culturel. Inscrivez-vous à nos vernissages, ateliers ouverts et soirées créatives.
          </p>
        </div>
      </section>

      <section className="section-padding bg-[#FBF8F4]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-6">
            {evenements.map((e) => (
              <div key={e.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Date block */}
                  <div className="bg-[#722F37] text-white rounded-xl px-5 py-4 text-center min-w-[100px]">
                    <div className="font-display text-3xl font-bold">{e.date.split(" ")[0]}</div>
                    <div className="text-sm text-white/80">{e.date.split(" ").slice(1).join(" ")}</div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className={`text-xs font-medium px-3 py-1 rounded-full ${typeColors[e.type] || ""}`}>{e.type}</span>
                      {e.gratuit && <span className="text-xs font-medium text-[#4A7C59] bg-[#4A7C59]/10 px-3 py-1 rounded-full">Gratuit</span>}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#2D2D2D] mb-2">{e.titre}</h3>
                    <p className="text-[#4A4A4A] text-sm mb-4">{e.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-[#8B8178]">
                      <span>🕐 {e.heure}</span>
                      <span>👥 {e.places} places</span>
                      {!e.gratuit && <span>💰 {e.prix} DT</span>}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col items-end gap-2">
                    <button className="btn-primary px-6 py-3 rounded-lg font-semibold text-sm whitespace-nowrap">
                      S'inscrire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
