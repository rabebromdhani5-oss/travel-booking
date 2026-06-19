const plans = [
  {
    name: "Découverte", price: "29 DT", period: "/mois",
    color: "bg-white",
    features: [
      "2 sessions d'atelier par mois",
      "Accès à la galerie",
      "Newsletter artistique mensuelle",
      "Tarif réduit événements (-10%)",
    ],
    notIncluded: ["Réservation prioritaire", "Accès VIP événements", "Atelier privé"],
    cta: "Commencer", highlighted: false,
  },
  {
    name: "Passionné", price: "59 DT", period: "/mois",
    color: "bg-[#722F37]",
    features: [
      "8 sessions d'atelier par mois",
      "Accès galerie illimité",
      "Réduction 10% à la boutique",
      "Accès aux événements et vernissages",
      "Réservation prioritaire",
    ],
    notIncluded: ["Atelier privé mensuel", "Stockage matériel"],
    cta: "Choisir Passionné", highlighted: true,
  },
  {
    name: "Artiste", price: "99 DT", period: "/mois",
    color: "bg-white",
    features: [
      "Sessions illimitées",
      "Atelier privé 1x/mois avec formateur",
      "Réduction 20% à la boutique",
      "Accès VIP à tous les événements",
      "Espace de stockage dédié",
      "Portfolio en ligne dans la galerie",
      "Badge membre Artiste",
    ],
    notIncluded: [],
    cta: "Devenir Artiste", highlighted: false,
  },
];

const faqs = [
  { q: "Puis-je annuler mon abonnement ?", r: "Oui, vous pouvez annuler à tout moment. L'abonnement reste actif jusqu'à la fin de la période payée." },
  { q: "Comment se déroule la réservation d'atelier ?", r: "Depuis votre espace membre, vous accédez au calendrier et réservez vos créneaux disponibles en quelques clics." },
  { q: "Puis-je changer de formule ?", r: "Oui, vous pouvez évoluer vers une formule supérieure à tout moment, avec recalcul au prorata." },
  { q: "Y a-t-il des frais d'inscription ?", r: "Aucun frais d'inscription. Vous payez uniquement votre formule mensuelle." },
];

export default function FormulesPage() {
  return (
    <div className="pt-24">
      <section className="bg-[#FBF8F4] py-20 px-6 text-center">
        <span className="text-[#C9A227] font-medium text-sm uppercase tracking-widest">Abonnements</span>
        <h1 className="font-display text-5xl font-semibold text-[#2D2D2D] mt-3 mb-4">Nos formules membres</h1>
        <p className="text-[#8B8178] text-lg max-w-xl mx-auto">
          Sans engagement · Annulation à tout moment · Paiement local en DT
        </p>
      </section>

      {/* Plans */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {plans.map((p) => (
              <div key={p.name} className={`rounded-2xl p-8 flex flex-col ${
                p.highlighted ? "bg-[#722F37] text-white shadow-2xl scale-105" : "bg-white border border-[#F5F0E8] shadow-sm"
              }`}>
                {p.highlighted && (
                  <div className="text-center mb-5">
                    <span className="bg-[#C9A227] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                      Recommandé
                    </span>
                  </div>
                )}
                <h2 className={`font-display text-3xl font-semibold mb-2 ${p.highlighted ? "text-white" : "text-[#2D2D2D]"}`}>
                  {p.name}
                </h2>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className={`font-display text-5xl font-bold ${p.highlighted ? "text-white" : "text-[#722F37]"}`}>{p.price}</span>
                  <span className={p.highlighted ? "text-white/60" : "text-[#8B8178]"}>{p.period}</span>
                </div>

                <ul className="space-y-3 mb-6 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <svg className={`w-5 h-5 shrink-0 mt-0.5 ${p.highlighted ? "text-[#C9A227]" : "text-[#722F37]"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={p.highlighted ? "text-white/80" : "text-[#4A4A4A]"}>{f}</span>
                    </li>
                  ))}
                  {p.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm opacity-40">
                      <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className={p.highlighted ? "text-white" : "text-[#4A4A4A]"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-xl font-semibold text-sm transition-colors ${
                  p.highlighted
                    ? "bg-[#C9A227] text-white hover:bg-[#b8911f]"
                    : "border-2 border-[#722F37] text-[#722F37] hover:bg-[#722F37] hover:text-white"
                }`}>
                  {p.cta}
                </button>
                <p className={`text-xs text-center mt-3 ${p.highlighted ? "text-white/50" : "text-[#8B8178]"}`}>
                  Paiement sécurisé · Sans engagement
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-[#FBF8F4]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display text-3xl font-semibold text-[#2D2D2D] text-center mb-10">Questions fréquentes</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-[#2D2D2D] mb-2">{f.q}</h3>
                <p className="text-[#4A4A4A] text-sm">{f.r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
